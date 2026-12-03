const TASKS = [
  {
    id: "national-employment",
    category: "employment",
    categoryLabel: "고용정책·일자리",
    title: "국민취업지원제도",
    summary: "취업을 원하는 구직자에게 취업지원서비스와 생계지원(구직촉진수당)을 함께 제공하는 한국형 실업부조입니다.",
    target: "저소득 구직자, 청년, 경력단절여성, 영세자영업자 등",
    benefit: "1:1 맞춤형 취업상담·알선 및 월 50만 원(최대 6개월) 구직촉진수당 지원",
    howTo: "고용24 누리집 온라인 신청 또는 관할 고용센터 방문 신청",
    contact: "고용노동부 고객상담센터 1350"
  },
  {
    id: "youth-employment",
    category: "employment",
    categoryLabel: "고용정책·일자리",
    title: "청년·고령자 일자리 지원",
    summary: "청년 일경험·채용 장려금과 고령자 계속고용장려금 등을 통해 세대별 맞춤형 일자리 기회를 넓힙니다.",
    target: "취업 준비 청년(만 15~34세), 60세 이상 계속고용 사업장 등",
    benefit: "일경험 프로그램, 청년일자리도약장려금, 고령자 고용지원금 등",
    howTo: "고용24 및 각 사업 운영기관을 통해 참여 신청",
    contact: "고용노동부 고객상담센터 1350"
  },
  {
    id: "minimum-wage",
    category: "labor",
    categoryLabel: "근로기준·임금",
    title: "최저임금 및 근로시간 준수",
    summary: "근로자의 생활 안정과 노동력의 질적 향상을 위해 최저임금 제도와 주 52시간 근로시간 기준을 운영·감독합니다.",
    target: "근로자 1인 이상을 고용하는 모든 사업장 및 근로자",
    benefit: "법정 최저임금 보장, 연장·야간·휴일근로 가산수당 기준 적용",
    howTo: "위반 의심 시 노동포털 또는 관할 지방고용노동관서 신고",
    contact: "고용노동부 고객상담센터 1350"
  },
  {
    id: "wage-theft",
    category: "labor",
    categoryLabel: "근로기준·임금",
    title: "임금체불 예방 및 청산 지원",
    summary: "임금·퇴직금을 제때 받지 못한 근로자를 위해 근로감독관 권리구제와 대지급금(체당금) 제도를 지원합니다.",
    target: "임금·퇴직금 체불 피해를 입은 재직자 및 퇴직자",
    benefit: "체불임금 확인 및 사업주 시정지시, 대지급금 선지급 지원",
    howTo: "고용노동부 노동포털 온라인 진정 접수 또는 지방관서 방문",
    contact: "고용노동부 고객상담센터 1350 / 근로복지공단 1588-0075"
  },
  {
    id: "maternity-leave",
    category: "labor",
    categoryLabel: "근로기준·임금",
    title: "모성보호 및 육아휴직 제도",
    summary: "임신·출산 근로자와 양육 부모가 경력 단절 없이 일과 가정을 병행할 수 있도록 출산전후휴가, 육아휴직, 육아기 근로시간 단축을 지원합니다.",
    target: "임신·출산 근로자 및 만 8세(또는 초등학교 2학년) 이하 자녀를 둔 남녀 근로자(고용보험 피보험단위기간 180일 이상)",
    benefit: "육아휴직(자녀 1명당 기본 1년, 부모 모두 사용 등 요건 충족 시 최대 1년 6개월) 및 육아휴직 급여 지급, 6+6 부모육아휴직제(생후 18개월 이내 자녀 대상 부모 동시·순차 사용 시 첫 6개월 급여 상향), 육아기 근로시간 단축(주 15~35시간) 지원",
    howTo: "육아휴직 개시 30일 전까지 사업주에게 신청서 제출 → 휴직 개시 후 1개월부터 종료 후 12개월 이내 고용24 또는 관할 고용센터에서 급여 신청",
    contact: "고용노동부 고객상담센터 1350 / 고용24 누리집"
  },
  {
    id: "safety-act",
    category: "safety",
    categoryLabel: "산업안전·보건",
    title: "중대재해 예방 및 안전보건관리",
    summary: "사업장 스스로 유해·위험요인을 발굴·개선하는 위험성평가와 안전보건관리체계 구축을 지원합니다.",
    target: "전 업종 사업주 및 안전보건관리책임자",
    benefit: "안전보건관리체계 컨설팅, 시설개선 보조금, 안전교육 지원",
    howTo: "안전보건공단 누리집을 통한 기술지원 및 보조사업 신청",
    contact: "안전보건공단 1644-4544"
  },
  {
    id: "industrial-accident",
    category: "safety",
    categoryLabel: "산업안전·보건",
    title: "산업재해 예방 및 산재보상",
    summary: "업무상 사고·질병으로 다친 근로자의 치료와 생계, 직장 복귀를 신속하고 공정하게 보상합니다.",
    target: "업무상 재해를 입은 근로자(특고·배달종사자 등 포함)",
    benefit: "요양급여(치료비), 휴업급여, 장해급여, 재활·복귀 지원",
    howTo: "근로복지공단 토탈서비스 온라인 신청 또는 병원 원무과 대행",
    contact: "근로복지공단 1588-0075"
  },
  {
    id: "unemployment-benefit",
    category: "insurance",
    categoryLabel: "고용보험·안전망",
    title: "실업급여 (구직급여)",
    summary: "비자발적 사유로 이직한 근로자가 재취업 활동을 하는 동안 생계 불안을 덜고 재취업에 집중하도록 지원합니다.",
    target: "이직 전 18개월 중 피보험단위기간 180일 이상인 비자발적 이직자",
    benefit: "평균임금의 60% 수준 구직급여 지급(소정급여일수 120~270일)",
    howTo: "퇴사 후 고용24에서 구직등록 및 수급자격 신청교육 이수 후 고용센터 방문",
    contact: "고용노동부 고객상담센터 1350"
  },
  {
    id: "employment-retention",
    category: "insurance",
    categoryLabel: "고용보험·안전망",
    title: "고용유지지원금 및 사회안전망",
    summary: "경영난에도 감원 대신 휴업·휴직으로 고용을 유지하는 사업주를 지원하고, 노무제공자·예술인 고용보험을 확대합니다.",
    target: "매출 감소 등으로 고용조정이 불가피한 사업주, 특수고용직·예술인",
    benefit: "근로자 인건비(휴업·휴직수당) 일부 지원 및 실업급여·출산급여 적용",
    howTo: "고용24를 통한 고용유지조치 계획서 사전 신고 및 지원금 신청",
    contact: "고용노동부 고객상담센터 1350"
  },
  {
    id: "tomorrow-learning",
    category: "training",
    categoryLabel: "직업능력개발",
    title: "국민내일배움카드",
    summary: "급변하는 기술 환경에 맞춰 국민 스스로 직무 역량을 키울 수 있도록 직업훈련비를 지원합니다.",
    target: "구직자, 재직자, 자영업자 등 훈련을 희망하는 국민",
    benefit: "5년간 300만~500만 원 한도 내 훈련비 지원 및 훈련장려금 지급",
    howTo: "고용24에서 카드 발급 신청 후 원하는 훈련과정 수강 신청",
    contact: "고용노동부 고객상담센터 1350"
  },
  {
    id: "k-digital",
    category: "training",
    categoryLabel: "직업능력개발",
    title: "K-디지털 트레이닝·신기술 훈련",
    summary: "AI, 클라우드, 빅데이터 등 디지털·신기술 분야의 실무 인재를 양성하는 프로젝트 중심 훈련 과정입니다.",
    target: "디지털·신기술 분야 취업을 희망하는 국민내일배움카드 보유자",
    benefit: "수강료 전액 지원(일부 과정 제외) 및 월 훈련장려금 지급",
    howTo: "고용24에서 'K-디지털 트레이닝' 과정 검색 후 신청",
    contact: "고용노동부 고객상담센터 1350"
  },
  {
    id: "labor-relations",
    category: "relations",
    categoryLabel: "노사협력·권익",
    title: "노사관계 조정 및 권익 보호",
    summary: "건전한 노사 대화와 상생 협력을 지원하고, 부당해고·직장 내 괴롭힘 등 노동권 침해를 구제합니다.",
    target: "노사 분쟁 당사자, 부당해고·차별·괴롭힘 피해 근로자",
    benefit: "노동위원회 심판·조정, 직장 내 괴롭힘 신고 및 시정 조치",
    howTo: "중앙·지방노동위원회 또는 고용노동부 노동포털을 통해 신청",
    contact: "고용노동부 고객상담센터 1350"
  }
];

const PERSONAS = {
  jobseeker: {
    title: "구직자·취업준비생을 위한 핵심 제도",
    desc: "일자리를 찾고 있거나 새로운 직무 역량을 준비 중이라면 아래 제도를 먼저 확인해 보세요.",
    items: [
      {
        title: "실업급여 (구직급여)",
        body: "비자발적으로 퇴사했다면 고용24에서 구직등록 후 수급자격을 신청해 생계와 재취업을 지원받으세요."
      },
      {
        title: "국민취업지원제도",
        body: "실업급여 대상이 아니더라도 소득·재산 요건을 충족하면 취업상담과 구직촉진수당을 받을 수 있습니다."
      },
      {
        title: "국민내일배움카드",
        body: "5년간 최대 500만 원의 훈련비로 자격증, 어학, K-디지털 트레이닝 등 원하는 교육을 들을 수 있습니다."
      }
    ]
  },
  worker: {
    title: "재직자·근로자를 위한 권익 보호",
    desc: "일터에서 정당한 대우를 받고 안전하게 일할 수 있도록 고용노동부가 함께합니다.",
    items: [
      {
        title: "임금체불·근로조건 상담",
        body: "최저임금 미달, 임금·퇴직금 체불, 부당대우 발생 시 노동포털이나 1350으로 즉시 상담·신고할 수 있습니다."
      },
      {
        title: "육아휴직·근로시간 단축",
        body: "출산과 육아로 일을 멈추지 않도록 육아휴직 급여와 육아기 근로시간 단축 제도를 지원합니다."
      },
      {
        title: "재직자 직무역량 개발",
        body: "재직 중에도 국민내일배움카드를 활용해 야간·주말·온라인 직무교육을 수강할 수 있습니다."
      }
    ]
  },
  employer: {
    title: "사업주·기업을 위한 지원 정책",
    desc: "안정적인 고용 유지와 안전한 일터 조성을 위한 재정·기술 지원을 제공합니다.",
    items: [
      {
        title: "고용유지·채용 장려금",
        body: "경영이 어려울 때 고용유지지원금을, 청년·고령자 등 신규 채용 시 각종 채용장려금을 지원합니다."
      },
      {
        title: "안전보건관리체계 컨설팅",
        body: "중대재해 예방을 위해 위험성평가 및 안전시설 개선 비용과 전문 컨설팅을 지원받을 수 있습니다."
      },
      {
        title: "사업주 직업훈련 지원",
        body: "소속 근로자의 직무능력 향상을 위해 기업 자체 또는 위탁 훈련 비용을 환급·지원합니다."
      }
    ]
  },
  vulnerable: {
    title: "청년·육아·중장년 맞춤 지원",
    desc: "생애주기별 특성에 맞춘 촘촘한 고용·복지 연계 서비스를 제공합니다.",
    items: [
      {
        title: "청년 일경험·도약 지원",
        body: "직무 경험을 쌓을 수 있는 청년 일경험 프로그램과 장기근속을 돕는 장려금 제도를 운영합니다."
      },
      {
        title: "일·가정 양립 지원 확대",
        body: "배우자 출산휴가, 난임치료휴가, 육아휴직 급여 등 부모가 함께 돌보는 일터 문화를 확산합니다."
      },
      {
        title: "중장년 내일센터 지원",
        body: "40세 이상 중장년층을 대상으로 생애경력설계, 전직지원, 재취업 알선 서비스를 무료로 제공합니다."
      }
    ]
  }
};

const FAQS = [
  {
    q: "실업급여를 받으려면 어떤 조건을 충족해야 하나요?",
    a: "이직일 이전 18개월 동안 고용보험 피보험단위기간이 통산 180일 이상이어야 하며, 경영상 해고·계약만료 등 비자발적 사유로 퇴사하고 적극적인 재취업 의사가 있어야 합니다."
  },
  {
    q: "임금이나 퇴직금을 제때 받지 못했을 때는 어디에 신고하나요?",
    a: "고용노동부 노동포털 누리집에서 온라인으로 임금체불 진정을 접수하거나, 사업장 관할 지방고용노동관서 민원실에 방문하여 신고할 수 있습니다. (상담: 1350)"
  },
  {
    q: "국민내일배움카드는 재직자도 발급받을 수 있나요?",
    a: "네, 가능합니다. 구직자뿐만 아니라 재직자, 자영업자 등 역량 개발이 필요한 국민이라면 고용24에서 신청하여 훈련비를 지원받을 수 있습니다(일부 고소득자·공무원 등 제외)."
  },
  {
    q: "직장 내 괴롭힘을 당했을 때 어떻게 대처해야 하나요?",
    a: "먼저 사내 인사팀이나 고충처리창구에 신고하여 사업주의 조사 및 보호조치를 요구할 수 있습니다. 회사가 적절한 조치를 하지 않거나 불이익을 주면 지방고용노동관서에 신고할 수 있습니다."
  },
  {
    q: "육아휴직은 언제까지, 얼마나 사용할 수 있고 급여는 어떻게 신청하나요?",
    a: "만 8세 또는 초등학교 2학년 이하 자녀를 둔 근로자는 자녀 1명당 기본 1년(부모 모두 일정 기간 이상 사용 등 요건 충족 시 최대 1년 6개월)까지 육아휴직을 사용할 수 있습니다. 생후 18개월 이내 자녀를 둔 부모가 함께 또는 순차적으로 사용하면 '6+6 부모육아휴직제'를 통해 첫 6개월간 급여가 상향 지원됩니다. 휴직 개시 30일 전까지 사업주에게 신청하고, 급여는 고용24 또는 관할 고용센터에서 신청할 수 있습니다."
  },
  {
    q: "고용노동부 관련 각종 신청은 어디서 한 번에 할 수 있나요?",
    a: "통합 고용서비스 포털인 '고용24'에서 구직등록, 실업급여 신청, 국민내일배움카드 발급, 모성보호 급여 등 주요 서비스를 원스톱으로 이용할 수 있습니다."
  }
];

let activeCategory = "all";
let searchQuery = "";

const tasksGrid = document.getElementById("tasksGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const resetFilterBtn = document.getElementById("resetFilterBtn");
const categoryButtons = document.querySelectorAll(".tab-btn");
const tagButtons = document.querySelectorAll(".tag-btn");
const personaButtons = document.querySelectorAll(".persona-btn");
const personaPanel = document.getElementById("personaPanel");
const faqList = document.getElementById("faqList");

const modal = document.getElementById("taskModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalDetails = document.getElementById("modalDetails");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

function renderTasks() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = TASKS.filter((task) => {
    const matchCategory = activeCategory === "all" || task.category === activeCategory;
    const matchQuery =
      !q ||
      task.title.toLowerCase().includes(q) ||
      task.summary.toLowerCase().includes(q) ||
      task.categoryLabel.toLowerCase().includes(q) ||
      task.target.toLowerCase().includes(q) ||
      task.benefit.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  resultCount.textContent = `총 ${filtered.length}개 주요 업무`;

  if (filtered.length === 0) {
    tasksGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  tasksGrid.innerHTML = filtered
    .map(
      (task) => `
      <article class="task-card" tabindex="0" data-id="${task.id}" role="button" aria-label="${task.title} 상세 보기">
        <div class="task-card-top">
          <span class="task-badge">${task.categoryLabel}</span>
        </div>
        <h3>${task.title}</h3>
        <p>${task.summary}</p>
        <span class="task-more">자세히 보기 →</span>
      </article>
    `
    )
    .join("");
}

function openModal(taskId) {
  const task = TASKS.find((item) => item.id === taskId);
  if (!task) return;

  modalCategory.textContent = task.categoryLabel;
  modalTitle.textContent = task.title;
  modalSummary.textContent = task.summary;
  modalDetails.innerHTML = `
    <div class="modal-detail-row">
      <strong>지원 대상</strong>
      <span>${task.target}</span>
    </div>
    <div class="modal-detail-row">
      <strong>주요 지원 내용</strong>
      <span>${task.benefit}</span>
    </div>
    <div class="modal-detail-row">
      <strong>신청 및 이용 방법</strong>
      <span>${task.howTo}</span>
    </div>
    <div class="modal-detail-row">
      <strong>문의처</strong>
      <span>${task.contact}</span>
    </div>
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

function renderPersona(key) {
  const data = PERSONAS[key];
  if (!data) return;

  personaPanel.innerHTML = `
    <div class="persona-header">
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
    </div>
    <div class="persona-items">
      ${data.items
        .map(
          (item) => `
          <div class="persona-item">
            <strong>${item.title}</strong>
            <p>${item.body}</p>
          </div>
        `
        )
        .join("")}
    </div>
  `;
}

function renderFaqs() {
  faqList.innerHTML = FAQS.map(
    (faq, idx) => `
      <div class="faq-item${idx === 0 ? " open" : ""}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0}">${faq.q}</button>
        <div class="faq-answer" ${idx === 0 ? "" : "hidden"}>${faq.a}</div>
      </div>
    `
  ).join("");
}

// 이벤트 바인딩
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderTasks();
  });
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  searchQuery = searchInput.value;
  renderTasks();
  document.getElementById("core-tasks").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  renderTasks();
});

tagButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    searchQuery = btn.dataset.keyword;
    searchInput.value = searchQuery;
    activeCategory = "all";
    categoryButtons.forEach((b) => {
      const isAll = b.dataset.category === "all";
      b.classList.toggle("active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });
    renderTasks();
    document.getElementById("core-tasks").scrollIntoView({ behavior: "smooth" });
  });
});

resetFilterBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  activeCategory = "all";
  categoryButtons.forEach((b) => {
    const isAll = b.dataset.category === "all";
    b.classList.toggle("active", isAll);
    b.setAttribute("aria-selected", String(isAll));
  });
  renderTasks();
});

tasksGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".task-card");
  if (card) openModal(card.dataset.id);
});

tasksGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".task-card");
    if (card) {
      e.preventDefault();
      openModal(card.dataset.id);
    }
  }
});

modalCloseBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

personaButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    personaButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderPersona(btn.dataset.persona);
  });
});

faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-question");
  if (!btn) return;
  const item = btn.parentElement;
  const answer = item.querySelector(".faq-answer");
  const isOpen = item.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
  answer.hidden = !isOpen;
});

mobileMenuBtn.addEventListener("click", () => {
  const isHidden = mobileNav.hidden;
  mobileNav.hidden = !isHidden;
  mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
});

mobileNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }
});

// 초기 렌더링
renderTasks();
renderPersona("jobseeker");
renderFaqs();
