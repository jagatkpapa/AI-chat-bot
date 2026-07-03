const messagesContainer = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Add a message to the chat UI
function appendMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    
    // Auto-scroll to the bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Handle sending the message to the server
async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // Show user message in UI
    appendMessage(text, 'user');
    userInput.value = '';

    // Show a temporary loading state
    const loadingId = Date.now();
    const loadingDiv = document.createElement('div');
    loadingDiv.classList.add('message', 'bot');
    loadingDiv.id = `loading-${loadingId}`;
    loadingDiv.textContent = 'Thinking...';
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: text })
        });

        const data = await response.json();
        
        // Remove loading state and append bot response
        document.getElementById(`loading-${loadingId}`).remove();
        
        if (data.reply) {
            appendMessage(data.reply, 'bot');
        } else {
            appendMessage("Error: Could not get a response.", 'bot');
        }
    } catch (error) {
        document.getElementById(`loading-${loadingId}`).remove();
        appendMessage("Connection error. Please ensure the server is running.", 'bot');
        console.error(error);
    }
}

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});