import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = () => {
    return (
        <header className="fixed top-0 right-0 left-64 h-14 bg-header z-40 flex items-center justify-between px-6 shadow-sm">
            {/* Left: Search or Breadcrumbs */}
            <div className="flex items-center flex-1 max-w-xl">
                <div className="relative w-full max-w-md">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search size={16} className="text-gray-400" />
                    </span>
                    <input
                        type="text"
                        placeholder="검색..."
                        className="w-full bg-slate-700 text-white placeholder-gray-400 rounded-md py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 border-none"
                    />
                </div>
            </div>

            {/* Right: User Actions */}
            <div className="flex items-center gap-4">
                <button className="relative text-gray-400 hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <div className="h-6 w-px bg-slate-700"></div>
                <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                        JD
                    </div>
                    <span className="text-sm font-medium">John Doe</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
