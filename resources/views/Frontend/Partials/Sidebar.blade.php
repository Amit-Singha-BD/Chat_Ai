<!-- Sidebar -->
<aside class="sidebar offcanvas-lg offcanvas-start" tabindex="-1" id="sidebar" aria-label="Conversation sidebar">

    <div class="sidebar-header">
        <div class="brand">
            <span class="brand-mark">
                <img src="Assets/logo/Logo.png" alt="Chat AI Logo" class="logo">
            </span>
            <span class="brand-name">Chat Ai</span>
        </div>

        <button type="button" class="btn-close d-lg-none" data-bs-dismiss="offcanvas" data-bs-target="#sidebar"
            aria-label="Close sidebar">
        </button>
    </div>

    <!-- New Chat -->
    <div class="sidebar-section">
        <a href="{{ route('chat.index') }}" class="btn btn-new-chat w-100" id="newChatBtn">
            <i class="bi bi-plus-lg" aria-hidden="true"></i>
            New Chat
        </a>
    </div>

    <!-- Conversation List -->
    <nav class="sidebar-section conversation-list-wrap" aria-label="Conversation history">

        <p class="sidebar-label">Today</p>

        <ul class="conversation-list" id="conversationList">
            @foreach ($conversations as $item)
                <li>
                    <a href="{{ route('chat.show', $item->id) }}"
                        class="conversation-item {{ isset($conversation) && $conversation->id == $item->id ? 'active' : '' }}">
                        <i class="bi bi-chat-left-text" aria-hidden="true"></i>
                        <span class="conversation-title">{{ $item->title ?? 'Unknown' }}</span>

                        <button class="conv-menu-btn" type="button" aria-label="More options" data-bs-toggle="dropdown"
                            aria-expanded="false">

                            <i class="bi bi-three-dots" aria-hidden="true"></i>
                        </button>

                        <ul class="dropdown-menu dropdown-menu-end conv-dropdown shadow-sm">
                            <li>
                                <a class="dropdown-item" href="#">
                                    <i class="bi bi-pencil me-2"></i>
                                    Rename
                                </a>
                            </li>

                            <li>
                                <a class="dropdown-item" href="#">
                                    <i class="bi bi-share me-2"></i>
                                    Share
                                </a>
                            </li>

                            <li>
                                <a class="dropdown-item text-danger" href="#">
                                    <i class="bi bi-trash me-2"></i>
                                    Delete
                                </a>
                            </li>
                        </ul>
                    </a>
                </li>
            @endforeach
        </ul>

        <p class="sidebar-label mt-3">Previous 7 Days</p>

    </nav>
</aside>