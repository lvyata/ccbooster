import { useState } from 'react';
import { useEmailStore } from '../store/emailStore';
import { X, Minus, Maximize2, Bold, Italic, Underline, Link, Paperclip, Trash2 } from 'lucide-react';

export function ComposeModal() {
  const { isComposing, setIsComposing, sendEmail, saveDraft } = useEmailStore();
  const [to, setTo] = useState('');
  const [cc, setCc] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [showCc, setShowCc] = useState(false);
  const [minimized, setMinimized] = useState(false);

  if (!isComposing) return null;

  const handleClose = () => {
    setIsComposing(false);
    resetForm();
  };

  const resetForm = () => {
    setTo('');
    setCc('');
    setSubject('');
    setBody('');
    setShowCc(false);
    setMinimized(false);
  };

  const handleSend = () => {
    if (!to.trim()) return;
    sendEmail({
      from: { name: 'Me', email: 'me@example.com' },
      to: to.split(',').map((email) => ({ name: '', email: email.trim() })),
      cc: cc ? cc.split(',').map((email) => ({ name: '', email: email.trim() })) : undefined,
      subject: subject || '（件名なし）',
      body,
      snippet: body.slice(0, 100),
    });
    resetForm();
  };

  const handleDraft = () => {
    saveDraft({
      from: { name: 'Me', email: 'me@example.com' },
      to: to.split(',').map((email) => ({ name: '', email: email.trim() })),
      subject: subject || '（件名なし）',
      body,
      snippet: body.slice(0, 100),
    });
    resetForm();
  };

  if (minimized) {
    return (
      <div
        className="fixed bottom-0 right-6 w-72 bg-[#404040] text-white rounded-t-xl shadow-2xl cursor-pointer z-50"
        onClick={() => setMinimized(false)}
      >
        <div className="flex items-center justify-between px-4 py-2">
          <span className="text-sm font-medium truncate">{subject || '新規メッセージ'}</span>
          <div className="flex items-center gap-1">
            <button onClick={(e) => { e.stopPropagation(); setMinimized(false); }} className="p-1 hover:bg-gray-600 rounded">
              <Maximize2 size={14} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); handleClose(); }} className="p-1 hover:bg-gray-600 rounded">
              <X size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 right-6 w-[560px] bg-white rounded-t-xl shadow-2xl z-50 flex flex-col" style={{ height: '480px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#404040] text-white rounded-t-xl flex-shrink-0">
        <span className="text-sm font-medium">新規メッセージ</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMinimized(true)}
            className="p-1.5 hover:bg-gray-600 rounded transition-colors"
            title="最小化"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={handleClose}
            className="p-1.5 hover:bg-gray-600 rounded transition-colors"
            title="閉じる"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* To field */}
      <div className="flex items-center border-b border-gray-200 px-4 flex-shrink-0">
        <span className="text-sm text-gray-500 w-8 flex-shrink-0">宛先</span>
        <input
          type="email"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="flex-1 py-2 px-2 text-sm outline-none"
          placeholder=""
        />
        <button
          onClick={() => setShowCc(!showCc)}
          className="text-xs text-gray-500 hover:text-gray-700 ml-2"
        >
          CC BCC
        </button>
      </div>

      {/* CC field */}
      {showCc && (
        <div className="flex items-center border-b border-gray-200 px-4 flex-shrink-0">
          <span className="text-sm text-gray-500 w-8 flex-shrink-0">CC</span>
          <input
            type="email"
            value={cc}
            onChange={(e) => setCc(e.target.value)}
            className="flex-1 py-2 px-2 text-sm outline-none"
            placeholder=""
          />
        </div>
      )}

      {/* Subject field */}
      <div className="border-b border-gray-200 px-4 flex-shrink-0">
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full py-2 text-sm outline-none"
          placeholder="件名"
        />
      </div>

      {/* Body */}
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="flex-1 px-4 py-3 text-sm outline-none resize-none"
        placeholder=""
      />

      {/* Toolbar */}
      <div className="flex items-center gap-2 px-4 py-2 border-t border-gray-200 flex-shrink-0">
        <button
          onClick={handleSend}
          disabled={!to.trim()}
          className="px-6 py-2 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          送信
        </button>
        <div className="flex items-center gap-1 ml-2">
          <button className="p-2 rounded hover:bg-gray-100 text-gray-600" title="太字">
            <Bold size={16} />
          </button>
          <button className="p-2 rounded hover:bg-gray-100 text-gray-600" title="斜体">
            <Italic size={16} />
          </button>
          <button className="p-2 rounded hover:bg-gray-100 text-gray-600" title="下線">
            <Underline size={16} />
          </button>
          <button className="p-2 rounded hover:bg-gray-100 text-gray-600" title="リンクを挿入">
            <Link size={16} />
          </button>
          <button className="p-2 rounded hover:bg-gray-100 text-gray-600" title="添付ファイル">
            <Paperclip size={16} />
          </button>
        </div>
        <button
          onClick={handleDraft}
          className="ml-auto p-2 rounded hover:bg-gray-100 text-gray-600"
          title="下書きを保存して閉じる"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
