document.addEventListener('DOMContentLoaded', function () {
    const espresso = document.getElementById('espresso');
    const coffeeAnimation = document.getElementById('coffeeAnimation');
    const chatModal = document.getElementById('chatModal');
    const closeChat = document.getElementById('closeChat');
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const boombox = document.getElementById('boombox');
    const audio = document.getElementById('backgroundMusic');

    // 预设对话
    const conversation = [
        { sender: 'barista', text: '欢迎来到咖啡店！您想喝点什么？' },
        { sender: 'user', text: '我想来一杯拿铁。' },
        { sender: 'barista', text: '好的，一杯拿铁马上就好。请稍等。' },
        { sender: 'barista', text: '您的拿铁准备好了！请享用。' }
    ];

    let messageIndex = 0;

    // 显示消息
    function showMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // 模拟对话
    function playConversation() {
        if (messageIndex < conversation.length) {
            const msg = conversation[messageIndex];
            setTimeout(() => {
                showMessage(msg.sender, msg.text);
                messageIndex++;
                playConversation();
            }, 1500);
        }
    }

    espresso.addEventListener('click', function () {
        // 显示动画
        coffeeAnimation.style.display = 'block';

        // 动画播放3秒后隐藏，并显示聊天框
        setTimeout(function () {
            coffeeAnimation.style.display = 'none';
            chatModal.style.display = 'flex';
            messageIndex = 0;
            chatMessages.innerHTML = '';
            playConversation();
        }, 3000);
    });

    // 关闭聊天框
    closeChat.addEventListener('click', function () {
        chatModal.style.display = 'none';
    });

    // 发送消息
    sendBtn.addEventListener('click', function () {
        const text = userInput.value.trim();
        if (text) {
            showMessage('user', text);
            userInput.value = '';

            // 模拟回复
            setTimeout(() => {
                showMessage('barista', '谢谢您的反馈！');
            }, 1000);
        }
    });

    // 回车发送
    userInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });

    // 点击boombox播放/暂停音乐
    boombox.addEventListener('click', function () {
        if (audio.paused) {
            audio.play().catch(function (error) {
                console.log('音频播放失败:', error);
                alert('音频无法播放。请检查音频文件或浏览器设置。');
            });
        } else {
            audio.pause();
        }
    });
});