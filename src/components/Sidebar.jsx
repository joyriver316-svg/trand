import React from 'react';
import { LayoutDashboard, TrendingUp, Mail, Database, Bookmark, Settings, LogOut } from 'lucide-react';

const Sidebar = ({ currentView, onNavigate }) => {
    const menuItems = [
        { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
        { id: 'trend', label: '트렌드 분석', icon: TrendingUp },
        { id: 'newsletter', label: '뉴스레터', icon: Mail },       // Placeholder/Link
        { id: 'scrap', label: '보관함', icon: Bookmark },
        { id: 'admin', label: '소스 관리', icon: Database },
    ];

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 z-50 flex flex-col">
            {/* Logo Area (Matches Header height h-14) */}
            <div className="h-14 flex items-center px-6 border-b border-gray-100 bg-header">
                <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                    BeautyFlow <span className="text-blue-400">AI</span>
                </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentView === item.id;

                        return (
                            <li key={item.id}>
                                <button
                                    onClick={() => onNavigate(item.id)}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer Area */}
            <div className="p-4 border-t border-gray-100">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                    <Settings size={18} />
                    설정
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors mt-1">
                    <LogOut size={18} />
                    로그아웃
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
