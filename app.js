document.addEventListener('DOMContentLoaded', () => {
    // 身體部位資料
    const partsData = {
        'head': {
            title: '腦部與五官檢查',
            risk: '中度偏低 (35%)',
            color: '#4facfe',
            items: [
                '腦部 MRI / CT 掃描 (中風與腫瘤風險)',
                '頸動脈超音波 (血管硬化評估)',
                '視力與眼底檢查',
                '聽力測試'
            ],
            advice: '建議長期壓力大或有家族中風病史者定期追蹤。'
        },
        'torso': {
            title: '胸腹部核心檢查',
            risk: '高度關注 (65%)',
            color: '#ff4d4d',
            items: [
                'LDCT 低劑量肺部電腦斷層',
                '心臟超音波與靜止心電圖',
                '全腹部超音波 (肝、膽、脾、腎、胰)',
                '腸胃鏡檢查 (無痛胃鏡、大腸鏡)'
            ],
            advice: '這是健康檢查的核心，涵蓋多數國人好發癌症的篩檢。'
        },
        'arm-l': {
            title: '上肢與周邊血管',
            risk: '低風險 (15%)',
            color: '#00f2fe',
            items: [
                '骨質密度檢測 (DEXA)',
                '關節超音波',
                '周邊動脈硬化檢測 (ABI)'
            ],
            advice: '適合長期勞損或有關節不適症狀者。'
        },
        'arm-r': {
            title: '上肢與周邊血管',
            risk: '低風險 (15%)',
            color: '#00f2fe',
            items: [
                '骨質密度檢測 (DEXA)',
                '關節超音波',
                '周邊動脈硬化檢測 (ABI)'
            ],
            advice: '適合長期勞損或有關節不適症狀者。'
        },
        'leg-l': {
            title: '下肢與骨骼肌肉',
            risk: '輕微偏差 (25%)',
            color: '#f9d423',
            items: [
                '下肢靜脈曲張評估',
                '骨鬆風險分析',
                '肌少症檢測'
            ],
            advice: '年長者或久坐久站族群需特別注意。'
        },
        'leg-r': {
            title: '下肢與骨骼肌肉',
            risk: '輕微偏差 (25%)',
            color: '#f9d423',
            items: [
                '下肢靜脈曲張評估',
                '骨鬆風險分析',
                '肌少症檢測'
            ],
            advice: '年長者或久坐久站族群需特別注意。'
        }
    };

    const bodyParts = document.querySelectorAll('.body-part');
    const infoCard = document.getElementById('part-info');
    const infoDetails = infoCard.querySelector('.info-details');

    // Canvas 粒子系統
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function initCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        particles = [];
        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 242, 254, ${p.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', initCanvas);
    initCanvas();
    animateParticles();

    // 更新資訊卡片函數
    function updateInfo(partId) {
        const data = partsData[partId];
        if (!data) return;

        bodyParts.forEach(p => p.classList.remove('active'));
        const activePart = document.querySelector(`.body-part[data-part="${partId}"]`);
        if (activePart) activePart.classList.add('active');

        // 更新文字內容與風險標籤
        infoCard.querySelector('h3').innerHTML = `${data.title} <span style="font-size:0.8rem; padding:4px 10px; border-radius:20px; background:${data.color}; color:#000; margin-left:10px;">風險：${data.risk}</span>`;
        infoCard.querySelector('p').textContent = data.advice;

        infoDetails.innerHTML = data.items.map(item => `
            <div class="info-item animate-up">
                ${item}
            </div>
        `).join('');
    }

    // 加入點擊事件
    bodyParts.forEach(part => {
        part.addEventListener('click', () => {
            const partId = part.getAttribute('data-part');
            updateInfo(partId);
            
            // AI Chat 聯動
            const data = partsData[partId];
            if (data) {
                addMessage(`bot`, `偵測到您對「${data.title}」感興趣。該部位目前的風險評估為 ${data.risk}。您是否有感到任何不適？`);
            }
        });
    });

    // --- AI Chat Logic ---
    const chatToggle = document.getElementById('chat-toggle');
    const aiChat = document.getElementById('ai-chat');
    const chatBody = document.getElementById('chat-body');
    const chatInput = aiChat.querySelector('input');
    const sendBtn = document.getElementById('send-msg');
    const closeBtn = document.getElementById('close-chat');

    if (chatToggle) {
        chatToggle.addEventListener('click', () => aiChat.classList.toggle('open'));
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', () => aiChat.classList.remove('open'));
    }

    function addMessage(role, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${role} animate-up`;
        msgDiv.textContent = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', () => {
            const text = chatInput.value.trim();
            if (!text) return;
            addMessage('user', text);
            chatInput.value = '';
            
            setTimeout(() => {
                addMessage('bot', '收到您的資訊。系統正在分析中... 建議您預約「核心進階方案」以獲得更深入的診斷。');
            }, 1000);
        });
    }

    // --- Health Charts Logic ---
    function setupCharts() {
        const hrCanvas = document.getElementById('heart-rate-chart');
        const bpCanvas = document.getElementById('bp-chart');
        if (!hrCanvas || !bpCanvas) return;

        const hrCtx = hrCanvas.getContext('2d');
        const bpCtx = bpCanvas.getContext('2d');
        let offset = 0;

        function drawWave(ctx, color, speed, amplitude) {
            const w = ctx.canvas.width;
            const h = ctx.canvas.height;
            ctx.clearRect(0, 0, w, h);
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            
            for (let x = 0; x < w; x++) {
                const y = h / 2 + Math.sin(x * speed + offset) * amplitude;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        function animateCharts() {
            offset += 0.1;
            drawWave(hrCtx, '#00f2fe', 0.05, 20);
            drawWave(bpCtx, '#4facfe', 0.03, 15);
            requestAnimationFrame(animateCharts);
        }
        animateCharts();
    }

    setupCharts();
    // 預設選中頭部
    updateInfo('head');

    // 簡單的捲動顯示動畫 (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.glass-card, .section-title, .hero-content').forEach(el => {
        observer.observe(el);
    });
});
