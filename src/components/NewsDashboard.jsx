import React, { useState } from 'react';
import NewsCard from './NewsCard';
import PredictiveSignal from './PredictiveSignal';
import WordCloud from './WordCloud';
import { mockData } from '../data/mockData';

const NewsDashboard = ({ onToggleScrap, scrappedItems }) => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Use scrappedItems prop if provided to check status, otherwise use item's own status (initial)
    const isScrapped = (id) => scrappedItems.some(i => i.id === id);

    const categories = ['All', ...new Set(mockData.map(item => item.category))];

    const filteredData = selectedCategory === 'All'
        ? mockData
        : mockData.filter(item => item.category === selectedCategory);

    return (
        <section className="py-10">

            {/* 2. Predictive Signal Component (Top of Dashboard) */}
            <PredictiveSignal />

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Content Area */}
                    <div className="flex-1">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">실시간 트렌드 대시보드</h2>
                                <p className="text-gray-500">화장품 마케팅 관련 주요 뉴스와 신제품 정보를 실시간으로 확인하세요.</p>
                            </div>
                            <div className="flex space-x-2 mt-4 md:mt-0 overflow-x-auto pb-2 md:pb-0">
                                {categories.map(category => (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(category)}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedCategory === category
                                            ? 'bg-brand-navy text-white shadow-md'
                                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredData.map(item => (
                                <NewsCard
                                    key={item.id}
                                    item={{ ...item, isScrapped: isScrapped(item.id) }}
                                    onToggleScrap={onToggleScrap}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right Sidebar: Word Cloud & Stats */}
                    <div className="lg:w-80 flex-shrink-0">
                        <WordCloud />

                        {/* Banner / Ad Area */}
                        <div className="mt-6 bg-brand-pink bg-opacity-5 rounded-xl p-6 border border-brand-pink border-opacity-10 text-center">
                            <p className="text-brand-pink font-bold mb-2">Trend Report 2024</p>
                            <p className="text-sm text-gray-600 mb-4">상반기 결산 리포트가 발간되었습니다.</p>
                            <button className="text-xs bg-white border border-brand-pink text-brand-pink px-4 py-2 rounded-lg hover:bg-brand-pink hover:text-white transition-colors">
                                다운로드
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsDashboard;
