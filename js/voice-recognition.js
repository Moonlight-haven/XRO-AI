document.addEventListener('DOMContentLoaded', function() {
    const voiceInputBtn = document.getElementById('voice-input-btn');
    const messageInput = document.getElementById('message-input');
    const voiceIcon = voiceInputBtn.querySelector('i');
    
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        voiceInputBtn.style.display = 'none';
        return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    
    let isListening = false;
    
    voiceInputBtn.addEventListener('click', function() {
        if (isListening) {
            stopRecognition();
        } else {
            startRecognition();
        }
    });
    
    function startRecognition() {
        try {
            recognition.start();
            isListening = true;
            voiceIcon.className = 'fas fa-circle';
            voiceInputBtn.style.color = 'var(--primary-color)';
        } catch (err) {
            console.error('Speech recognition error:', err);
        }
    }
    
    function stopRecognition() {
        recognition.stop();
        isListening = false;
        voiceIcon.className = 'fas fa-microphone';
        voiceInputBtn.style.color = '';
    }
    
    recognition.onresult = function(event) {
        const transcript = Array.from(event.results)
            .map(result => result[0])
            .map(result => result.transcript)
            .join('');
        
        // Append to existing message instead of replacing
        messageInput.value += (messageInput.value ? ' ' : '') + transcript;
        
        // Auto-resize textarea
        messageInput.style.height = 'auto';
        messageInput.style.height = (messageInput.scrollHeight) + 'px';
    };
    
    recognition.onend = function() {
        stopRecognition();
    };
    
    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        stopRecognition();
        
        // Show error message
        const errorDiv = document.createElement('div');
        errorDiv.textContent = 'Error: ' + event.error;
        errorDiv.style.position = 'fixed';
        errorDiv.style.bottom = '20px';
        errorDiv.style.left = '50%';
        errorDiv.style.transform = 'translateX(-50%)';
        errorDiv.style.padding = '10px 16px';
        errorDiv.style.background = '#ef4444';
        errorDiv.style.color = 'white';
        errorDiv.style.borderRadius = '6px';
        errorDiv.style.zIndex = '1000';
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            document.body.removeChild(errorDiv);
        }, 3000);
    };
});