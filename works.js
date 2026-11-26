// =====================================================================
//  作品リスト — ここを書き換えるだけでサイトに反映されます
// =====================================================================
//  追加の手順
//   1) 画像を images/ に入れる
//      （一覧用の小さい版を images/thumb/ に同じ名前で入れると表示が速い。無くても動く）
//   2) 下の WORKS に1ブロック足す。上にあるものほど先に出ます
//
//  各項目
//   title    作品名
//   en       作品の後ろに出る巨大な文字（英字がおすすめ。省略すると title が使われる）
//   category "kv"（キービジュアル・ポスター）/ "banner"（ヘッダー・バナー）/ "logo"（ロゴ・デザイン）
//   client   依頼主。自主制作なら "" のままでOK
//   year     制作年
//   note     ひとこと説明
//   color    その作品を見ている間のサイトの色。省略すると画像から自動で決まります
//            bg=背景 / ink=文字 / acc=差し色 / acc2=2つ目の差し色

const WORKS = [
  {
    title: "ILLARI — DAWN", en: "ILLARI", category: "kv",
    image: "images/illari.jpg", client: "", year: "2026",
    note: "イラリー。Quechuaで「夜明け」。",
    color: { bg: "#0d0a08", ink: "#f3ead8", acc: "#ff5a1f", acc2: "#ffd27a" },
  },
  {
    title: "源氏", en: "GENJI", category: "kv",
    image: "images/genji.jpg", client: "", year: "2026",
    note: "",
    color: { bg: "#0a0c09", ink: "#e9e4d6", acc: "#b4f52a", acc2: "#e9e4d6" },
  },
  {
    title: "MAUGA — CAGE FIGHT", en: "CAGE FIGHT", category: "kv",
    image: "images/mauga.jpg", client: "", year: "2026",
    note: "チケット風レイアウト。",
    color: { bg: "#140b08", ink: "#efe6d4", acc: "#d93a2b", acc2: "#c9a24b" },
  },
  {
    title: "VOLTED OVERDRIVE", en: "OVERDRIVE", category: "kv",
    image: "images/soldier76-volted.jpg", client: "", year: "2026",
    note: "ソルジャー76 ミシックスキン。",
    color: { bg: "#050816", ink: "#eaf6ff", acc: "#19d3ff", acc2: "#ffc400" },
  },
  {
    title: "MOIRA", en: "MOIRA", category: "kv",
    image: "images/moira.jpg", client: "", year: "2026",
    note: "",
    color: { bg: "#0c0518", ink: "#efe8dc", acc: "#d9ea2b", acc2: "#8a5cf0" },
  },
  {
    title: "The Reaper", en: "DEAD", category: "kv",
    image: "images/reaper.jpg", client: "", year: "2026",
    note: "新聞風レイアウト。",
    color: { bg: "#151310", ink: "#e8e1d0", acc: "#c9211c", acc2: "#8c8676" },
  },
  {
    title: "FOX & VIPER", en: "FOX & VIPER", category: "kv",
    image: "images/kiriko-ashe.jpg", client: "", year: "2026",
    note: "キリコ＆アッシュ。",
    color: { bg: "#eadfc8", ink: "#15110e", acc: "#e03a26", acc2: "#15110e" },
  },
  {
    title: "OUTLAWS", en: "OUTLAWS", category: "kv",
    image: "images/outlaws.jpg", client: "", year: "2026",
    note: "キャスディ＆ソルジャー76。",
    color: { bg: "#0b0a10", ink: "#f3ecdf", acc: "#ff5a1f", acc2: "#3fe0c2" },
  },
  {
    title: "じょーちゃん 配信KV", en: "LIVE STREAM", category: "kv",
    image: "images/jo-u-stream.jpg", client: "じょーちゃん", year: "2026",
    note: "配信用キービジュアル。",
    color: { bg: "#0c0a1c", ink: "#f2f0ff", acc: "#7a5cff", acc2: "#ffd84a" },
  },
  {
    title: "1zU ヘッダー", en: "1zU", category: "banner",
    image: "images/1zu-header.jpg", client: "1zU", year: "2026",
    note: "Xヘッダー。",
    color: { bg: "#0a0a14", ink: "#f1efe6", acc: "#b7f52a", acc2: "#4a48d6" },
  },
  {
    title: "OUTLAWS ヘッダー", en: "DEAD OR ALIVE", category: "banner",
    image: "images/outlaws-header.jpg", client: "", year: "2026",
    note: "Xヘッダー版。",
    color: { bg: "#120805", ink: "#f3ecdf", acc: "#3fe0c2", acc2: "#ff5a1f" },
  },
];

// =====================================================================
//  プロフィール・連絡先
// =====================================================================
const PROFILE = {
  name: "もさおどっとこむ",          // 日本語の名前
  roman: "MOSAO.COM",               // 英字の名前
  big: "MOSAO",                     // トップの左に縦で出る巨大な文字
  word: "DOTCOM",                   // トップの後ろに出る枠線だけの文字
  entry: "mosao, n.",               // トップの辞書風の見出し
  en: "Visuals for players & streamers.",
  sub: "デザインポートフォリオ",
  about: "esports大会の企画・運営・配信をしながら、キービジュアルやヘッダー、ロゴのデザインもやってます。ご依頼・ご相談はお気軽にどうぞ。",
  kinds: ["キービジュアル・ポスター", "X / YouTube ヘッダー", "配信用ビジュアル", "ロゴ"],
  contactLead: "ご依頼・ご相談はこちらから。",
  links: [
    { label: "X", url: "https://x.com/" },
    { label: "YouTube", url: "https://www.youtube.com/" },
  ],
  credit: "Overwatch © Blizzard Entertainment. 掲載作品の一部はファンアートです。",
};
