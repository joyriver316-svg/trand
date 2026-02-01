import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, ZAxis, ReferenceLine, Label, ComposedChart, Cell } from 'recharts';
import { trendData, lifecycleData } from '../data/mockData';
import { TrendingUp, Zap, Calendar, AlertCircle, Activity, Info } from 'lucide-react';

const TrendAnalysis = () => {
    const { keywordComparison, matrix, seasonality } = trendData;

    // Generate S-Curve Data
    const sCurveData = useMemo(() => {
        const data = [];
        for (let x = 0; x <= 100; x += 5) {
            // Sigmoid function approximation: y = 100 / (1 + e^-k(x-x0))
            const y = 100 / (1 + Math.exp(-0.1 * (x - 50)));
            data.push({ x, curveY: y });
        }
        return data;
    }, []);

    // Custom Tooltip for Line Chart
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-3 border border-gray-200 shadow-md rounded-lg text-xs">
                    <p className="font-bold mb-1 border-b pb-1">{label}</p>
                    <p className="text-blue-600">레티놀: {payload[0].value}</p>
                    <p className="text-pink-500">바쿠치올: {payload[1].value}</p>
                </div>
            );
        }
        return null;
    };

    // Custom Dot for Scatter Matrix
    const CustomScatterShape = (props) => {
        const { cx, cy, fill, payload } = props;
        return (
            <g cursor="pointer">
                <circle cx={cx} cy={cy} r={6} fill={fill} stroke="none" />
                <text x={cx} y={cy - 10} textAnchor="middle" fill="#374151" fontSize={10} fontWeight="bold">
                    {payload.name}
                </text>
            </g>
        );
    };

    // Custom Dot for Lifecycle
    const LifecycleDot = (props) => {
        const { cx, cy, payload } = props;
        if (!payload.name) return null;
        return (
            <g>
                <circle cx={cx} cy={cy} r={8} fill={payload.color} stroke="white" strokeWidth={2} className="shadow-lg" />
                <text x={cx} y={cy - 12} textAnchor="middle" fill="#1f2937" fontSize={11} fontWeight="bold" className="bg-white">
                    {payload.name}
                </text>
            </g>
        );
    };

    return (
        <section className="max-w-7xl mx-auto space-y-8 pb-10">
            {/* Header */}
            <div className="flex items-center gap-2 mb-6">
                <span className="bg-primary text-white p-1 rounded mr-2 text-sm font-bold">BETA</span>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <TrendingUp className="text-primary" /> 트렌드 분석 리포트
                </h2>
            </div>

            {/* 1. VS Mode (Keyword Battle) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <Zap className="text-yellow-500" size={20} /> 키워드 배틀: 레티놀 vs 바쿠치올
                    </h3>
                    <div className="flex gap-2 text-xs">
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-600"></span> 레티놀 (Traditional)</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-pink-500"></span> 바쿠치올 (Rising)</span>
                    </div>
                </div>

                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={keywordComparison} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                            <Tooltip content={<CustomTooltip />} />
                            <Line type="monotone" dataKey="retinol" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="bakuchiol" stroke="#ec4899" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="mt-4 bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                    <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={18} />
                    <div>
                        <h4 className="font-bold text-blue-800 text-sm mb-1">AI Insight</h4>
                        <p className="text-sm text-blue-700 leading-relaxed">
                            현재 <strong>'바쿠치올'</strong>이 '레티놀'의 자극을 대체하며 가파른 상승세에 있습니다.
                            작년 12월 대비 검색량이 <strong>275% 증가</strong>했으며, 특히 민감성 피부 타겟 제품군에서 레티놀 언급량을 위협하고 있습니다.
                        </p>
                    </div>
                </div>
            </div>

            {/* NEW: Trend Lifecycle (PLC) Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <Activity className="text-indigo-500" size={20} /> 트렌드 수명 주기 (Lifecycle)
                    </h3>
                    <div className="flex gap-2 text-xs font-medium text-gray-500">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">도입기</span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded">성장기</span>
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">성숙기</span>
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded">쇠퇴기</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Log Left: Chart */}
                    <div className="lg:col-span-2 h-[320px] bg-gray-50/50 rounded-xl p-4 border border-gray-100 relative">
                        {/* Background Labels */}
                        <div className="absolute top-4 left-4 text-xs font-bold text-gray-300">Volume</div>
                        <div className="absolute bottom-4 right-4 text-xs font-bold text-gray-300">Time</div>

                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
                                <XAxis dataKey="x" type="number" domain={[0, 100]} hide />
                                <YAxis dataKey="y" type="number" domain={[0, 100]} hide />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />

                                <Line
                                    data={sCurveData}
                                    dataKey="curveY"
                                    type="monotone"
                                    stroke="#e5e7eb"
                                    strokeWidth={4}
                                    dot={false}
                                    isAnimationActive={false}
                                />

                                {lifecycleData.map((item) => (
                                    <Scatter
                                        key={item.id}
                                        data={[item]}
                                        fill={item.color}
                                        shape={<LifecycleDot />}
                                    />
                                ))}

                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Right: Traffic Light Cards */}
                    <div className="space-y-4">
                        {lifecycleData.map((item) => (
                            <div key={item.id}
                                className="p-4 rounded-lg border-l-4 shadow-sm bg-white"
                                style={{ borderColor: item.color }}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-gray-800">{item.name}</h4>
                                    <span
                                        className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                                        style={{ backgroundColor: item.color }}
                                    >
                                        {item.stage}
                                    </span>
                                </div>
                                <p className="text-xs font-medium text-gray-500 mb-2">{item.description}</p>
                                <div className="bg-gray-50 p-2 rounded text-xs text-gray-600 flex gap-2 items-start">
                                    <Info size={14} className="flex-shrink-0 mt-0.5 text-gray-400" />
                                    <span>{item.explanation}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 2. Trend Matrix (4 Quadrants) */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">4분면 트렌드 매트릭스</h3>
                    <p className="text-xs text-gray-500 mb-6">X축: 지속성(Sustainability) / Y축: 언급량(Volume)</p>

                    <div className="h-[350px] w-full bg-gray-50 rounded-lg relative border border-gray-100">
                        {/* Background Labels for Quadrants */}
                        <div className="absolute top-2 left-2 text-xs font-bold text-gray-400 bg-white/50 px-2 py-1 rounded">Rising (성장)</div>
                        <div className="absolute top-2 right-2 text-xs font-bold text-gray-400 bg-white/50 px-2 py-1 rounded">Cash Cow (주류)</div>
                        <div className="absolute bottom-2 left-2 text-xs font-bold text-gray-400 bg-white/50 px-2 py-1 rounded">Fad (반짝 유행)</div>
                        <div className="absolute bottom-2 right-2 text-xs font-bold text-gray-400 bg-white/50 px-2 py-1 rounded">Outdated (쇠퇴)</div>

                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" dataKey="x" name="지속성" unit="%" domain={[0, 100]} hide />
                                <YAxis type="number" dataKey="y" name="언급량" unit="k" domain={[0, 100]} hide />
                                <ZAxis type="number" dataKey="z" range={[60, 400]} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />

                                <ReferenceLine x={50} stroke="#9ca3af" strokeDasharray="3 3" />
                                <ReferenceLine y={50} stroke="#9ca3af" strokeDasharray="3 3" />

                                <Scatter name="Keywords" data={matrix} fill="#8884d8" shape={<CustomScatterShape />}>
                                    {matrix.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={
                                            entry.status === 'Cash Cow' ? '#2563eb' :
                                                entry.status === 'Rising' ? '#ec4899' :
                                                    entry.status === 'Fad' ? '#f59e0b' : '#9ca3af'
                                        } />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 3. Seasonality Preview */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
                    <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <Calendar className="text-green-600" size={20} /> 시즌 프리뷰
                    </h3>

                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 flex-1 flex flex-col items-center justify-center text-center border border-green-100">
                        <span className="text-sm font-semibold text-green-600 mb-2">NEXT MONTH</span>
                        <h4 className="text-4xl font-extrabold text-gray-900 mb-6">{seasonality.nextMonth}</h4>

                        <div className="space-y-3 w-full">
                            {seasonality.predictedKeywords.map((keyword, index) => (
                                <div key={index} className="bg-white p-3 rounded-lg shadow-sm border border-green-100 transform transition-transform hover:scale-105">
                                    <span className="text-lg font-bold text-gray-800">#{keyword}</span>
                                </div>
                            ))}
                        </div>

                        <p className="mt-8 text-xs text-gray-500">
                            *과거 3년치 데이터를 기반으로 예측된<br />다음 달 급상승 예상 키워드입니다.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrendAnalysis;
