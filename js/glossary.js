/* ============================================================
   glossary.js — SAP Glossary with Search & Filter
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initGlossary();
});

/* ---------- Glossary Data ---------- */
const GLOSSARY_DATA = [
  // Common
  {
    term: 'SAP',
    en: 'Systems, Applications and Products',
    category: 'common',
    description: '독일에서 개발된 세계 최대의 ERP(전사적 자원관리) 소프트웨어. 기업의 모든 업무 프로세스를 하나의 시스템으로 통합 관리합니다.',
    detail: '1972년 설립, 전 세계 440,000개 이상의 기업이 사용 중인 글로벌 표준 ERP 시스템입니다.'
  },
  {
    term: 'ERP',
    en: 'Enterprise Resource Planning',
    category: 'common',
    description: '전사적 자원관리 시스템. 기업의 회계, 물류, 생산, 인사 등 모든 업무를 하나의 통합 시스템으로 관리하는 소프트웨어.',
    detail: 'SAP, Oracle 등이 대표적인 ERP 솔루션이며, 부서 간 데이터를 실시간으로 공유하여 업무 효율을 극대화합니다.'
  },
  {
    term: 'T-Code',
    en: 'Transaction Code',
    category: 'common',
    description: 'SAP의 특정 기능을 직접 실행하는 단축 코드. 화면 상단 명령창에 입력하면 해당 기능으로 바로 이동합니다.',
    detail: '예: ME21N(구매발주), VA01(판매오더), FB01(회계전표). 코드를 암기하면 업무 속도가 크게 향상됩니다.'
  },
  {
    term: '전표',
    en: 'Document',
    category: 'common',
    description: 'SAP에서 모든 거래를 기록하는 기본 단위. 구매 전표, 판매 전표, 회계 전표 등 다양한 종류가 있습니다.',
    detail: '각 전표에는 고유한 번호가 부여되어 추적과 감사가 가능합니다.'
  },
  {
    term: '마스터 데이터',
    en: 'Master Data',
    category: 'common',
    description: '자재, 고객, 거래처, 가격 조건 등 반복적으로 사용되는 기본 정보. 한 번 등록하면 여러 모듈에서 공통으로 참조합니다.',
    detail: '트랜잭션 데이터(거래 전표)와 대비되는 개념으로, 정확한 마스터 데이터가 시스템 운영의 기반입니다.'
  },
  {
    term: '전기',
    en: 'Posting',
    category: 'common',
    description: '회계 전표를 SAP 시스템에 확정 기록하는 행위. 전기가 완료되면 총계정원장에 반영되어 수정이 불가합니다.',
    detail: '잘못 전기된 건은 역분개(Reverse Posting)를 통해서만 취소할 수 있습니다.'
  },
  {
    term: '모듈',
    en: 'Module',
    category: 'common',
    description: 'SAP가 기업 업무를 기능별로 나눈 단위. MM(자재관리), SD(영업), FI(재무), CO(원가) 등이 있습니다.',
    detail: '각 모듈은 독립적으로 운영되면서도 데이터가 실시간으로 연동되는 통합 구조입니다.'
  },
  {
    term: '클라이언트',
    en: 'Client',
    category: 'common',
    description: 'SAP 시스템의 최상위 조직 단위. 하나의 SAP 시스템 안에서 독립적인 데이터 환경을 구성합니다.',
    detail: '보통 개발(DEV), 품질검증(QAS), 운영(PRD) 등 목적별로 다른 클라이언트를 사용합니다.'
  },
  {
    term: 'Fiori',
    en: 'SAP Fiori',
    category: 'common',
    description: 'S/4HANA와 함께 제공되는 웹 기반 사용자 인터페이스(UI). 모바일과 웹 브라우저에서 SAP에 접속할 수 있습니다.',
    detail: '기존 SAP GUI의 복잡한 화면을 직관적이고 현대적인 웹 UI로 대체하여 사용 편의성을 크게 향상시켰습니다.'
  },
  {
    term: 'S/4HANA',
    en: 'SAP S/4HANA',
    category: 'common',
    description: 'SAP의 최신 ERP 제품. 인메모리 데이터베이스(HANA)를 기반으로 실시간 데이터 처리와 분석이 가능합니다.',
    detail: '기존 SAP ECC의 후속 제품으로, 2027년까지 대부분의 기업이 마이그레이션을 계획하고 있습니다.'
  },

  // MM
  {
    term: '구매 요청',
    en: 'Purchase Requisition (PR)',
    category: 'mm',
    description: '현업 부서에서 필요한 자재의 구매를 요청하는 내부 문서. 승인 후 구매 발주서로 전환됩니다.',
    detail: 'T-Code: ME51N(생성), ME53N(조회). 승인 워크플로우를 통해 결재 후 구매 부서로 전달됩니다.'
  },
  {
    term: '발주서',
    en: 'Purchase Order (PO)',
    category: 'mm',
    description: '구매처(공급사)에 자재를 정식으로 발주하는 외부 문서. 수량, 가격, 납기일 등이 포함됩니다.',
    detail: 'T-Code: ME21N(생성), ME23N(조회). 구매 요청에서 자동 변환하거나 직접 생성할 수 있습니다.'
  },
  {
    term: '입고',
    en: 'Goods Receipt (GR)',
    category: 'mm',
    description: '발주한 자재가 도착하여 검수 후 시스템에 입고 처리하는 것. 재고 수량이 자동으로 증가합니다.',
    detail: 'T-Code: MIGO. 입고 시 FI 모듈에 회계 전표가 자동 생성되어 재고 자산이 증가하고 매입채무가 발생합니다.'
  },
  {
    term: '송장 검증',
    en: 'Invoice Verification',
    category: 'mm',
    description: '공급사로부터 받은 청구서(송장)를 발주서 및 입고 내역과 대조 검증하는 프로세스.',
    detail: 'T-Code: MIRO. 3-Way Matching(발주서-입고-송장 대조)을 통해 정확한 대금 지급을 보장합니다.'
  },
  {
    term: '자재 이동',
    en: 'Goods Movement',
    category: 'mm',
    description: '자재의 물리적 이동(입고, 출고, 재고 이전 등)을 SAP에 기록하는 것.',
    detail: 'T-Code: MIGO. 이동 유형(Movement Type) 코드로 입고(101), 출고(261), 반품(122) 등을 구분합니다.'
  },
  {
    term: 'MRP',
    en: 'Material Requirements Planning',
    category: 'mm',
    description: '자재 소요량 계획. 수요 예측과 재고 현황을 기반으로 구매해야 할 자재의 수량과 시기를 자동 계산합니다.',
    detail: '안전재고, 리드타임, 로트 사이즈 등을 고려하여 최적의 구매 계획을 수립합니다.'
  },

  // SD
  {
    term: '판매 오더',
    en: 'Sales Order (SO)',
    category: 'sd',
    description: '고객의 주문을 SAP에 등록하는 문서. 주문 수량, 가격, 납기일, 배송지 등의 정보가 포함됩니다.',
    detail: 'T-Code: VA01(생성), VA03(조회). 고객 마스터와 자재 마스터를 참조하여 가격이 자동 결정됩니다.'
  },
  {
    term: '출하',
    en: 'Delivery / Goods Issue (GI)',
    category: 'sd',
    description: '고객에게 제품을 발송하기 위해 출고 처리하는 것. 출하 전표를 생성하고 피킹(Picking)을 수행합니다.',
    detail: 'T-Code: VL01N(출하전표 생성). 출고(Goods Issue) 처리 시 재고가 감소하고 원가가 인식됩니다.'
  },
  {
    term: '대금 청구',
    en: 'Billing',
    category: 'sd',
    description: '납품 완료 후 고객에게 대금 청구서(Invoice)를 발행하는 프로세스. 매출이 인식됩니다.',
    detail: 'T-Code: VF01. 청구 전표가 생성되면 FI 모듈에 매출채권과 매출 회계 전표가 자동으로 생성됩니다.'
  },
  {
    term: '피킹',
    en: 'Picking',
    category: 'sd',
    description: '출하 지시에 따라 창고에서 해당 자재를 꺼내는 작업. 출하 전표의 피킹 수량을 확인하고 처리합니다.',
    detail: '가스 기업에서는 충전 완료된 용기를 배송 차량에 적재하는 과정이 피킹에 해당합니다.'
  },
  {
    term: '가격 결정',
    en: 'Pricing',
    category: 'sd',
    description: 'SAP에서 판매 가격을 자동으로 결정하는 메커니즘. 기본가, 할인, 운송비, 세금 등이 조건 유형별로 관리됩니다.',
    detail: '조건 레코드(Condition Record)에 미리 설정된 가격 조건이 판매 오더 생성 시 자동으로 적용됩니다.'
  },
  {
    term: '납품 일정',
    en: 'Delivery Schedule',
    category: 'sd',
    description: '고객과 합의한 납품 일정. 판매 오더에서 납기일을 지정하고 출하 계획을 수립합니다.',
    detail: '가용성 검사(ATP Check)를 통해 재고와 생산 일정을 고려한 실현 가능한 납기일을 자동으로 제안합니다.'
  },

  // FI/CO
  {
    term: '총계정원장',
    en: 'General Ledger (G/L)',
    category: 'fico',
    description: '기업의 모든 회계 거래를 계정별로 기록하는 장부. 재무제표의 기초가 됩니다.',
    detail: 'T-Code: FS10N(잔액조회). 모든 모듈에서 발생한 거래가 자동으로 총계정원장에 반영됩니다.'
  },
  {
    term: '매출채권',
    en: 'Accounts Receivable (AR)',
    category: 'fico',
    description: '고객에게 제품을 납품했지만 아직 대금을 받지 못한 금액. 미수금이라고도 합니다.',
    detail: 'SD에서 대금 청구 시 자동으로 매출채권이 발생하고, 고객이 입금하면 반제(Clearing) 처리됩니다.'
  },
  {
    term: '매입채무',
    en: 'Accounts Payable (AP)',
    category: 'fico',
    description: '공급사로부터 자재를 구매했지만 아직 대금을 지불하지 않은 금액. 미지급금이라고도 합니다.',
    detail: 'MM에서 입고 및 송장 검증 시 자동으로 매입채무가 발생하고, 대금 지급 시 반제 처리됩니다.'
  },
  {
    term: '원가 센터',
    en: 'Cost Center',
    category: 'fico',
    description: '비용이 발생하는 조직 단위. 부서, 공장, 팀 등을 원가 센터로 설정하여 비용을 추적합니다.',
    detail: 'T-Code: KS01(생성). 각 충전소나 부서를 원가 센터로 설정하면 부서별 비용 분석이 가능합니다.'
  },
  {
    term: '이익 센터',
    en: 'Profit Center',
    category: 'fico',
    description: '수익과 비용을 모두 관리하는 조직 단위. 사업부나 제품군별 손익을 분석할 수 있습니다.',
    detail: '원가 센터가 비용만 추적하는 반면, 이익 센터는 매출과 비용 모두를 추적하여 순이익을 분석합니다.'
  },
  {
    term: '결산',
    en: 'Period-End Closing',
    category: 'fico',
    description: '일정 기간(월/분기/연)의 회계 처리를 마감하고 재무제표를 확정하는 프로세스.',
    detail: '감가상각 실행, 환율 평가, 미결 항목 반제, 잔액 이월 등의 작업이 포함됩니다.'
  },
  {
    term: '손익계산서',
    en: 'Profit & Loss Statement',
    category: 'fico',
    description: '일정 기간의 수익과 비용을 대비하여 순이익(또는 순손실)을 보여주는 재무보고서.',
    detail: 'T-Code: S_ALR_87013611. 매출, 매출원가, 판관비 등을 항목별로 분석할 수 있습니다.'
  },
  {
    term: 'BOM',
    en: 'Bill of Materials',
    category: 'common',
    description: '제품 하나를 생산하는 데 필요한 자재(원료, 부품) 목록과 수량을 정의한 것.',
    detail: '가스 기업에서는 완제품(충전된 용기)을 구성하는 원료(가스)와 포장재 등이 BOM에 포함됩니다.'
  }
];

/* ---------- State ---------- */
let currentFilter = 'all';
let searchQuery = '';

/* ---------- Initialize ---------- */
function initGlossary() {
  renderGlossary();
  initGlossarySearch();
  initGlossaryFilters();
}

/* ---------- Render Glossary ---------- */
function renderGlossary() {
  const container = document.getElementById('glossaryList');
  const countEl = document.getElementById('glossaryCount');

  const filtered = GLOSSARY_DATA.filter(item => {
    const matchesFilter = currentFilter === 'all' || item.category === currentFilter;
    const matchesSearch = searchQuery === '' || 
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  countEl.textContent = `총 ${filtered.length}개 용어`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="glossary-empty" style="grid-column: 1 / -1;">
        <div class="empty-icon">🔍</div>
        <p>검색 결과가 없습니다.</p>
        <p style="font-size: 0.85rem; margin-top: var(--space-sm);">다른 키워드로 검색해 보세요.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const categoryColors = {
      common: { bg: 'rgba(148, 163, 184, 0.15)', color: '#94a3b8' },
      mm: { bg: 'var(--color-mm-bg)', color: 'var(--color-mm)' },
      sd: { bg: 'var(--color-sd-bg)', color: 'var(--color-sd)' },
      fico: { bg: 'var(--color-fico-bg)', color: 'var(--color-fico)' }
    };
    const catStyle = categoryColors[item.category] || categoryColors.common;
    const catLabel = { common: '공통', mm: 'MM', sd: 'SD', fico: 'FI/CO' }[item.category];

    return `
      <div class="glossary-item" data-term="${item.term}">
        <div class="glossary-item-header">
          <div>
            <span class="glossary-item-term">${item.term}</span>
            <span class="glossary-item-en">${item.en}</span>
          </div>
          <span class="glossary-item-module" style="background: ${catStyle.bg}; color: ${catStyle.color};">${catLabel}</span>
        </div>
        <p class="glossary-item-desc">${item.description}</p>
        <div class="glossary-item-expanded">
          <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.7;">
            💡 ${item.detail}
          </p>
        </div>
      </div>
    `;
  }).join('');

  // Attach click handlers for expand/collapse
  container.querySelectorAll('.glossary-item').forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('expanded');
    });
  });
}

/* ---------- Search ---------- */
function initGlossarySearch() {
  const input = document.getElementById('glossarySearch');
  
  let debounceTimer;
  input.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = e.target.value.trim();
      renderGlossary();
    }, 200);
  });
}

/* ---------- Filters ---------- */
function initGlossaryFilters() {
  const buttons = document.querySelectorAll('.glossary-filter-btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderGlossary();
    });
  });
}
