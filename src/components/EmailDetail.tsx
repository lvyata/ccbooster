import { useEmailStore } from '../store/emailStore';
import {
  ArrowLeft,
  Star,
  Trash2,
  MoreVertical,
  Reply,
  ReplyAll,
  Forward,
  Printer,
  ExternalLink,
  Mail,
} from 'lucide-react';

function formatFullDate(date: Date): string {
  return date.toLocaleString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function EmailDetail() {
  const { selectedEmail, setSelectedEmail, toggleStar, moveToTrash, setIsComposing, activeFolder } = useEmailStore();

  if (!selectedEmail) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-white rounded-l-2xl">
        <Mail size={80} className="mb-4 opacity-20" />
        <p className="text-lg text-gray-500">メールを選択してください</p>
      </div>
    );
  }

  const handleBack = () => setSelectedEmail(null);
  const handleStar = () => toggleStar(selectedEmail.id);
  const handleTrash = () => {
    if (activeFolder !== 'trash') moveToTrash(selectedEmail.id);
  };
  const handleReply = () => setIsComposing(true);

  return (
    <div className="flex-1 flex flex-col bg-white rounded-l-2xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-gray-100">
        <button
          onClick={handleBack}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
          title="戻る"
        >
          <ArrowLeft size={20} />
        </button>
        {activeFolder !== 'trash' && (
          <button
            onClick={handleTrash}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600 hover:text-red-500 transition-colors"
            title="ゴミ箱"
          >
            <Trash2 size={20} />
          </button>
        )}
        <button
          onClick={handleStar}
          className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${selectedEmail.starred ? 'text-yellow-400' : 'text-gray-600 hover:text-yellow-400'}`}
          title={selectedEmail.starred ? 'スターを外す' : 'スターを付ける'}
        >
          <Star size={20} fill={selectedEmail.starred ? 'currentColor' : 'none'} />
        </button>
        <button
          className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
          title="印刷"
        >
          <Printer size={20} />
        </button>
        <button
          className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors ml-auto"
          title="その他のオプション"
        >
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Email content */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <h1 className="text-2xl font-medium text-gray-900 mb-6">{selectedEmail.subject}</h1>

        {/* Sender info */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
              {selectedEmail.from.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-gray-900">{selectedEmail.from.name}</span>
                <span className="text-gray-500 text-sm">&lt;{selectedEmail.from.email}&gt;</span>
                {selectedEmail.labels?.map((label) => (
                  <span key={label} className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {label}
                  </span>
                ))}
              </div>
              <div className="text-sm text-gray-500 mt-0.5">
                宛先: {selectedEmail.to.map((t) => t.name || t.email).join(', ')}
                {selectedEmail.cc && selectedEmail.cc.length > 0 && (
                  <span> CC: {selectedEmail.cc.map((c) => c.name || c.email).join(', ')}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm flex-shrink-0">
            <span>{formatFullDate(selectedEmail.date)}</span>
            <button className="p-1.5 rounded-full hover:bg-gray-100">
              <ExternalLink size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap font-sans border-t border-gray-100 pt-6">
          {selectedEmail.body}
        </div>
      </div>

      {/* Reply area */}
      <div className="px-8 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <button
            onClick={handleReply}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Reply size={16} />
            <span>返信</span>
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <ReplyAll size={16} />
            <span>全員に返信</span>
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Forward size={16} />
            <span>転送</span>
          </button>
        </div>
      </div>
    </div>
  );
}
