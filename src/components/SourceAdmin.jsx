import React, { useState } from 'react';
import { sourceStats } from '../data/mockData';
import { Plus, X, Globe, Pencil, Trash2 } from 'lucide-react';

const SourceAdmin = () => {
    // Initialize from localStorage if available, otherwise use mockData
    const [sources, setSources] = useState(() => {
        try {
            const saved = localStorage.getItem('beautyFlowSources');
            if (saved) {
                const parsed = JSON.parse(saved);
                // Ensure it's an array before using
                if (Array.isArray(parsed)) {
                    return parsed;
                }
            }
        } catch (e) {
            console.error("Failed to load sources from localStorage", e);
        }
        return sourceStats;
    });

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
    const [editingId, setEditingId] = useState(null);
    const [currentSource, setCurrentSource] = useState({ name: '', url: '', keywords: '' });

    // Safe URL parsing helper
    const getHostname = (url) => {
        try {
            return new URL(url).hostname;
        } catch (e) {
            return url; // Return original string if parsing fails
        }
    };

    const toggleStatus = (id) => {
        const updatedSources = sources.map(source =>
            source.id === id
                ? { ...source, status: source.status === 'Active' ? 'Inactive' : 'Active' }
                : source
        );
        updateSources(updatedSources);
    };

    const updateSources = (updated) => {
        setSources(updated);
        localStorage.setItem('beautyFlowSources', JSON.stringify(updated));
    };

    const openAddModal = () => {
        setModalMode('add');
        setEditingId(null);
        setCurrentSource({ name: '', url: '', keywords: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (source) => {
        setModalMode('edit');
        setEditingId(source.id);
        setCurrentSource({
            name: source.name,
            url: source.url || '',
            keywords: source.keywords.join(', ')
        });
        setIsModalOpen(true);
    };

    const handleDeleteSource = (id) => {
        if (window.confirm('정말로 이 소스를 삭제하시겠습니까?')) {
            const updatedSources = sources.filter(s => s.id !== id);
            updateSources(updatedSources);
        }
    };

    const handleSaveSource = () => {
        if (!currentSource.name) {
            alert('소스명을 입력해주세요.');
            return;
        }

        const keywordsArray = currentSource.keywords
            .split(',')
            .map(k => k.trim())
            .filter(k => k !== '');

        if (modalMode === 'add') {
            const newItem = {
                id: Date.now(),
                name: currentSource.name,
                count: 0,
                status: 'Active',
                keywords: keywordsArray,
                reliability: 'New',
                url: currentSource.url
            };
            updateSources([...sources, newItem]);
        } else {
            const updatedSources = sources.map(s =>
                s.id === editingId
                    ? { ...s, name: currentSource.name, url: currentSource.url, keywords: keywordsArray }
                    : s
            );
            updateSources(updatedSources);
        }

        setIsModalOpen(false);
    };

    return (
        <section className="max-w-7xl mx-auto relative">
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center">
                    <span className="bg-primary text-white p-1 rounded mr-2 text-sm font-bold">ADMIN</span>
                    <h2 className="text-xl font-bold text-gray-900">데이터 소스 관리</h2>
                </div>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                    <Plus size={16} />
                    소스 등록
                </button>
            </div>

            {/* Add/Edit Source Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900">{modalMode === 'add' ? '새 소스 등록' : '소스 수정'}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">소스명 <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    placeholder="예: 뷰티누리"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    value={currentSource.name}
                                    onChange={(e) => setCurrentSource({ ...currentSource, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">사이트 URL</label>
                                <input
                                    type="text"
                                    placeholder="https://example.com"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    value={currentSource.url}
                                    onChange={(e) => setCurrentSource({ ...currentSource, url: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">초기 키워드 (쉼표로 구분)</label>
                                <input
                                    type="text"
                                    placeholder="신제품, 비건, 트렌드"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    value={currentSource.keywords}
                                    onChange={(e) => setCurrentSource({ ...currentSource, keywords: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-8">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors"
                            >
                                취소
                            </button>
                            <button
                                onClick={handleSaveSource}
                                className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors"
                            >
                                {modalMode === 'add' ? '등록하기' : '수정 저장'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">소스명</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">일일 수집량</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase w-1/3">타겟 키워드</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">신뢰도</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">상태</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">제어</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {sources.map((source) => (
                            <tr key={source.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    <div className="flex flex-col">
                                        <span>{source.name}</span>
                                        {source.url && <a href={source.url} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline flex items-center gap-1 mt-0.5"><Globe size={10} /> {getHostname(source.url)}</a>}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 font-mono text-sm">{source.count}건</td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-1 flex-wrap">
                                        {source.keywords.map((k, idx) => (
                                            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{k}</span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${source.reliability === 'High' ? 'bg-green-100 text-green-700' :
                                        source.reliability === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                            source.reliability === 'New' ? 'bg-blue-100 text-blue-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>
                                        {source.reliability}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => toggleStatus(source.id)}
                                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${source.status === 'Active' ? 'bg-brand-navy' : 'bg-gray-200'
                                            }`}
                                    >
                                        <span
                                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${source.status === 'Active' ? 'translate-x-5' : 'translate-x-0'
                                                }`}
                                        />
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => openEditModal(source)}
                                            className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                                            title="수정"
                                        >
                                            <Pencil size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteSource(source.id)}
                                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                            title="삭제"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default SourceAdmin;
