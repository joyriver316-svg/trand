import React from 'react';

const NewsletterPreview = () => {
    return (
        <section className="bg-gray-50 py-16 border-t border-gray-200">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                        <span className="text-brand-pink">오늘의 AI 인사이트</span> 뉴스레터
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        매일 아침 8시, 마케터가 꼭 알아야 할 핵심 트렌드를 요약해서 보내드립니다.
                        <br />
                        아래는 오늘 발송된 뉴스레터의 프리뷰입니다.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                    {/* Email Header */}
                    <div className="bg-brand-navy p-8 text-center">
                        <h3 className="text-2xl font-bold text-white tracking-wider">BeautyFlow Daily</h3>
                        <p className="text-brand-pink text-sm mt-2 font-medium">May 21, 2024 • Vol. 124</p>
                    </div>

                    {/* Email Body */}
                    <div className="p-10 space-y-8">
                        <div className="border-b border-gray-100 pb-8">
                            <span className="text-brand-pink font-bold text-sm tracking-wide uppercase">Key Insight</span>
                            <h4 className="text-2xl font-bold text-gray-900 mt-2 mb-4">
                                "이른 더위에 쿨링·진정 수요 폭발... '저자극'이 핵심"
                            </h4>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                올해 여름은 평년보다 더위가 일찍 찾아오면서 5월 중순부터 쿨링 화장품 검색량이 급증했습니다.
                                주목할 점은 단순한 쿨링감보다는 <strong className="text-brand-navy">'열노화 방지'</strong>와 <strong className="text-brand-navy">'진정'</strong> 키워드가 결합된 제품의 인기가 높다는 것입니다.
                            </p>
                            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-brand-pink">
                                <p className="font-medium text-gray-800">📌 마케터 Action Item</p>
                                <p className="text-sm text-gray-600 mt-1">
                                    상세페이지 최상단에 실제 피부 온도 감소 임상 데이터를 배치하고, '자극 없는 시원함'을 강조하는 카피라이팅 수정 제안.
                                </p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h5 className="font-bold text-gray-900 border-l-4 border-gray-900 pl-3 mb-3">🔥 급상승 키워드</h5>
                                <ul className="space-y-2">
                                    <li className="flex items-center text-gray-600 text-sm">
                                        <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold mr-3 text-gray-500">1</span>
                                        바쿠치올 (저자극 레티놀)
                                    </li>
                                    <li className="flex items-center text-gray-600 text-sm">
                                        <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold mr-3 text-gray-500">2</span>
                                        두피 쿨링 스프레이
                                    </li>
                                    <li className="flex items-center text-gray-600 text-sm">
                                        <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold mr-3 text-gray-500">3</span>
                                        다이소 리들샷
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-bold text-gray-900 border-l-4 border-gray-900 pl-3 mb-3">📉 하락세 주의</h5>
                                <p className="text-sm text-gray-600 mb-2">
                                    기존 고농도 비타민C 앰플의 따가움에 대한 부정 리뷰가 증가하고 있습니다. 안정성 이슈 모니터링이 필요합니다.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Email Footer */}
                    <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
                        <button className="bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                            전체 리포트 보러가기
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsletterPreview;
