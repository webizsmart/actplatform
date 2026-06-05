// ==========================================================================
// 1. DATA INFRASTRUCTURE (PROPERTIES & POST-SETTLEMENT CASE STUDIES)
// ==========================================================================

const INITIAL_PROPERTIES = [
  {
    id: "prop-01",
    caseNumber: "2025 타경 10243",
    title: "테슬라 모델Y 롱레인지 AWD",
    year: "2022년식",
    mileage: "22,500 km",
    color: "화이트",
    court: "서울중앙지방법원 경매 3계",
    appraisedValue: 58000000, // 5,800만 원
    lowestValue: 40600000,    // 4,060만 원 (70%)
    biddingDate: "2026-07-15",
    accidentHistory: "무사고 (1인 소유, 단순 보험 이력 1건)",
    encarAverage: 54500000,   // 엔카 소매 시세 평균
    status: "유찰 1회",
    thumbnail: "⚡",
    type: "car"
  },
  {
    id: "prop-02",
    caseNumber: "2025 타경 4082",
    title: "제네시스 G80 2.5T AWD",
    year: "2021년식",
    mileage: "45,000 km",
    color: "블랙",
    court: "수원지방법원 경매 1계",
    appraisedValue: 48000000, // 4,800만 원
    lowestValue: 33600000,    // 3,360만 원 (70%)
    biddingDate: "2026-07-22",
    accidentHistory: "단순 휀더 교환 1건",
    encarAverage: 43500000,   // 엔카 소매 시세 평균
    status: "유찰 1회",
    thumbnail: "🚗",
    type: "car"
  },
  {
    id: "prop-03",
    caseNumber: "2025 타경 9811",
    title: "현대 투싼 하이브리드 인스퍼레이션",
    year: "2022년식",
    mileage: "31,000 km",
    color: "그레이",
    court: "인천지방법원 경매 5계",
    appraisedValue: 31000000, // 3,100만 원
    lowestValue: 21700000,    // 21,700만 원 (70%)
    biddingDate: "2026-07-19",
    accidentHistory: "완전 무사고 (미세 누유 없음)",
    encarAverage: 28500000,   // 엔카 소매 시세 평균
    status: "유찰 1회",
    thumbnail: "🚙",
    type: "car"
  }
];

const PAST_REPORTS = [
  {
    id: "past-01",
    caseNumber: "2024 타경 51042",
    title: "마포래미안푸르지오 34평형",
    meta: "2014년 준공 · 84㎡ · 고층 (15층)",
    date: "2025-10-12 낙찰",
    appraisedValue: 1850000000,
    bidPrice: 1485000000,
    loanAmount: 1040000000,
    exitPrice: 1720000000,
    exitPeriod: "8개월",
    taxAcquisition: 49000000,
    taxTransfer: 25000000,
    miscCost: 15000000,
    netProfit: 146000000,
    roi: 31.8, // 자기자본 4.61억 대비
    verdict: "🎉 대박 낙찰 (인수 후 리모델링 엑시트)",
    review: "말소기준권리 이후 소멸하는 깨끗한 등기부. 임차인 대항력 없음(인수금 0원). 명도 역시 합의 이사비 250만 원 수준에서 신속 마감. 취득 후 도배/화장실 가성비 인테리어 시행 후 8개월 만에 실거래 17.2억 원 매도로 연환산 ROI 47% 초과 달성."
  },
  {
    id: "past-02",
    caseNumber: "2024 타경 8114",
    title: "아우디 A6 45 TFSI 프리미엄",
    meta: "2020년식 · 52,000 km · 수입 세단",
    date: "2025-11-04 낙찰",
    appraisedValue: 42000000,
    bidPrice: 27200000,
    loanAmount: 19000000,
    exitPrice: 36000000,
    exitPeriod: "2개월",
    taxAcquisition: 1900000,
    taxTransfer: 0,
    miscCost: 1700000,
    netProfit: 5200000,
    roi: 49.0, // 자기자본 1,060만 원 대비
    verdict: "🚙 단기 상품화 성공 (소매 채널 신속 매각)",
    review: "법원 감정서상 우측 휀더 단순 교환 1건 이력 확인되어 최저가 매각까지 2회 유찰 대기 후 단독 입찰. 타이어 교체 및 프리미엄 광택 작업(소요 120만 원) 후 직영 상사 제휴 채널을 통해 3,600만 원 소매 매도 엑시트 완료. 자금 회전 60일 컷 성공."
  },
  {
    id: "past-03",
    caseNumber: "2024 타경 10931",
    title: "송도 더샵 퍼스트월드 오피스텔",
    meta: "2009년 준공 · 102㎡ · 중층 (22층)",
    date: "2025-08-20 낙찰",
    appraisedValue: 31000000, // 원금액 3억1천만
    appraisedValue: 310000000,
    bidPrice: 217000000,
    loanAmount: 170000000,
    exitPrice: 285000000,
    exitPeriod: "5개월",
    taxAcquisition: 9900000,
    taxTransfer: 12000000,
    miscCost: 4000000,
    netProfit: 42100000,
    roi: 69.1, // 자기자본 6,090만 원 대비
    verdict: "🏢 갭투자 연계 매도 (전세 임차인 인수 전환)",
    review: "낙찰 후 명도 진행 시 기존 임차인이 보증금 상당액을 배당금으로 정상 수령하도록 정비하여 별도 분쟁 없이 퇴거 완료. 이후 신규 전세 2.2억 원 세팅하여 투자 자금을 전액 회수한 뒤, 5개월 차에 법인 임대 사업자에게 2.85억 원에 최종 매도 완료."
  }
];

const SCRAPE_TEMPLATES = {
  encar: {
    title: "포르쉐 타이칸 4S (전기)",
    year: "2021년식",
    mileage: "18,400 km",
    color: "크레용 (그레이)",
    appraisedValue: 135000000,
    lowestValue: 94500000,
    encarAverage: 125000000,
    accidentHistory: "완전 무사고 (단순 휠 긁힘 외 외관 A급)",
    court: "서울남부지방법원 경매 2계",
    caseNumber: "2025 타경 19385",
    status: "유찰 1회",
    biddingDate: "2026-08-02",
    thumbnail: "⚡",
    type: "car",
    url: "https://www.encar.com/vehicle/detail/porsche-taycan"
  },
  naver: {
    title: "마포자이 3차 84㎡ (아파트)",
    year: "2018년 준공",
    mileage: "12층 / 25층",
    color: "남향 (로얄동)",
    appraisedValue: 1600000000,
    lowestValue: 1280000000,
    encarAverage: 1520000000,
    accidentHistory: "임차인 대항력 없음 (등기상 권리 부담 0원)",
    court: "서울서부지방법원 경매 1계",
    caseNumber: "2025 타경 44922",
    status: "유찰 1회",
    biddingDate: "2026-07-28",
    thumbnail: "🏢",
    type: "realestate",
    url: "https://land.naver.com/article/detail/mapo-xi-3"
  }
};

// ==========================================================================
// 2. STATE MANAGEMENT
// ==========================================================================

let state = {
  properties: [...INITIAL_PROPERTIES],
  selectedProp: INITIAL_PROPERTIES[0],
  targetMargin: 20, // default target margin %
  activeTab: "workspace", // 'workspace', 'past-reports', 'extension-guide', 'admin-panel'
  myReports: [],
  generatedReport: null,
  isGenerating: false,
  genStep: 0,
  toastMessage: "",
  customApiKey: "",
  
  // Extension Simulator state
  extensionState: {
    activeSite: 'encar', // 'encar' or 'naver'
    scrapingStatus: 'idle', // 'idle', 'scraping', 'completed'
    logs: [],
    extractedData: null
  },
  
  // Admin logs
  adminLogs: [
    { time: "16:01:05", type: "info", text: "대법원 법원경매 데이터베이스 인프라 동기화 완료." },
    { time: "16:02:11", type: "info", text: "시세 수집 자동화 데몬 백그라운드 구동 중..." }
  ]
};

// ==========================================================================
// 3. CORE CALCULATIONS
// ==========================================================================

function calculateMetrics(prop, margin) {
  const marketVal = prop.encarAverage;
  const targetProfit = marketVal * (margin / 100);
  const recommendedBid = marketVal - targetProfit;
  const isFeasible = recommendedBid >= prop.lowestValue;
  
  return {
    targetProfit,
    recommendedBid,
    isFeasible,
    marginAmount: targetProfit
  };
}

// ==========================================================================
// 4. UI RENDER ENGINE (STATE TO DOM)
// ==========================================================================

function showToast(msg) {
  state.toastMessage = msg;
  
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span class="toast-dot"></span>
    <span>${msg}</span>
  `;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = "toastSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function selectProperty(id) {
  const found = state.properties.find(p => p.id === id);
  if (found) {
    state.selectedProp = found;
    state.generatedReport = null; // Close active report on property change
    renderWorkspace();
    addAdminLog(`세부 분석 대상 변경: ${found.title} (${found.caseNumber})`, "info");
  }
}

function handleMarginChange(val) {
  state.targetMargin = parseInt(val, 10);
  document.getElementById("slider-val").textContent = state.targetMargin + "%";
  
  // Update calculations in real-time
  const metrics = calculateMetrics(state.selectedProp, state.targetMargin);
  
  // Update Recommend Bid
  const recBidE = document.getElementById("metric-rec-bid");
  recBidE.textContent = Math.round(metrics.recommendedBid / 10000).toLocaleString() + "만 원 이하";
  
  // Update Target Profit
  const targetProfE = document.getElementById("metric-target-profit");
  targetProfE.textContent = Math.round(metrics.targetProfit / 10000).toLocaleString() + "만 원";
  
  // Update Feasibility status
  const feasibilityContainer = document.getElementById("metric-feasibility-container");
  if (metrics.isFeasible) {
    feasibilityContainer.className = "metric-feasibility feasible-yes";
    feasibilityContainer.innerHTML = `<span class="feasibility-dot"></span>입찰 적격 (추천가 ≥ 최저가)`;
  } else {
    feasibilityContainer.className = "metric-feasibility feasible-no";
    feasibilityContainer.innerHTML = `<span class="feasibility-dot"></span>유찰 관망 권장 (추천가 < 최저가)`;
  }
  
  // Update Positioning Map
  updatePositionMap(state.selectedProp, metrics);
}

function updatePositionMap(prop, metrics) {
  const lowest = prop.lowestValue;
  const retail = prop.encarAverage;
  const rec = metrics.recommendedBid;
  
  // Calculate relative percentages
  // We offset min as lowest * 0.9 and max as retail * 1.1 to give visual padding
  const minVal = lowest * 0.85;
  const maxVal = retail * 1.05;
  const range = maxVal - minVal;
  
  const getPct = (val) => {
    let pct = ((val - minVal) / range) * 100;
    return Math.min(Math.max(pct, 5), 95); // bounds check
  };
  
  const lowestPct = getPct(lowest);
  const recPct = getPct(rec);
  const retailPct = getPct(retail);
  
  // Update Track Segments
  const segLowest = document.getElementById("seg-lowest");
  const segRec = document.getElementById("seg-rec");
  const segRetail = document.getElementById("seg-retail");
  
  segLowest.style.width = lowestPct + "%";
  segRec.style.width = Math.max(0, recPct - lowestPct) + "%";
  segRetail.style.width = Math.max(0, 100 - recPct) + "%";
  
  // Position Markers
  const mLowest = document.getElementById("marker-lowest");
  const mRec = document.getElementById("marker-rec");
  const mRetail = document.getElementById("marker-retail");
  
  mLowest.style.left = lowestPct + "%";
  mRec.style.left = recPct + "%";
  mRetail.style.left = retailPct + "%";
  
  mLowest.innerHTML = `<span>▼</span><span>최저: ${Math.round(lowest/10000)}만</span>`;
  mRec.innerHTML = `<span>▼</span><span>제안: ${Math.round(rec/10000)}만</span>`;
  mRetail.innerHTML = `<span>▼</span><span>시세: ${Math.round(retail/10000)}만</span>`;
}

// Render property list and selected details
function renderWorkspace() {
  const listContainer = document.getElementById("property-list");
  if (!listContainer) return;
  
  listContainer.innerHTML = "";
  
  state.properties.forEach(prop => {
    const isSelected = prop.id === state.selectedProp.id;
    const card = document.createElement("button");
    card.className = `property-card ${isSelected ? 'selected' : ''}`;
    card.onclick = () => selectProperty(prop.id);
    
    card.innerHTML = `
      <div class="property-card-icon">${prop.thumbnail}</div>
      <div class="property-card-body">
        <div class="property-card-header">
          <span class="property-case-no">${prop.caseNumber}</span>
          <span class="property-status-badge ${prop.status.includes('신건') ? 'status-shingun' : 'status-yuchal'}">${prop.status}</span>
        </div>
        <h3 class="property-title">${prop.title}</h3>
        <p class="property-details">${prop.year}식 · ${prop.mileage}</p>
        <div class="property-price-row">
          <span>최저입찰가</span>
          <font>${Math.round(prop.lowestValue / 10000).toLocaleString()}만 원</font>
        </div>
      </div>
    `;
    listContainer.appendChild(card);
  });
  
  // Render details for active property
  const p = state.selectedProp;
  document.getElementById("detail-court").textContent = p.court;
  document.getElementById("detail-title").innerHTML = `${p.title} <span>(${p.year})</span>`;
  document.getElementById("detail-appraised").textContent = p.appraisedValue.toLocaleString() + "원";
  document.getElementById("detail-lowest").textContent = p.lowestValue.toLocaleString() + "원";
  document.getElementById("detail-date").textContent = p.biddingDate;
  document.getElementById("detail-accident").textContent = p.accidentHistory;
  
  // Set Retail Box
  document.getElementById("retail-price-val").textContent = Math.round(p.encarAverage / 10000).toLocaleString() + "만 원";
  
  // Trigger margin/calc update
  handleMarginChange(state.targetMargin);
  document.getElementById("calc-slider").value = state.targetMargin;
}

// Render the Phase 1 Post-Settlement Reports
function renderPastReports() {
  const container = document.getElementById("past-reports-grid");
  if (!container) return;
  
  container.innerHTML = "";
  
  PAST_REPORTS.forEach(rep => {
    const card = document.createElement("div");
    card.className = "past-report-card";
    card.innerHTML = `
      <div>
        <div class="past-card-header">
          <div class="past-case-info">
            <span class="past-case-no">${rep.caseNumber}</span>
            <span class="past-case-date">${rep.date}</span>
          </div>
          <span class="past-case-roi">ROI +${rep.roi}%</span>
        </div>
        <h3 class="past-card-title">${rep.title}</h3>
        <p class="past-card-meta">${rep.meta}</p>
        
        <div class="past-finance-row">
          <div class="past-finance-item">
            <span class="past-finance-lbl">낙찰가</span>
            <span class="past-finance-val">${Math.round(rep.bidPrice / 10000).toLocaleString()}만</span>
          </div>
          <div class="past-finance-item">
            <span class="past-finance-lbl">대출금</span>
            <span class="past-finance-val">${Math.round(rep.loanAmount / 10000).toLocaleString()}만</span>
          </div>
          <div class="past-finance-item">
            <span class="past-finance-lbl">매도가</span>
            <span class="past-finance-val">${Math.round(rep.exitPrice / 10000).toLocaleString()}만</span>
          </div>
          <div class="past-finance-item">
            <span class="past-finance-lbl">순수익</span>
            <span class="past-finance-val highlight-green">${Math.round(rep.netProfit / 10000).toLocaleString()}만</span>
          </div>
        </div>
        
        <div class="past-review-box">
          <h6>AI 사후 마진 피드백</h6>
          <p>${rep.review}</p>
        </div>
      </div>
      
      <div class="past-card-footer">
        <span class="past-verdict-text">${rep.verdict}</span>
        <button class="btn btn-sm btn-primary" onclick="openPastReportDetail('${rep.id}')">분석서 복기</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function openPastReportDetail(id) {
  const rep = PAST_REPORTS.find(r => r.id === id);
  if (!rep) return;
  
  // Format as generated report preview
  const data = {
    summary: `${rep.title}은 감정가 ${Math.round(rep.appraisedValue/10000).toLocaleString()}만 원 대비 낙찰률 ${Math.round((rep.bidPrice/rep.appraisedValue)*100)}%인 ${Math.round(rep.bidPrice/10000).toLocaleString()}만 원에 낙찰받아 최종적으로 ${Math.round(rep.netProfit/10000).toLocaleString()}만 원의 정산 순마진을 엑시트한 과거 실제 성공 사례 리포트입니다.`,
    rightsAnalysis: {
      verdict: "안전 (권리 인수사항 없음)",
      detail: "권리분석 상 하자가 없으며 대항력 있는 임차인이 부재하여 권리 관계가 극히 깨끗했던 물건입니다. 소송 절차 없이 인도 명령 대상으로서 명도가 단기간 내에 수월하게 마감되었습니다."
    },
    marketComparison: {
      encarRange: `${Math.round((rep.exitPrice * 0.95)/10000).toLocaleString()}만 ~ ${Math.round((rep.exitPrice * 1.05)/10000).toLocaleString()}만 원`,
      analysis: `${rep.meta} 스펙에 부합하는 중고 실거래 거래 회전율 분석 결과, 수요 유입이 원활하여 상품화(리모델링/경정비) 후 리드 타임 ${rep.exitPeriod} 이내에 원활히 소매 매도 매칭이 성공하였습니다.`
    },
    biddingStrategy: {
      recommendedBid: `${Math.round(rep.bidPrice/10000).toLocaleString()}만 원`,
      expectedProfit: `낙찰가 대비 대출 ${(rep.loanAmount / rep.bidPrice * 100).toFixed(0)}% 레버리지를 활용하여 취득세 및 공제 비용을 제하고도 자기자본 투입금 대비 최종 ROI ${rep.roi}%를 실현하였습니다.`,
      exitStrategy: `보유 기간 ${rep.exitPeriod} 동안 상품화 완료 후, 실수요 고객 다이렉트 중개/딜러 판매 전략을 입체적으로 적용하여 안전하게 원금을 회수하고 양도 차익을 조기 엑시트함.`
    }
  };
  
  state.generatedReport = {
    id: rep.id,
    generatedAt: "2025년 12월 완료 정산분",
    property: {
      caseNumber: rep.caseNumber,
      title: rep.title,
      year: rep.meta.split(" · ")[0],
      mileage: rep.meta.split(" · ")[1] || "",
      color: rep.meta.split(" · ")[2] || "",
      appraisedValue: rep.appraisedValue,
      lowestValue: rep.bidPrice,
      accidentHistory: "실정산 완료 물건",
      encarAverage: rep.exitPrice
    },
    targetMargin: Math.round(((rep.exitPrice - rep.bidPrice) / rep.exitPrice) * 100),
    data: data
  };
  
  renderReportView();
  
  // Set tab to workspace to show report
  switchTab("workspace");
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render the AI Premium Report View
function renderReportView() {
  const container = document.getElementById("report-view-container");
  const workspaceMain = document.getElementById("workspace-main-view");
  
  if (!state.generatedReport) {
    container.style.display = "none";
    workspaceMain.style.display = "grid";
    return;
  }
  
  container.style.display = "block";
  workspaceMain.style.display = "none";
  
  const rep = state.generatedReport;
  
  // Populate report templates
  document.getElementById("rep-case-no").textContent = rep.property.caseNumber;
  document.getElementById("rep-date").textContent = rep.generatedAt;
  document.getElementById("rep-prop-title").textContent = rep.property.title;
  document.getElementById("rep-prop-specs").textContent = `${rep.property.year}식 · ${rep.property.mileage} · ${rep.property.color}`;
  document.getElementById("rep-prop-accident").textContent = `사고/상태: ${rep.property.accidentHistory}`;
  
  document.getElementById("rep-appraised").textContent = rep.property.appraisedValue.toLocaleString() + "원";
  document.getElementById("rep-lowest").textContent = rep.property.lowestValue.toLocaleString() + "원";
  document.getElementById("rep-margin-pct").textContent = rep.targetMargin + "%";
  
  document.getElementById("rep-summary").textContent = rep.data.summary;
  
  document.getElementById("rep-rights-verdict").textContent = rep.data.rightsAnalysis.verdict;
  document.getElementById("rep-rights-detail").textContent = rep.data.rightsAnalysis.detail;
  
  document.getElementById("rep-market-range").textContent = `시세 범위: ${rep.data.marketComparison.encarRange}`;
  document.getElementById("rep-market-detail").textContent = rep.data.marketComparison.analysis;
  
  document.getElementById("rep-bid-rec").textContent = rep.data.biddingStrategy.recommendedBid;
  document.getElementById("rep-profit-calc").textContent = rep.data.biddingStrategy.expectedProfit;
  document.getElementById("rep-exit-scenario").textContent = rep.data.biddingStrategy.exitStrategy;
}

// Render Admin/Collector Hub
function renderAdminPanel() {
  const tableBody = document.getElementById("admin-db-tbody");
  if (!tableBody) return;
  
  tableBody.innerHTML = "";
  
  state.properties.forEach(p => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><font class="mono">${p.caseNumber}</font></td>
      <td><span class="badge ${p.type === 'car' ? 'encar' : 'naver'}">${p.type === 'car' ? 'Encar' : 'Naver'}</span></td>
      <td><strong>${p.title}</strong></td>
      <td>${p.year}식 · ${p.mileage}</td>
      <td>${Math.round(p.appraisedValue/10000).toLocaleString()}만</td>
      <td>${Math.round(p.encarAverage/10000).toLocaleString()}만</td>
      <td><button class="btn btn-sm" onclick="deleteProperty('${p.id}')">삭제</button></td>
    `;
    tableBody.appendChild(row);
  });
  
  // Render Console logs
  const logStream = document.getElementById("admin-log-stream");
  logStream.innerHTML = "";
  state.adminLogs.forEach(log => {
    const div = document.createElement("div");
    div.className = `log-stream-row ${log.type}`;
    div.innerHTML = `<span>[${log.time}] [${log.type.toUpperCase()}] ${log.text}</span>`;
    logStream.appendChild(div);
  });
  logStream.scrollTop = logStream.scrollHeight;
}

function addAdminLog(text, type = "info") {
  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
  
  state.adminLogs.push({ time: timeStr, type, text });
  
  // Cap logs at 30
  if (state.adminLogs.length > 30) state.adminLogs.shift();
  
  if (state.activeTab === "admin-panel") {
    renderAdminPanel();
  }
}

function deleteProperty(id) {
  // Prevent deleting everything
  if (state.properties.length <= 1) {
    showToast("최소 1개의 경매 물건 데이터가 유지되어야 합니다.");
    return;
  }
  
  state.properties = state.properties.filter(p => p.id !== id);
  
  // Handle fallback if selected property was deleted
  if (state.selectedProp.id === id) {
    state.selectedProp = state.properties[0];
    state.generatedReport = null;
  }
  
  showToast("경매 매물 데이터가 데이터베이스에서 정상 삭제되었습니다.");
  addAdminLog(`매물 데이터 삭제 완료. ID: ${id}`, "info");
  
  if (state.activeTab === "admin-panel") {
    renderAdminPanel();
  } else {
    renderWorkspace();
  }
}

// Toggle Tabs
function switchTab(tabId) {
  state.activeTab = tabId;
  
  // Toggle navigation buttons
  document.querySelectorAll(".nav-btn").forEach(btn => {
    if (btn.getAttribute("data-tab") === tabId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Toggle Tab content panes
  document.querySelectorAll(".tab-content").forEach(pane => {
    if (pane.id === `${tabId}-tab`) {
      pane.classList.add("active");
    } else {
      pane.classList.remove("active");
    }
  });
  
  // Render sub-tabs if necessary
  if (tabId === "workspace") {
    renderWorkspace();
    renderReportView();
  } else if (tabId === "past-reports") {
    renderPastReports();
  } else if (tabId === "extension-guide") {
    renderExtensionSimulator();
  } else if (tabId === "admin-panel") {
    renderAdminPanel();
  }
  
  addAdminLog(`탭 전환됨: ${tabId}`, "info");
}

// ==========================================================================
// 5. CHROME EXTENSION SIMULATOR ENGINE
// ==========================================================================

function switchExtensionSite(site) {
  state.extensionState.activeSite = site;
  state.extensionState.scrapingStatus = 'idle';
  state.extensionState.logs = [];
  state.extensionState.extractedData = null;
  
  renderExtensionSimulator();
}

function renderExtensionSimulator() {
  const viewPort = document.getElementById("mock-browser-viewport");
  if (!viewPort) return;
  
  const ext = state.extensionState;
  const site = ext.activeSite;
  const template = SCRAPE_TEMPLATES[site];
  
  // Address bar URL
  document.getElementById("mock-address-url").textContent = template.url;
  
  // Toggle Site tab buttons
  document.getElementById("btn-switch-encar").className = `btn btn-sm ${site === 'encar' ? 'btn-primary' : ''}`;
  document.getElementById("btn-switch-naver").className = `btn btn-sm ${site === 'naver' ? 'btn-primary' : ''}`;
  
  // Render Left Pane: Retail Site Mockup
  const leftPane = document.getElementById("mock-web-page-pane");
  if (site === 'encar') {
    leftPane.innerHTML = `
      <div class="flex justify-between items-start">
        <span class="mock-site-badge site-encar">Encar 중고차 소매상사</span>
        <span style="font-size:10px; color:#ef4444; font-weight:700;">★ 무사고 진단 차량</span>
      </div>
      <h3 class="mock-page-title">${template.title}</h3>
      <p class="mock-page-price">판매가격: <strong style="color:#ef4444; font-size:1.15rem;">${(template.encarAverage/10000).toLocaleString()}만원</strong></p>
      
      <div class="mock-page-hero-img">🏎️ Porsche Taycan 4S</div>
      
      <table class="mock-page-options-table">
        <tr>
          <td class="lbl">차량 기본 정보</td>
          <td class="val">${template.year} | ${template.mileage} | ${template.color}</td>
        </tr>
        <tr>
          <td class="lbl">보험 이력</td>
          <td class="val">${template.accidentHistory}</td>
        </tr>
        <tr>
          <td class="lbl">판매점 정보</td>
          <td class="val">서울 가양동 오토갤러리 (제휴 딜러 인증 차량)</td>
        </tr>
      </table>
    `;
  } else {
    leftPane.innerHTML = `
      <div class="flex justify-between items-start">
        <span class="mock-site-badge site-naver">NAVER 부동산 시세정보</span>
        <span style="font-size:10px; color:#03c75a; font-weight:700;">● 매물번호 2608311</span>
      </div>
      <h3 class="mock-page-title">${template.title}</h3>
      <p class="mock-page-price">호가/시세 평균: <strong style="color:#03c75a; font-size:1.15rem;">${(template.encarAverage/100000000).toFixed(1)}억 원</strong></p>
      
      <div class="mock-page-hero-img">🏢 Mapo Xi Apartment</div>
      
      <table class="mock-page-options-table">
        <tr>
          <td class="lbl">평형 및 층수</td>
          <td class="val">${template.year} | ${template.mileage} | ${template.color}</td>
        </tr>
        <tr>
          <td class="lbl">권리 관계</td>
          <td class="val">${template.accidentHistory}</td>
        </tr>
        <tr>
          <td class="lbl">부동산 중개</td>
          <td class="val">자이 퍼스트 공인중개사사무소 (대표 공인중개사 검증)</td>
        </tr>
      </table>
    `;
  }
  
  // Render Right Pane: Chrome Extension Side Panel
  const sidebar = document.getElementById("mock-extension-sidebar");
  let innerSidebarHtml = `
    <div class="extension-sidebar-header">
      <div class="extension-sidebar-logo">⚡</div>
      <span class="extension-sidebar-title">옥션에이아이 데이터 컬렉터</span>
    </div>
  `;
  
  if (ext.scrapingStatus === 'idle') {
    innerSidebarHtml += `
      <div style="text-align:center; padding:40px 10px; color:var(--text-muted);">
        <div style="font-size:2rem; margin-bottom:12px;">🔌</div>
        <p style="font-size:11px; line-height:1.4; margin-bottom:16px;">
          서버 우회 크롤러 차단 감지됨.<br>본 크롬 확장 프로그램을 켜서 브라우저 세션의 DOM을 직접 읽어오십시오.
        </p>
        <button class="btn btn-sm btn-primary w-full" id="btn-run-scrape" onclick="simulateScraping()">
          DOM 데이터 수집하기
        </button>
      </div>
    `;
  } else if (ext.scrapingStatus === 'scraping') {
    innerSidebarHtml += `
      <div style="text-align:center; padding:16px 0;">
        <span class="feasibility-dot" style="background-color:var(--accent-cyan); display:inline-block; animation:pulseLight 1s infinite; width:12px; height:12px; border-radius:50%;"></span>
        <p style="font-size:11px; margin-top:8px; font-weight:700; color:var(--accent-cyan);">DOM 데이터 분석 및 추출 중...</p>
      </div>
      
      <div class="extension-status-log" id="ext-log-box"></div>
      
      <button class="btn btn-sm w-full" disabled>데이터 분석 중...</button>
    `;
  } else if (ext.scrapingStatus === 'completed') {
    innerSidebarHtml += `
      <div style="margin-bottom:16px;">
        <span style="font-size:9px; font-weight:800; color:var(--accent-emerald); background-color:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.2); padding:2px 8px; border-radius:20px; display:inline-block; margin-bottom:12px;">
          ✓ 수집 완료 (정합성 100%)
        </span>
        
        <div class="extension-input-card">
          <label>사건번호 자동 매칭</label>
          <span class="mono">${template.caseNumber}</span>
        </div>
        <div class="extension-input-card">
          <label>추출된 소매 시세</label>
          <span class="highlight">${(template.encarAverage).toLocaleString()} 원</span>
        </div>
        <div class="extension-input-card">
          <label>물건명 및 스펙</label>
          <span>${template.title} (${template.year})</span>
        </div>
      </div>
      
      <button class="btn btn-sm btn-primary w-full" onclick="pushScrapedDataToDashboard()" style="background:linear-gradient(135deg, #10b981 0%, #059669 100%); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);">
        본 사이트 대시보드로 전송
      </button>
      <button class="btn btn-sm w-full" onclick="resetExtensionState()" style="margin-top:6px; font-size:10px; padding:4px;">
        다시 추출하기
      </button>
    `;
  }
  
  sidebar.innerHTML = innerSidebarHtml;
  
  // If we are currently scraping, start printing logs
  if (ext.scrapingStatus === 'scraping') {
    printExtLogs();
  }
}

function simulateScraping() {
  state.extensionState.scrapingStatus = 'scraping';
  state.extensionState.logs = [
    "접속 포트: chrome.runtime.connect()...",
    "대상 페이지 DOM 트리 분석 완료.",
    "정합 필터: [class^='encar_detail_table'] 감지.",
    "시세 매핑 완료: " + (SCRAPE_TEMPLATES[state.extensionState.activeSite].encarAverage / 10000).toLocaleString() + "만원",
    "등본/권리 데이터 연동: " + SCRAPE_TEMPLATES[state.extensionState.activeSite].accidentHistory,
    "데이터 전송 준비 완료."
  ];
  
  renderExtensionSimulator();
}

function printExtLogs() {
  const logBox = document.getElementById("ext-log-box");
  if (!logBox) return;
  
  let currentLogIdx = 0;
  logBox.innerHTML = "";
  
  const interval = setInterval(() => {
    if (currentLogIdx < state.extensionState.logs.length) {
      const line = document.createElement("span");
      line.textContent = `> ${state.extensionState.logs[currentLogIdx]}`;
      logBox.appendChild(line);
      logBox.scrollTop = logBox.scrollHeight;
      currentLogIdx++;
    } else {
      clearInterval(interval);
      state.extensionState.scrapingStatus = 'completed';
      state.extensionState.extractedData = SCRAPE_TEMPLATES[state.extensionState.activeSite];
      renderExtensionSimulator();
      showToast("확장 프로그램에서 DOM 데이터 추출에 성공하였습니다!");
      addAdminLog(`크롬 확장 수집 완료: ${state.extensionState.extractedData.title}`, "success");
    }
  }, 600);
}

function pushScrapedDataToDashboard() {
  const data = state.extensionState.extractedData;
  if (!data) return;
  
  // Check if case number is already in database
  const exists = state.properties.some(p => p.caseNumber === data.caseNumber);
  
  if (exists) {
    showToast("이미 데이터베이스에 등록되어 있는 사건번호입니다.");
    return;
  }
  
  // Add to properties array
  const newProp = {
    id: `prop-${Date.now()}`,
    caseNumber: data.caseNumber,
    title: data.title,
    year: data.year,
    mileage: data.mileage,
    color: data.color,
    court: data.court,
    appraisedValue: data.appraisedValue,
    lowestValue: data.lowestValue,
    biddingDate: data.biddingDate,
    accidentHistory: data.accidentHistory,
    encarAverage: data.encarAverage,
    status: data.status,
    thumbnail: data.thumbnail,
    type: data.type
  };
  
  state.properties.unshift(newProp);
  state.selectedProp = newProp;
  state.generatedReport = null; // reset report view
  
  showToast("🎉 확장 프로그램 데이터 수집본이 워크스페이스에 즉시 연동되었습니다!");
  addAdminLog(`확장 동기화 성공: ${newProp.title} 대시보드 강제 매핑`, "success");
  
  // Reset ext state
  resetExtensionState();
  
  // Jump to workspace
  switchTab("workspace");
}

function resetExtensionState() {
  state.extensionState.scrapingStatus = 'idle';
  state.extensionState.logs = [];
  state.extensionState.extractedData = null;
  renderExtensionSimulator();
}

// ==========================================================================
// 6. MODAL & AI GENERATING INTERACTION
// ==========================================================================

function openPaymentModal() {
  // Update modal text before opening
  document.getElementById("modal-case-no").textContent = state.selectedProp.caseNumber;
  document.getElementById("modal-prop-title").textContent = state.selectedProp.title;
  document.getElementById("modal-margin-pct").textContent = state.targetMargin + "%";
  
  const totalAmount = 50000;
  document.getElementById("modal-total-price").textContent = totalAmount.toLocaleString() + " 원";
  
  document.getElementById("payment-modal").classList.add("active");
}

function closePaymentModal() {
  document.getElementById("payment-modal").classList.remove("active");
}

function executePaymentSimulation() {
  closePaymentModal();
  
  // Trigger AI Report loading screen
  state.isGenerating = true;
  state.genStep = 1;
  renderWorkspaceAndLoadingScreen();
  
  // Progress stepper intervals
  const steps = [
    "국토교통부 실거래 데이터셋 수집 및 연동 중...",
    "엔카/KB차차차 소매 매물 매칭 및 시세 추이 분석 중...",
    "등기부등본 및 권리 관계 법원 특수 하자 정합 검증 중...",
    "Gemini AI 최고 수익률 입찰 제안서 종합 빌드 완료."
  ];
  
  let currentStep = 1;
  const interval = setInterval(() => {
    currentStep++;
    if (currentStep <= 4) {
      state.genStep = currentStep;
      addAdminLog(`AI 분석 정합 매칭 ${currentStep}/4 완료.`, "info");
      renderLoadingScreenSteps();
    } else {
      clearInterval(interval);
      generateAIReportContent();
    }
  }, 1200);
}

function renderWorkspaceAndLoadingScreen() {
  const mainWorkspace = document.getElementById("workspace-main-view");
  const reportView = document.getElementById("report-view-container");
  const loadingView = document.getElementById("ai-generating-view");
  
  if (state.isGenerating) {
    mainWorkspace.style.display = "none";
    reportView.style.display = "none";
    loadingView.style.display = "block";
    
    renderLoadingScreenSteps();
  } else {
    loadingView.style.display = "none";
  }
}

function renderLoadingScreenSteps() {
  const stepsEl = document.getElementById("loading-stepper-container");
  if (!stepsEl) return;
  
  const stepItems = [
    { num: 1, text: "1단계: 국토교통부 실거래 정보 및 시세 가이드라인 취합" },
    { num: 2, text: "2단계: 소매 사이트(Encar, Naver) 매물 매칭 및 감가 감별" },
    { num: 3, text: "3단계: 등기부 등본 요약 및 인수 권리 의무 정비" },
    { num: 4, text: "4단계: 최고 수익 낙찰 입찰 금액 시나리오 최종 수립" }
  ];
  
  stepsEl.innerHTML = "";
  stepItems.forEach(step => {
    let statusClass = "";
    let icon = "⚪";
    
    if (state.genStep > step.num) {
      statusClass = "completed";
      icon = "✅";
    } else if (state.genStep === step.num) {
      statusClass = "active";
      icon = "⚡";
    }
    
    const div = document.createElement("div");
    div.className = `step-row ${statusClass}`;
    div.innerHTML = `
      <span class="step-icon">${icon}</span>
      <span>${step.text}</span>
    `;
    stepsEl.appendChild(div);
  });
}

// Generate the AI report, calling actual Gemini API if API key is provided
async function generateAIReportContent() {
  const prop = state.selectedProp;
  const margin = state.targetMargin;
  const metrics = calculateMetrics(prop, margin);
  
  // Custom API key check
  const apiKeyInput = document.getElementById("gemini-api-key-input");
  state.customApiKey = apiKeyInput ? apiKeyInput.value.trim() : "";
  
  if (state.customApiKey) {
    addAdminLog("Gemini API 사용자 키 확인됨. 실시간 리포트 생성 요청 전송...", "info");
    
    const systemPrompt = `
      당신은 부동산 및 자동차 경매 최고의 권리분석 및 낙찰 수익 분석 에이전트입니다. 
      사용자가 선택한 경매물건의 상세 정보와 본인이 타깃으로 삼는 마진비율(%) 정보를 기반으로 완벽한 투자 분석 보고서를 JSON 규격으로 작성해 주어야 합니다. 
      반드시 아래 정의된 JSON 구조만 반환하며, Markdown 마크업 없이 순수 JSON 문자열로만 응답하십시오.
    `;

    const userQuery = `
      [경매 물건 상세 정보]
      - 사건번호: ${prop.caseNumber}
      - 차량/물건명: ${prop.title} (${prop.year}, ${prop.mileage}, 색상: ${prop.color})
      - 관할 법원: ${prop.court}
      - 감정가: ${prop.appraisedValue.toLocaleString()}원
      - 최저입찰가: ${prop.lowestValue.toLocaleString()}원
      - 엔카/시장 소매 평균 시세: ${prop.encarAverage.toLocaleString()}원
      - 사고유무 및 특이사항: ${prop.accidentHistory}
      
      [투자자 희망 조건]
      - 타깃 희망 투자 수익 마진률: ${margin}%
      
      위 조건을 바탕으로 실거래 및 엔카 시세를 상정 분석하여, 낙찰받은 뒤 안전하게 수익을 남기고 엑시트할 수 있도록 아래 JSON 프로퍼티 양식에 맞는 데이터를 알차게 작성해주세요. 
      금액 표기는 명확하게 원 단위 혹은 만 원 단위로 정확히 계산하여 표기하십시오.
    `;

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            summary: { "type": "STRING", "description": "물건에 대한 예리하고 통찰력 있는 한줄 요약 및 핵심 투자 가치" },
            rightsAnalysis: {
              "type": "OBJECT",
              "properties": {
                "verdict": { "type": "STRING", "description": "인수 권리 유무 요약 (예: 안전, 주의, 인수금 발생 가능성 등)" },
                "detail": { "type": "STRING", "description": "말소기준권리와 인도 및 채권자 관계, 특이 압류 배당금에 대한 입찰자 입장 요약 분석" }
              },
              "required": ["verdict", "detail"]
            },
            marketComparison: {
              "type": "OBJECT",
              "properties": {
                "encarRange": { "type": "STRING", "description": "시장 실제 소매 시세 범위 (예: 5,200만원 ~ 5,600만원)" },
                "analysis": { "type": "STRING", "description": "해당 대상의 거래 회전율 및 최근 시장 인기도 분석" }
              },
              "required": ["encarRange", "analysis"]
            },
            biddingStrategy: {
              "type": "OBJECT",
              "properties": {
                "recommendedBid": { "type": "STRING", "description": "추천 입찰가 범위 제시 및 그 타당한 근거" },
                "expectedProfit": { "type": "STRING", "description": "희망 마진 만족을 위한 세부 마진 산식과 순이익 전망" },
                "exitStrategy": { "type": "STRING", "description": "낙찰 후 상품화, 매수 고객 다이렉트 매칭 혹은 딜러 제휴 채널 매도 전략 및 소요 기간" }
              },
              "required": ["recommendedBid", "expectedProfit", "exitStrategy"]
            }
          },
          required: ["summary", "rightsAnalysis", "marketComparison", "biddingStrategy"]
        }
      }
    };

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${state.customApiKey}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error("API Response Error: " + response.statusText);
      }
      
      const json = await response.json();
      const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsedData = JSON.parse(text);
      
      finalizeReport(parsedData);
      return;
    } catch (e) {
      addAdminLog(`Gemini API 호출 에러: ${e.message}. 가성비 오프라인 AI 엔진으로 대체 연동합니다.`, "error");
      showToast("API 키 오류 또는 한도 초과로 로컬 정합 분석서가 발행되었습니다.");
    }
  }

  // Fallback Mock Logic generating highly dynamic data based on property attributes
  const typeLabel = prop.type === 'car' ? '중고차' : '부동산';
  const marginAmt = Math.round(metrics.targetProfit / 10000).toLocaleString();
  const recBidAmt = Math.round(metrics.recommendedBid / 10000).toLocaleString();
  const lowestAmt = Math.round(prop.lowestValue / 10000).toLocaleString();
  const retailAmt = Math.round(prop.encarAverage / 10000).toLocaleString();
  
  const fallbackData = {
    summary: `${prop.title}은 최저 매각 금액 ${lowestAmt}만 원이 시장 소매 평균가 대비 약 ${(100 - (prop.lowestValue / prop.encarAverage * 100)).toFixed(0)}% 낮아, 마진 시나리오 달성이 충분히 가능해 보이는 핵심 기회형 ${typeLabel} 물건입니다.`,
    rightsAnalysis: {
      verdict: "안전 (인수 권리 사항 없음)",
      detail: `법원 송달 서류 및 매각물건명세서 대조 결과 말소기준등기 이후 소멸하는 권리로 구성되어 입찰자가 추가 부담해야 하는 미공시 권리 인수가액은 0원입니다. 차량 인도/부동산 인도명령 절차 역시 30일 이내 종결 가능한 수준의 난이도입니다.`
    },
    marketComparison: {
      encarRange: `${Math.round(prop.encarAverage * 0.95 / 10000).toLocaleString()}만 ~ ${Math.round(prop.encarAverage * 1.05 / 10000).toLocaleString()}만 원`,
      analysis: `최근 3개월간 동일 물건 타입(${prop.title} 유사 급수)의 시장 거래 동향 분석 결과, 평균 매도 회전율이 약 45일 내외로 측정되어 매각 지연 리스크가 매우 낮습니다.`
    },
    biddingStrategy: {
      recommendedBid: `${recBidAmt}만 원 이하`,
      expectedProfit: `상기 낙찰 상한액 입찰 성공 시 목표 마진율 ${margin}%를 충족하여, 취등록 비용 세액 공제 후 순이익 약 ${marginAmt}만 원을 안정적으로 전망합니다.`,
      exitStrategy: `낙찰 완료 후 즉시 도색/경정비 상품화(가용 예산 150만 원 상당)를 마감하고, 온라인 직접 채널 및 직영 제휴 매매상사 딜러십 인프라를 통해 60일 내 조기 엑시트 완료 전략 수립.`
    }
  };
  
  setTimeout(() => {
    finalizeReport(fallbackData);
  }, 400);
}

function finalizeReport(reportData) {
  state.isGenerating = false;
  state.generatedReport = {
    id: `rep-${Date.now()}`,
    property: state.selectedProp,
    targetMargin: state.targetMargin,
    generatedAt: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }),
    data: reportData
  };
  
  // Save to list
  state.myReports.unshift(state.generatedReport);
  
  // Update reports badge count
  const badge = document.getElementById("reports-badge-count");
  if (badge) {
    badge.textContent = state.myReports.length;
    badge.style.display = "flex";
  }
  
  // Transition views
  renderWorkspaceAndLoadingScreen();
  renderReportView();
  showToast("🎉 프리미엄 AI 수익 리포트가 정상 발행되었습니다!");
  addAdminLog(`AI 리포트 발행 성공: ${state.selectedProp.title}`, "success");
}

function closeReportPreview() {
  state.generatedReport = null;
  renderReportView();
  addAdminLog("보고서 상세 뷰어 닫음.", "info");
}

// Print View Function
function printReport() {
  addAdminLog("보고서 PDF 인쇄 명령 전달.", "info");
  window.print();
}

// ==========================================================================
// 7. INITIALIZER & EVENT BINDINGS
// ==========================================================================

window.addEventListener("DOMContentLoaded", () => {
  // Bind Nav Tabs
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const tabId = e.currentTarget.getAttribute("data-tab");
      switchTab(tabId);
    });
  });
  
  // Bind Calc Range Slider
  const slider = document.getElementById("calc-slider");
  if (slider) {
    slider.addEventListener("input", (e) => {
      handleMarginChange(e.target.value);
    });
  }
  
  // Initial Render
  switchTab("workspace");
});
