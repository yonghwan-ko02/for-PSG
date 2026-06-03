/* ============================================================
   flow.js — Interactive Process Flow Visualization
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initFlow();
});

/* ---------- Flow Steps Data ---------- */
const FLOW_STEPS = [
  {
    id: 'purchase-req',
    icon: '📝',
    label: '구매 요청',
    module: 'MM',
    moduleColor: 'var(--color-mm)',
    moduleBg: 'var(--color-mm-bg)',
    detail: {
      title: '구매 요청 (Purchase Requisition)',
      description: '현업 부서에서 필요한 자재(가스 원료, 용기, 부품 등)를 SAP 시스템에 요청합니다.',
      sapAction: 'ME51N 트랜잭션으로 구매 요청서 생성',
      dataFlow: '요청 부서 → 구매 부서로 승인 요청 전달',
      example: '충전소에서 산소 원료 50톤 구매 요청'
    }
  },
  {
    id: 'purchase-order',
    icon: '📋',
    label: '발주/계약',
    module: 'MM',
    moduleColor: 'var(--color-mm)',
    moduleBg: 'var(--color-mm-bg)',
    detail: {
      title: '발주 및 계약 (Purchase Order)',
      description: '승인된 구매 요청을 바탕으로 공급사에 정식 발주서를 발행합니다.',
      sapAction: 'ME21N 트랜잭션으로 발주서(PO) 생성',
      dataFlow: '구매 요청 → 발주서 자동 변환, 공급사에 전달',
      example: '린데코리아에 산소 원료 발주서 발행'
    }
  },
  {
    id: 'goods-receipt',
    icon: '📥',
    label: '입고 검수',
    module: 'MM',
    moduleColor: 'var(--color-mm)',
    moduleBg: 'var(--color-mm-bg)',
    detail: {
      title: '입고 검수 (Goods Receipt)',
      description: '발주한 자재가 도착하면 수량과 품질을 검수하고 SAP에 입고 처리합니다.',
      sapAction: 'MIGO 트랜잭션으로 입고 전표 생성',
      dataFlow: '재고 수량 자동 증가, 회계 전표(FI) 자동 생성',
      example: '산소 원료 50톤 입고 확인 → 재고에 반영'
    }
  },
  {
    id: 'production',
    icon: '⚙️',
    label: '생산/충전',
    module: '생산',
    moduleColor: 'var(--color-pp)',
    moduleBg: 'var(--color-pp-bg)',
    detail: {
      title: '생산 및 충전 공정',
      description: '입고된 원료를 사용하여 가스를 생산하거나 용기에 충전합니다. 생산 실적이 기록됩니다.',
      sapAction: '생산 오더 또는 공정 오더로 실적 기록',
      dataFlow: '원료 재고 감소, 완제품 재고 증가',
      example: '산소 원료 → 고압 용기 충전 → 완제품 재고 등록'
    }
  },
  {
    id: 'sales-order',
    icon: '🛒',
    label: '주문 접수',
    module: 'SD',
    moduleColor: 'var(--color-sd)',
    moduleBg: 'var(--color-sd-bg)',
    detail: {
      title: '판매 주문 접수 (Sales Order)',
      description: '고객사(조선소, 석유화학 공장 등)로부터 주문을 접수하고 SAP에 등록합니다.',
      sapAction: 'VA01 트랜잭션으로 판매 오더 생성',
      dataFlow: '고객 마스터 + 자재 마스터 → 가격/납기 자동 결정',
      example: '○○조선소에서 아르곤 가스 200본 주문'
    }
  },
  {
    id: 'delivery',
    icon: '🚛',
    label: '출하/배송',
    module: 'SD',
    moduleColor: 'var(--color-sd)',
    moduleBg: 'var(--color-sd-bg)',
    detail: {
      title: '출하 및 배송 (Delivery & Shipping)',
      description: '주문에 따라 출하 지시를 내리고, 충전된 가스 용기를 피킹하여 배송합니다.',
      sapAction: 'VL01N 출하 전표 생성 → 출고(Goods Issue) 처리',
      dataFlow: '완제품 재고 감소, 운송 문서 생성',
      example: '아르곤 가스 200본 출하 → 배송 차량 배정'
    }
  },
  {
    id: 'billing',
    icon: '💰',
    label: '대금 청구',
    module: 'SD',
    moduleColor: 'var(--color-sd)',
    moduleBg: 'var(--color-sd-bg)',
    detail: {
      title: '대금 청구 (Billing)',
      description: '납품이 완료되면 고객에게 대금 청구서(Invoice)를 발행합니다.',
      sapAction: 'VF01 트랜잭션으로 청구 전표 생성',
      dataFlow: '매출 인식 → FI 모듈로 회계 전표 자동 전기',
      example: '○○조선소 아르곤 가스 200본 대금 청구서 발행'
    }
  },
  {
    id: 'accounting',
    icon: '📊',
    label: '회계 전표',
    module: 'FI/CO',
    moduleColor: 'var(--color-fico)',
    moduleBg: 'var(--color-fico-bg)',
    detail: {
      title: '회계 전표 및 결산 (Accounting Document)',
      description: '모든 거래가 자동으로 회계 전표에 반영되어 재무제표와 원가 보고서를 생성합니다.',
      sapAction: 'FB01 전표 입력 / S_ALR_87013611 손익계산서 조회',
      dataFlow: '매출·매입·재고 변동이 총계정원장에 자동 반영',
      example: '월말 결산 → 부서별 손익 분석 → 경영 보고'
    }
  }
];

/* ---------- State ---------- */
let currentStep = -1;
let autoPlayInterval = null;
let isAutoPlaying = false;

/* ---------- Initialize ---------- */
function initFlow() {
  renderFlowSteps();
  initFlowControls();
}

/* ---------- Render Flow Steps ---------- */
function renderFlowSteps() {
  const container = document.getElementById('flowSteps');
  container.innerHTML = '';

  FLOW_STEPS.forEach((step, index) => {
    // Step node
    const stepEl = document.createElement('div');
    stepEl.className = 'flow-step';
    stepEl.dataset.index = index;
    stepEl.style.setProperty('--card-accent', step.moduleColor);
    stepEl.innerHTML = `
      <div class="flow-step-node">
        <span class="step-icon">${step.icon}</span>
        <span class="step-number">${index + 1}</span>
      </div>
      <span class="flow-step-label">${step.label}</span>
      <span class="flow-step-module" style="background: ${step.moduleBg}; color: ${step.moduleColor};">${step.module}</span>
    `;
    
    stepEl.addEventListener('click', () => {
      stopAutoPlay();
      setActiveStep(index);
    });

    container.appendChild(stepEl);

    // Arrow (except after last step)
    if (index < FLOW_STEPS.length - 1) {
      const arrow = document.createElement('div');
      arrow.className = 'flow-arrow';
      arrow.dataset.index = index;
      arrow.innerHTML = '→';
      container.appendChild(arrow);
    }
  });
}

/* ---------- Flow Controls ---------- */
function initFlowControls() {
  const autoBtn = document.getElementById('flowAutoBtn');
  const resetBtn = document.getElementById('flowResetBtn');

  autoBtn.addEventListener('click', () => {
    if (isAutoPlaying) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });

  resetBtn.addEventListener('click', () => {
    stopAutoPlay();
    resetFlow();
  });
}

/* ---------- Auto Play ---------- */
function startAutoPlay() {
  const autoBtn = document.getElementById('flowAutoBtn');
  isAutoPlaying = true;
  autoBtn.textContent = '⏸ 일시정지';
  autoBtn.classList.add('active');

  // Start from beginning or continue
  if (currentStep >= FLOW_STEPS.length - 1) {
    currentStep = -1;
  }

  advanceStep();
  autoPlayInterval = setInterval(advanceStep, 2000);
}

function stopAutoPlay() {
  const autoBtn = document.getElementById('flowAutoBtn');
  isAutoPlaying = false;
  autoBtn.textContent = '▶ 자동 재생';
  autoBtn.classList.remove('active');

  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
  }
}

function advanceStep() {
  currentStep++;
  if (currentStep >= FLOW_STEPS.length) {
    stopAutoPlay();
    currentStep = FLOW_STEPS.length - 1;
    return;
  }
  setActiveStep(currentStep);
}

function resetFlow() {
  currentStep = -1;
  const steps = document.querySelectorAll('.flow-step');
  const arrows = document.querySelectorAll('.flow-arrow');
  const detail = document.getElementById('flowDetail');

  steps.forEach(s => s.classList.remove('active'));
  arrows.forEach(a => a.classList.remove('active'));
  if (detail) {
    detail.classList.remove('active');
    const container = document.querySelector('.flow-container');
    if (container && detail.parentElement !== container) {
      container.appendChild(detail);
    }
  }
}

/* ---------- Set Active Step ---------- */
function setActiveStep(index) {
  currentStep = index;
  const steps = document.querySelectorAll('.flow-step');
  const arrows = document.querySelectorAll('.flow-arrow');

  // Highlight all steps up to current
  steps.forEach((step, i) => {
    step.classList.toggle('active', i <= index);
  });

  arrows.forEach((arrow, i) => {
    arrow.classList.toggle('active', i < index);
  });

  // Show detail
  showFlowDetail(index);
}

/* ---------- Show Flow Detail ---------- */
function showFlowDetail(index) {
  const step = FLOW_STEPS[index];
  const detailEl = document.getElementById('flowDetail');
  if (!detailEl) return;

  detailEl.innerHTML = `
    <h4>
      <span>${step.icon}</span>
      <span>Step ${index + 1}: ${step.detail.title}</span>
      <span class="flow-step-module" style="background: ${step.moduleBg}; color: ${step.moduleColor}; margin-left: auto;">${step.module}</span>
    </h4>
    <p style="color: var(--text-secondary); margin-bottom: var(--space-lg); font-size: 0.95rem;">${step.detail.description}</p>
    <div class="flow-detail-content">
      <div class="flow-detail-item">
        <span class="label">⌨️ SAP 처리:</span>
        <span>${step.detail.sapAction}</span>
      </div>
      <div class="flow-detail-item">
        <span class="label">🔄 데이터 흐름:</span>
        <span>${step.detail.dataFlow}</span>
      </div>
      <div class="flow-detail-item" style="grid-column: 1 / -1;">
        <span class="label">💡 예시:</span>
        <span>${step.detail.example}</span>
      </div>
    </div>
  `;

  const activeStepEl = document.querySelector(`.flow-step[data-index="${index}"]`);
  if (window.innerWidth <= 768 && activeStepEl) {
    activeStepEl.after(detailEl);
    if (!isAutoPlaying) {
      detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  } else {
    const container = document.querySelector('.flow-container');
    if (container && (detailEl.parentElement !== container || detailEl.nextElementSibling !== null)) {
      container.appendChild(detailEl);
    }
  }

  detailEl.classList.add('active');
}
