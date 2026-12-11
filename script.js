var SUBJECT_MAP = window.SUBJECT_MAP || {
    'LS_DL': {
        name: 'Lịch sử & Địa lí',
        CKI: () => {
            if (typeof BANK_LSDL_CKI !== 'undefined' && Array.isArray(BANK_LSDL_CKI)) return BANK_LSDL_CKI;
            if (typeof questionBank_LS_DL_CKI !== 'undefined' && Array.isArray(questionBank_LS_DL_CKI)) return questionBank_LS_DL_CKI;
            if (typeof questionBank_LSDL_CKI !== 'undefined' && Array.isArray(questionBank_LSDL_CKI)) return questionBank_LSDL_CKI;
            if (typeof questionBank_LS_DL !== 'undefined' && Array.isArray(questionBank_LS_DL)) return questionBank_LS_DL;
            return [];
        },
        CK2: () => {
            if (typeof BANK_LSDL_CK2 !== 'undefined' && Array.isArray(BANK_LSDL_CK2)) return BANK_LSDL_CK2;
            if (typeof questionBank_LS_DL_CK2 !== 'undefined' && Array.isArray(questionBank_LS_DL_CK2)) return questionBank_LS_DL_CK2;
            if (typeof questionBank_LSDL_CK2 !== 'undefined' && Array.isArray(questionBank_LSDL_CK2)) return questionBank_LSDL_CK2;
            return [];
        }
    },
    'KH': {
        name: 'Khoa học',
        CKI: () => {
            if (typeof BANK_KH_CKI !== 'undefined' && Array.isArray(BANK_KH_CKI)) return BANK_KH_CKI;
            if (typeof questionBank_KH_CKI !== 'undefined' && Array.isArray(questionBank_KH_CKI)) return questionBank_KH_CKI;
            if (typeof questionBank_KH !== 'undefined' && Array.isArray(questionBank_KH)) return questionBank_KH;
            return [];
        },
        CK2: () => {
            if (typeof BANK_KH_CK2 !== 'undefined' && Array.isArray(BANK_KH_CK2)) return BANK_KH_CK2;
            if (typeof questionBank_KH_CK2 !== 'undefined' && Array.isArray(questionBank_KH_CK2)) return questionBank_KH_CK2;
            return [];
        }
    },
    'CN': {
        name: 'Công nghệ',
        CKI: () => {
            if (typeof BANK_CN_CKI !== 'undefined' && Array.isArray(BANK_CN_CKI)) return BANK_CN_CKI;
            if (typeof questionBank_CN_CKI !== 'undefined' && Array.isArray(questionBank_CN_CKI)) return questionBank_CN_CKI;
            if (typeof questionBank_CN !== 'undefined' && Array.isArray(questionBank_CN)) return questionBank_CN;
            return [];
        },
        CK2: () => {
            if (typeof BANK_CN_CK2 !== 'undefined' && Array.isArray(BANK_CN_CK2)) return BANK_CN_CK2;
            if (typeof questionBank_CN_CK2 !== 'undefined' && Array.isArray(questionBank_CN_CK2)) return questionBank_CN_CK2;
            return [];
        }
    }
};
window.SUBJECT_MAP = SUBJECT_MAP;

var app = window.app || {
    user: {},
    sub: '',
    period: '',
    questions: [],
    currIdx: 0,
    answers: {},
    isDone: false,
    timer: null
};
window.app = app;

function stripHtml(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || '').trim();
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Tạo 5 đề (mỗi đề 10 câu), không trùng trong cùng 1 đề, mỗi câu xuất hiện >= 2 lần qua 5 đề
function buildFiveExams(bank) {
    const totalExams = 5;
    const questionsPerExam = 10;
    const n = bank.length;

    const repeatCount = Math.max(2, Math.ceil((totalExams * questionsPerExam) / n));
    const pool = [];
    for (let r = 0; r < repeatCount; r++) {
        const roundItems = shuffleArray(bank);
        for (let i = 0; i < roundItems.length; i++) {
            pool.push(roundItems[i]);
        }
    }

    let cursor = 0;
    const exams = [];

    for (let e = 0; e < totalExams; e++) {
        const picked = [];
        const seenInThisExam = new Set();
        let safety = 0;

        while (picked.length < questionsPerExam && safety < pool.length * 3) {
            const q = pool[cursor % pool.length];
            cursor++;
            safety++;

            const key = q.id || q.text;
            if (!seenInThisExam.has(key) || n < questionsPerExam) {
                seenInThisExam.add(key);
                picked.push(q);
            }
        }

        while (picked.length < questionsPerExam) {
            const q = bank[picked.length % n];
            picked.push(q);
        }

        const prepared = picked.map(q => {
            if (q.type === 'C1' && Array.isArray(q.options)) {
                return {
                    ...q,
                    shuffledOptions: shuffleArray(q.options)
                };
            }
            return { ...q };
        });

        exams.push(prepared);
    }

    return exams;
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    if (id === 'screen-periods') ensurePeriodButtons();
    window.scrollTo(0, 0);
}

function ensurePeriodButtons() {
    const periodScreen = document.getElementById('screen-periods');
    if (!periodScreen) return;

    const existingBtns = periodScreen.querySelectorAll('button, .card');
    let boundCount = 0;

    existingBtns.forEach(el => {
        const label = ((el.dataset && el.dataset.period) || el.innerText || '').trim().toUpperCase();
        if (label.includes('CKI') || label.includes('HỌC KÌ I') || label.includes('HỌC KỲ I') || label.includes('HK I') || label.includes('HK1')) {
            el.onclick = () => selectPeriod('CKI');
            boundCount++;
        } else if (label.includes('CK2') || label.includes('HỌC KÌ II') || label.includes('HỌC KỲ II') || label.includes('HK II') || label.includes('HK2')) {
            el.onclick = () => selectPeriod('CK2');
            boundCount++;
        }
    });

    if (boundCount === 0 && !periodScreen.querySelector('.auto-period-grid')) {
        const wrap = document.createElement('div');
        wrap.className = 'grid-subjects auto-period-grid';
        wrap.style.gridTemplateColumns = 'repeat(2, 1fr)';

        const btn1 = document.createElement('button');
        btn1.className = 'card';
        btn1.style.background = '#2196F3';
        btn1.innerText = 'HỌC KỲ I';
        btn1.onclick = () => selectPeriod('CKI');

        const btn2 = document.createElement('button');
        btn2.className = 'card';
        btn2.style.background = '#FF9800';
        btn2.innerText = 'HỌC KỲ II';
        btn2.onclick = () => selectPeriod('CK2');

        wrap.appendChild(btn1);
        wrap.appendChild(btn2);
        periodScreen.appendChild(wrap);
    }
}

function handleLoginClick() {
    const nameInput = document.getElementById('input-name');
    const classInput = document.getElementById('input-class');
    const n = nameInput ? nameInput.value.trim() : '';
    const c = classInput ? classInput.value.trim() : '';

    if (!n || !c) {
        alert("Em nhập đầy đủ Họ tên và Lớp nhé!");
        return;
    }

    app.user = { name: n, class: c };
    showScreen('screen-menu');
}

function initAppEvents() {
    const btnLogin = document.getElementById('btn-login');
    if (btnLogin && !btnLogin.dataset.bound) {
        btnLogin.dataset.bound = '1';
        btnLogin.addEventListener('click', handleLoginClick);
    }
    ensurePeriodButtons();
}

function selectSub(s) {
    app.sub = s;
    showScreen('screen-periods');
}

function selectPeriod(p) {
    app.period = p;
    const grid = document.getElementById('grid-exams');
    if (grid) {
        grid.innerHTML = '';
        for (let i = 1; i <= 5; i++) {
            const btn = document.createElement('button');
            btn.className = 'card';
            btn.style.background = "#9c27b0";
            btn.innerText = `ĐỀ SỐ ${i}`;
            btn.onclick = () => startQuiz(i);
            grid.appendChild(btn);
        }
    }
    showScreen('screen-exams');
}

function startQuiz(num) {
    const periodGetter = SUBJECT_MAP[app.sub] && SUBJECT_MAP[app.sub][app.period];
    const bank = typeof periodGetter === 'function' ? periodGetter() : [];
    const kyText = app.period === 'CKI' ? "Học kỳ I" : "Học kỳ II";

    if (!Array.isArray(bank) || !bank.length) {
        alert(`Dữ liệu ${kyText} đang được cập nhật!`);
        return;
    }

    const fiveExams = buildFiveExams(bank);
    app.questions = fiveExams[(num - 1) % 5];

    app.answers = {};
    app.currIdx = 0;
    app.isDone = false;

    const elName = document.getElementById('info-name');
    const elClass = document.getElementById('info-class');
    const elPeriod = document.getElementById('info-period');
    const elTitle = document.getElementById('quiz-header-title');
    const elSubmit = document.getElementById('btn-submit');
    const elResult = document.getElementById('result-stat');

    if (elName) elName.innerText = app.user.name;
    if (elClass) elClass.innerText = app.user.class;
    if (elPeriod) elPeriod.innerText = kyText;
    if (elTitle) elTitle.innerText = `${SUBJECT_MAP[app.sub].name} - ĐỀ ${num}`;
    if (elSubmit) elSubmit.classList.remove('hidden');
    if (elResult) elResult.classList.add('hidden');

    renderContent();
    startClock();
    showScreen('screen-quiz');
}

function renderContent() {
    const q = app.questions[app.currIdx];
    const qTextEl = document.getElementById('q-text');
    const list = document.getElementById('options-list');
    const sub = document.getElementById('q-subtext');
    if (!q || !list || !sub) return;

    if (qTextEl) qTextEl.innerText = `Câu ${app.currIdx + 1}: ${q.text}`;
    list.innerHTML = '';
    sub.innerHTML = '';

    if (q.type === 'C1') {
        const cleanCorrect = stripHtml(q.correctAnswer);
        const optionList = q.shuffledOptions || q.options;

        optionList.forEach(opt => {
            const cleanOpt = stripHtml(opt);
            const b = document.createElement('button');
            b.className = 'option-btn';
            b.innerText = cleanOpt;

            if (app.isDone) {
                if (cleanOpt === cleanCorrect) {
                    b.style.setProperty('background-color', '#c8e6c9', 'important');
                    b.style.setProperty('border', '4px solid #2e7d32', 'important');
                    b.style.setProperty('color', '#1b5e20', 'important');
                    b.style.setProperty('font-weight', '900', 'important');
                } else if (app.answers[app.currIdx] === cleanOpt) {
                    b.style.setProperty('background-color', '#ffcdd2', 'important');
                    b.style.setProperty('border', '4px solid #d32f2f', 'important');
                    b.style.setProperty('color', '#b71c1c', 'important');
                    b.style.setProperty('font-weight', '900', 'important');
                }
            } else {
                if (app.answers[app.currIdx] === cleanOpt) b.classList.add('selected');
                b.onclick = () => {
                    app.answers[app.currIdx] = cleanOpt;
                    renderContent();
                };
            }
            list.appendChild(b);
        });
    } else if (q.type === 'N') {
        const rights = [...new Set(q.pairs.map(p => stripHtml(p.right)))];
        q.pairs.forEach((p, pi) => {
            const cleanRight = stripHtml(p.right);
            const row = document.createElement('div');
            row.style = "display:flex; align-items:center; gap:10px; margin-bottom:10px; background:#f9f9f9; padding:10px; border-radius:10px; border:1px solid #eee;";
            row.innerHTML = `<span style="width:50%; font-size:1.1rem; font-weight:700;">${p.left}</span>`;
            const s = document.createElement('select');
            s.style = "flex:1; padding:8px; border-radius:8px; font-weight:700;";
            if (app.isDone) s.disabled = true;
            s.add(new Option("...", ""));
            rights.forEach(r => {
                const o = new Option(r, r);
                if (app.answers[`${app.currIdx}_${pi}`] === r) o.selected = true;
                s.add(o);
            });
            s.onchange = (e) => { app.answers[`${app.currIdx}_${pi}`] = e.target.value; updateDots(); };
            if (app.isDone) {
                if (app.answers[`${app.currIdx}_${pi}`] === cleanRight) {
                    s.style.setProperty('background-color', '#c8e6c9', 'important');
                    s.style.setProperty('border', '2px solid #2e7d32', 'important');
                    s.style.setProperty('color', '#1b5e20', 'important');
                    s.style.setProperty('font-weight', '900', 'important');
                } else {
                    s.style.setProperty('background-color', '#ffcdd2', 'important');
                    s.style.setProperty('border', '2px solid #d32f2f', 'important');
                    s.style.setProperty('color', '#b71c1c', 'important');
                    s.style.setProperty('font-weight', '900', 'important');
                    row.innerHTML += `<b style="color:#1b5e20; font-size:0.95rem;">(Đáp án đúng: ${cleanRight})</b>`;
                }
            }
            row.appendChild(s);
            sub.appendChild(row);
        });
    }
    updateDots();
}

function updateDots() {
    const grid = document.getElementById('number-grid');
    if (!grid) return;
    grid.innerHTML = '';
    app.questions.forEach((q, i) => {
        const d = document.createElement('div');
        let filled = q.type === 'C1' ? !!app.answers[i] : q.pairs.every((_, pi) => !!app.answers[`${i}_${pi}`]);
        let corr = false;
        if (app.isDone) {
            if (q.type === 'C1') corr = app.answers[i] === stripHtml(q.correctAnswer);
            else corr = q.pairs.every((p, pi) => app.answers[`${i}_${pi}`] === stripHtml(p.right));
        }
        d.className = `q-dot ${app.currIdx === i ? 'active' : ''} ${filled ? 'filled' : ''}`;
        if (app.isDone) d.classList.add(corr ? 'res-correct' : 'res-wrong');
        d.innerText = i + 1;
        d.onclick = () => { app.currIdx = i; renderContent(); };
        grid.appendChild(d);
    });
}

function changeQ(step) {
    let next = app.currIdx + step;
    if (next >= 0 && next < app.questions.length) { app.currIdx = next; renderContent(); }
}

function submitExam() {
    if (!confirm("Em muốn nộp bài chứ?")) return;
    app.isDone = true; clearInterval(app.timer);
    let score = 0;
    app.questions.forEach((q, i) => {
        if (q.type === 'C1') { if (app.answers[i] === stripHtml(q.correctAnswer)) score++; }
        else { if (q.pairs.every((p, pi) => app.answers[`${i}_${pi}`] === stripHtml(p.right))) score++; }
    });

    const logs = JSON.parse(localStorage.getItem('L5_FINAL_LOGS') || '[]');
    logs.push({ n: app.user.name, c: app.user.class, s: SUBJECT_MAP[app.sub].name, sc: score });
    localStorage.setItem('L5_FINAL_LOGS', JSON.stringify(logs));

    const btnSubmit = document.getElementById('btn-submit');
    const resStat = document.getElementById('result-stat');
    const statScore = document.getElementById('stat-score');
    const statBadge = document.getElementById('stat-badge');

    if (btnSubmit) btnSubmit.classList.add('hidden');
    if (resStat) resStat.classList.remove('hidden');
    if (statScore) statScore.innerText = `${score}/10 câu đúng`;
    if (statBadge) statBadge.innerText = score >= 8 ? "ĐẠT ✅" : "CHƯA ĐẠT ❌";
    renderContent();
}

function startClock() {
    let t = 40 * 60;
    if (app.timer) clearInterval(app.timer);
    app.timer = setInterval(() => {
        t--;
        let m = Math.floor(t/60), s = t%60;
        const timerEl = document.getElementById('timer');
        if (timerEl) timerEl.innerText = `${m}:${s < 10 ? '0'+s : s}`;
        if (t <= 0) submitExam();
    }, 1000);
}

function handleBackToMenu() {
    if (!app.isDone && !confirm("Bài đang làm sẽ bị hủy. Quay lại nhé?")) return;
    clearInterval(app.timer);
    showScreen('screen-menu');
}

function openReport() {
    const logs = JSON.parse(localStorage.getItem('L5_FINAL_LOGS') || '[]');
    const bodyEl = document.getElementById('report-body');
    const modalEl = document.getElementById('modal-report');
    if (bodyEl) {
        bodyEl.innerHTML = logs.reverse().map(l => `
            <tr><td>${l.n}</td><td>${l.c}</td><td>${l.s}</td><td style="color:red; font-weight:bold">${l.sc}/10</td></tr>
        `).join('') || '<tr><td colspan="4">Chưa có dữ liệu</td></tr>';
    }
    if (modalEl) modalEl.style.display = 'flex';
}

function handleDelete() {
    const keyInput = document.getElementById('admin-key');
    if (keyInput && keyInput.value === '1000') {
        localStorage.removeItem('L5_FINAL_LOGS');
        keyInput.value = '';
        openReport();
    } else alert("Sai mật khẩu!");
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAppEvents);
} else {
    initAppEvents();
}