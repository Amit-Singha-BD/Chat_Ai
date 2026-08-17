<!-- Main Chat Area -->
<main class="main-chat" id="main-chat">
    <!-- Top Navigation -->
    <header class="chat-topbar">
        <button class="icon-btn d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebar" aria-controls="sidebar" aria-label="Open sidebar">
            <i class="bi bi-list" aria-hidden="true"></i>
        </button>

        <div class="chat-title-group">
            <h1 class="chat-title" id="chatTitleText" tabindex="-1">
                Chat AI
            </h1>
            <span class="chat-subtitle">
                Smart AI Assistant
            </span>
        </div>

        <div class="topbar-actions">
            <button class="icon-btn" type="button" id="themeToggle" aria-label="Toggle dark mode" title="Toggle theme">
                <i class="bi bi-moon-stars" aria-hidden="true"></i>
            </button>

            <div class="dropdown">
                <button class="avatar avatar-sm avatar-topbar border-0 p-0 bg-transparent" type="button" id="profileDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                    <img src="https://i.pravatar.cc/64?img=13" alt="User Avatar" class="rounded-circle">
                </button>

                <ul class="dropdown-menu dropdown-menu-end shadow-sm" aria-labelledby="profileDropdown">
                    <li>
                        <a class="dropdown-item" href="#">
                            <i class="bi bi-box-arrow-in-right me-2"></i>
                            Login
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </header>