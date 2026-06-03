# 모바일 환경 프로세스 플로우 UX 개선 구현 계획서

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 모바일 환경에서 프로세스 단계를 클릭했을 때, 상세 정보창을 클릭한 카드 바로 아래에 배치하고 스크롤을 이동시켜 모바일 UX를 개선합니다.

**Architecture:** 
1. 화면 너비가 768px 이하일 때, `#flowDetail` 엘리먼트를 활성화된 `.flow-step` 바로 뒤(next sibling)로 이동시킵니다.
2. 사용자가 직접 탭한 경우 화면을 해당 상세 정보로 부드럽게 스크롤하며, 자동 재생 중에는 스크롤하지 않아 화면 떨림을 방지합니다.
3. 데스크톱 및 초기화 시에는 `#flowDetail`을 원래의 컨테이너 맨 아래 위치로 안전하게 되돌립니다.

**Tech Stack:** Vanilla JavaScript, CSS, HTML5

---

### Task 1: JavaScript 로직 개선 (`js/flow.js`)

**Files:**
* Modify: `js/flow.js:239-298` (상세 정보 렌더링 및 초기화 로직 수정)

- [ ] **Step 1: `resetFlow` 수정**
  * 초기화 시 `#flowDetail`을 데스크톱 기본 위치로 되돌리는 복원 코드를 추가합니다.
  ```javascript
  function resetFlow() {
    currentStep = -1;
    const steps = document.querySelectorAll('.flow-step');
    const arrows = document.querySelectorAll('.flow-arrow');
    const detail = document.getElementById('flowDetail');

    steps.forEach(s => s.classList.remove('active'));
    arrows.forEach(a => a.classList.remove('active'));
    if (detail) {
      detail.classList.remove('active');
      // 데스크톱 기본 위치 복원
      const container = document.querySelector('.flow-container');
      if (container && detail.parentElement !== container) {
        container.appendChild(detail);
      }
    }
  }
  ```

- [ ] **Step 2: `showFlowDetail` 수정**
  * 모바일 환경(768px 이하)일 때 `#flowDetail`을 활성화된 카드 바로 밑에 동적으로 이동시키고 스크롤하는 코드를 작성합니다. (자동 재생 중에는 스크롤 방지)
  ```javascript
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

    // 모바일 환경에 따른 DOM 이동 처리
    const activeStepEl = document.querySelector(`.flow-step[data-index="${index}"]`);
    if (window.innerWidth <= 768 && activeStepEl) {
      activeStepEl.after(detailEl);
      // 자동 재생이 아닐 때만 부드럽게 스크롤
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
  ```

- [ ] **Step 3: 변경 사항 커밋**
  ```bash
  git add js/flow.js
  git commit -m "feat: improve mobile process flow layout and auto scroll in JS"
  ```

---

### Task 2: CSS 모바일 레이아웃 스타일 최적화 (`css/style.css`)

**Files:**
* Modify: `css/style.css:1342-1368` (모바일 미디어 쿼리 부분 수정)

- [ ] **Step 1: 모바일 미디어 쿼리 수정**
  * 모바일 환경에서 `.flow-steps` 내부로 이동한 `#flowDetail`이 부모의 flex-direction 속성 내에서 가로 100%를 올바르게 차지하고, 여백이 자연스럽게 보일 수 있도록 CSS를 추가/수정합니다.
  * 수정 대상 파일: `css/style.css` (768px 미디어 쿼리 내)
  ```css
  @media (max-width: 768px) {
    /* ...기존 코드... */
    .flow-steps {
      flex-direction: column;
      align-items: stretch;
    }

    /* 추가: 모바일용 인라인 flow-detail 스타일 조정 */
    .flow-steps .flow-detail {
      margin-top: var(--space-sm);
      margin-bottom: var(--space-md);
      width: 100%;
      box-sizing: border-box;
    }
    /* ...기존 코드... */
  }
  ```

- [ ] **Step 2: 변경 사항 커밋**
  ```bash
  git add css/style.css
  git commit -m "style: optimize mobile inline flow-detail spacing"
  ```

---

### Task 3: 모바일 웹뷰 수동 및 자동 검증

- [ ] **Step 1: 브라우저 환경에서 동작 확인**
  * 브라우저 개발자 도구를 모바일(e.g., iPhone 12 Pro) 화면 크기로 조정한 후 다음을 확인합니다:
    1. 프로세스 1단계('구매 요청')를 탭했을 때 상세창이 1단계 바로 아래에 깔끔하게 나타나며 화면이 자동으로 알맞게 움직이는가?
    2. '자동 재생'을 눌렀을 때, 화면이 격하게 스크롤되지 않으면서 단계별로 상세 내용이 잘 바뀌고 위치가 카드를 따라 이동하는가?
    3. '초기화'를 눌렀을 때 상세창이 사라지는가?
    4. 화면 너비를 다시 1024px 이상으로 넓혔을 때 상세창이 정상적으로 기존 하단 영역에만 깔끔하게 고정되는가?

- [ ] **Step 2: 최종 커밋 및 마무리**
  ```bash
  git status
  ```
