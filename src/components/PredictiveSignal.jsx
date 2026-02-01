import React, { useState } from 'react';
import { signals } from '../data/mockData';

const PredictiveSignal = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="container mx-auto px-6 mb-8">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-5 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2">
                    <button onClick={() => setIsVisible(false)} className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 bg-white p-2 rounded-lg shadow-sm">
                        <span className="text-2xl animate-pulse">📡</span>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center">
                            AI 예측 시그널
                            <span className="ml-2 text-xs font-normal text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">Beta</span>
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                            특허청 상표권 데이터를 분석하여 경쟁사의 신제품 출시 징후를 포착했습니다.
                        </p>

                        <div className="grid md:grid-cols-2 gap-4">
                            {signals.map((signal) => (
                                <div key={signal.id} className="bg-white bg-opacity-60 rounded-lg p-3 hover:bg-opacity-100 transition-all cursor-pointer border border-transparent hover:border-indigo-200">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-bold text-brand-navy">{signal.brand}</span>
                                        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded">신뢰도 {signal.probability}%</span>
                                    </div>
                                    <p className="text-sm text-gray-800 font-medium mb-1">"{signal.keyword}" 관련 상표 출원</p>
                                    <p className="text-xs text-gray-500">→ {signal.prediction}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PredictiveSignal;
