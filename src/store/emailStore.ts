import { create } from 'zustand';
import type { Email, Folder } from '../types/email';
import { mockEmails } from '../data/mockEmails';

interface EmailStore {
  emails: Email[];
  selectedEmail: Email | null;
  activeFolder: Folder;
  searchQuery: string;
  isComposing: boolean;
  selectedEmailIds: Set<string>;

  setActiveFolder: (folder: Folder) => void;
  setSelectedEmail: (email: Email | null) => void;
  setSearchQuery: (query: string) => void;
  setIsComposing: (value: boolean) => void;
  toggleStar: (id: string) => void;
  markAsRead: (id: string) => void;
  markAsUnread: (id: string) => void;
  moveToTrash: (id: string) => void;
  deleteEmail: (id: string) => void;
  sendEmail: (email: Omit<Email, 'id' | 'date' | 'read' | 'starred' | 'folder'>) => void;
  saveDraft: (email: Omit<Email, 'id' | 'date' | 'read' | 'starred' | 'folder'>) => void;
  toggleSelectEmail: (id: string) => void;
  clearSelection: () => void;
  getFilteredEmails: () => Email[];
}

export const useEmailStore = create<EmailStore>((set, get) => ({
  emails: mockEmails,
  selectedEmail: null,
  activeFolder: 'inbox',
  searchQuery: '',
  isComposing: false,
  selectedEmailIds: new Set(),

  setActiveFolder: (folder) => set({ activeFolder: folder, selectedEmail: null, selectedEmailIds: new Set() }),
  setSelectedEmail: (email) => {
    if (email) {
      set((state) => ({
        selectedEmail: email,
        emails: state.emails.map((e) => e.id === email.id ? { ...e, read: true } : e),
      }));
    } else {
      set({ selectedEmail: null });
    }
  },
  setSearchQuery: (query) => set({ searchQuery: query }),
  setIsComposing: (value) => set({ isComposing: value }),

  toggleStar: (id) =>
    set((state) => ({
      emails: state.emails.map((e) => e.id === id ? { ...e, starred: !e.starred } : e),
      selectedEmail: state.selectedEmail?.id === id
        ? { ...state.selectedEmail, starred: !state.selectedEmail.starred }
        : state.selectedEmail,
    })),

  markAsRead: (id) =>
    set((state) => ({
      emails: state.emails.map((e) => e.id === id ? { ...e, read: true } : e),
    })),

  markAsUnread: (id) =>
    set((state) => ({
      emails: state.emails.map((e) => e.id === id ? { ...e, read: false } : e),
      selectedEmail: state.selectedEmail?.id === id ? null : state.selectedEmail,
    })),

  moveToTrash: (id) =>
    set((state) => ({
      emails: state.emails.map((e) => e.id === id ? { ...e, folder: 'trash' } : e),
      selectedEmail: state.selectedEmail?.id === id ? null : state.selectedEmail,
    })),

  deleteEmail: (id) =>
    set((state) => ({
      emails: state.emails.filter((e) => e.id !== id),
      selectedEmail: state.selectedEmail?.id === id ? null : state.selectedEmail,
    })),

  sendEmail: (emailData) =>
    set((state) => ({
      emails: [
        ...state.emails,
        {
          ...emailData,
          id: Date.now().toString(),
          date: new Date(),
          read: true,
          starred: false,
          folder: 'sent' as Folder,
        },
      ],
      isComposing: false,
    })),

  saveDraft: (emailData) =>
    set((state) => ({
      emails: [
        ...state.emails,
        {
          ...emailData,
          id: Date.now().toString(),
          date: new Date(),
          read: true,
          starred: false,
          folder: 'drafts' as Folder,
        },
      ],
      isComposing: false,
    })),

  toggleSelectEmail: (id) =>
    set((state) => {
      const next = new Set(state.selectedEmailIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { selectedEmailIds: next };
    }),

  clearSelection: () => set({ selectedEmailIds: new Set() }),

  getFilteredEmails: () => {
    const { emails, activeFolder, searchQuery } = get();
    let filtered = emails.filter((e) => {
      if (activeFolder === 'starred') return e.starred && e.folder !== 'trash';
      return e.folder === activeFolder;
    });
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.subject.toLowerCase().includes(q) ||
          e.from.name.toLowerCase().includes(q) ||
          e.from.email.toLowerCase().includes(q) ||
          e.snippet.toLowerCase().includes(q) ||
          e.body.toLowerCase().includes(q)
      );
    }
    return filtered.sort((a, b) => b.date.getTime() - a.date.getTime());
  },
}));
