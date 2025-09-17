document.addEventListener('DOMContentLoaded', function() {
    // File upload functionality
    const fileInput = document.getElementById('file-input');
    const fileUploadBtn = document.getElementById('file-upload-btn');
    
    fileUploadBtn.addEventListener('click', function() {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            const fileName = file.name;
            const fileSize = formatFileSize(file.size);
            const fileType = file.type.split('/')[0]; // image, application, etc.
            
            // Display file info in chat
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message message-user';
            
            const avatarDiv = document.createElement('div');
            avatarDiv.className = 'avatar avatar-user';
            avatarDiv.innerHTML = '<i class="fas fa-user"></i>';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            
            const fileDiv = document.createElement('div');
            fileDiv.className = 'file-message';
            
            if (fileType === 'image') {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.alt = fileName;
                    img.style.maxWidth = '100%';
                    img.style.borderRadius = '8px';
                    fileDiv.appendChild(img);
                };
                reader.readAsDataURL(file);
            } else {
                fileDiv.innerHTML = `
                    <div class="file-icon">
                        <i class="fas fa-file"></i>
                    </div>
                    <div class="file-info">
                        <div class="file-name">${fileName}</div>
                        <div class="file-size">${fileSize}</div>
                    </div>
                `;
            }
            
            contentDiv.appendChild(fileDiv);
            messageDiv.appendChild(avatarDiv);
            messageDiv.appendChild(contentDiv);
            
            const messagesContainer = document.querySelector('.messages');
            messagesContainer.appendChild(messageDiv);
            
            // Scroll to bottom
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            // Save to chat history
            saveFileToHistory(fileName, fileSize, fileType);
            
            // Clear file input
            this.value = '';
        }
    });
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    function saveFileToHistory(fileName, fileSize, fileType) {
        let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
        chatHistory.push({
            role: 'user',
            content: `Shared a file: ${fileName}`,
            file: {
                name: fileName,
                size: fileSize,
                type: fileType
            }
        });
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }
    
    // Load projects from localStorage
    function loadProjects() {
        const projects = JSON.parse(localStorage.getItem('projects')) || [];
        const projectsList = document.getElementById('projects-list');
        
        if (projectsList) {
            projectsList.innerHTML = '';
            
            if (projects.length === 0) {
                projectsList.innerHTML = '<p class="no-projects">No projects yet. Create your first project!</p>';
                return;
            }
            
            projects.forEach(project => {
                const projectItem = document.createElement('div');
                projectItem.className = 'project-item';
                projectItem.innerHTML = `
                    <h3>${project.name}</h3>
                    <p>${project.description || 'No description'}</p>
                    <div class="project-meta">
                        <span>${project.collaborators.length} collaborators</span>
                    </div>
                `;
                
                projectsList.appendChild(projectItem);
            });
        }
    }
    
    // Initialize projects
    loadProjects();
});