document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chatForm');
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatArea = document.getElementById('chatArea');
    const typingIndicator = document.getElementById('typingIndicator');

    // Auto-resize textarea
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        
        // Enable/disable send button
        if (this.value.trim().length > 0) {
            sendBtn.removeAttribute('disabled');
        } else {
            sendBtn.setAttribute('disabled', 'true');
        }
    });

    // Handle Enter key (Shift+Enter for new line, Enter to send)
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (this.value.trim().length > 0) {
                chatForm.dispatchEvent(new Event('submit'));
            }
        }
    });

    // Form submit handler
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const message = messageInput.value.trim();
        if (!message) return;

        // Reset input
        messageInput.value = '';
        messageInput.style.height = 'auto';
        sendBtn.setAttribute('disabled', 'true');

        // Add user message
        addUserMessage(message);

        // Simulate AI thinking and responding
        simulateAIResponse(message);
    });

    function addUserMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        
        messageDiv.innerHTML = `
            <div class="message-content">${escapeHTML(text)}</div>
            <div class="message-time">방금 전</div>
        `;
        
        chatArea.appendChild(messageDiv);
        scrollToBottom();
    }

    function addBotMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message';
        
        messageDiv.innerHTML = `
            <div class="message-content">${escapeHTML(text)}</div>
            <div class="message-time">방금 전</div>
        `;
        
        chatArea.appendChild(messageDiv);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    function simulateAIResponse(userMessage) {
        // Show typing indicator
        typingIndicator.style.display = 'flex';
        scrollToBottom();

        // Simulate network delay (1s to 2.5s)
        const delay = Math.floor(Math.random() * 1500) + 1000;

        setTimeout(() => {
            // Hide typing indicator
            typingIndicator.style.display = 'none';

            // Generate mock response based on keyword matching
            const response = generateMockResponse(userMessage.toLowerCase());
            addBotMessage(response);
        }, delay);
    }

    function generateMockResponse(message) {
        if (message.includes('안녕')) {
            return '안녕하세요! 오늘 어떤 업무를 도와드릴까요?';
        } else if (message.includes('일정') || message.includes('회의')) {
            return '현재 예정된 일정은 다음과 같습니다.\n\n- 오후 2:00: 주간 마케팅 회의\n- 오후 4:30: 클라이언트 미팅\n\n새로운 일정을 추가하시겠습니까?';
        } else if (message.includes('보고서') || message.includes('자료')) {
            return '요청하신 분기별 실적 보고서 데이터를 취합 중입니다. 완성되는 대로 이메일로 발송해 드릴까요?';
        } else if (message.includes('날씨')) {
            return '현재 업무 지역의 날씨는 맑으며, 기온은 22도입니다. 외근 나가시기 좋은 날씨입니다.';
        } else if (message.includes('메일') || message.includes('이메일')) {
            return '읽지 않은 중요 이메일이 3건 있습니다. 확인하시겠습니까?';
        } else if (message.includes('고마워') || message.includes('감사')) {
            return '별 말씀을요! 더 필요하신 사항이 있다면 언제든 말씀해 주세요.';
        } else {
            const genericResponses = [
                '말씀하신 내용을 확인했습니다. 관련 부서에 확인 후 다시 안내해 드릴까요?',
                '제가 처리할 수 있도록 상세한 내용을 조금 더 설명해 주시겠어요?',
                '알겠습니다. 해당 건은 제 업무 목록에 우선순위로 등록해 두겠습니다.',
                '네, 파악했습니다. 추가적인 지시사항이 있으시면 말씀해 주십시오.'
            ];
            return genericResponses[Math.floor(Math.random() * genericResponses.length)];
        }
    }

    // Helper to prevent XSS
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag])
        );
    }
});
