// quiz.js - Handle Quiz Logic

const questions = [
    {
        type: "Remembering (ความจำ)",
        question: "1. ข้อใดคือความหมายของ 'ปัญหา' ในทางวิทยาการคำนวณ?",
        options: [
            "ก. สิ่งที่ทำให้เรามีความสุข",
            "ข. ข้อสงสัย หรือสถานการณ์ที่ต้องการคำตอบหรือวิธีแก้ไข",
            "ค. การเล่นเกมคอมพิวเตอร์",
            "ง. การวาดรูปด้วยโปรแกรม Paint"
        ],
        answer: 1 // index of correct option
    },
    {
        type: "Understanding (ความเข้าใจ)",
        question: "2. การแก้ปัญหาอย่างเป็นขั้นตอน มีประโยชน์อย่างไรมากที่สุด?",
        options: [
            "ก. ทำให้ปัญหาเพิ่มมากขึ้น",
            "ข. ช่วยให้ทำงานได้ช้าลง",
            "ค. ช่วยให้แก้ปัญหาได้รวดเร็วและมีประสิทธิภาพ ไม่สับสน",
            "ง. ทำให้ไม่ต้องใช้ความคิด"
        ],
        answer: 2
    },
    {
        type: "Applying (การนำไปใช้)",
        question: "3. ถ้านักเรียนทำดินสอหาย นักเรียนควรเริ่มต้นแก้ปัญหาด้วยขั้นตอนใดเป็นอันดับแรก?",
        options: [
            "ก. ไปซื้อดินสอแท่งใหม่ทันที",
            "ข. ร้องไห้ให้ครูช่วยหา",
            "ค. วิเคราะห์ปัญหาว่าทำหายที่ไหน เมื่อไหร่",
            "ง. ขโมยดินสอเพื่อนมาใช้"
        ],
        answer: 2
    },
    {
        type: "Analyzing (การวิเคราะห์)",
        question: "4. จากเงื่อนไข 'ถ้าฝนตก แล้วฉันจะกางร่ม' ข้อสรุปใดถูกต้องตามหลักเหตุผลเชิงตรรกะ?",
        options: [
            "ก. ถ้าฉันกางร่ม แปลว่าฝนต้องตกเสมอ",
            "ข. ถ้าฝนตก แปลว่าฉันจะกางร่ม",
            "ค. ถ้าฝนไม่ตก ฉันก็จะกางร่มอยู่ดี",
            "ง. ร่มจะทำให้ฝนหยุดตก"
        ],
        answer: 1
    },
    {
        type: "Evaluating (การประเมินค่า)",
        question: "5. อัลกอริทึมที่ดีควรมีลักษณะอย่างไร?",
        options: [
            "ก. มีขั้นตอนที่ซับซ้อนมากที่สุด",
            "ข. อธิบายด้วยภาษาที่เข้าใจยาก",
            "ค. มีขั้นตอนชัดเจน ทำตามแล้วได้ผลลัพธ์ที่ถูกต้องเสมอ",
            "ง. ไม่ต้องมีจุดเริ่มต้นและจุดสิ้นสุด"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = new Array(questions.length).fill(null);

function startQuiz() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';
    renderQuestion();
}

function renderQuestion() {
    const qContainer = document.getElementById('questions-container');
    const qData = questions[currentQuestion];
    
    document.getElementById('question-type').innerText = `ทักษะ: ${qData.type}`;
    document.getElementById('quiz-progress').innerText = `ข้อ ${currentQuestion + 1} / ${questions.length}`;
    
    let optionsHtml = '';
    qData.options.forEach((opt, index) => {
        const isSelected = userAnswers[currentQuestion] === index ? 'selected' : '';
        optionsHtml += `<button class="option-btn ${isSelected}" onclick="selectOption(${index})">${opt}</button>`;
    });

    qContainer.innerHTML = `
        <div class="question-card active">
            <h2 style="margin-bottom: 1.5rem;">${qData.question}</h2>
            <div class="options-grid">
                ${optionsHtml}
            </div>
        </div>
    `;

    // Update button states
    document.getElementById('btn-prev').disabled = currentQuestion === 0;
    
    if (currentQuestion === questions.length - 1) {
        document.getElementById('btn-next').innerText = 'ส่งคำตอบ';
        document.getElementById('btn-next').classList.replace('btn-primary', 'btn-accent');
    } else {
        document.getElementById('btn-next').innerText = 'ถัดไป';
        document.getElementById('btn-next').classList.replace('btn-accent', 'btn-primary');
    }
}

function selectOption(index) {
    userAnswers[currentQuestion] = index;
    renderQuestion(); // Re-render to show selected option
}

function nextQuestion() {
    if (userAnswers[currentQuestion] === null) {
        alert("กรุณาเลือกคำตอบก่อนไปข้อถัดไปครับ");
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        finishQuiz();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

function finishQuiz() {
    // Calculate Score
    score = 0;
    userAnswers.forEach((ans, index) => {
        if (ans === questions[index].answer) {
            score++;
        }
    });

    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    
    const scoreDisplay = document.getElementById('final-score');
    const feedback = document.getElementById('result-feedback');
    
    scoreDisplay.innerText = score;
    
    if (score === questions.length) {
        feedback.innerText = "ยอดเยี่ยมมาก! คุณได้คะแนนเต็ม!";
        feedback.style.color = "var(--success)";
        addXP(100); // Perfect score bonus
    } else if (score >= questions.length / 2) {
        feedback.innerText = "เก่งมาก! ผ่านเกณฑ์แล้ว";
        feedback.style.color = "var(--primary)";
        addXP(50);
    } else {
        feedback.innerText = "ไม่เป็นไร ลองกลับไปทบทวนบทเรียนดูใหม่นะ";
        feedback.style.color = "var(--accent)";
        addXP(20);
    }
}
