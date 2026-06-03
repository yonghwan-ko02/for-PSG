/* ============================================================
   modules.js — SAP Module Introduction Cards & Detail Panel
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initModules();
});

/* ---------- Module Data ---------- */
const MODULE_DATA = {
  mm: {
    title: '📦 MM — 자재관리 (Material Management)',
    description: '자재의 소요 계획부터 구매, 입고, 재고 관리까지 자재 흐름 전체를 관리하는 모듈입니다. 산업용 가스 기업에서는 가스 원료, 용기(실린더), 밸브, 배관 자재 등의 조달과 재고를 체계적으로 관리합니다.',
    keyProcesses: [
      '구매 요청 (Purchase Requisition) 생성',
      '거래처 견적 비교 및 발주서(PO) 생성',
      '자재 입고(Goods Receipt) 및 품질 검수',
      '재고 관리 및 실시간 재고 현황 조회',
      '송장 검증(Invoice Verification) 및 대금 지급 요청',
      '자재 마스터 데이터 관리'
    ],
    tcodes: [
      { code: 'ME21N', desc: '구매 발주서 생성' },
      { code: 'ME51N', desc: '구매 요청 생성' },
      { code: 'MIGO', desc: '자재 이동 (입고/출고)' },
      { code: 'MMBE', desc: '재고 현황 조회' },
      { code: 'MM01', desc: '자재 마스터 생성' },
      { code: 'MIRO', desc: '송장 검증' }
    ],
    examples: [
      '산소 원료를 공급사에 발주하고 입고 처리',
      '가스 용기(실린더) 재고 수량 실시간 확인',
      '안전 장비 구매 요청 → 승인 → 발주 프로세스'
    ]
  },
  sd: {
    title: '🚚 SD — 영업 및 유통 (Sales & Distribution)',
    description: '고객 주문부터 출하, 배송, 대금 청구까지 영업 프로세스 전체를 관리하는 모듈입니다. 산업용 가스 기업에서는 조선소, 석유화학, 자동차 공장 등 거래처에 가스를 납품하고 대금을 관리합니다.',
    keyProcesses: [
      '고객 주문(Sales Order) 접수',
      '출하 지시(Delivery) 및 피킹(Picking)',
      '운송 및 납품(Goods Issue)',
      '대금 청구(Billing) 및 매출 인식',
      '고객 마스터 데이터 관리',
      '가격 및 할인 조건 관리(Pricing)'
    ],
    tcodes: [
      { code: 'VA01', desc: '판매 오더 생성' },
      { code: 'VL01N', desc: '출하 전표 생성' },
      { code: 'VF01', desc: '대금 청구(Billing)' },
      { code: 'VA05', desc: '판매 오더 목록 조회' },
      { code: 'VL06O', desc: '출하 모니터링' },
      { code: 'XD01', desc: '고객 마스터 생성' }
    ],
    examples: [
      '조선소에서 아르곤 가스 100본 주문 접수',
      '충전 완료된 가스 용기 출하 및 배송 추적',
      '월말 거래처별 매출 청구서 일괄 발행'
    ]
  },
  fico: {
    title: '📊 FI/CO — 재무 및 원가관리 (Finance & Controlling)',
    description: 'MM과 SD에서 발생하는 모든 거래가 자동으로 회계 전표로 전기(Posting)되어 재무 보고서와 원가 분석에 반영됩니다. 경영진의 의사결정을 지원하는 핵심 모듈입니다.',
    keyProcesses: [
      '총계정원장(G/L) 관리',
      '매출채권(AR) 및 매입채무(AP) 관리',
      '자산 관리(Fixed Assets)',
      '원가 센터(Cost Center) 및 이익 센터(Profit Center) 관리',
      '월말/분기/연말 결산',
      '경영 보고서 및 재무제표 생성'
    ],
    tcodes: [
      { code: 'FB01', desc: '회계 전표 입력' },
      { code: 'FS10N', desc: '총계정원장 잔액 조회' },
      { code: 'FBL5N', desc: '매출채권 항목 조회' },
      { code: 'KS01', desc: '원가 센터 생성' },
      { code: 'S_ALR_87013611', desc: '손익계산서' },
      { code: 'FK10N', desc: '매입처 잔액 조회' }
    ],
    examples: [
      '가스 판매 매출이 자동으로 회계 전표에 반영',
      '부서별(충전소별) 원가 분석 리포트 생성',
      '월말 결산 시 미수금 현황 일괄 조회'
    ]
  }
};

/* ---------- Initialize ---------- */
function initModules() {
  const cards = document.querySelectorAll('#modulesGrid .card');
  const detailPanel = document.getElementById('moduleDetail');
  const closeBtn = document.getElementById('moduleDetailClose');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const moduleKey = card.dataset.module;
      showModuleDetail(moduleKey);
    });
  });

  closeBtn.addEventListener('click', () => {
    detailPanel.classList.remove('active');
  });
}

/* ---------- Show Module Detail ---------- */
function showModuleDetail(moduleKey) {
  const data = MODULE_DATA[moduleKey];
  if (!data) return;

  const detailPanel = document.getElementById('moduleDetail');
  const titleEl = document.getElementById('moduleDetailTitle');
  const contentEl = document.getElementById('moduleDetailContent');

  titleEl.textContent = data.title;

  contentEl.innerHTML = `
    <div class="detail-section">
      <h4>📋 설명</h4>
      <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.7; margin-bottom: var(--space-lg);">
        ${data.description}
      </p>
      <h4>🔑 핵심 프로세스</h4>
      <ul class="detail-list">
        ${data.keyProcesses.map(p => `<li><span style="color: var(--color-primary);">▸</span> ${p}</li>`).join('')}
      </ul>
    </div>
    <div class="detail-section">
      <h4>⌨️ 주요 T-Code</h4>
      <ul class="detail-list">
        ${data.tcodes.map(t => `
          <li>
            <span class="tcode">${t.code}</span>
            <span>${t.desc}</span>
          </li>
        `).join('')}
      </ul>
      <h4 style="margin-top: var(--space-lg);">💡 산업용 가스 기업 예시</h4>
      <ul class="detail-list">
        ${data.examples.map(e => `<li><span style="color: var(--color-secondary);">●</span> ${e}</li>`).join('')}
      </ul>
    </div>
  `;

  detailPanel.classList.add('active');
  
  // Scroll to detail panel
  setTimeout(() => {
    detailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}
