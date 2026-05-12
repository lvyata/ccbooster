export type Folder = 'inbox' | 'starred' | 'sent' | 'drafts' | 'trash' | 'spam';

export interface Email {
  id: string;
  from: {
    name: string;
    email: string;
  };
  to: Array<{ name: string; email: string }>;
  cc?: Array<{ name: string; email: string }>;
  subject: string;
  body: string;
  snippet: string;
  date: Date;
  read: boolean;
  starred: boolean;
  folder: Folder;
  labels?: string[];
  attachments?: Attachment[];
}

export interface Attachment {
  name: string;
  size: number;
  type: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}
