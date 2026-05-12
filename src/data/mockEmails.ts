import type { Email } from '../types/email';

export const mockEmails: Email[] = [
  {
    id: '1',
    from: { name: 'GitHub', email: 'noreply@github.com' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: '[ccbooster] New pull request: Add email feature',
    snippet: 'lvyata opened a pull request: "Add email feature to the ccbooster app"...',
    body: `Hi there,

lvyata opened a pull request in ccbooster:

**Add email feature**

This PR adds a Gmail-like email interface to the application.

Changes:
- Added inbox view
- Added compose modal
- Added email detail view

View the pull request: https://github.com/lvyata/ccbooster/pull/1

---
You're receiving this because you're watching this repository.`,
    date: new Date('2026-05-12T10:30:00'),
    read: false,
    starred: true,
    folder: 'inbox',
    labels: ['GitHub'],
  },
  {
    id: '2',
    from: { name: 'Google Workspace', email: 'workspace-noreply@google.com' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: 'Your storage is almost full',
    snippet: 'You have used 14.5 GB of your 15 GB storage. Upgrade to Google One for more storage...',
    body: `Hi,

Your Google Account storage is almost full.

You've used 14.5 GB of your 15 GB free storage.

When you run out of storage, you won't be able to send or receive emails, or store files in Google Drive.

Upgrade to Google One to get more storage starting at just ¥250/month.

Thanks,
The Google Team`,
    date: new Date('2026-05-12T08:15:00'),
    read: false,
    starred: false,
    folder: 'inbox',
    labels: ['Notifications'],
  },
  {
    id: '3',
    from: { name: 'Vercel', email: 'system@vercel.com' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: 'Your deployment is ready',
    snippet: 'ccbooster has been deployed! Your deployment at ccbooster.vercel.app is now live...',
    body: `Your deployment is ready!

Project: ccbooster
URL: https://ccbooster.vercel.app
Environment: Production
Status: ✅ Ready

Your deployment is live! Share it with the world.

Visit your deployment: https://ccbooster.vercel.app

---
Vercel`,
    date: new Date('2026-05-11T22:45:00'),
    read: true,
    starred: false,
    folder: 'inbox',
  },
  {
    id: '4',
    from: { name: 'Tanaka Hiroshi', email: 'tanaka.h@company.co.jp' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: '来週のミーティングについて',
    snippet: 'お世話になっております。来週月曜日の定例ミーティングについてご確認させてください...',
    body: `お世話になっております。田中です。

来週月曜日（5月18日）の定例ミーティングについてご確認させてください。

日時：5月18日（月）14:00〜15:00
場所：第3会議室またはZoom

アジェンダ案：
1. 先週の進捗報告
2. 新機能の設計レビュー
3. リリーススケジュールの確認

ご都合が悪い場合はお知らせください。

よろしくお願いいたします。
田中 浩`,
    date: new Date('2026-05-11T17:30:00'),
    read: false,
    starred: true,
    folder: 'inbox',
  },
  {
    id: '5',
    from: { name: 'npm', email: 'npm@npmjs.com' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: 'Security alert: lodash vulnerability',
    snippet: 'A high severity vulnerability has been found in lodash@4.17.20 used in your project...',
    body: `Security Alert

A high severity vulnerability has been found in one of your project's dependencies.

Package: lodash
Version: 4.17.20
Severity: High
CVE: CVE-2021-23337

Recommendation: Update to lodash@4.17.21 or later.

Run the following command to fix:
\`npm audit fix\`

---
npm security`,
    date: new Date('2026-05-10T12:00:00'),
    read: true,
    starred: false,
    folder: 'inbox',
    labels: ['Security'],
  },
  {
    id: '6',
    from: { name: 'Me', email: 'me@example.com' },
    to: [{ name: 'Yamamoto Keiko', email: 'yamamoto.k@partner.co.jp' }],
    subject: 'Re: プロジェクト提案書について',
    snippet: 'ご提案いただきありがとうございます。内容を確認しました。いくつか質問があります...',
    body: `山本さん

ご提案いただきありがとうございます。内容を確認しました。

いくつか確認させてください：

1. 予算の内訳についてもう少し詳しく教えていただけますか？
2. 開発期間は3ヶ月を想定していますが、調整は可能でしょうか？
3. テスト環境の提供は貴社側でお願いできますか？

ご回答お待ちしております。

よろしくお願いいたします。`,
    date: new Date('2026-05-09T15:20:00'),
    read: true,
    starred: false,
    folder: 'sent',
  },
  {
    id: '7',
    from: { name: 'Me', email: 'me@example.com' },
    to: [{ name: 'Dev Team', email: 'dev-team@company.co.jp' }],
    subject: 'Sprint 23 振り返り',
    snippet: '皆さん、Sprint 23 お疲れ様でした。以下に振り返りをまとめました...',
    body: `皆さん

Sprint 23 お疲れ様でした。以下に振り返りをまとめました。

**よかったこと**
- APIのパフォーマンスが30%改善
- バグ件数が先スプリントより50%減少
- チームのコミュニケーションが活性化

**改善点**
- テストカバレッジをさらに上げる必要がある
- デプロイ手順の文書化が未完了

次スプリントの目標を共有しますので、明日のプランニングよろしくお願いします。`,
    date: new Date('2026-05-08T18:00:00'),
    read: true,
    starred: false,
    folder: 'sent',
  },
  {
    id: '8',
    from: { name: 'Me', email: 'me@example.com' },
    to: [{ name: '', email: '' }],
    subject: 'アイデアメモ - 新機能について',
    snippet: '思いついたことをメモしておく。ダッシュボードに以下の機能を追加したい...',
    body: `思いついたことをメモしておく。

ダッシュボードに以下の機能を追加したい：

- リアルタイム通知
- カスタムウィジェット
- データエクスポート機能（CSV/Excel）
- モバイル対応の改善

優先度：リアルタイム通知 > モバイル対応 > データエクスポート > カスタムウィジェット

来週のスプリントで相談してみる。`,
    date: new Date('2026-05-07T11:30:00'),
    read: true,
    starred: false,
    folder: 'drafts',
  },
  {
    id: '9',
    from: { name: 'LinkedIn', email: 'jobs-noreply@linkedin.com' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: '新しい求人情報があります',
    snippet: 'あなたのプロフィールに合った求人が10件あります。シニアフロントエンドエンジニア...',
    body: `あなたのプロフィールに合った求人をお届けします。

🔥 注目の求人：

1. シニアフロントエンドエンジニア - TechCorp Japan（東京）
   年収: 800万円〜1200万円

2. フルスタック開発者 - Startup Inc.（リモート可）
   年収: 600万円〜900万円

3. テックリード - グローバル企業（大阪）
   年収: 1000万円〜1500万円

今すぐ応募する

---
LinkedIn`,
    date: new Date('2026-05-06T09:00:00'),
    read: true,
    starred: false,
    folder: 'trash',
  },
  {
    id: '10',
    from: { name: 'Suzuki Taro', email: 'suzuki.t@colleague.co.jp' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    cc: [{ name: 'Manager', email: 'manager@company.co.jp' }],
    subject: 'コードレビューをお願いします',
    snippet: '鈴木です。先日実装した認証機能のコードレビューをお願いできますか？PRリンクを添付しました...',
    body: `お疲れ様です。鈴木です。

先日実装した認証機能のコードレビューをお願いできますか？

PRリンク: https://github.com/company/project/pull/45

主な変更点：
- JWTトークンの実装
- リフレッシュトークンの追加
- セッション管理の改善

レビューのポイントとして特に見ていただきたい箇所：
- セキュリティ面での問題がないか
- エラーハンドリングが適切か
- テストが十分か

お忙しいところ恐れ入りますが、よろしくお願いいたします。

鈴木 太郎`,
    date: new Date('2026-05-12T09:00:00'),
    read: false,
    starred: false,
    folder: 'inbox',
  },
  {
    id: '11',
    from: { name: 'AWS', email: 'aws-marketing@amazon.com' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: 'Your AWS bill is ready',
    snippet: 'Your AWS bill for April 2026 is ready. Total: $42.50. View your bill...',
    body: `Your AWS Bill is Ready

Account: My AWS Account
Billing Period: April 2026
Total Charges: $42.50

Service Breakdown:
- EC2: $28.00
- S3: $8.50
- CloudFront: $4.00
- Other: $2.00

View and pay your bill: https://console.aws.amazon.com/billing

---
Amazon Web Services`,
    date: new Date('2026-05-01T00:00:00'),
    read: true,
    starred: false,
    folder: 'inbox',
  },
  {
    id: '12',
    from: { name: 'Watanabe Yuki', email: 'watanabe.y@team.co.jp' },
    to: [{ name: 'Me', email: 'me@example.com' }],
    subject: 'ランチのお誘い',
    snippet: 'お疲れ様です！明日のランチ、一緒にどうですか？新しいイタリアンのお店が...',
    body: `お疲れ様です！渡辺です。

明日のランチ、一緒にどうですか？

駅前に新しいイタリアンのお店ができたみたいで、評判がいいらしいんです。

12:30スタートでどうでしょう？

渡辺 由紀`,
    date: new Date('2026-05-11T16:45:00'),
    read: false,
    starred: false,
    folder: 'inbox',
  },
];
