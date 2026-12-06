# もさおどっとこむ ポートフォリオ

## ファイルの中身
- `index.html` … サイト本体（見た目と動き）。基本さわらなくてOK
- `works.js` … **作品リストとプロフィール。更新するのはここだけ**
- `images/` … 作品画像（`images/thumb/` は一覧用の小さい版）
- `fonts/` … サイトで使っているフォント（すべて SIL Open Font License。ライセンス文も同梱）

## 作品の追加
1. 画像を `images/` に入れる（jpg / png / webp。長辺 2000px くらいまで）
2. できれば長辺 960px に縮めた版を、同じファイル名で `images/thumb/` にも入れる（無くても動く）
3. `works.js` の `WORKS` に1ブロック足す。書き方はファイルの上のコメントを参照
   - `en` … 作品の後ろに出る巨大な文字
   - `color` … その作品を見ている間のサイトの色。書かなければ画像から自動で決まる

## プロフィール・リンクの変更
`works.js` の下のほうの `PROFILE` を書き換える。
- `dm` … 「ご依頼・ご相談」ボタンの行き先（いまは X の @mosao_design）
- `links` … CONTACT に追加で並べるリンク（YouTube など）
- `about` … ABOUT に出す自己紹介文。空なら何も出ない
- 作品の `fanart: true` … 「FAN ART（非公式の二次創作）」の表記を付ける

## GitHub Pages で公開
1. GitHub で新しいリポジトリを作る
   - `ユーザー名.github.io` という名前にすると `https://ユーザー名.github.io/` で出る
   - 別の名前（例: `portfolio`）なら `https://ユーザー名.github.io/portfolio/`
2. このフォルダの中身を全部アップロード（またはpush）
3. Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `(root)` にして Save
4. 1〜2分待つと公開される

## 手元で確認
`index.html` をブラウザで開くだけで動く。
