import React from 'react';
import NewsCard from './NewsCard';

const ScrapList = ({ items, onToggleScrap }) => {
    if (items.length === 0) {
        return (
            <div className="py-20 text-center bg-gray-50 rounded-xl border border-gray-100 my-8">
                <div className="text-5xl mb-4">📂</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">보관함이 비어있습니다</h3>
                <p className="text-gray-500">대시보드에서 관심 있는 뉴스의 북마크 버튼을 눌러보세요.</p>
            </div>
        );
    }

    return (
        <section className="py-10">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <span className="text-brand-pink mr-2">📂</span>
                    나만의 인사이트 보관함
                    <span className="ml-3 text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{items.length}개 저장됨</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map(item => (
                        <NewsCard key={item.id} item={item} onToggleScrap={onToggleScrap} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ScrapList;
