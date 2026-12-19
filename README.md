# NOMI LIST

「お気に入りのお店をストックして、みんなで次のお店を決める。」

居酒屋・飲食店のお気に入り管理（MY LIST）と、飲み会の候補共有・投票ができるWebアプリです。
幹事はGoogleログインでMY LISTと飲み会を管理し、参加者は専用URLからログイン不要で投票できます。

- 画面：GitHub Pages（無料）で公開する静的サイト（HTML / CSS / JavaScript、ビルド不要）
- データ：Supabase（無料枠）のPostgres + Auth（Googleログイン）
- デザイン：Material Design 3、モバイルファースト、Light / Dark対応

## まず試す（デモモード）

`config.js` が空のままなら、サンプルデータで動くデモモードになります。
このフォルダで静的サーバーを立てて開いてください。

```bash
cd nomi-list
python3 -m http.server 8000
# ブラウザで http://localhost:8000 を開く
```

デモモードではデータはブラウザ内（localStorage）に保存されます。
サンプル店舗・サンプル飲み会には「サンプル」と表示されます。
公開投票画面は、サンプル飲み会の詳細からURLをコピーして開くと試せます。

## 本番セットアップ

### 1. Supabaseプロジェクトを作成する

1. https://supabase.com にアクセスし、GitHubまたはGoogleアカウントでサインアップ／ログイン
2. 「New project」をクリック
3. プロジェクト名（例：`nomi-list`）、データベースパスワード（任意に決めて保管）、リージョン（`Northeast Asia (Tokyo)` 推奨）を入力して作成
4. プロジェクトの準備が終わるまで1〜2分待つ

### 2. データベース（テーブルと権限）を作る

1. Supabaseダッシュボード左メニューの「SQL Editor」を開く
2. 「New query」をクリック
3. このリポジトリの `supabase/schema.sql` の内容をすべて貼り付ける
4. 「Run」をクリックして実行する（エラーが出なければ完了）

これで、店舗・飲み会・候補スナップショット・参加者・投票のテーブル、
RLS（他人のMY LISTにアクセスできない権限設定）、
公開イベント取得と投票用の関数が作られます。

### 3. Googleログインを有効化する

#### 3-1. Google側でOAuthクライアントを作る

1. https://console.cloud.google.com にアクセスし、プロジェクトを作成（名前は任意）
2. 「APIとサービス」→「OAuth同意画面」で、ユーザータイプ「外部」を選んでアプリ名とメールアドレスを入力して保存
3. 「APIとサービス」→「認証情報」→「認証情報を作成」→「OAuthクライアントID」
4. アプリケーションの種類は「ウェブアプリケーション」
5. 「承認済みのリダイレクトURI」に、Supabaseの認証コールバックURLを追加する
   - 形式：`https://<プロジェクトref>.supabase.co/auth/v1/callback`
   - `<プロジェクトref>` はSupabaseダッシュボードの「Project Settings」→「General」で確認できる Project ID
6. 作成後に表示される「クライアントID」と「クライアントシークレット」を控える

#### 3-2. Supabase側に設定する

1. Supabaseダッシュボード「Authentication」→「Sign In / Providers」→「Google」を開く
2. 「Enable Sign in with Google」をオンにし、クライアントIDとクライアントシークレットを貼って保存
3. 「Authentication」→「URL Configuration」で以下を設定する
   - Site URL：公開URL（例：`https://<GitHubユーザー名>.github.io/nomi-list/`）
   - Redirect URLs：上記URLと、ローカル確認用に `http://localhost:8000/` を追加

### 4. config.js にSupabaseの接続情報を書く

1. Supabaseダッシュボード「Project Settings」→「API」を開く
2. 「Project URL」と「anon public」キーをコピーする
3. `config.js` に貼る

```js
window.NOMI_CONFIG = {
  supabaseUrl: "https://<プロジェクトref>.supabase.co",
  supabaseAnonKey: "<anon publicキー>"
};
```

> anonキーは公開前提のキーです。データはRLSで保護されます。
> **service_roleキーは絶対に書かないでください**（全権限を持ちます）。

この時点でローカルサーバーで開き直すと、本番モード（Googleログイン画面）になります。

### 5. GitHub Pagesで公開する

1. GitHubで新しいリポジトリを作成する（例：`nomi-list`、Public）
2. このフォルダの中身（`index.html`、`config.js`、`assets/`、`supabase/`、`README.md`、`.nojekyll`）をアップロード／プッシュする
   - ブラウザからでも、リポジトリ画面の「uploading an existing file」からドラッグ＆ドロップでアップロードできます
3. リポジトリの「Settings」→「Pages」を開く
4. 「Build and deployment」の Source を「Deploy from a branch」、Branch を `main` / `(root)` にして保存
5. 数分待つと `https://<GitHubユーザー名>.github.io/nomi-list/` で公開されます
6. 手順3-2の Site URL / Redirect URLs がこのURLになっているか最終確認する

### 6. 動作確認

1. 公開URLを開き、Googleでログインする
2. MY LISTに店舗を1件登録する（URL自動入力はサイトによって取得できない場合があります。その場合は手動入力してください）
3. 「新しい飲み会を作成」→候補を選択→作成し、専用URLをコピーする
4. シークレットウィンドウ（ログインしていない状態）でそのURLを開き、ニックネームを入れて投票できることを確認する
5. 幹事画面の結果ページで票数が増えていること、店舗決定できることを確認する
6. LINE共有ボタンからLINEに送れることを確認する

## 無料枠の注意点

- Supabase無料枠：データベース500MB、月間アクティブユーザー5万人、ファイル保存1GBまで
- **1週間ほとんど使われないとプロジェクトが一時停止します。**
  停止中はアプリがデータを読み書きできません。Supabaseダッシュボードで「Resume project」を押すと再開できます（データは消えません）。
  日常的に使うか、定期的にアクセスする運用をおすすめします。
- 無料枠には自動バックアップがありません。大事なデータは時々エクスポートしてください
  （Supabaseダッシュボード「Database」→「Backups」または Table Editor からCSV出力）。
- GitHub Pagesは無料ですが、リポジトリはPublicになります（コードとanonキーは公開されますが、上記のとおり問題ありません）。

## セキュリティ設計

- 幹事データ（MY LIST・飲み会）はRLSにより本人のみ読み書き可能
- 参加者（未ログイン）はテーブルに直接アクセスできず、推測困難な `share_token` を含む専用URL経由の関数（RPC）だけが使える
- 投票はサーバー側の関数で検証され、1イベント1人1票（ユニーク制約）・投票変更は上書き
- 候補店舗は作成時点のスナップショットを保存するため、MY LISTを編集しても作成済みの飲み会には影響しない
- 店舗URLの自動取得は、ブラウザから取得できる範囲のメタ情報（OpenGraph等）のみ。取得できないサイトは手動入力にフォールバックします

## ファイル構成

```
nomi-list/
├── index.html          # エントリ（GitHub Pagesのルート）
├── config.js           # Supabase接続設定（空ならデモモード）
├── assets/
│   ├── app.js          # アプリ本体（画面・投票・データ層）
│   ├── styles.css      # Material Design 3 スタイル
│   └── icon.svg        # アイコン
├── supabase/
│   └── schema.sql      # テーブル・RLS・RPC（SQL Editorで実行）
└── README.md
```

公開URLの形式は `https://<ユーザー名>.github.io/nomi-list/?event=<share_token>` です。
サブパス公開でも動くよう、すべて相対パスで構成しています。

## トラブルシューティング

- **ログイン後に戻ってこない／エラーになる**
  Supabaseの「Authentication」→「URL Configuration」の Site URL と Redirect URLs に、公開URLが正確に入っているか確認してください（末尾の `/` 含む）。
- **Googleログインで「redirect_uri_mismatch」**
  Google Cloud側の「承認済みのリダイレクトURI」が `https://<プロジェクトref>.supabase.co/auth/v1/callback` になっているか確認してください。
- **データが読み込めない**
  Supabaseプロジェクトが一時停止していないか確認し、停止していたら「Resume project」を押してください。
  `config.js` のURL／anonキーが正しいかも確認してください。
- **URL自動入力ができない**
  多くの店舗サイトはブラウザからの直接取得を制限しています。仕様として手動入力にフォールバックします（リンクURL自体は保存されます）。
