/* ============================================================
   quiz.js — Interactive SAP Knowledge Quiz
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initQuiz();
});

/* ---------- Quiz Data ---------- */
const QUIZ_DATA = [
  {
    question: '거래처에 산소 가스를 납품한 후 대금을 청구하는 프로세스는 어떤 SAP 모듈에서 처리하나요?',
    options: ['MM (자재관리)', 'SD (영업/유통)', 'FI/CO (재무/원가)', 'PP (생산관리)'],
    answer: 1,
    explanation: '대금 청구(Billing)는 SD 모듈의 핵심 기능입니다. VF01 트랜잭션을 사용하여 납품 완료된 건에 대해 청구서를 발행합니다. 이때 생성된 매출 전표는 FI 모듈로 자동 전기됩니다.'
  },
  {
    question: '가스 용기(실린더)의 현재 재고 수량을 확인하려면 어떤 모듈을 사용해야 하나요?',
    options: ['SD (영업/유통)', 'FI/CO (재무/원가)', 'MM (자재관리)', 'QM (품질관리)'],
    answer: 2,
    explanation: '재고 현황 조회는 MM 모듈의 기능입니다. MMBE 트랜잭션을 사용하면 자재별, 공장별, 저장위치별 재고를 실시간으로 확인할 수 있습니다.'
  },
  {
    question: '매출 실적을 원가 센터별로 분석하려면 어떤 SAP 모듈이 필요한가요?',
    options: ['MM (자재관리)', 'SD (영업/유통)', 'FI/CO (재무/원가)', 'HR (인사관리)'],
    answer: 2,
    explanation: 'FI/CO 모듈의 CO(Controlling) 영역에서 원가 센터별 분석이 가능합니다. 각 거래가 발생할 때 원가 센터에 자동으로 배부되어 부서별·사업장별 손익 분석을 할 수 있습니다.'
  },
  {
    question: 'T-code "ME21N"은 무엇을 하는 트랜잭션인가요?',
    options: ['판매 오더 생성', '구매 발주서 생성', '회계 전표 입력', '출하 전표 생성'],
    answer: 1,
    explanation: 'ME21N은 MM 모듈에서 구매 발주서(Purchase Order)를 생성하는 트랜잭션입니다. "ME"는 Material Economics(자재경제)의 약자로, ME로 시작하는 T-code는 대부분 구매 관련 기능입니다.'
  },
  {
    question: '고객사에서 아르곤 가스 100본을 주문했습니다. SAP에서 가장 먼저 해야 할 일은?',
    options: ['출하 지시를 내린다', '대금 청구서를 발행한다', '판매 오더를 생성한다', '회계 전표를 입력한다'],
    answer: 2,
    explanation: 'SD 프로세스의 첫 단계는 판매 오더(Sales Order) 생성입니다. VA01 트랜잭션으로 주문을 등록한 후, 출하 → 배송 → 대금 청구 순서로 진행됩니다.'
  },
  {
    question: 'SAP에서 "전기(Posting)"란 무엇을 의미하나요?',
    options: ['전기 설비를 관리하는 것', '회계 전표를 시스템에 기록하는 것', '데이터를 삭제하는 것', '보고서를 출력하는 것'],
    answer: 1,
    explanation: '전기(Posting)는 FI 모듈에서 회계 전표를 시스템에 확정 기록하는 행위를 말합니다. 전기가 완료되면 총계정원장에 반영되어 수정이 불가하며, 역분개(Reverse)를 통해서만 취소할 수 있습니다.'
  },
  {
    question: '다음 중 MM 모듈의 기능이 아닌 것은?',
    options: ['구매 요청 생성', '재고 현황 조회', '대금 청구서 발행', '입고 검수 처리'],
    answer: 2,
    explanation: '대금 청구서 발행은 SD 모듈의 기능입니다(VF01). MM 모듈은 구매, 입고, 재고 관리에 집중하며, SD 모듈은 판매, 출하, 청구에 집중합니다.'
  },
  {
    question: 'SAP에서 "마스터 데이터"란 무엇인가요?',
    options: ['매일 변하는 거래 데이터', '자재·고객·거래처 등의 기본 정보', '임시로 저장한 데이터', '삭제된 과거 데이터'],
    answer: 1,
    explanation: '마스터 데이터는 자재, 고객, 거래처, 가격 조건 등 반복적으로 사용되는 기본 정보입니다. 한 번 등록하면 여러 모듈에서 공통으로 참조하며, 트랜잭션 데이터(거래 전표 등)의 기반이 됩니다.'
  },
  {
    question: '원료를 구매하여 입고 처리했을 때, FI 모듈에서 자동으로 일어나는 일은?',
    options: ['판매 오더가 생성된다', '원료 재고가 감소한다', '회계 전표가 자동 생성된다', '출하 지시가 내려진다'],
    answer: 2,
    explanation: 'MM에서 입고(MIGO) 처리를 하면 FI 모듈에서 자동으로 회계 전표가 생성됩니다. 이것이 SAP의 핵심 장점인 "모듈 간 통합"입니다. 재고 자산이 증가하고 매입채무가 발생하는 분개가 자동으로 기록됩니다.'
  },
  {
    question: 'SAP 프로세스에서 올바른 순서는?',
    options: [
      '발주 → 입고 → 생산 → 주문접수 → 출하 → 청구',
      '주문접수 → 발주 → 입고 → 출하 → 청구 → 회계',
      '구매요청 → 발주 → 입고 → 생산 → 출하 → 청구',
      '입고 → 구매요청 → 생산 → 발주 → 출하 → 청구'
    ],
    answer: 2,
    explanation: '올바른 순서: 구매요청(MM) → 발주(MM) → 입고(MM) → 생산/충전 → 출하(SD) → 대금청구(SD). MM에서 자재를 확보하고, 생산 후 SD에서 고객에게 판매하는 흐름이 산업용 가스 기업의 핵심 비즈니스 프로세스입니다.'
  }
];

/* ---------- State ---------- */
let currentQuestion = 0;
let score = 0;
let answered = false;

/* ---------- Initialize ---------- */
function initQuiz() {
  renderQuiz();
}

/* ---------- Render Quiz ---------- */
function renderQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById('quizContainer');
  const q = QUIZ_DATA[currentQuestion];
  const progress = ((currentQuestion) / QUIZ_DATA.length) * 100;

  container.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width: ${progress}%"></div>
      </div>
      <span class="quiz-progress-text">${currentQuestion + 1} / ${QUIZ_DATA.length}</span>
    </div>

    <div class="quiz-card">
      <div class="quiz-question-number">Question ${currentQuestion + 1}</div>
      <div class="quiz-question">${q.question}</div>
      
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-index="${i}" id="quiz-option-${i}">
            <span class="option-marker">${String.fromCharCode(65 + i)}</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>

      <div class="quiz-feedback" id="quizFeedback"></div>
      <button class="quiz-next-btn" id="quizNextBtn">
        ${currentQuestion < QUIZ_DATA.length - 1 ? '다음 문제 →' : '결과 보기'}
      </button>
    </div>
  `;

  answered = false;

  // Attach option click handlers
  const options = container.querySelectorAll('.quiz-option');
  options.forEach(opt => {
    opt.addEventListener('click', () => handleAnswer(parseInt(opt.dataset.index)));
  });

  // Attach next button handler
  document.getElementById('quizNextBtn').addEventListener('click', () => {
    if (currentQuestion < QUIZ_DATA.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      renderResult();
    }
  });
}

/* ---------- Handle Answer ---------- */
function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = QUIZ_DATA[currentQuestion];
  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) score++;

  // Highlight options
  const options = document.querySelectorAll('.quiz-option');
  options.forEach((opt, i) => {
    opt.classList.add('disabled');
    if (i === q.answer) {
      opt.classList.add('correct');
    } else if (i === selectedIndex && !isCorrect) {
      opt.classList.add('wrong');
    }
  });

  // Show feedback
  const feedback = document.getElementById('quizFeedback');
  feedback.className = `quiz-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
  feedback.innerHTML = `
    <strong>${isCorrect ? '✅ 정답입니다!' : '❌ 오답입니다.'}</strong><br>
    ${q.explanation}
  `;

  // Show next button
  document.getElementById('quizNextBtn').classList.add('show');
}

/* ---------- Render Result ---------- */
function renderResult() {
  const container = document.getElementById('quizContainer');
  const percentage = Math.round((score / QUIZ_DATA.length) * 100);
  
  let message = '';
  let emoji = '';
  if (percentage >= 90) {
    message = 'SAP 전문가 수준입니다!';
    emoji = '🏆';
  } else if (percentage >= 70) {
    message = '기본기가 탄탄합니다!';
    emoji = '🎯';
  } else if (percentage >= 50) {
    message = '조금만 더 학습하면 됩니다!';
    emoji = '📚';
  } else {
    message = '위의 모듈 소개와 프로세스 플로우를 다시 확인해 보세요!';
    emoji = '💪';
  }

  container.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-result">
        <div style="font-size: 4rem; margin-bottom: var(--space-md);">${emoji}</div>
        <div class="result-score">${score} / ${QUIZ_DATA.length}</div>
        <div class="result-message">${message}</div>
        <p class="result-summary">
          ${QUIZ_DATA.length}개 문항 중 ${score}개를 맞추셨습니다. (정답률: ${percentage}%)
        </p>
        <button class="quiz-retry-btn" id="quizRetryBtn">🔄 다시 풀기</button>
      </div>
    </div>
  `;

  document.getElementById('quizRetryBtn').addEventListener('click', () => {
    renderQuiz();
  });
}
