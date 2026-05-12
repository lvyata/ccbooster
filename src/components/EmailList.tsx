import type { Email } from '../types/email';
import { useEmailStore } from '../store/emailStore';
import { Star, Trash2, MailOpen, Mail } from 'lucide-react';

function formatDate(date: Date): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const emailDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  if (emailDate.getTime() === today.getTime()) {
    return date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
  }

  const thisYear = now.getFullYear() === date.getFullYear();
  if (thisYear) {
    return date.toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' });
  }
  return date.toLocaleDateString('ja-JP', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getInitials(name: string): string {
  const parts = name.split(' ');
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-red-500',
  'bg-yellow-500',
  'bg-pink-500',
  'bg-indigo-500',
  'bg-teal-500',
];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface EmailRowProps {
  email: Email;
  isSelected: boolean;
}

function EmailRow({ email, isSelected }: EmailRowProps) {
  const { setSelectedEmail, toggleStar, moveToTrash, markAsRead, markAsUnread, activeFolder } = useEmailStore();

  const handleClick = () => setSelectedEmail(email);
  const handleStar = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleStar(email.id);
  };
  const handleTrash = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeFolder === 'trash') return;
    moveToTrash(email.id);
  };
  const handleReadToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (email.read) markAsUnread(email.id);
    else markAsRead(email.id);
  };

  return (
    <div
      onClick={handleClick}
      className={`
        group flex items-center gap-3 px-4 py-2 cursor-pointer border-b border-transparent
        transition-all duration-100
        ${isSelected ? 'bg-[#d3e3fd]' : email.read ? 'bg-white hover:bg-[#f2f6fc]' : 'bg-[#f2f6fc] hover:bg-[#e8eef7]'}
        ${!email.read ? 'border-b-[#e8eef7]' : 'border-b-[#f2f6fc]'}
      `}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0 ${getAvatarColor(email.from.name)}`}
      >
        {getInitials(email.from.name)}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-sm truncate ${!email.read ? 'font-bold text-[#202124]' : 'font-medium text-[#444746]'}`}>
            {email.from.name}
          </span>
          <span className={`text-xs flex-shrink-0 ${!email.read ? 'font-semibold text-[#202124]' : 'text-[#444746]'}`}>
            {formatDate(email.date)}
          </span>
        </div>
        <div className={`text-sm truncate ${!email.read ? 'font-semibold text-[#202124]' : 'text-[#444746]'}`}>
          {email.subject}
        </div>
        <div className="text-xs text-[#777] truncate">
          {email.snippet}
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <button
          onClick={handleStar}
          className={`p-1.5 rounded-full hover:bg-gray-200 transition-colors ${email.starred ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'}`}
          title={email.starred ? 'スターを外す' : 'スターを付ける'}
        >
          <Star size={16} fill={email.starred ? 'currentColor' : 'none'} />
        </button>
        <button
          onClick={handleReadToggle}
          className="p-1.5 rounded-full hover:bg-gray-200 text-gray-400 hover:text-blue-500 transition-colors"
          title={email.read ? '未読にする' : '既読にする'}
        >
          {email.read ? <MailOpen size={16} /> : <Mail size={16} />}
        </button>
        {activeFolder !== 'trash' && (
          <button
            onClick={handleTrash}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-400 hover:text-red-500 transition-colors"
            title="ゴミ箱に移動"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {email.starred && (
        <Star
          size={16}
          className="text-yellow-400 flex-shrink-0 group-hover:hidden"
          fill="currentColor"
        />
      )}
    </div>
  );
}

export function EmailList() {
  const { getFilteredEmails, selectedEmail, activeFolder } = useEmailStore();
  const emails = getFilteredEmails();

  const folderLabels: Record<string, string> = {
    inbox: '受信トレイ',
    starred: 'スター付き',
    sent: '送信済み',
    drafts: '下書き',
    spam: 'スパム',
    trash: 'ゴミ箱',
  };

  if (emails.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
        <Mail size={64} className="mb-4 opacity-30" />
        <p className="text-lg font-medium">{folderLabels[activeFolder]}にメールはありません</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {emails.map((email) => (
        <EmailRow
          key={email.id}
          email={email}
          isSelected={selectedEmail?.id === email.id}
        />
      ))}
    </div>
  );
}
