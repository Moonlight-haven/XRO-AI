document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-message-btn');
    const messagesContainer = document.querySelector('.messages');
    const welcomeMessage = document.querySelector('.welcome-message');
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const newChatBtn = document.querySelector('.new-chat-btn');
    const suggestions = document.querySelectorAll('.suggestion');

    // Initialize the chat
    function initChat() {
        // Load chat history from localStorage if available
        const chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
        
        if (chatHistory.length > 0) {
            welcomeMessage.style.display = 'none';
            renderChatHistory(chatHistory);
        }
    }

    // Render chat history
    function renderChatHistory(history) {
        messagesContainer.innerHTML = '';
        
        history.forEach(message => {
            const messageElement = createMessageElement(message.role, message.content);
            messagesContainer.appendChild(messageElement);
        });
        
        scrollToBottom();
    }

    // Create message element
    function createMessageElement(role, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${role}`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = `avatar avatar-${role}`;
        avatarDiv.innerHTML = role === 'ai' ? 
            '<i class="fas fa-robot"></i>' : 
            '<i class="fas fa-user"></i>';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        const paragraph = document.createElement('p');
        paragraph.textContent = content;
        
        contentDiv.appendChild(paragraph);
        
        // Add action buttons for AI messages
        if (role === 'ai') {
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'message-actions';
            
            const copyBtn = document.createElement('button');
            copyBtn.className = 'message-action-btn';
            copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
            copyBtn.addEventListener('click', () => copyToClipboard(content));
            
            const likeBtn = document.createElement('button');
            likeBtn.className = 'message-action-btn';
            likeBtn.innerHTML = '<i class="fas fa-thumbs-up"></i> Like';
            likeBtn.addEventListener('click', (e) => likeMessage(e));
            
            actionsDiv.appendChild(copyBtn);
            actionsDiv.appendChild(likeBtn);
            contentDiv.appendChild(actionsDiv);
        }
        
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        
        return messageDiv;
    }

    // Send message function
    function sendMessage() {
        const message = messageInput.value.trim();
        if (!message) return;
        
        // Hide welcome message if it's the first message
        if (welcomeMessage.style.display !== 'none') {
            welcomeMessage.style.display = 'none';
        }
        
        // Add user message
        const userMessageElement = createMessageElement('user', message);
        messagesContainer.appendChild(userMessageElement);
        
        // Clear input
        messageInput.value = '';
        messageInput.style.height = 'auto';
        
        // Scroll to bottom
        scrollToBottom();
        
        // Simulate AI response (in a real app, this would be an API call)
        setTimeout(() => {
            const aiResponse = generateAIResponse(message);
            const aiMessageElement = createMessageElement('ai', aiResponse);
            messagesContainer.appendChild(aiMessageElement);
            
            // Save to chat history
            saveToHistory([
                { role: 'user', content: message },
                { role: 'ai', content: aiResponse }
            ]);
            
            scrollToBottom();
        }, 1000);
    }

    // Generate AI response (simulated)
    function generateAIResponse(message) {
        const responses = [
            "I understand you're asking about " + message + ". That's an interesting topic!",
            "Thanks for your message: \"" + message + "\". I'd be happy to help with that.",
            "I've processed your query about " + message + ". Here's what I can tell you...",
            "Based on your question, I think you're looking for information about " + message + ".",
            "That's a great question! Regarding " + message + ", here's what I know..."
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Save messages to history
    function saveToHistory(messages) {
        let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
        chatHistory = [...chatHistory, ...messages];
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }

    // Copy to clipboard
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            // Show copied feedback
            const toast = document.createElement('div');
            toast.textContent = 'Copied to clipboard!';
            toast.style.position = 'fixed';
            toast.style.bottom = '20px';
            toast.style.right = '20px';
            toast.style.padding = '10px 16px';
            toast.style.background = 'var(--primary-color)';
            toast.style.color = 'white';
            toast.style.borderRadius = '6px';
            toast.style.zIndex = '1000';
            
            document.body.appendChild(toast);
            
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 2000);
        });
    }

    // Like message
    function likeMessage(e) {
        const button = e.currentTarget;
        button.innerHTML = '<i class="fas fa-check"></i> Liked';
        button.style.color = 'var(--primary-color)';
        button.disabled = true;
    }

    // Scroll to bottom of messages
    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Auto-resize textarea
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });

    // Send message on button click
    sendButton.addEventListener('click', sendMessage);

    // Send message on Enter key (but allow Shift+Enter for new line)
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Toggle sidebar on mobile
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('open');
    });

    // New chat button
    newChatBtn.addEventListener('click', function() {
        if (confirm('Start a new chat? Your current chat will be cleared.')) {
            localStorage.removeItem('chatHistory');
            messagesContainer.innerHTML = '';
            welcomeMessage.style.display = 'flex';
        }
    });

    // Suggestion clicks
    suggestions.forEach(suggestion => {
        suggestion.addEventListener('click', function() {
            messageInput.value = this.textContent;
            sendMessage();
        });
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });

    // Initialize the chat
    initChat();
});