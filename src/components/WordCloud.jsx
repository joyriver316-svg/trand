import React from 'react';
import { wordCloudData } from '../data/mockData';

const WordCloud = () => {
    // Simple visual representation of a word cloud using font sizes
    const maxVal = Math.max(...wordCloudData.map(d => d.value));
    const minVal = Math.min(...wordCloudData.map(d => d.value));

    const getSize = (val) => {
        // Map value to font size between 0.75rem and 2rem
        const normalized = (val - minVal) / (maxVal - minVal);
        return 0.75 + (normalized * 1.5) + 'rem';
    };

    const getColor = (val) => {
        // Top 3 get brand color
        if (val >= wordCloudData[2].value) return 'text-brand-navy font-bold';
        if (val >= wordCloudData[5].value) return 'text-gray-700 font-medium';
        return 'text-gray-400';
    }

    return (
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                🔥 실시간 키워드
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-2 items-center justify-center min-h-[200px]">
                {wordCloudData.map((item, index) => (
                    <span
                        key={index}
                        className={`transition-all hover:scale-110 cursor-pointer hover:text-brand-pink ${getColor(item.value)}`}
                        style={{ fontSize: getSize(item.value) }}
                    >
                        {item.text}
                    </span>
                ))}
            </div>
            <div className="mt-4 text-center">
                <button className="text-xs text-brand-navy hover:underline font-medium">전체 분석 보기 →</button>
            </div>
        </div>
    );
};

export default WordCloud;
