import React, { useState } from 'react';

const NewsCard = ({ item, onToggleScrap }) => {
    const [isHovered, setIsHovered] = useState(false);

    const getSentimentColor = (sentiment) => {
        switch (sentiment) {
            case 'positive': return 'bg-green-500';
            case 'negative': return 'bg-red-500';
            default: return 'bg-yellow-500';
        }
    };

    return (
        <div
            className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-100">
                        {item.category}
                    </span>
                    {/* Sentiment Signal Light */}
                    <div className="relative group/tooltip">
                        <span className={`w-2.5 h-2.5 rounded-full block ${getSentimentColor(item.sentiment)}`}></span>
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                            {item.sentiment === 'positive' ? '긍정적' : item.sentiment === 'negative' ? '부정적' : '중립적'}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">{item.date} • {item.source}</span>
                    <button
                        onClick={() => onToggleScrap && onToggleScrap(item.id)}
                        className={`transition-colors p-1 rounded-full hover:bg-gray-100 ${item?.isScrapped ? 'text-brand-pink' : 'text-gray-300 hover:text-gray-400'}`}
                        title="보관함에 저장"
                    >
                        <svg className="w-5 h-5" fill={item?.isScrapped ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                    </button>
                </div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-brand-navy transition-colors line-clamp-2">
                {item.title}
            </h3>

            <div className="space-y-3 mb-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700 leading-relaxed">
                        <span className="font-semibold text-brand-navy mr-1">AI 요약:</span>
                        {item.ai_summary}
                    </p>
                </div>
                <div className="flex items-start">
                    <span className="text-brand-pink mr-2 text-sm">💡</span>
                    <p className="text-xs font-medium text-gray-500 mt-0.5">
                        마케팅 포인트: {item.marketing_point}
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
                {item.tags.map((tag, index) => (
                    <span key={index} className="text-xs text-gray-400">#{tag}</span>
                ))}
            </div>
        </div>
    );
};

export default NewsCard;
