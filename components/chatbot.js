(function () {
    // Site root (this file lives in /components/).
    const CHATBOT_ASSET_BASE = new URL(
        '..',
        document.currentScript?.src || window.location.href
    );

    const STYLES = `
        .chatbot-widget {
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 9998;
            font-family: 'Inter Tight', sans-serif;
        }

        .chatbot-toggle {
            width: 58px;
            height: 58px;
            border-radius: 50%;
            background: linear-gradient(145deg, #009cff 0%, #006fd6 100%);
            border: 1px solid rgba(255, 255, 255, 0.24);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 14px 34px rgba(0, 99, 190, 0.34), 0 3px 10px rgba(0, 0, 0, 0.16);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            -webkit-tap-highlight-color: transparent;
        }

        .chatbot-toggle:hover {
            transform: translateY(-2px);
            box-shadow: 0 18px 38px rgba(0, 99, 190, 0.38), 0 4px 12px rgba(0, 0, 0, 0.18);
        }

        .chatbot-toggle svg,
        .chatbot-toggle img {
            width: 28px;
            height: 28px;
            fill: #fff;
            transition: transform 0.3s;
        }

        .chatbot-toggle .chatbot-icon-chat {
            filter: brightness(0) invert(1);
        }

        .chatbot-toggle.open .chatbot-icon-chat {
            display: none;
        }

        .chatbot-toggle.open .chatbot-icon-close {
            display: block;
        }

        .chatbot-toggle:not(.open) .chatbot-icon-close {
            display: none;
        }

        .chatbot-window {
            position: absolute;
            bottom: 76px;
            right: 0;
            width: 400px;
            height: 570px;
            max-height: calc(100vh - 112px);
            background: #f7f9fc;
            border: 1px solid rgba(15, 23, 42, 0.1);
            border-radius: 24px;
            corner-shape:squircle;
            box-shadow: 0 28px 80px rgba(15, 23, 42, 0.22), 0 4px 18px rgba(15, 23, 42, 0.08);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            opacity: 0;
            transform: translateY(12px) scale(0.97);
            pointer-events: none;
            transform-origin: bottom right;
            transition: opacity 0.22s ease, transform 0.22s ease;
        }

        .chatbot-window.visible {
            opacity: 1;
            transform: translateY(0) scale(1);
            pointer-events: auto;
        }

        .chatbot-header {
           background: linear-gradient(145deg, #009cff 0%, #006fd6 100%);
            color: #fff;
            padding: 18px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            flex-shrink: 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .chatbot-header-avatar {
            width: 44px;
            height: 44px;
            border-radius: 14px;
            background: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            overflow: hidden;
            padding: 5px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
        }

        .chatbot-header-avatar img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        .chatbot-header-info {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .chatbot-header-name {
            font-weight: 600;
            font-size: 0.95rem;
            letter-spacing: -0.01em;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .chatbot-header-status {
            margin-top: 3px;
            font-size: 0.73rem;
            color: rgba(255, 255, 255, 0.64);
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .chatbot-header-status::before {
            content: '';
            width: 7px;
            height: 7px;
            background: #22c55e;
            border-radius: 50%;
            display: inline-block;
        }

        .chatbot-header-close {
            display: none;
        }

        .chatbot-messages {
            flex: 1;
            overflow-y: auto;
            padding: 22px 18px;
            display: flex;
            flex-direction: column;
            gap: 14px;
            background:
                radial-gradient(circle at 100% 0%, rgba(0, 145, 255, 0.06), transparent 30%),
                #f7f9fc;
        }

        .chatbot-messages::-webkit-scrollbar {
            width: 4px;
        }

        .chatbot-messages::-webkit-scrollbar-track {
            background: transparent;
        }

        .chatbot-messages::-webkit-scrollbar-thumb {
            background: #c7cdd5;
            border-radius: 4px;
        }

        .chatbot-msg {
            max-width: 84%;
            padding: 11px 15px;
            border-radius: 18px;
            font-size: 0.86rem;
            line-height: 1.55;
            word-wrap: break-word;
            animation: chatbot-message-in 0.18s ease-out;
        }

        .chatbot-msg.bot {
            background: #fff;
            color: #1a1a1a;
            align-self: flex-start;
            border: 1px solid #e4e8ee;
            border-bottom-left-radius: 6px;
            box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
        }

        .chatbot-msg.user {
            background: linear-gradient(145deg, #009cff 0%, #0075dc 100%);
            color: #fff;
            align-self: flex-end;
            border-bottom-right-radius: 6px;
            box-shadow: 0 7px 18px rgba(0, 125, 224, 0.2);
        }

        .chatbot-typing {
            align-self: flex-start;
            display: none;
            gap: 4px;
            padding: 13px 16px;
            background: #fff;
            border: 1px solid #e4e8ee;
            border-radius: 18px;
            border-bottom-left-radius: 6px;
            box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
        }

        .chatbot-typing.visible {
            display: flex;
        }

        .chatbot-typing span {
            width: 6px;
            height: 6px;
            background: #999;
            border-radius: 50%;
            animation: chatbot-bounce 1.4s infinite;
        }

        .chatbot-typing span:nth-child(2) {
            animation-delay: 0.2s;
        }

        .chatbot-typing span:nth-child(3) {
            animation-delay: 0.4s;
        }

        @keyframes chatbot-bounce {
            0%, 60%, 100% { transform: translateY(0); }
            30% { transform: translateY(-6px); }
        }

        @keyframes chatbot-message-in {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .chatbot-input-area {
            padding: 14px;
            border-top: 1px solid #e4e8ee;
            display: flex;
            align-items: center;
            gap: 10px;
            background: rgba(255, 255, 255, 0.96);
            flex-shrink: 0;
        }

        .chatbot-input {
            flex: 1;
            border: 1px solid #dbe1e8;
            border-radius: 14px;
            padding: 11px 14px;
            font-size: 0.875rem;
            font-family: 'Inter Tight', sans-serif;
            outline: none;
            transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
            background: #f7f9fc;
        }

        .chatbot-input:focus {
            border-color: #0091ff;
            background: #fff;
            box-shadow: 0 0 0 3px rgba(0, 145, 255, 0.1);
        }

        .chatbot-input::placeholder {
            color: #999;
        }

        .chatbot-send {
            width: 42px;
            height: 42px;
            border-radius: 13px;
            background: #0b0b0b;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s ease, transform 0.15s ease;
            flex-shrink: 0;
        }

        .chatbot-send:hover {
            background: #0091ff;
            transform: translateY(-1px);
        }

        .chatbot-send:disabled {
            background: #ccc;
            cursor: default;
            transform: none;
        }

        .chatbot-send svg {
            width: 18px;
            height: 18px;
            fill: #fff;
        }

        .chatbot-skeleton {
            align-self: flex-start;
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 12px 16px;
            background: #fff;
            border: 1px solid #e4e8ee;
            border-radius: 18px;
            border-bottom-left-radius: 6px;
            box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
            max-width: 80%;
        }

        .chatbot-skeleton-line {
            height: 10px;
            border-radius: 5px;
            background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
            background-size: 200% 100%;
            animation: chatbot-shimmer 1.5s infinite;
        }

        .chatbot-skeleton-line:nth-child(1) { width: 140px; }
        .chatbot-skeleton-line:nth-child(2) { width: 100px; }

        @keyframes chatbot-shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }

        @media (max-width: 600px) {
            .chatbot-widget {
                bottom: 16px;
                right: 16px;
            }

            .chatbot-toggle {
                width: 52px;
                height: 52px;
            }

            .chatbot-toggle svg,
            .chatbot-toggle img {
                width: 26px;
                height: 26px;
            }

            /* Full-screen sheet on mobile, anchored to viewport not the widget */
            .chatbot-window {
                position: fixed;
                inset: 0;
                width: 100vw;
                height: 100vh;
                height: 100dvh;
                max-height: 100dvh;
                right: 0;
                bottom: 0;
                border-radius: 0;
                transform: translateY(100%);
                transition: transform 0.3s ease, opacity 0.25s;
            }

            .chatbot-window.visible {
                transform: translateY(0);
            }

            .chatbot-header {
                padding: 14px 16px;
                padding-top: max(14px, env(safe-area-inset-top));
                gap: 10px;
                position: relative;
            }

            .chatbot-header-avatar {
                width: 40px;
                height: 40px;
            }

            .chatbot-header-name {
                font-size: 1rem;
            }

            /* Close button inside the sheet header on mobile */
            .chatbot-header-close {
                display: flex;
                margin-left: auto;
                width: 36px;
                height: 36px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.1);
                border: none;
                color: #fff;
                cursor: pointer;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                -webkit-tap-highlight-color: transparent;
            }

            .chatbot-header-close svg {
                width: 18px;
                height: 18px;
                fill: #fff;
            }

            .chatbot-messages {
                padding: 16px 14px;
                gap: 10px;
                -webkit-overflow-scrolling: touch;
                overscroll-behavior: contain;
            }

            .chatbot-msg {
                max-width: 85%;
                font-size: 0.95rem;
                padding: 11px 14px;
            }

            .chatbot-input-area {
                padding: 10px 12px;
                padding-bottom: max(10px, env(safe-area-inset-bottom));
                gap: 8px;
            }

            .chatbot-input {
                /* 16px prevents iOS zoom-on-focus */
                font-size: 16px;
                padding: 11px 16px;
            }

            .chatbot-send {
                width: 42px;
                height: 42px;
            }

            .chatbot-send svg {
                width: 20px;
                height: 20px;
            }

            /* Hide the floating toggle while the sheet is open so it doesn't overlap */
            .chatbot-toggle.open {
                opacity: 0;
                pointer-events: none;
            }

            /* Lock body scroll while chat sheet is open */
            body.chatbot-open {
                overflow: hidden;
            }
        }

        @media (max-width: 600px) and (display-mode: standalone) {
            .chatbot-header {
                padding-top: max(20px, env(safe-area-inset-top));
            }
        }
    `;

    function init() {
        // Inject styles
        const styleEl = document.createElement('style');
        styleEl.textContent = STYLES;
        document.head.appendChild(styleEl);

        // Build DOM
        const widget = document.createElement('div');
        widget.className = 'chatbot-widget';
        widget.innerHTML = `
            <div class="chatbot-window">
                <div class="chatbot-header">
                    <div class="chatbot-header-avatar">
                        <img src="${new URL('images/logo_dark.png', CHATBOT_ASSET_BASE).href}" alt="Desoto Bits and Bytes" width="40" height="40" decoding="async">
                    </div>
                    <div class="chatbot-header-info">
                        <span class="chatbot-header-name">Desoto Bits & Bytes Assistant</span>
                        <span class="chatbot-header-status">Online</span>
                    </div>
                    <button class="chatbot-header-close" aria-label="Close chat" type="button">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>
                    </button>
                </div>
                <div class="chatbot-messages">
                    <div class="chatbot-skeleton">
                        <div class="chatbot-skeleton-line"></div>
                        <div class="chatbot-skeleton-line"></div>
                    </div>
                    <div class="chatbot-typing">
                        <span></span><span></span><span></span>
                    </div>
                </div>
                <div class="chatbot-input-area">
                    <input type="text" class="chatbot-input" placeholder="Type a message..." maxlength="500" />
                    <button class="chatbot-send" aria-label="Send message">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M120-160v-640l760 320-760 320Zm80-120 474-200-474-200v140l200 60-200 60v140Z"/></svg>
                    </button>
                </div>
            </div>
            <button class="chatbot-toggle" aria-label="Open chat">
                <img class="chatbot-icon-chat" src="${new URL('images/support_agent.svg', CHATBOT_ASSET_BASE).href}" alt="" width="28" height="28">
                <svg class="chatbot-icon-close" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>
            </button>
        `;
        document.body.appendChild(widget);

        // References
        const toggle = widget.querySelector('.chatbot-toggle');
        const chatWindow = widget.querySelector('.chatbot-window');
        const input = widget.querySelector('.chatbot-input');
        const sendBtn = widget.querySelector('.chatbot-send');
        const messages = widget.querySelector('.chatbot-messages');
        const typing = widget.querySelector('.chatbot-typing');

        const isLocalPreview = window.location.protocol === 'file:'
            || window.location.hostname === 'localhost'
            || window.location.hostname === '127.0.0.1';
        const API_BASE_URL = isLocalPreview
            ? 'http://localhost:3004'
            : 'https://dbb-node-server.vercel.app';
        const notificationSound = new Audio(
            new URL('notify.mp3', CHATBOT_ASSET_BASE).href
        );
        notificationSound.preload = 'auto';
        const conversationHistory = [];
        let isStreaming = false;

        function playNotificationSound() {
            notificationSound.currentTime = 0;
            notificationSound.play().catch(function (error) {
                console.warn('Chat notification sound could not play:', error);
            });
        }

        // Security check temporarily disabled.
        // const TURNSTILE_SITE_KEY = '0x4AAAAAACCREQrrdh14nsL1';
        // let turnstileToken = null;
        // let turnstileWidgetId = null;
        // let turnstileVerified = false;

        // function initInvisibleTurnstile() {
        //     if (typeof turnstile === 'undefined') {
        //         setTimeout(initInvisibleTurnstile, 500);
        //         return;
        //     }
        //     const container = document.createElement('div');
        //     container.id = 'chatbot-turnstile';
        //     container.style.display = 'none';
        //     document.body.appendChild(container);
        //     turnstileWidgetId = turnstile.render('#chatbot-turnstile', {
        //         sitekey: TURNSTILE_SITE_KEY,
        //         size: 'compact',
        //         callback: function(token) { turnstileToken = token; },
        //         'expired-callback': function() { turnstileToken = null; },
        //         'error-callback': function() { turnstileToken = null; }
        //     });
        // }

        // initInvisibleTurnstile();

        // async function validateTurnstileOnce() {
        //     if (turnstileVerified) return true;

        //     if (!turnstileToken) {
        //         if (typeof turnstile !== 'undefined' && turnstileWidgetId !== null) {
        //             turnstile.execute(turnstileWidgetId);
        //         }
        //         var attempts = 0;
        //         await new Promise(function(resolve) {
        //             var check = setInterval(function() {
        //                 attempts++;
        //                 if (turnstileToken || attempts > 50) {
        //                     clearInterval(check);
        //                     resolve();
        //                 }
        //             }, 100);
        //         });
        //     }

        //     if (!turnstileToken) return false;

        //     try {
        //         var res = await fetch(API_BASE_URL + '/validateTurnstile', {
        //             method: 'POST',
        //             headers: { 'Content-Type': 'application/json' },
        //             body: JSON.stringify({ token: turnstileToken })
        //         });
        //         var data = await res.json();
        //         if (data.success) {
        //             turnstileVerified = true;
        //             return true;
        //         }
        //     } catch (e) {
        //         // Validation request failed.
        //     }
        //     return false;
        // }

        function showGreeting() {
            const hour = new Date().getHours();
            const period = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
            const greeting = period + '! How can I help with your software project today?';
            appendMessage(greeting, 'bot');
            conversationHistory.push({ role: 'assistant', content: greeting });
        }

        // Toggle window
        let greetingFetched = false;
        const headerClose = widget.querySelector('.chatbot-header-close');

        function setOpen(open) {
            chatWindow.classList.toggle('visible', open);
            toggle.classList.toggle('open', open);
            document.body.classList.toggle('chatbot-open', open && window.matchMedia('(max-width: 600px)').matches);
        }

        toggle.addEventListener('click', async function () {
            const isOpen = !chatWindow.classList.contains('visible');
            setOpen(isOpen);
            if (isOpen && !greetingFetched) {
                // Security check temporarily bypassed.
                // var valid = await validateTurnstileOnce();
                var skeleton = messages.querySelector('.chatbot-skeleton');
                if (skeleton) skeleton.remove();
                greetingFetched = true;
                showGreeting();
                input.disabled = false;
                // Avoid auto-focus on mobile to prevent keyboard popping immediately
                if (!window.matchMedia('(max-width: 600px)').matches) {
                    input.focus();
                }
            }
        });

        if (headerClose) {
            headerClose.addEventListener('click', function () {
                setOpen(false);
            });
        }

        // Send message
        async function sendMessage() {
            const text = input.value.trim();
            if (!text || isStreaming) return;

            appendMessage(text, 'user');
            conversationHistory.push({ role: 'user', content: text });
            input.value = '';
            sendBtn.disabled = true;
            input.disabled = true;
            isStreaming = true;

            // Show typing indicator
            typing.classList.add('visible');
            scrollToBottom();

            try {
                const response = await fetch(API_BASE_URL + '/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ messages: conversationHistory })
                });

                if (response.status === 429) {
                    typing.classList.remove('visible');
                    appendMessage('You\'re sending messages too quickly. Please wait a moment and try again.', 'bot');
                    finishStreaming();
                    return;
                }

                if (!response.ok) {
                    typing.classList.remove('visible');
                    appendMessage('Something went wrong. Please try again or call us at (662) 932-1047.', 'bot');
                    finishStreaming();
                    return;
                }

                const reader = response.body.getReader();
                const decoder = new TextDecoder();
                let botMsg = null;
                let fullText = '';
                let buffer = '';

                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;

                    buffer += decoder.decode(value, { stream: true });
                    var lines = buffer.split('\n');
                    // Keep the last potentially incomplete line in the buffer
                    buffer = lines.pop() || '';

                    for (var i = 0; i < lines.length; i++) {
                        var line = lines[i].trim();
                        if (!line.startsWith('data: ')) continue;
                        var payload = line.slice(6);
                        if (payload === '[DONE]') continue;

                        try {
                            var parsed = JSON.parse(payload);
                            if (parsed.content) {
                                if (!botMsg) {
                                    typing.classList.remove('visible');
                                    botMsg = document.createElement('div');
                                    botMsg.className = 'chatbot-msg bot';
                                    messages.insertBefore(botMsg, typing);
                                }
                                fullText += parsed.content;
                                botMsg.textContent = fullText;
                                scrollToBottom();
                            } else if (parsed.error) {
                                typing.classList.remove('visible');
                                fullText = 'The assistant is temporarily unavailable. Please try again.';
                                botMsg = botMsg || document.createElement('div');
                                botMsg.className = 'chatbot-msg bot';
                                if (!botMsg.isConnected) messages.insertBefore(botMsg, typing);
                                botMsg.textContent = fullText;
                            }
                        } catch (e) {
                            // skip malformed chunks
                        }
                    }
                }

                // If nothing streamed, show fallback
                if (!fullText) {
                    typing.classList.remove('visible');
                    botMsg = document.createElement('div');
                    botMsg.className = 'chatbot-msg bot';
                    messages.insertBefore(botMsg, typing);
                    botMsg.textContent = 'Sorry, I didn\'t get a response. Please try again.';
                    fullText = botMsg.textContent;
                }

                conversationHistory.push({ role: 'assistant', content: fullText });
                playNotificationSound();
            } catch (err) {
                typing.classList.remove('visible');
                appendMessage('Connection error. Please check your internet and try again.', 'bot');
            }

            finishStreaming();
        }

        function finishStreaming() {
            isStreaming = false;
            input.disabled = false;
            sendBtn.disabled = !input.value.trim();
            input.focus();
        }

        function appendMessage(text, sender) {
            const msg = document.createElement('div');
            msg.className = 'chatbot-msg ' + sender;
            msg.textContent = text;
            messages.insertBefore(msg, typing);
            scrollToBottom();
        }

        function scrollToBottom() {
            messages.scrollTop = messages.scrollHeight;
        }

        sendBtn.addEventListener('click', sendMessage);

        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Enable/disable send button based on input
        input.addEventListener('input', function () {
            if (!isStreaming) sendBtn.disabled = !input.value.trim();
        });

        sendBtn.disabled = true;
        input.disabled = true;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
