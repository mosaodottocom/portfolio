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
//   fanart   true にすると「FAN ART（非公式の二次創作）」の表記が付きます
//            （作品の説明欄・拡大表示・INDEX）。オリジナル作品は false か省略
//   color    その作品を見ている間のサイトの色。省略すると画像から自動で決まります
//            bg=背景 / ink=文字 / acc=差し色 / acc2=2つ目の差し色

const WORKS = [
  {
    title: "ILLARI — DAWN", en: "ILLARI", category: "kv",
    image: "images/illari.jpg", client: "", year: "2026",
    fanart: true,
    note: "イラリー。Quechuaで「夜明け」。",
    color: { bg: "#0d0a08", ink: "#f3ead8", acc: "#ff5a1f", acc2: "#ffd27a" },
  },
  {
    title: "源氏", en: "GENJI", category: "kv",
    image: "images/genji.jpg", client: "", year: "2026",
    fanart: true,
    note: "",
    color: { bg: "#0a0c09", ink: "#e9e4d6", acc: "#b4f52a", acc2: "#e9e4d6" },
  },
  {
    title: "MAUGA — CAGE FIGHT", en: "CAGE FIGHT", category: "kv",
    image: "images/mauga.jpg", client: "", year: "2026",
    fanart: true,
    note: "チケット風レイアウト。",
    color: { bg: "#140b08", ink: "#efe6d4", acc: "#d93a2b", acc2: "#c9a24b" },
  },
  {
    title: "VOLTED OVERDRIVE", en: "OVERDRIVE", category: "kv",
    image: "images/soldier76-volted.jpg", client: "", year: "2026",
    fanart: true,
    note: "ソルジャー76 ミシックスキン。",
    color: { bg: "#050816", ink: "#eaf6ff", acc: "#19d3ff", acc2: "#ffc400" },
  },
  {
    title: "MOIRA", en: "MOIRA", category: "kv",
    image: "images/moira.jpg", client: "", year: "2026",
    fanart: true,
    note: "",
    color: { bg: "#0c0518", ink: "#efe8dc", acc: "#d9ea2b", acc2: "#8a5cf0" },
  },
  {
    title: "The Reaper", en: "DEAD", category: "kv",
    image: "images/reaper.jpg", client: "", year: "2026",
    fanart: true,
    note: "新聞風レイアウト。",
    color: { bg: "#151310", ink: "#e8e1d0", acc: "#c9211c", acc2: "#8c8676" },
  },
  {
    title: "FOX & VIPER", en: "FOX & VIPER", category: "kv",
    image: "images/kiriko-ashe.jpg", client: "", year: "2026",
    fanart: true,
    note: "キリコ＆アッシュ。",
    color: { bg: "#eadfc8", ink: "#15110e", acc: "#e03a26", acc2: "#15110e" },
  },
  {
    title: "OUTLAWS", en: "OUTLAWS", category: "kv",
    image: "images/outlaws.jpg", client: "", year: "2026",
    fanart: true,
    note: "キャスディ＆ソルジャー76。",
    color: { bg: "#0b0a10", ink: "#f3ecdf", acc: "#ff5a1f", acc2: "#3fe0c2" },
  },
  {
    title: "じょーちゃん 配信KV", en: "LIVE STREAM", category: "kv",
    image: "images/jo-u-stream.jpg", client: "じょーちゃん", year: "2026",
    fanart: false,
    note: "配信用キービジュアル。",
    color: { bg: "#0c0a1c", ink: "#f2f0ff", acc: "#7a5cff", acc2: "#ffd84a" },
  },
  {
    title: "1zU ヘッダー", en: "1zU", category: "banner",
    image: "images/1zu-header.jpg", client: "1zU", year: "2026",
    fanart: true,
    note: "Xヘッダー。",
    color: { bg: "#0a0a14", ink: "#f1efe6", acc: "#b7f52a", acc2: "#4a48d6" },
  },
  {
    title: "OUTLAWS ヘッダー", en: "DEAD OR ALIVE", category: "banner",
    image: "images/outlaws-header.jpg", client: "", year: "2026",
    fanart: true,
    note: "Xヘッダー版。",
    color: { bg: "#120805", ink: "#f3ecdf", acc: "#3fe0c2", acc2: "#ff5a1f" },
  },
  {
    title: "RIDE or DIE", en: "RIDE OR DIE", category: "kv",
    image: "images/ride-or-die.jpg", client: "", year: "2026",
    fanart: true,
    note: "Wuyang & Shion。",
    color: { bg: "#0c0c12", ink: "#f3ecdf", acc: "#ec2d31", acc2: "#2bb5ee" },
  },
  {
    title: "かれる 配信KV", en: "ON STAGE", category: "kv",
    image: "images/karel-stage.jpg", client: "かれる", year: "2026",
    fanart: false,
    note: "配信用キービジュアル。芝居小屋の開演。",
    color: { bg: "#1c1310", ink: "#f3e6d6", acc: "#e0703a", acc2: "#c9302c" },
  },
  {
    title: "エイムに嫌われている 配信告知", en: "LOCKED ON", category: "kv",
    image: "images/aim2-lockedon.jpg", client: "エイムに嫌われている", year: "2026",
    fanart: false,
    note: "配信告知のサムネイル。ロックオン。",
    color: { bg: "#131813", ink: "#f4f1e6", acc: "#b5d54c", acc2: "#e94c43" },
  },
  {
    title: "ねるは 配信サムネ", en: "PRESS START", category: "kv",
    image: "images/neruha-pressstart.jpg", client: "ねるは", year: "2026",
    fanart: false,
    note: "配信サムネイル。道路に描かれた「配信」。",
    color: { bg: "#2a0b0a", ink: "#f6f1e8", acc: "#ffd0de", acc2: "#f05428" },
  },
  {
    title: "1zU 待機画面", en: "NOW LOADING", category: "kv",
    image: "images/izu-nowloading.jpg", client: "1zU", year: "2026",
    fanart: false,
    note: "配信の待機画面。落書きの壁。",
    color: { bg: "#0e100f", ink: "#f8fbf9", acc: "#77e6bb", acc2: "#f0a4d5" },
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
  about: "",                        // ABOUT に出す自己紹介文。空 "" なら何も出ない
  kinds: ["キービジュアル・ポスター", "X / YouTube ヘッダー", "配信用ビジュアル", "ロゴ"],
  contactLead: "ご依頼・ご相談はこちらから。",
  // 「ご依頼・ご相談」ボタンと CONTACT の一番目のボタンの行き先
  dm: { label: "XでDMを送る  @msoao_design", url: "https://x.com/msoao_design" },
  // CONTACT に追加で並べるリンク。例: { label: "YouTube", url: "https://www.youtube.com/@xxxx" },
  links: [],
  // ファンアート作品が1つでもあると、トップとABOUTに表示されます
  fanartShort: "※ FAN ART 表記の作品は、オーバーウォッチの非公式ファンアートです。",
  fanartNote: "FAN ART 表記の作品は、Blizzard Entertainment の『オーバーウォッチ』を題材にした非公式のファンアート（二次創作）です。Blizzard Entertainment とは関係がなく、公式に承認されたものではありません。キャラクターなどの権利は Blizzard Entertainment, Inc. に帰属します。",
  credit: "Overwatch is a trademark or registered trademark of Blizzard Entertainment, Inc. © Blizzard Entertainment, Inc. FAN ART 表記の作品は非公式のファンアートです。",
};
