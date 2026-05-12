import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { EmailList } from './components/EmailList';
import { EmailDetail } from './components/EmailDetail';
import { ComposeModal } from './components/ComposeModal';
import { useEmailStore } from './store/emailStore';

function EmailListHeader() {
  const emails = useEmailStore((s) => s.getFilteredEmails());
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
      <span className="text-sm text-gray-500">{emails.length} 件</span>
    </div>
  );
}

function App() {
  const selectedEmail = useEmailStore((s) => s.selectedEmail);

  return (
    <div className="flex flex-col h-screen bg-[#f6f8fc]">
      <Header />

      <div className="flex flex-1 overflow-hidden gap-2 px-2 pb-2">
        <Sidebar />

        <main className="flex flex-1 overflow-hidden rounded-2xl shadow-sm bg-white">
          <div
            className={`
              flex flex-col border-r border-gray-200 overflow-hidden
              ${selectedEmail ? 'w-80 flex-shrink-0' : 'flex-1'}
            `}
          >
            <EmailListHeader />
            <EmailList />
          </div>

          {selectedEmail && (
            <div className="flex-1 overflow-hidden flex flex-col">
              <EmailDetail />
            </div>
          )}
        </main>
      </div>

      <ComposeModal />
    </div>
  );
}

export default App;
