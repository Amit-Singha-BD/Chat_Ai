document.addEventListener("DOMContentLoaded", () => {
    // =========================================================
    // DOM Elements
    // =========================================================

    const chatForm = document.getElementById("chatInputForm");
    const chatTextarea = document.getElementById("chatTextarea");
    const sendBtn = document.getElementById("sendBtn");
    const chatThread = document.getElementById("chatThread");
    const chatThreadInner = document.getElementById("chatThreadInner");
    const typingIndicator = document.getElementById("typingIndicator");
    const emptyState = document.getElementById("emptyState");
    const themeToggle = document.getElementById("themeToggle");
    const conversationIdInput =
        document.getElementById("conversation_id");

    // =========================================================
    // Basic Element Check
    // =========================================================

    if (!chatForm || !chatTextarea || !sendBtn) {
        console.error("Chat form elements were not found.");
        return;
    }

    // Prevent multiple requests at the same time
    let isSubmitting = false;

    // =========================================================
    // Initial Setup
    // =========================================================

    scrollToBottom();

    // =========================================================
    // Textarea Input
    // Auto Resize + Enable/Disable Send Button
    // =========================================================

    chatTextarea.addEventListener("input", function () {
        this.style.height = "auto";
        this.style.height = this.scrollHeight + "px";

        const hasMessage = this.value.trim().length > 0;

        if (hasMessage && !isSubmitting) {
            sendBtn.removeAttribute("disabled");
        } else {
            sendBtn.setAttribute("disabled", "true");
        }
    });

    // =========================================================
    // Enter Key Submission
    // Enter = Send
    // Shift + Enter = New Line
    // =========================================================

    chatTextarea.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();

            if (
                chatTextarea.value.trim() !== "" &&
                !isSubmitting
            ) {
                submitChatForm();
            }
        }
    });

    // =========================================================
    // Form Submit
    // =========================================================

    chatForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (isSubmitting) {
            return;
        }

        submitChatForm();
    });

    // =========================================================
    // Submit Chat Form
    // =========================================================

    function submitChatForm() {
        const messageText = chatTextarea.value.trim();

        // Do not submit empty message
        if (!messageText) {
            return;
        }

        // Prevent duplicate requests
        if (isSubmitting) {
            return;
        }

        isSubmitting = true;

        // =====================================================
        // IMPORTANT:
        // Create FormData BEFORE clearing textarea.
        //
        // This was the main issue in your previous code.
        // =====================================================

        const formData = new FormData(chatForm);

        // Explicitly make sure the actual message is included.
        // This makes the request safer even if textarea state changes.
        formData.set("message", messageText);

        // Make sure conversation_id is included
        if (conversationIdInput) {
            formData.set(
                "conversation_id",
                conversationIdInput.value || ""
            );
        }

        // Debug information
        console.log("Sending chat message...");
        console.log(
            "Message:",
            formData.get("message")
        );
        console.log(
            "Conversation ID:",
            formData.get("conversation_id")
        );

        // =====================================================
        // Hide Empty State
        // =====================================================

        if (emptyState) {
            emptyState.classList.add("d-none");
            emptyState.style.display = "none";
        }

        // =====================================================
        // Clear Textarea AFTER FormData Creation
        // =====================================================

        chatTextarea.value = "";
        chatTextarea.style.height = "auto";

        sendBtn.setAttribute("disabled", "true");

        // =====================================================
        // Show User Message Immediately
        // =====================================================

        const currentTime = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        const userMessageHTML = `
            <article class="message message-user">
                <div class="message-body">
                    <div class="message-meta message-meta-right">
                        <span class="message-time">
                            ${currentTime}
                        </span>

                        <span class="message-author">
                            You
                        </span>
                    </div>

                    <div class="message-bubble">
                        <p>${escapeHtml(messageText)}</p>
                    </div>
                </div>

                <span class="avatar avatar-md avatar-user">
                    <img
                        src="https://i.pravatar.cc/64?img=13"
                        alt="User"
                    >
                </span>
            </article>
        `;

        if (chatThreadInner) {
            const userMessageElement =
                createElementFromHTML(userMessageHTML);

            if (typingIndicator) {
                chatThreadInner.insertBefore(
                    userMessageElement,
                    typingIndicator
                );
            } else {
                chatThreadInner.appendChild(
                    userMessageElement
                );
            }
        }

        // =====================================================
        // Show Typing Indicator
        // =====================================================

        if (typingIndicator) {
            typingIndicator.classList.remove("d-none");
        }

        scrollToBottom();

        // =====================================================
        // Send AJAX Request
        // =====================================================

        fetch(chatForm.action, {
            method: "POST",

            headers: {
                "X-Requested-With": "XMLHttpRequest",
                "Accept": "application/json",

                "X-CSRF-TOKEN":
                    getCsrfToken(),
            },

            body: formData,

            credentials: "same-origin",
        })
            .then(async (response) => {
                console.log(
                    "Chat response status:",
                    response.status
                );

                console.log(
                    "Chat response redirected:",
                    response.redirected
                );

                console.log(
                    "Chat response URL:",
                    response.url
                );

                // -------------------------------------------------
                // Handle Redirect
                // -------------------------------------------------

                if (response.redirected) {
                    throw new Error(
                        `Request was redirected to ${response.url}. ` +
                        `Expected a JSON response from chat.store.`
                    );
                }

                // -------------------------------------------------
                // Check Content Type
                // -------------------------------------------------

                const contentType =
                    response.headers.get("content-type") || "";

                if (
                    !contentType.includes(
                        "application/json"
                    )
                ) {
                    const text =
                        await response.text();

                    console.error(
                        "Unexpected server response:",
                        text
                    );

                    throw new Error(
                        "Server did not return JSON response."
                    );
                }

                const data =
                    await response.json();

                // -------------------------------------------------
                // HTTP Error
                // -------------------------------------------------

                if (!response.ok) {
                    throw new Error(
                        data.message ||
                            "Something went wrong while sending the message."
                    );
                }

                return data;
            })

            // =====================================================
            // Successful Response
            // =====================================================

            .then((data) => {
                console.log(
                    "Chat response data:",
                    data
                );

                // Hide typing indicator
                if (typingIndicator) {
                    typingIndicator.classList.add(
                        "d-none"
                    );
                }

                // =================================================
                // Check Backend Success
                // =================================================

                if (
                    data.status !== "success" &&
                    !data.reply
                ) {
                    throw new Error(
                        data.message ||
                            "The server did not return a valid response."
                    );
                }

                // =================================================
                // Update Conversation ID
                // =================================================

                if (
                    data.conversation_id &&
                    conversationIdInput
                ) {
                    const isNewConversation =
                        !conversationIdInput.value;

                    conversationIdInput.value =
                        data.conversation_id;

                    // Update URL only when a new conversation
                    // was created.
                    if (isNewConversation) {
                        window.history.pushState(
                            {},
                            "",
                            `/chat/${data.conversation_id}`
                        );
                    }
                }

                // =================================================
                // Get AI Reply
                // =================================================

                const aiReply =
                    data.reply ||
                    data.message ||
                    "I am processing your response.";

                // =================================================
                // Create AI Message
                // =================================================

                const aiMessageHTML = `
                    <article class="message message-ai">

                        <span
                            class="avatar avatar-md avatar-ai"
                            aria-hidden="true"
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                                    fill="white"
                                />
                            </svg>
                        </span>

                        <div class="message-body">

                            <div class="message-meta">

                                <span class="message-author">
                                    Chat Ai
                                </span>

                                <span class="message-time">
                                    ${new Date().toLocaleTimeString(
                                        [],
                                        {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        }
                                    )}
                                </span>

                            </div>

                            <div class="message-bubble">
                                <p>
                                    ${escapeHtml(aiReply)}
                                </p>
                            </div>

                            <div class="message-actions">

                                <button
                                    class="msg-action-btn"
                                    type="button"
                                    title="Copy"
                                >
                                    <i class="bi bi-copy"></i>
                                </button>

                                <button
                                    class="msg-action-btn"
                                    type="button"
                                    title="Good response"
                                >
                                    <i class="bi bi-hand-thumbs-up"></i>
                                </button>

                                <button
                                    class="msg-action-btn"
                                    type="button"
                                    title="Poor response"
                                >
                                    <i class="bi bi-hand-thumbs-down"></i>
                                </button>

                                <button
                                    class="msg-action-btn"
                                    type="button"
                                    title="Regenerate"
                                >
                                    <i class="bi bi-arrow-repeat"></i>
                                </button>

                            </div>

                        </div>

                    </article>
                `;

                if (chatThreadInner) {
                    const aiMessageElement =
                        createElementFromHTML(
                            aiMessageHTML
                        );

                    if (typingIndicator) {
                        chatThreadInner.insertBefore(
                            aiMessageElement,
                            typingIndicator
                        );
                    } else {
                        chatThreadInner.appendChild(
                            aiMessageElement
                        );
                    }
                }

                scrollToBottom();

                // Re-enable input
                isSubmitting = false;

                if (
                    chatTextarea.value.trim()
                ) {
                    sendBtn.removeAttribute(
                        "disabled"
                    );
                }
            })

            // =====================================================
            // Request Error
            // =====================================================

            .catch((error) => {
                console.error(
                    "Chat request failed:",
                    error
                );

                if (typingIndicator) {
                    typingIndicator.classList.add(
                        "d-none"
                    );
                }

                // Restore message in textarea
                chatTextarea.value =
                    messageText;

                chatTextarea.style.height =
                    "auto";

                chatTextarea.style.height =
                    chatTextarea.scrollHeight +
                    "px";

                sendBtn.removeAttribute(
                    "disabled"
                );

                isSubmitting = false;

                // Optional user-facing error
                console.error(
                    "Unable to send message. " +
                    error.message
                );
            });
    }

    // =========================================================
    // Theme Toggle
    // =========================================================

    if (themeToggle) {
        const currentTheme =
            localStorage.getItem("theme") ||
            "light";

        document.documentElement.setAttribute(
            "data-bs-theme",
            currentTheme
        );

        updateThemeIcon(currentTheme);

        themeToggle.addEventListener(
            "click",
            () => {
                const theme =
                    document.documentElement.getAttribute(
                        "data-bs-theme"
                    ) || "light";

                const newTheme =
                    theme === "light"
                        ? "dark"
                        : "light";

                document.documentElement.setAttribute(
                    "data-bs-theme",
                    newTheme
                );

                localStorage.setItem(
                    "theme",
                    newTheme
                );

                updateThemeIcon(newTheme);
            }
        );
    }

    // =========================================================
    // Update Theme Icon
    // =========================================================

    function updateThemeIcon(theme) {
        if (!themeToggle) {
            return;
        }

        const icon =
            themeToggle.querySelector("i");

        if (!icon) {
            return;
        }

        if (theme === "dark") {
            icon.className =
                "bi bi-sun";
        } else {
            icon.className =
                "bi bi-moon-stars";
        }
    }

    // =========================================================
    // Scroll Chat To Bottom
    // =========================================================

    function scrollToBottom() {
        if (!chatThread) {
            return;
        }

        setTimeout(() => {
            chatThread.scrollTop =
                chatThread.scrollHeight;
        }, 50);
    }

    // =========================================================
    // Get CSRF Token
    // =========================================================

    function getCsrfToken() {
        const csrfMeta =
            document.querySelector(
                'meta[name="csrf-token"]'
            );

        if (!csrfMeta) {
            console.error(
                "CSRF token meta tag not found."
            );

            return "";
        }

        return csrfMeta.getAttribute("content") || "";
    }

    // =========================================================
    // Escape HTML
    // =========================================================

    function escapeHtml(text) {
        const map = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };

        return String(text).replace(
            /[&<>"']/g,
            function (character) {
                return map[character];
            }
        );
    }

    // =========================================================
    // Convert HTML String To DOM Element
    // =========================================================

    function createElementFromHTML(
        htmlString
    ) {
        const div =
            document.createElement("div");

        div.innerHTML =
            htmlString.trim();

        return div.firstElementChild;
    }
});