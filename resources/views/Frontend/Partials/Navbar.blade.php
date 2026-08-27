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
            @auth
                <form action="{{ route('logout') }}" method="POST" class="d-inline">
                    @csrf
                    <button type="submit" class="btn btn-outline-secondary">
                        <i class="bi bi-box-arrow-right me-2"></i>
                        Logout
                    </button>
                </form>
            @endauth
            @guest
                <a href="{{ route('login') }}" class="btn btn-outline-secondary">
                    <i class="bi bi-box-arrow-in-right me-2"></i>
                    Login
                </a>
            @endguest
        </div>
    </header>