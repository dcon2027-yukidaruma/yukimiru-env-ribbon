# yukimiru-env-ribbon

ユキミルの環境リボンのChrome拡張機能です。ユキミルの画面右上に環境を表示し、本番環境の誤操作を防ぎます。

| 環境         | 対象                                        | リボン       |
| ------------ | ------------------------------------------- | ------------ |
| 本番         | `https://yukimiru.iy0306.com`               | 赤・本番環境 |
| ローカル開発 | `localhost` または `127.0.0.1` 上のユキミル | 青・開発環境 |

![本番環境のリボン](docs/production-ribbon.png)

ローカルではブラウザーのページタイトルまたは Open Graph のサイト名でユキミルを識別します。対象外のサイトやAPIにリボンは表示しません。

## インストール

Node.js 24 を使用します。

```sh
npm ci
npm run build
```

1. Chrome で `chrome://extensions` を開き、デベロッパー モードを有効にします。
2. 「パッケージ化されていない拡張機能を読み込む」で、このリポジトリの `dist` ディレクトリを選択します。
3. ユキミルを開くか、既存のユキミルのタブを再読み込みします。

更新時は `npm ci`、`npm run build` を実行し、拡張機能の再読み込みボタンを押します。

## 開発とテスト

```sh
npm ci
npx playwright install chromium
npm run lint
npm run format:check
npm test
```

- `npm run test:unit` — 環境判定、リボンの生成などを単体で検証します。
- `npm run test:integration` — DOM とコンテンツスクリプトの連携を検証します。
- `npm run test:e2e` — Chromium にビルド済み Manifest V3 拡張機能を実際にロードし、URLと画面表示、ナビゲーション、ページ操作を検証します。実際の本番環境への通信は発生しません。

各テストは `src/` の JavaScript の statements、branches、functions、lines の各指標で 80% 以上を必須とします。レポートは `coverage/{unit,integration,e2e}/` に出力します。GitHub Actions は各テストのレポートを成果物として保存し、同じリポジトリ内のPRにはカバレッジをまとめてコメントします。
