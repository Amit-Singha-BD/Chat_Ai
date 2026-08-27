<!-- Sidebar -->
<aside class="sidebar offcanvas-lg offcanvas-start" tabindex="-1" id="sidebar" aria-label="Conversation sidebar">

    <div class="sidebar-header">
        <div class="brand">
            <span class="brand-mark">
                <img src="{{ asset('Assets/logo/Logo.png') }}" alt="Chat AI Logo" class="logo">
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
                <li class="conversation-list-item">
                    <a href="{{ route('chat.show', $item->id) }}" class="conversation-item {{ isset($conversation) && $conversation->id == $item->id ? 'active' : '' }}" data-conversation-id="{{ $item->id }}">
                        <i class="bi bi-chat-left-text" aria-hidden="true"></i>
                        <span class="conversation-title">
                            {{ $item->title ?? 'Unknown' }}
                        </span>
                    </a>
                </li>
            @endforeach
        </ul>
    </nav>
</aside>