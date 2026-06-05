import React, { useState, useEffect } from 'react';

// ==========================================
// 1. 초기 모크 데이터 (경매 물건 리스트)
// ==========================================
const INITIAL_PROPERTIES = [
  {
    id: "prop-01",
    caseNumber: "2025 타경 10243",
    title: "테슬라 모델Y 롱레인지 AWD (전기)",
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
    thumbnail: "⚡"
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
    thumbnail: "🚗"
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
    thumbnail: "🚙"
  }
];

export default function App() {
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [selectedProp, setSelectedProp] = useState(INITIAL_PROPERTIES[0]);
  const [targetMargin, setTargetMargin] = useState(20); // 기본 희망 마진 20%
  const [activeTab, setActiveTab] = useState('workspace'); // 'workspace', 'my-reports', 'extension-guide'
  
  // 상태 제어: 결제 및 AI 분석 생성 흐름
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [generatedReport, setGeneratedReport] = useState(null);
  const [myReports, setMyReports] = useState([]);

  // 임시 알림창 상태
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  // 실시간 계산 지표
  const calculateMetrics = (prop, margin) => {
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
  };

  const metrics = calculateMetrics(selectedProp, targetMargin);

  // ==========================================
  // 2. Gemini API 연동 & 실시간 보고서 작성 엔진
  // ==========================================
  const apiKey = ""; // API Key는 환경변수로 자동 주입되므로 빈 문자열로 설정

  const handleSimulatePayment = () => {
    setShowPaymentModal(false);
    setIsGenerating(true);
    setGenStep(1);
  };

  useEffect(() => {
    if (!isGenerating) return;

    const steps = [
      "국토교통부 실거래가 연동 및 네이버 매물 추이 추출 중...",
      "엔카 및 KB차차차 소매 매물 매칭 및 감가 요인 분석 중...",
      "등기부등본 및 법원 매각물건명세서 권리관계 정밀 매칭 중...",
      "Gemini AI 모델 기반 최고 수익 최적 입찰 전략 산출 중..."
    ];

    const interval = setInterval(() => {
      setGenStep((prev) => {
        if (prev < 4) {
          return prev + 1;
        } else {
          clearInterval(interval);
          triggerGeminiReport();
          return prev;
        }
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [isGenerating]);

  // 실제 Gemini API를 통해 완벽한 정량적/정성적 보고서를 JSON으로 받기
  const triggerGeminiReport = async () => {
    const systemPrompt = `
      당신은 부동산 및 자동차 경매 최고의 권리분석 및 낙찰 수익 분석 에이전트입니다. 
      사용자가 선택한 경매물건의 상세 정보와 본인이 타깃으로 삼는 마진비율(%) 정보를 기반으로 완벽한 투자 분석 보고서를 JSON 규격으로 작성해 주어야 합니다. 
      반드시 아래 정의된 JSON 구조만 반환하며, Markdown 마크업 없이 순수 JSON 문자열로만 응답하십시오.
    `;

    const userQuery = `
      [경매 물건 상세 정보]
      - 사건번호: ${selectedProp.caseNumber}
      - 차량/물건명: ${selectedProp.title} (${selectedProp.year}, ${selectedProp.mileage}, 색상: ${selectedProp.color})
      - 관할 법원: ${selectedProp.court}
      - 감정가: ${selectedProp.appraisedValue.toLocaleString()}원
      - 최저입찰가: ${selectedProp.lowestValue.toLocaleString()}원
      - 엔카/시장 소매 평균 시세: ${selectedProp.encarAverage.toLocaleString()}원
      - 사고유무 및 특이사항: ${selectedProp.accidentHistory}
      
      [투자자 희망 조건]
      - 타깃 희망 투자 수익 마진률: ${targetMargin}%
      
      위 조건을 바탕으로 실거래 및 엔카 시세를 상정 분석하여, 낙찰받은 뒤 안전하게 수익을 남기고 엑시트할 수 있도록 아래 JSON 프로퍼티 양식에 맞는 데이터를 알차게 작성해주세요. 
      금액 표기는 명확하게 원 단위 혹은 만 원 단위로 정확히 계산하여 표기하십시오.
    `;

    // 지시 사항에 명시된 엄격한 Structured JSON Response Schema 활용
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
                "detail": { "type": "STRING", "description": "말소기준권리와 차량 인도 및 채권자 관계, 특이 압류 배당금에 대한 입찰자 입장 요약 분석" }
              },
              "required": ["verdict", "detail"]
            },
            marketComparison: {
              "type": "OBJECT",
              "properties": {
                "encarRange": { "type": "STRING", "description": "시장 실제 소매 시세 범위 (예: 5,200만원 ~ 5,600만원)" },
                "analysis": { "type": "STRING", "description": "해당 차종의 중고 감가 방어율 및 최근 시장 인기도 분석" }
              },
              "required": ["encarRange", "analysis"]
            },
            biddingStrategy: {
              "type": "OBJECT",
              "properties": {
                "recommendedBid": { "type": "STRING", "description": "추천 입찰가 범위 제시 및 그 타당한 근거" },
                "expectedProfit": { "type": "STRING", "description": "희망 마진 ${targetMargin}% 만족을 위한 세부 마진 산식과 순이익 전망" },
                "exitStrategy": { "type": "STRING", "description": "낙찰 후 상품화(도색, 광택 등), 업계 딜러 매입 혹은 다이렉트 중고 플랫폼 매도 전략 및 소요 기간" }
              },
              "required": ["recommendedBid", "expectedProfit", "exitStrategy"]
            }
          },
          required: ["summary", "rightsAnalysis", "marketComparison", "biddingStrategy"]
        }
      }
    };

    // 지수 백오프 기반 API 호출 함수 (최대 5회)
    const callWithRetry = async () => {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
      let delay = 1000;
      for (let i = 0; i < 5; i++) {
        try {
          const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (response.ok) {
            const result = await response.json();
            return JSON.parse(result.candidates?.[0]?.content?.parts?.[0]?.text);
          }
        } catch (error) {
          // 콘솔 로그 생략 (지침 준수)
        }
        await new Promise(res => setTimeout(res, delay));
        delay *= 2;
      }
      throw new Error("AI 리포트 호출에 실패했습니다.");
    };

    try {
      const data = await callWithRetry();
      const newReport = {
        id: `rep-${Date.now()}`,
        property: selectedProp,
        targetMargin: targetMargin,
        generatedAt: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }),
        data: data
      };
      
      setGeneratedReport(newReport);
      setMyReports(prev => [newReport, ...prev]);
      setIsGenerating(false);
      showToast("🎉 프리미엄 AI 수익 리포트가 성공적으로 발급되었습니다!");
    } catch (error) {
      setIsGenerating(false);
      showToast("❌ 서버 트래픽이 많아 AI 보고서 가져오기에 실패했습니다. 데모 모드로 전환합니다.");
      
      // Fallback Mock Report
      const fallbackData = {
        summary: `${selectedProp.title}은 최저 매각 가격이 현재 시장 시세 대비 대폭 낮아, 적정 마진 확보가 충분히 가능한 우수 투자 물건입니다.`,
        rightsAnalysis: {
          verdict: "안전 (인수할 권리 및 압류 부담 없음)",
          detail: "법원 매각물건명세서 확인 결과, 인도 시 낙찰자가 추가 부담해야 하는 권리 상 하자는 존재하지 않습니다. 인도명령 절차 역시 수월할 것으로 판별됩니다."
        },
        marketComparison: {
          encarRange: `${(selectedProp.encarAverage - 1500000).toLocaleString()}원 ~ ${(selectedProp.encarAverage + 1000000).toLocaleString()}원`,
          analysis: "최근 친환경 및 실속 차량 선호도가 안정적으로 증가하고 있어, 낙찰 후 상품화가 완료되면 매우 신속한 회전율이 기대됩니다."
        },
        biddingStrategy: {
          recommendedBid: `${(selectedProp.lowestValue + 2000000).toLocaleString()}원 부근`,
          expectedProfit: `낙찰 성공 시 마진율 약 ${targetMargin}% 달성 가능하며, 세금 및 탁송 공제 후 순이익 약 ${Math.round(metrics.targetProfit * 0.85).toLocaleString()}원을 전망합니다.`,
          exitStrategy: "온라인 플랫폼 엔카 및 직영 상사 제휴 채널을 동시에 개방하여 2주 이내 빠른 회수를 목적으로 엑시트하는 것을 제안합니다."
        }
      };

      const newReport = {
        id: `rep-${Date.now()}`,
        property: selectedProp,
        targetMargin: targetMargin,
        generatedAt: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }),
        data: fallbackData
      };
      setGeneratedReport(newReport);
      setMyReports(prev => [newReport, ...prev]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* ==========================================
          HEADER BANNER
          ========================================== */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-lg bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                옥션에이아이 (AuctionAI)
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
                경매 마진 정밀분석 MVP
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-1">
            <button 
              onClick={() => { setActiveTab('workspace'); setGeneratedReport(null); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'workspace' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
            >
              📊 경매 분석 워크스페이스
            </button>
            <button 
              onClick={() => { setActiveTab('my-reports'); setGeneratedReport(null); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${activeTab === 'my-reports' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
            >
              📂 보관된 AI 보고서
              {myReports.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-bounce">
                  {myReports.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => { setActiveTab('extension-guide'); setGeneratedReport(null); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'extension-guide' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
            >
              🔌 크롬 확장 프로그램 안내
            </button>
          </nav>
        </div>
      </header>

      {/* ==========================================
          MAIN CONTAINER
          ========================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TOAST ALERT */}
        {toastMessage && (
          <div className="fixed bottom-8 right-8 bg-slate-900 border border-indigo-500 text-slate-100 px-5 py-4 rounded-xl shadow-2xl shadow-indigo-500/10 z-50 flex items-center gap-3 animate-slide-up">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="text-sm font-medium">{toastMessage}</span>
          </div>
        )}

        {/* ==========================================
            TAB 1: WORKSPACE (기본 분석 모드)
            ========================================== */}
        {activeTab === 'workspace' && !generatedReport && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT PANEL: 물건 검색 및 목록 (4 Columns) */}
            <section className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-base text-slate-200">🔍 실시간 경매 물건</h2>
                  <span className="text-xs text-indigo-400 font-semibold bg-indigo-500/5 px-2.5 py-1 rounded-full border border-indigo-500/10">
                    실시간 스크래핑 활성
                  </span>
                </div>
                
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  대법원 법원경매에 등록된 실시간 자동차 물건 중, 시세 차익 확보 가능성이 매우 높은 유찰 매물 리스트입니다.
                </p>

                {/* Property Cards */}
                <div className="flex flex-col gap-3">
                  {properties.map((prop) => (
                    <button
                      key={prop.id}
                      onClick={() => setSelectedProp(prop)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex gap-4 ${
                        selectedProp.id === prop.id
                          ? 'bg-slate-800/80 border-indigo-500/80 shadow-md shadow-indigo-500/5'
                          : 'bg-slate-900/40 border-slate-800 hover:border-slate-700/80 hover:bg-slate-800/30'
                      }`}
                    >
                      <div className="text-3xl bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center border border-slate-700">
                        {prop.thumbnail}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <span className="text-[11px] font-mono text-slate-400 font-semibold">{prop.caseNumber}</span>
                          <span className="text-[10px] px-1.5 py-0.5 bg-rose-500/10 text-rose-400 font-medium rounded border border-rose-500/20">
                            {prop.status}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-100 truncate mt-1">{prop.title}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{prop.year} · {prop.mileage}</p>
                        <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-800/60">
                          <span className="text-xs text-slate-400">최저입찰가</span>
                          <span className="text-sm font-bold text-indigo-300">{(prop.lowestValue / 10000).toLocaleString()}만원</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 가이드 배너 */}
              <div className="bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-indigo-500/10 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl"></div>
                <h4 className="font-bold text-sm text-indigo-300">💡 옥션에이아이만의 핵심 엑시트 공식</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  "경매의 리스크는 권리가 아닙니다. 입찰하는 순간의 두려움은 **시세에 대한 의문**에서 비롯됩니다. 타깃 마진율을 조절하여 법적으로 안전하면서 가장 달콤한 입찰가를 도출해보세요."
                </p>
              </div>
            </section>

            {/* RIGHT PANEL: 물건 정밀 분석 및 AI 요청 워크스페이스 (8 Columns) */}
            <section className="lg:col-span-8 flex flex-col gap-6">
              
              {/* TOP PROPERTY DETAILS HERO */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-1 rounded">
                  ID: {selectedProp.id}
                </div>
                
                <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                  {selectedProp.court}
                </span>
                
                <h1 className="text-2xl font-bold mt-3 text-white leading-tight">
                  {selectedProp.title} <span className="text-slate-400 text-lg font-normal">({selectedProp.year})</span>
                </h1>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400 block">감정평가액</span>
                    <span className="text-lg font-bold text-slate-200 mt-1 block">
                      {selectedProp.appraisedValue.toLocaleString()}원
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">최저 입찰가격 (현재가)</span>
                    <span className="text-lg font-bold text-indigo-300 mt-1 block">
                      {selectedProp.lowestValue.toLocaleString()}원
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">매각 기일</span>
                    <span className="text-lg font-bold text-slate-200 mt-1 block">
                      {selectedProp.biddingDate}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">사고 및 상태</span>
                    <span className="text-xs font-semibold text-rose-400 mt-2 block truncate">
                      {selectedProp.accidentHistory}
                    </span>
                  </div>
                </div>
              </div>

              {/* MIDDLE INTERACTIVE CALCULATOR (수익 계산 시뮬레이터) */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-lg text-slate-200">🎛️ 실시간 입찰 마진 시뮬레이션</h3>
                    <p className="text-xs text-slate-400 mt-0.5">희망하시는 수익률을 조절하여 최적의 추천 입찰 금액을 설계해 보세요.</p>
                  </div>
                  <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-4 py-2 text-right">
                    <span className="text-[10px] text-indigo-400 uppercase block font-semibold">Encar 소매 평균 시세</span>
                    <span className="text-base font-extrabold text-white">{(selectedProp.encarAverage / 10000).toLocaleString()}만원</span>
                  </div>
                </div>

                {/* Slider */}
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-semibold text-slate-300">내 희망 투자 마진율</span>
                    <span className="text-2xl font-extrabold text-indigo-400">{targetMargin}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="40" 
                    value={targetMargin} 
                    onChange={(e) => setTargetMargin(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
                    <span>최소 방어 마진 (5%)</span>
                    <span>중간 마진 (20%)</span>
                    <span>최고 무리 마진 (40%)</span>
                  </div>
                </div>

                {/* Dynamic Calculated Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">설정 마진 달성을 위한 추천 입찰가</span>
                      <span className="text-2xl font-black text-emerald-400 mt-1 block">
                        {(metrics.recommendedBid / 10000).toLocaleString()}만원 이하
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-3 leading-normal">
                      소매 시세에서 희망 수익금액({(metrics.targetProfit/10000).toLocaleString()}만원)을 차감하여 도출한 합리적 한계 금액입니다.
                    </p>
                  </div>

                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">낙찰 시 예상 세전 마진 총액</span>
                      <span className="text-2xl font-black text-indigo-300 mt-1 block">
                        {(metrics.targetProfit / 10000).toLocaleString()}만원
                      </span>
                    </div>
                    <div className="mt-3">
                      <span className="text-xs font-semibold block text-slate-400">최저가 대비 입찰 타당성</span>
                      {metrics.isFeasible ? (
                        <span className="text-xs text-emerald-400 font-bold flex items-center gap-1 mt-1">
                          ● 입찰 적극 추천 (추천가가 현재 최저가보다 높음)
                        </span>
                      ) : (
                        <span className="text-xs text-rose-400 font-bold flex items-center gap-1 mt-1">
                          ▲ 추가 유찰 관망 추천 (현재 최저가로는 목표 마진 불가)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Price Bar Visualization Chart */}
                <div className="mt-6 pt-6 border-t border-slate-800/80">
                  <span className="text-xs font-semibold text-slate-400 block mb-3">💰 차량 가격 포지셔닝 맵</span>
                  <div className="relative pt-6 pb-2">
                    <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden flex">
                      <div className="bg-rose-500/80" style={{ width: '50%' }}></div>
                      <div className="bg-emerald-500/80" style={{ width: '25%' }}></div>
                      <div className="bg-indigo-500/80" style={{ width: '25%' }}></div>
                    </div>
                    
                    {/* Markers */}
                    <div className="absolute top-0 text-[10px] font-semibold text-rose-400 flex flex-col items-center" style={{ left: '0%' }}>
                      <span>최저가: {(selectedProp.lowestValue/10000).toLocaleString()}만</span>
                    </div>
                    <div className="absolute top-0 text-[10px] font-semibold text-emerald-400 flex flex-col items-center" style={{ left: '60%' }}>
                      <span>추천입찰: {(metrics.recommendedBid/10000).toLocaleString()}만</span>
                    </div>
                    <div className="absolute top-0 text-[10px] font-semibold text-indigo-400 flex flex-col items-center animate-pulse" style={{ right: '0%' }}>
                      <span>엔카시세: {(selectedProp.encarAverage/10000).toLocaleString()}만</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTTOM CALL TO ACTION: PREMIUM REPORT GENERATION */}
              <div className="bg-gradient-to-r from-indigo-900/60 via-slate-900 to-indigo-950/60 border border-indigo-500/30 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-rose-400"></div>
                <div className="flex-1">
                  <span className="text-[10px] bg-indigo-500 text-white font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    PREMIUM AI REPORT
                  </span>
                  <h3 className="font-extrabold text-xl text-white mt-2">
                    {selectedProp.title} 정밀 수익·권리 보고서
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    국토교통부 실거래 정보와 엔카/KB차차차 빅데이터를 완벽 매칭하고, 법원 물건명세서의 인수가부 권리관계를 100% 검증하여 출력합니다.
                  </p>
                </div>
                <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
                  <span className="text-xs text-slate-400 line-through">정가 150,000원</span>
                  <span className="text-2xl font-black text-white">50,000 원 <span className="text-xs font-normal text-slate-300">(MVP 출시 66% 특가)</span></span>
                  <button
                    onClick={() => setShowPaymentModal(true)}
                    className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                  >
                    🚀 분석 리포트 발급받기
                  </button>
                </div>
              </div>

            </section>
          </div>
        )}

        {/* ==========================================
            GENERATING SCREEN (로딩 애니메이션)
            ========================================== */}
        {isGenerating && (
          <div className="max-w-xl mx-auto my-16 bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 animate-pulse"></div>
            
            {/* Spinning Indicator */}
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              <div className="absolute inset-2 rounded-full border-4 border-slate-800 border-b-cyan-400 animate-spin" style={{ animationDirection: 'reverse' }}></div>
              <div className="absolute inset-0 flex items-center justify-center text-3xl">🤖</div>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">프리미엄 AI 리포트 생성 중</h3>
            <p className="text-xs text-slate-400 mb-6">최고의 정량 분석 모델이 대법원과 공공데이터 시세를 통합하고 있습니다.</p>

            {/* Stepper Progress Visualizer */}
            <div className="flex flex-col gap-3 text-left bg-slate-950 p-5 rounded-2xl border border-slate-800">
              <div className={`flex items-center gap-3 text-xs ${genStep >= 1 ? 'text-indigo-400 font-bold' : 'text-slate-600'}`}>
                <span>{genStep > 1 ? '✅' : '⚡'}</span>
                <span>1단계: 공공데이터 실거래 가이드라인 취합</span>
              </div>
              <div className={`flex items-center gap-3 text-xs ${genStep >= 2 ? 'text-indigo-400 font-bold' : 'text-slate-600'}`}>
                <span>{genStep > 2 ? '✅' : genStep === 2 ? '⚡' : '⚪'}</span>
                <span>2단계: 엔카 소매 매물 매칭 및 감가 감별</span>
              </div>
              <div className={`flex items-center gap-3 text-xs ${genStep >= 3 ? 'text-indigo-400 font-bold' : 'text-slate-600'}`}>
                <span>{genStep > 3 ? '✅' : genStep === 3 ? '⚡' : '⚪'}</span>
                <span>3단계: 등기부 등본 요약 및 인수 권리 정비</span>
              </div>
              <div className={`flex items-center gap-3 text-xs ${genStep >= 4 ? 'text-indigo-400 font-bold' : 'text-slate-600'}`}>
                <span>{genStep >= 4 ? '⚡' : '⚪'}</span>
                <span>4단계: 최고 수익 낙찰 입찰 금액 전략 수립</span>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            DYNAMIC GENERATED AI REPORT PREVIEW SCREEN
            ========================================== */}
        {generatedReport && !isGenerating && (
          <div className="max-w-4xl mx-auto bg-slate-900 border border-indigo-500/40 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="bg-gradient-to-r from-indigo-900 to-slate-900 px-8 py-6 border-b border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-[10px] bg-indigo-500 text-white font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
                  AI PREMIUM REPORT RESULT
                </span>
                <h2 className="text-xl font-bold text-white mt-2">최적 낙찰가 설계 보고서</h2>
                <p className="text-xs text-slate-400 mt-1">발행일자: {generatedReport.generatedAt} · 대상 사건번호: {generatedReport.property.caseNumber}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-all"
                >
                  🖨️ PDF 인쇄하기
                </button>
                <button 
                  onClick={() => setGeneratedReport(null)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-all"
                >
                  닫기
                </button>
              </div>
            </div>

            {/* Print Body */}
            <div className="p-8 space-y-8 bg-slate-900/40">
              
              {/* Report Header Block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <div>
                  <h3 className="text-xs text-slate-500 font-bold uppercase">대상 물건 정보</h3>
                  <p className="text-lg font-bold text-white mt-1">{generatedReport.property.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{generatedReport.property.year}식 · {generatedReport.property.mileage} · {generatedReport.property.color}</p>
                  <p className="text-xs text-rose-400 font-medium mt-2">상태: {generatedReport.property.accidentHistory}</p>
                </div>
                <div className="md:border-l md:border-slate-800 md:pl-6 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">법원 감정가</span>
                    <span className="font-bold text-slate-200">{generatedReport.property.appraisedValue.toLocaleString()}원</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">현재 최저입찰가</span>
                    <span className="font-bold text-indigo-300">{generatedReport.property.lowestValue.toLocaleString()}원</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">설정 희망 마진율</span>
                    <span className="font-bold text-emerald-400">{generatedReport.targetMargin}%</span>
                  </div>
                </div>
              </div>

              {/* AI One-line Insight */}
              <div className="bg-indigo-500/10 border border-indigo-500/30 p-5 rounded-2xl">
                <h4 className="text-xs font-bold text-indigo-300 mb-2">💡 종합 분석 요약</h4>
                <p className="text-sm font-semibold text-slate-200 leading-relaxed">
                  {generatedReport.data.summary}
                </p>
              </div>

              {/* 2-Column Grid of analysis details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Rights Analysis */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-sm text-slate-200">🔍 법원 서류 기반 권리분석</h4>
                    <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      {generatedReport.data.rightsAnalysis.verdict}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {generatedReport.data.rightsAnalysis.detail}
                  </p>
                </div>

                {/* Market Comparison */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-sm text-slate-200">📊 시장 시세 및 동종 매물 동향</h4>
                    <span className="text-[10px] font-mono font-bold text-slate-300 bg-slate-900 px-2 py-1 rounded">
                      시세 범위: {generatedReport.data.marketComparison.encarRange}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {generatedReport.data.marketComparison.analysis}
                  </p>
                </div>

              </div>

              {/* Recommended Bidding Strategy (Full Width) */}
              <div className="bg-gradient-to-r from-indigo-950 to-slate-950 p-6 rounded-2xl border border-indigo-500/20">
                <h4 className="font-bold text-sm text-indigo-300 mb-4 flex items-center gap-2">
                  🎯 AI 추천 낙찰가 및 최종 엑시트 액션 플랜
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase block font-semibold">AI 권장 제안 입찰가</span>
                    <span className="text-base font-bold text-emerald-400 block">{generatedReport.data.biddingStrategy.recommendedBid}</span>
                  </div>
                  <div className="space-y-1 md:border-l md:border-slate-800 md:pl-6">
                    <span className="text-[10px] text-slate-400 uppercase block font-semibold">예상 순마진 수익구조</span>
                    <span className="text-sm font-semibold text-slate-200 block">{generatedReport.data.biddingStrategy.expectedProfit}</span>
                  </div>
                  <div className="space-y-1 md:border-l md:border-slate-800 md:pl-6">
                    <span className="text-[10px] text-slate-400 uppercase block font-semibold">추천 매도(EXIT) 시나리오</span>
                    <span className="text-xs text-slate-300 block leading-normal">{generatedReport.data.biddingStrategy.exitStrategy}</span>
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <p className="text-[10px] text-slate-500 text-center leading-relaxed">
                * 본 보고서는 인공지능 알고리즘이 엔카 매물 가격 및 법원 공시자료를 기초로 계산한 모의 리포트이므로 법적인 책임을 지지 않으며, 최종 입찰 여부에 대한 판단과 책임은 투자자 본인에게 귀속됩니다.
              </p>

            </div>
          </div>
        )}

        {/* ==========================================
            TAB 2: MY SAVED REPORTS (보관함)
            ========================================== */}
        {activeTab === 'my-reports' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">📂 보관된 AI 프리미엄 보고서</h2>
                <p className="text-xs text-slate-400 mt-0.5">결제 및 발급이 완료되어 언제든 다시 꺼내볼 수 있는 자산 분석 내역입니다.</p>
              </div>
              <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full font-semibold">
                보관 중인 리포트 {myReports.length}건
              </span>
            </div>

            {myReports.length === 0 ? (
              <div className="text-center py-16 bg-slate-950 rounded-2xl border border-slate-800/60">
                <div className="text-5xl mb-4">📑</div>
                <h3 className="font-bold text-slate-300">발행된 보고서가 없습니다.</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                  분석 워크스페이스에서 마음에 드는 경매 물건을 선택하시고 마진 설계 후 '분석 리포트 발급받기' 버튼을 클릭해 보세요.
                </p>
                <button
                  onClick={() => setActiveTab('workspace')}
                  className="mt-6 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-all"
                >
                  경매 분석하러 가기
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myReports.map((rep) => (
                  <div key={rep.id} className="bg-slate-950 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono text-indigo-400 font-bold">{rep.property.caseNumber}</span>
                        <span className="text-[10px] text-slate-500">{rep.generatedAt}</span>
                      </div>
                      <h3 className="font-bold text-base text-slate-100 mt-2">{rep.property.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">설정 희망 마진율: {rep.targetMargin}%</p>
                      
                      <div className="mt-4 bg-slate-900 p-3.5 rounded-xl border border-slate-800/80">
                        <span className="text-[10px] text-slate-500 font-bold block uppercase">AI 최종 평결</span>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                          {rep.data.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-900 flex justify-between items-center">
                      <span className="text-xs text-emerald-400 font-bold">{rep.data.rightsAnalysis.verdict}</span>
                      <button
                        onClick={() => { setGeneratedReport(rep); }}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-all"
                      >
                        상세 보고서 열기 🔍
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            TAB 3: CHROME EXTENSION GUIDE (확장 프로그램 정보)
            ========================================== */}
        {activeTab === 'extension-guide' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="text-center">
                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 text-xs font-bold uppercase tracking-wider">
                  Chrome Extension Simulator
                </span>
                <h2 className="text-3xl font-black text-white mt-3">경매 옥션에이아이 크롬 확장 프로그램</h2>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  엔카, KB차차차, 혹은 타 사의 경매 상세 페이지에서 마우스 클릭 한 번으로 모든 데이터를 긁어와 웹 대시보드와 정밀 동기화합니다.
                </p>
              </div>

              {/* Simulator Screen Mockup */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-rose-500 rounded-full"></span>
                    <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                    <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">https://www.encar.com/vehicle/detail/tesla-model-y</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6">
                  {/* Left: Mock Encar Website */}
                  <div className="md:col-span-8 bg-slate-900/60 p-5 rounded-xl border border-slate-800">
                    <span className="text-[10px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/20 font-bold uppercase">
                      ENCAR PREVIEW
                    </span>
                    <h3 className="font-extrabold text-base text-white mt-2">테슬라 모델Y 롱레인지 AWD 무사고</h3>
                    <p className="text-xs text-slate-400 mt-1">판매가격: 54,500,000원 (실거래 데이터 분석 완료)</p>
                    <div className="w-full h-32 bg-slate-950 mt-4 rounded-lg flex items-center justify-center text-slate-600 border border-slate-800">
                      [ 차량 상세 사진 및 옵션 테이블 ]
                    </div>
                  </div>

                  {/* Right: Embedded Chrome Extension Panel */}
                  <div className="md:col-span-4 bg-slate-900 border-2 border-indigo-500 rounded-xl p-4 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-5 h-5 bg-indigo-500 rounded flex items-center justify-center text-xs text-white font-bold">⚡</div>
                      <span className="text-xs font-bold text-white">옥션에이아이 사이드바</span>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                        <span className="text-[9px] text-slate-500 block font-semibold">추출된 현재 소매 시세</span>
                        <span className="text-sm font-bold text-emerald-400">54,500,000 원</span>
                      </div>
                      
                      <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                        <span className="text-[9px] text-slate-500 block font-semibold">매칭된 법원 경매 사건번호</span>
                        <span className="text-xs font-mono font-bold text-indigo-300">2025 타경 10243</span>
                      </div>

                      <button 
                        onClick={() => {
                          setSelectedProp(properties[0]);
                          setActiveTab('workspace');
                          showToast("⚡ 크롬 확장 프로그램에서 보낸 데이터로 워크스페이스가 갱신되었습니다!");
                        }}
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold rounded transition-all"
                      >
                        본 사이트 대시보드로 보내기
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits list */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/80">
                  <span className="text-2xl block mb-2">🔌</span>
                  <h4 className="font-bold text-sm text-slate-200">플러그인 방식 편의성</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">다른 복잡한 경매 사이트에 접속할 필요 없이 현재 보고 계신 화면 우측에서 즉각적인 마진 산식이 작동합니다.</p>
                </div>
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/80">
                  <span className="text-2xl block mb-2">📥</span>
                  <h4 className="font-bold text-sm text-slate-200">1-Click 데이터 연계</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">매번 사건번호나 차량 이름, 키로수를 적지 않아도 브라우저가 DOM 데이터를 스스로 분석하여 밀어 넣어 줍니다.</p>
                </div>
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/80">
                  <span className="text-2xl block mb-2">📈</span>
                  <h4 className="font-bold text-sm text-slate-200">B2B 전문가 전환율 극대화</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">타 경매 서비스를 이용하는 유저들도 당사 확장 프로그램을 통해 손쉽게 신규 고객군으로 끌어올 수 있습니다.</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 mt-16 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-bold text-slate-400 text-sm">옥션에이아이 (AuctionAI)</span>
            <p className="mt-1 leading-relaxed">경매 투자 전문가의 손발이 되는 데이터 수집 및 엑시트 보고서 자동 발급 솔루션</p>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-slate-300 cursor-pointer">이용약관</span>
            <span>·</span>
            <span className="hover:text-slate-300 cursor-pointer">개인정보처리방침</span>
            <span>·</span>
            <span className="hover:text-slate-300 cursor-pointer">고객센터</span>
          </div>
        </div>
      </footer>

      {/* ==========================================
          MODAL: PAYMENT (결제창 모의 시뮬레이터)
          ========================================== */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-scale-up">
            <button 
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 text-lg"
            >
              ✕
            </button>
            
            <h3 className="text-lg font-bold text-white mb-1">💳 프리미엄 AI 수익 리포트 결제</h3>
            <p className="text-xs text-slate-400">데이터를 검증하고 AI 전용 보고서를 실시간 빌드합니다.</p>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 my-5 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">분석 대상 사건번호</span>
                <span className="font-mono font-bold text-indigo-300">{selectedProp.caseNumber}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">분석 대상 차량명</span>
                <span className="font-bold text-white truncate max-w-[200px]">{selectedProp.title}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">희망 마진율 조건</span>
                <span className="font-bold text-emerald-400">{targetMargin}%</span>
              </div>
              <div className="border-t border-slate-800/80 pt-2 mt-2 flex justify-between text-sm font-bold">
                <span className="text-slate-200">결제 금액</span>
                <span className="text-white">50,000 원</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleSimulatePayment}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
              >
                💳 신용카드 / 모바일 페이 테스트 결제
              </button>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all"
              >
                취소하기
              </button>
            </div>
            
            <p className="text-[10px] text-slate-500 text-center mt-4">
              * 본 결제는 데모 결제로, 실제 금액이 발생하지 않고 바로 분석 단계로 진입합니다.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}