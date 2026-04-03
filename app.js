document.addEventListener('DOMContentLoaded', () => {
    // 身體部位資料
    const partsData = {
        'head': {
            title: '腦部與五官檢查',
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
            items: [
                '骨質密度檢測 (DEXA)',
                '關節超音波',
                '周邊動脈硬化檢測 (ABI)'
            ],
            advice: '適合長期勞損或有關節不適症狀者。'
        },
        'arm-r': {
            title: '上肢與周邊血管',
            items: [
                '骨質密度檢測 (DEXA)',
                '關節超音波',
                '周邊動脈硬化檢測 (ABI)'
            ],
            advice: '適合長期勞損或有關節不適症狀者。'
        },
        'leg-l': {
            title: '下肢與骨骼肌肉',
            items: [
                '下肢靜脈曲張評估',
                '骨鬆風險分析',
                '肌少症檢測'
            ],
            advice: '年長者或久坐久站族群需特別注意。'
        },
        'leg-r': {
            title: '下肢與骨骼肌肉',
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

    // 更新資訊卡片函數
    function updateInfo(partId) {
        const data = partsData[partId];
        if (!data) return;

        // 移除所有 active 標籤
        bodyParts.forEach(p => p.classList.remove('active'));
        
        // 加入 active 標籤到當前部位
        const activePart = document.querySelector(`.body-part[data-part="${partId}"]`);
        if (activePart) activePart.classList.add('active');

        // 更新文字內容
        infoCard.querySelector('h3').textContent = data.title;
        infoCard.querySelector('p').textContent = data.advice;

        // 更新清單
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
        });
    });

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
