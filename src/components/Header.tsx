import { useState } from 'react';
import { useEmailStore } from '../store/emailStore';
import { Search, X, Menu, Settings, HelpCircle, Grid3X3 } from 'lucide-react';

export function Header() {
  const { searchQuery, setSearchQuery } = useEmailStore();
  const [focused, setFocused] = useState(false);

  return (
    <header className="flex items-center gap-2 px-4 py-2 bg-[#f6f8fc] h-16 flex-shrink-0">
      {/* Hamburger */}
      <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition-colors">
        <Menu size={20} />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-1 w-44 flex-shrink-0">
        <svg viewBox="0 0 36 36" width="36" height="36">
          <path fill="#4285f4" d="M6 30V14l12-9 12 9v16H22v-9h-8v9z" />
          <path fill="#34a853" d="M6 14l12-9 12 9" />
          <path fill="#fbbc04" d="M6 14v16l6-6V20z" />
          <path fill="#ea4335" d="M30 14v16l-6-6V20z" />
        </svg>
        <span className="text-xl text-gray-600 font-light ml-1">Mail</span>
      </div>

      {/* Search bar */}
      <div
        className={`
          flex-1 flex items-center gap-3 px-4 py-2 rounded-full transition-all max-w-2xl
          ${focused ? 'bg-white shadow-md' : 'bg-[#eaf1fb] hover:shadow-sm hover:bg-[#e0e8f5]'}
        `}
      >
        <Search size={18} className="text-gray-500 flex-shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="メールを検索"
          className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-gray-500 hover:text-gray-700 flex-shrink-0"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Right icons */}
      <div className="flex items-center gap-1 ml-auto">
        <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition-colors" title="ヘルプ">
          <HelpCircle size={20} />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition-colors" title="設定">
          <Settings size={20} />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition-colors" title="Googleアプリ">
          <Grid3X3 size={20} />
        </button>
        <button className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium ml-1">
          M
        </button>
      </div>
    </header>
  );
}
