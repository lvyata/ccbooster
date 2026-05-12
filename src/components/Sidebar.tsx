import type { Folder } from '../types/email';
import { useEmailStore } from '../store/emailStore';
import {
  Inbox,
  Star,
  Send,
  FileText,
  Trash2,
  AlertOctagon,
  PenSquare,
  ChevronDown,
} from 'lucide-react';

interface NavItem {
  label: string;
  folder: Folder;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: '受信トレイ', folder: 'inbox', icon: <Inbox size={20} /> },
  { label: 'スター付き', folder: 'starred', icon: <Star size={20} /> },
  { label: '送信済み', folder: 'sent', icon: <Send size={20} /> },
  { label: '下書き', folder: 'drafts', icon: <FileText size={20} /> },
  { label: 'スパム', folder: 'spam', icon: <AlertOctagon size={20} /> },
  { label: 'ゴミ箱', folder: 'trash', icon: <Trash2 size={20} /> },
];

export function Sidebar() {
  const { activeFolder, setActiveFolder, setIsComposing, emails } = useEmailStore();

  const getUnreadCount = (folder: Folder) => {
    if (folder === 'starred') {
      return emails.filter((e) => e.starred && !e.read && e.folder !== 'trash').length;
    }
    return emails.filter((e) => e.folder === folder && !e.read).length;
  };

  return (
    <aside className="w-64 h-full flex flex-col bg-[#f6f8fc] pt-2 pb-4 flex-shrink-0">
      <div className="px-3 mb-2">
        <button
          onClick={() => setIsComposing(true)}
          className="flex items-center gap-3 px-6 py-4 bg-[#c2e7ff] hover:bg-[#a8d8f5] text-[#001d35] rounded-2xl font-medium transition-colors shadow-sm w-full"
        >
          <PenSquare size={20} />
          <span>作成</span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto">
        {navItems.map(({ label, folder, icon }) => {
          const unread = getUnreadCount(folder);
          const isActive = activeFolder === folder;
          return (
            <button
              key={folder}
              onClick={() => setActiveFolder(folder)}
              className={`
                flex items-center justify-between w-full px-4 py-1.5 rounded-r-full text-sm font-medium transition-colors
                ${isActive
                  ? 'bg-[#d3e3fd] text-[#001d35]'
                  : 'text-[#444746] hover:bg-[#e2e8f0]'
                }
              `}
            >
              <div className="flex items-center gap-4">
                <span className={isActive ? 'text-[#001d35]' : 'text-[#444746]'}>
                  {icon}
                </span>
                <span>{label}</span>
              </div>
              {unread > 0 && (
                <span className={`text-xs font-semibold ${isActive ? 'text-[#001d35]' : 'text-[#444746]'}`}>
                  {unread}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-4 mt-2">
        <button className="flex items-center gap-2 text-sm text-[#444746] hover:text-[#001d35] py-1">
          <ChevronDown size={16} />
          <span>その他</span>
        </button>
      </div>
    </aside>
  );
}
