export const mockData = [
    {
        id: 1,
        category: "신제품",
        title: "A브랜드, 고함량 판테놀 수분 라인 런칭",
        source: "장업신문",
        date: "2024-05-20",
        ai_summary: "최근 진정 성분 수요 증가에 따른 고함량 판테놀 제품군 확장.",
        marketing_point: "MZ세대의 장벽 케어 관심도 증가 반영",
        tags: ["판테놀", "장벽케어", "비건"],
        sentiment: "positive", // positive, neutral, negative
        isScrapped: false,
    },
    {
        id: 2,
        category: "상표권",
        title: "B기업, 'C-Glow' 브랜드 상표권 대거 출원",
        source: "KIPRIS(특허청)",
        date: "2024-05-19",
        ai_summary: "올 하반기 비건 비타민 화장품 라인 런칭 준비 징후.",
        marketing_point: "항산화 시장 선점 전략으로 해석됨",
        tags: ["비타민C", "비건뷰티", "상표권"],
        sentiment: "positive",
        isScrapped: true,
    },
    {
        id: 3,
        category: "트렌드",
        title: "2024년 여름, '쿨링'과 '진정' 키워드 급상승",
        source: "올리브영 데이터",
        date: "2024-05-18",
        ai_summary: "이른 더위로 인해 쿨링 기능성 제품 검색량 전년 대비 30% 증가.",
        marketing_point: "여름 시즌 마케팅 조기 점화 필요",
        tags: ["쿨링", "여름화장품", "트렌드"],
        sentiment: "positive",
        isScrapped: false,
    },
    {
        id: 4,
        category: "성분",
        title: "레티놀 대체제 '바쿠치올' 주목도 상승",
        source: "화해 트렌드",
        date: "2024-05-17",
        ai_summary: "자극이 적은 식물성 레티놀 바쿠치올에 대한 소비자 관심 증대.",
        marketing_point: "저자극 안티에이징 소구점 강화",
        tags: ["바쿠치올", "안티에이징", "클린뷰티"],
        sentiment: "neutral",
        isScrapped: false,
    },
    {
        id: 5,
        category: "해외주목",
        title: "K-뷰티, 일본 편의점 채널 침투 본격화",
        source: "CMN",
        date: "2024-05-16",
        ai_summary: "일본 내 소량, 저가 제품 수요에 맞춰 편의점 전용 K-뷰티 라인업 확대.",
        marketing_point: "일본 오프라인 유통 채널 다변화 기회",
        tags: ["K-뷰티", "일본수출", "편의점"],
        sentiment: "positive",
        isScrapped: false,
    },
    {
        id: 6,
        category: "이슈",
        title: "일부 수입 화장품, 안전성 기준 미달로 회수 조치",
        source: "식약처",
        date: "2024-05-15",
        ai_summary: "수입 색조 제품에서 기준치 초과 성분 검출되어 전량 회수.",
        marketing_point: "자사 제품 안전성 마케팅 강화 기회",
        tags: ["안전성", "이슈", "규제"],
        sentiment: "negative",
        isScrapped: false,
    }
];

export const sourceStats = [
    { id: 1, name: "장업신문", count: 124, status: "Active", keywords: ["신제품", "수출"], reliability: "High" },
    { id: 2, name: "올리브영", count: 85, status: "Active", keywords: ["랭킹", "리뷰"], reliability: "High" },
    { id: 3, name: "화해", count: 42, status: "Inactive", keywords: ["성분", "비건"], reliability: "Medium" },
    { id: 4, name: "식약처", count: 12, status: "Active", keywords: ["규제", "회수"], reliability: "High" },
    { id: 5, name: "인스타그램", count: 250, status: "Active", keywords: ["해시태그", "인플루언서"], reliability: "Low" },
    { id: 6, name: "KIPRIS(특허청)", count: 5, status: "Active", keywords: ["상표권", "출원", "신규"], reliability: "High" }
];

export const signals = [
    {
        id: 1,
        brand: "A브랜드",
        keyword: "슬로에이징",
        prediction: "2024 하반기 안티에이징 라인 확장 준비 중",
        probability: 85,
        source: "특허청 상표권"
    },
    {
        id: 2,
        brand: "C사",
        keyword: "마이크로니들",
        prediction: "홈케어 디바이스 결합형 제품 출시 예상",
        probability: 72,
        source: "특허청 상표권"
    }
];

export const wordCloudData = [
    { text: "비건", value: 100 },
    { text: "선케어", value: 80 },
    { text: "진정", value: 75 },
    { text: "다이소", value: 60 },
    { text: "리들샷", value: 50 },
    { text: "팝업", value: 45 },
    { text: "성수", value: 40 },
    { text: "유기자차", value: 35 },
    { text: "모델링팩", value: 30 },
    { text: "틴트", value: 25 },
];

export const trendData = {
    keywordComparison: [
        { month: '23-12', retinol: 400, bakuchiol: 120 },
        { month: '24-01', retinol: 420, bakuchiol: 180 },
        { month: '24-02', retinol: 410, bakuchiol: 250 },
        { month: '24-03', retinol: 430, bakuchiol: 320 },
        { month: '24-04', retinol: 415, bakuchiol: 380 },
        { month: '24-05', retinol: 400, bakuchiol: 450 },
    ],
    matrix: [
        { name: '리들샷', x: 80, y: 90, status: 'Rising' },
        { name: '어성초', x: 95, y: 70, status: 'Cash Cow' },
        { name: '시카', x: 85, y: 85, status: 'Cash Cow' },
        { name: '비건 립밤', x: 70, y: 60, status: 'Rising' },
        { name: '호호바오일', x: 40, y: 30, status: 'Outdated' },
        { name: '모델링팩', x: 20, y: 80, status: 'Fad' },
    ],
    seasonality: {
        nextMonth: "6월",
        predictedKeywords: ["자외선 차단", "땀 억제", "쿨링 패드"]
    }
};

export const lifecycleData = [
    {
        id: 1,
        name: '엑소좀 스킨케어',
        stage: 'Growth',
        x: 40,
        y: 25, // Lower part of growth
        color: '#22c55e', // Green
        explanation: '검색량 20% 상승, 상표권 출원 3건 포착',
        description: '성장기 (적극 투자)'
    },
    {
        id: 2,
        name: '시카 (병풀)',
        stage: 'Maturity',
        x: 75,
        y: 85, // Upper part of maturity
        color: '#eab308', // Yellow
        explanation: '검색량 보합세, 신제품 출시 빈도 감소',
        description: '성숙기 (주의/차별화)'
    }
];
