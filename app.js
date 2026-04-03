document.addEventListener('DOMContentLoaded', () => {
    // 身體部位資料 (V3: 導入可解釋性 AI 數據)
    const partsData = {
        'head': { 
            title: '腦部與五官',
            risk: '低度風險', 
            color: 'var(--success)', 
            details: '腦部與五官掃描未見異常。',
            confidence: 98,
            rationale: '基於 MRI 影像對比與靜止心率穩定性分析。',
            pathway: '建議每半年進行一次例行性視力與聽力追蹤。'
        },
        'torso': { 
            title: '胸腹部核心',
            risk: '中度風險', 
            color: 'var(--warning)', 
            details: '發現輕微脂肪肝異常信號，建議調整飲食。',
            confidence: 85,
            rationale: '超音波影像顯示肝臟回聲增強，結合 BMI 指數偏高。',
            pathway: '建議安排肝功能抽血檢查，並增加每週 150 分鐘有氧運動。'
        },
        'arm-l': { 
            title: '左上肢',
            risk: '低度風險', 
            color: 'var(--success)', 
            details: '骨骼密度與關節活動度正常。',
            confidence: 96,
            rationale: '雙能量 X 光吸收儀 (DXA) 數據顯示 Z 值在正常範圍。',
            pathway: '維持日常鈣質攝取即可。'
        },
        'arm-r': { 
            title: '右上肢',
            risk: '低度風險', 
            color: 'var(--success)', 
            details: '肌肉對稱性良好。',
            confidence: 94,
            rationale: '肌電圖 (EMG) 靜態測試未發現神經受壓跡象。',
            pathway: '適合進行重量訓練。'
        },
        'leg-l': { 
            title: '左下肢',
            risk: '高度風險', 
            color: 'var(--danger)', 
            details: '靜脈曲張初期徵兆，建議避免久站。',
            confidence: 92,
            rationale: '都卜勒超音波偵測到下肢靜脈瓣膜返流速度異常。',
            pathway: '立即安排門診專科諮詢，並考慮著用醫療級彈性襪。'
        },
        'leg-r': { 
            title: '右下肢',
            risk: '中度風險', 
            color: 'var(--warning)', 
            details: '膝關節輕微磨損，應注意運動保護。',
            confidence: 88,
            rationale: '步態分析顯示右膝承重應力分佈不均。',
            pathway: '建議搭配物理治療指導，強化股四頭肌支撐。'
        }
    };

    const bodyParts = document.querySelectorAll('.body-part');
    const infoCard = document.getElementById('part-info');

    // Canvas 粒子系統
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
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
            if (!ctx) return;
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
    }

    // 更新資訊卡片函數 (V3: 深度診斷範本)
    function updateInfo(partId) {
        const data = partsData[partId];
        if (!data) return;

        bodyParts.forEach(p => p.classList.remove('active'));
        const activePart = document.querySelector(`.body-part[data-part="${partId}"]`);
        if (activePart) activePart.classList.add('active');

        // 動畫連動
        infoCard.classList.remove('active-in');
        void infoCard.offsetWidth; // Trigger reflow
        infoCard.classList.add('active-in');

        infoCard.innerHTML = `
            <div class="info-header animate-up">
                <h3>${data.title} 掃描報告</h3>
                <span class="badge" style="background: ${data.color}">${data.risk}</span>
            </div>
            <div class="info-body">
                <p class="main-details animate-up">${data.details}</p>
                <div class="xai-metrics animate-up" style="animation-delay: 0.1s">
                    <div class="confidence">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                            <span>AI 診斷信心指數</span>
                            <span class="score">${data.confidence}%</span>
                        </div>
                        <div class="progress-bar"><div class="progress" style="width: ${data.confidence}%"></div></div>
                    </div>
                    <p class="rationale"><strong>診斷依據：</strong>${data.rationale}</p>
                </div>
                <div class="pathway animate-up" style="animation-delay: 0.2s">
                    <p><strong>建議改善路徑：</strong>${data.pathway}</p>
                </div>
            </div>
        `;
    }

    // 加入點擊事件
    bodyParts.forEach(part => {
        part.addEventListener('click', () => {
            const partId = part.getAttribute('data-part');
            updateInfo(partId);
            
            // AI Chat 聯動
            const data = partsData[partId];
            if (data) {
                addMessage(`bot`, `偵測到您對「${data.title}」感興趣。AI 信心指數為 ${data.confidence}%，診斷結果為 ${data.risk}。${data.details}`);
            }
        });
    });

    // --- AI Chat Logic ---
    const chatToggle = document.getElementById('chat-toggle');
    const aiChat = document.getElementById('ai-chat');
    const chatBody = document.getElementById('chat-body');
    const chatInput = aiChat ? aiChat.querySelector('input') : null;
    const sendBtn = document.getElementById('send-msg');
    const closeBtn = document.getElementById('close-chat');

    function addMessage(role, text) {
        if (!chatBody) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${role} animate-up`;
        msgDiv.textContent = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    if (chatToggle) {
        chatToggle.addEventListener('click', () => aiChat.classList.toggle('open'));
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', () => aiChat.classList.remove('open'));
    }

    if (sendBtn && chatInput) {
        sendBtn.addEventListener('click', () => {
            const text = chatInput.value.trim();
            if (!text) return;
            addMessage('user', text);
            chatInput.value = '';
            
            setTimeout(() => {
                addMessage('bot', '收到您的資訊。系統正在進行深度分析... 建議您參考掃描報告中的「建議改善路徑」。');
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
            if (hrCtx) drawWave(hrCtx, '#00f2fe', 0.05, 20);
            if (bpCtx) drawWave(bpCtx, '#4facfe', 0.03, 15);
            requestAnimationFrame(animateCharts);
        }
        animateCharts();
    }

    setupCharts();
    // 預設選中頭部
    updateInfo('head');

    // 捲動動畫
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.glass-card, .section-title, .hero-content').forEach(el => observer.observe(el));
});
