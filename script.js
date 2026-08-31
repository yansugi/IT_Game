'use strict';

/* =========================================================
   ITクエスト - ゲームロジック
   エリア①「はじまりの村」＋エリア②「くもの島」実装
   ========================================================= */

/* ---------- エリアデータ（要件定義書の用語一覧をもとに作成） ---------- */
const AREAS = {

  /* ===== エリア①：はじまりの村（PC基本操作） ===== */
  village: {
    id: 'village',
    name: 'はじまりの村',
    subtitle: 'PC基本操作',
    residentLabel: '村',
    bossLabel: '村長',
    guideSymbol: 'guide-browser',
    themeAttr: 'village',
    badgeTitle: 'はじまりの村マスター',
    clearDesc: 'PC基本操作の7語をマスターしました。',
    bossIntro: '村長が最後の相談を持ちかけてきたようだ。みんなを助けてきた知恵を総動員して、答えてあげよう！',
    // 村の風景イラスト（丘・木・雲・小さな家）
    sceneSvgInner:
      '<defs><linearGradient id="villageSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#bfe4ff"/><stop offset="100%" stop-color="#e8f6ff"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="400" height="100" fill="url(#villageSkyGrad)"/>' +
      '<ellipse cx="55" cy="24" rx="26" ry="11" fill="#ffffff" opacity=".85"/>' +
      '<ellipse cx="330" cy="18" rx="22" ry="9" fill="#ffffff" opacity=".85"/>' +
      '<path d="M0 100 Q100 55 210 88 T400 68 L400 100 Z" fill="#9ed86a"/>' +
      '<path d="M0 100 Q130 75 250 100 T400 92 L400 100 Z" fill="#8bcb52"/>' +
      '<circle cx="66" cy="72" r="13" fill="#6fbf5c"/><rect x="62" y="82" width="7" height="13" fill="#9a7350"/>' +
      '<circle cx="352" cy="76" r="15" fill="#6fbf5c"/><rect x="347" y="88" width="8" height="12" fill="#9a7350"/>' +
      '<path d="M162 78 L184 60 L206 78 L206 96 L162 96 Z" fill="#fff3d6" stroke="#e0a25a" stroke-width="1.5"/>' +
      '<rect x="178" y="82" width="12" height="14" fill="#c98c4a"/>',
    terms: [
      {
        id: 'browser',
        name: 'ブラウザ',
        nickname: 'のぞき窓の精霊',
        icon: 'icon-browser',
        color: '#4285f4',
        npcLine: '「ホームページを見たいんだけど、何を使えばいいのか分からなくて…」と困っておるんじゃ。',
        question: 'この人を助けるために、渡してあげるべき道具はどれ？',
        hint: 'たとえるなら、DVDを見るための「プレイヤー」のようなもの。Chrome・Edgeなどが代表的だよ。',
        choices: ['ブラウザ', 'タスクバー', 'エクスプローラ', 'OS'],
        answer: 'ブラウザ',
        explanation: '正解は「ブラウザ」。Chrome・Edge・Safari・Firefoxなど、インターネットを「見る」ためのアプリです。DVDプレイヤーがないとDVDが見られないのと同じように、ブラウザがないとホームページは見られません。'
      },
      {
        id: 'url',
        name: 'URL',
        nickname: '住所しるべの番人',
        icon: 'icon-url',
        color: '#ea4335',
        npcLine: '「このウェブサイトの“住所”を友だちに伝えたいのに、何を教えればいいか分からない…」と困っておるんじゃ。',
        question: 'この人が友だちに伝えるべきものはどれ？',
        hint: '「http://〜」から始まる文字列だよ。httpは全面ガラス張りの家、httpsは塀のある家、にたとえられるよ。',
        choices: ['URL', 'OS', 'タスクマネージャー', 'Fn・Win・Altキー'],
        answer: 'URL',
        explanation: '正解は「URL」。ウェブサイトの「住所」にあたります。httpだけのサイトは中身が丸見えのガラス張りの家、httpsは鍵のかかった塀のある家、というイメージです。'
      },
      {
        id: 'taskbar',
        name: 'タスクバー',
        nickname: '道具トレイの守り主',
        icon: 'icon-taskbar',
        color: '#333333',
        npcLine: '「開いているアプリを切り替えたいし、今の時間も知りたいのに、どこを見ればいいの…？」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき場所はどれ？',
        hint: 'デスクの上の「よく使う道具トレイ」のような場所だよ。画面の下にいつも出ているよ。',
        choices: ['タスクバー', 'ブラウザ', 'URL', 'エクスプローラ'],
        answer: 'タスクバー',
        explanation: '正解は「タスクバー」。画面下のバーで、アプリの起動・切り替え・時計・通知確認など、よく使う機能がまとまっています。デスクの「よく使う道具トレイ」のような存在です。'
      },
      {
        id: 'explorer',
        name: 'エクスプローラ',
        nickname: '書架案内の妖精',
        icon: 'icon-explorer',
        color: '#f6c453',
        npcLine: '「保存したはずのファイルがどこにあるか分からなくなってしまった…探したいのに」と困っておるんじゃ。',
        question: 'この人が使うべき道具はどれ？',
        hint: '図書館の書架案内係のような存在だよ。ファイルやフォルダの場所を見せてくれるんだ。',
        choices: ['エクスプローラ', 'タスクマネージャー', 'OS', 'タスクバー'],
        answer: 'エクスプローラ',
        explanation: '正解は「エクスプローラ」。ファイルやフォルダの場所を確認したり整理したりするための、Windowsのファイル管理ツールです。'
      },
      {
        id: 'taskmanager',
        name: 'タスクマネージャー',
        nickname: '管制室のあるじ',
        icon: 'icon-taskmanager',
        color: '#34a853',
        npcLine: '「アプリが固まって、うんともすんとも言わない…閉じる方法が分からない」と困っておるんじゃ。',
        question: 'この人を助けるために使うべき道具はどれ？',
        hint: '工場の管制室のような存在だよ。動いているアプリを見張り、強制的に止める力を持っているんだ。',
        choices: ['タスクマネージャー', 'エクスプローラ', 'ブラウザ', 'Fn・Win・Altキー'],
        answer: 'タスクマネージャー',
        explanation: '正解は「タスクマネージャー」。動いているアプリの一覧確認、CPU・メモリの状況チェック、フリーズしたアプリの強制終了などができる、工場の管制室のような役割を持っています。'
      },
      {
        id: 'os',
        name: 'OS',
        nickname: '土台の巨人',
        icon: 'icon-os',
        color: '#8a6d3b',
        npcLine: '「このパソコン全体を管理しているものの名前が知りたいんだけど、何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '建物でいう「土台」にあたる存在だよ。Windows・macOS・iOS・Androidなどが代表例だよ。',
        choices: ['OS', 'URL', 'タスクバー', 'エクスプローラ'],
        answer: 'OS',
        explanation: '正解は「OS（オペレーティングシステム）」。コンピュータ全体を管理する基本ソフトで、建物でいう「土台」にあたります。'
      },
      {
        id: 'keys',
        name: 'Fn・Win・Altキー',
        nickname: '三つ道の門番',
        icon: 'icon-keys',
        color: '#4285f4',
        npcLine: '「マウスが壊れてしまって、スタートメニューが開けない…キーボードで開く方法はある？」と困っておるんじゃ。',
        question: 'この人に押してあげるべきキーはどれ？',
        hint: '玄関ドアのようなキーだよ。ちなみにFnキーは取扱説明書、Altキーは切り替え役なんだ。',
        choices: ['Winキー', 'Fnキー', 'Altキー', 'どれでもない'],
        answer: 'Winキー',
        explanation: '正解は「Winキー」。押すとスタートメニューが開く、いわば玄関ドアのようなキーです。Fnキーは取扱説明書のような特殊機能キー、Altキーは画面やアプリの切り替えに使います。'
      }
    ],
    boss: {
      question: '村長が「うちの村の仕組み全体を管理している“土台”のようなものを、新人さんに説明したいんじゃが、何と呼べばいいか教えてくれんか？（Windows・macOS・iOS・Androidが代表例じゃ）」と困っています。教えてあげるべき言葉はどれ？',
      hint: 'これまで出会った7人のうち、「建物の土台」にたとえられていた言葉を思い出してみよう。',
      choices: ['OS', 'ブラウザ', 'タスクバー', 'エクスプローラ'],
      answer: 'OS',
      explanation: '正解は「OS（オペレーティングシステム）」です。ブラウザ・URL・タスクバー・エクスプローラ・タスクマネージャー・OS・Fn/Win/Altキー。この7つは、PCを使う上での基本装備です。「はじまりの村」マスター認定、おめでとう！'
    }
  },

  /* ===== エリア②：くもの島（ネットワーク・保存場所） ===== */
  cloud: {
    id: 'cloud',
    name: 'くもの島',
    subtitle: 'ネットワーク・保存場所',
    residentLabel: '島',
    bossLabel: '島の長老',
    guideSymbol: 'guide-cloud',
    themeAttr: 'cloud',
    badgeTitle: 'くもの島マスター',
    clearDesc: 'ネットワーク・保存場所の7語をマスターしました。',
    bossIntro: '島の長老が最後の相談を持ちかけてきたようだ。みんなを助けてきた知恵を総動員して、答えてあげよう！',
    // 島の風景イラスト（雲多め・浮かぶ島）
    sceneSvgInner:
      '<defs><linearGradient id="cloudSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#cdeeff"/><stop offset="100%" stop-color="#f2fbff"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="400" height="100" fill="url(#cloudSkyGrad)"/>' +
      '<ellipse cx="80" cy="28" rx="30" ry="13" fill="#ffffff" opacity=".95"/>' +
      '<ellipse cx="112" cy="22" rx="20" ry="10" fill="#ffffff" opacity=".9"/>' +
      '<ellipse cx="300" cy="20" rx="26" ry="11" fill="#ffffff" opacity=".9"/>' +
      '<ellipse cx="272" cy="28" rx="16" ry="8" fill="#ffffff" opacity=".85"/>' +
      '<ellipse cx="90" cy="76" rx="55" ry="13" fill="#bfe9f5"/>' +
      '<path d="M40 76 Q90 92 140 76 L140 82 Q90 98 40 82 Z" fill="#d9c6a3"/>' +
      '<ellipse cx="320" cy="68" rx="45" ry="11" fill="#bfe9f5"/>' +
      '<path d="M280 68 Q320 81 360 68 L360 74 Q320 88 280 74 Z" fill="#d9c6a3"/>' +
      '<circle cx="200" cy="46" r="9" fill="#ffffff" opacity=".8"/>',
    terms: [
      {
        id: 'local',
        name: 'ローカル',
        nickname: '引き出しの番人',
        icon: 'icon-local',
        color: '#6b8fb5',
        npcLine: '「このデータ、自分のパソコンの中だけにあって、他の人と共有できないみたいなんだ…これは何て呼ぶんだっけ？」と困っておるんじゃ。',
        question: 'この人が探している言葉はどれ？',
        hint: '自分だけの机の引き出しのようなものだよ。自分のパソコンの中だけにあるデータのことなんだ。',
        choices: ['ローカル', 'クラウド', 'サーバ', 'オンプレミス'],
        answer: 'ローカル',
        explanation: '正解は「ローカル」。自分のPC内だけにあるデータ・設定のことです。自分だけの机の引き出しのようなイメージです。'
      },
      {
        id: 'server',
        name: 'サーバ',
        nickname: '裏方の巨人',
        icon: 'icon-server',
        color: '#4a90d9',
        npcLine: '「みんなにデータやサービスを配っているコンピュータがあるらしいんだけど、何て呼ぶのか忘れちゃった…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'コンビニのバックヤードのような存在だよ。お願いされてデータやサービスを出してくれるんだ。',
        choices: ['サーバ', 'クライアント', 'ローカル', 'IPアドレス'],
        answer: 'サーバ',
        explanation: '正解は「サーバ」。データやサービスを提供するコンピュータです。コンビニのバックヤードのように、お店（サービス）を支える裏方の存在です。'
      },
      {
        id: 'client',
        name: 'クライアント',
        nickname: '注文好きな旅人',
        icon: 'icon-client',
        color: '#f4a636',
        npcLine: '「サーバに“お願いする”側のことを何て呼ぶんだっけ…注文する側のイメージなんだけど」と困っておるんじゃ。',
        question: 'この人が探している言葉はどれ？',
        hint: 'レストランのお客さんのような存在だよ。サーバに「これください」とお願いする側なんだ。',
        choices: ['クライアント', 'サーバ', 'オンプレミス', '同期'],
        answer: 'クライアント',
        explanation: '正解は「クライアント」。サーバに「お願いする」側のPC・アプリのことです。レストランで注文するお客さんのような存在です。'
      },
      {
        id: 'cloudterm',
        name: 'クラウド',
        nickname: 'くもの倉庫番',
        icon: 'icon-cloud',
        color: '#7ec8e3',
        npcLine: '「自分のパソコンじゃなくて、インターネットの向こう側にデータを預けられる仕組みがあるらしいんだけど、名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'インターネット上の「貸し倉庫」のようなものだよ。自分のパソコンの外にデータを預けられるんだ。',
        choices: ['クラウド', 'ローカル', 'IPアドレス', 'オンプレミス'],
        answer: 'クラウド',
        explanation: '正解は「クラウド」。インターネット上でデータやサービスを使う仕組みです。インターネット上の「貸し倉庫」のようなイメージです。'
      },
      {
        id: 'onpremise',
        name: 'オンプレミス',
        nickname: '自社金庫の守衛',
        icon: 'icon-onpremise',
        color: '#8a6d3b',
        npcLine: '「うちの会社は、サーバを自分のビルの中に置いているらしいんだけど、そのやり方に名前があるって聞いて…何だっけ？」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '自社ビルに置いた金庫のようなものだよ。クラウド（貸し倉庫）とは逆に、自分たちの建物の中で管理するんだ。',
        choices: ['オンプレミス', 'クラウド', 'サーバ', 'ローカル'],
        answer: 'オンプレミス',
        explanation: '正解は「オンプレミス」。自社ビル内にサーバを設置する方式のことです。自社ビルに置いた金庫のような、自分たちで管理する安心感があります。'
      },
      {
        id: 'ipaddress',
        name: 'IPアドレス',
        nickname: '番号のささやき手',
        icon: 'icon-ip',
        color: '#5cb85c',
        npcLine: '「このパソコンにも、ネット上の“住所”みたいな番号がついているらしいんだけど、何て呼ぶのか分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'ネット上の「電話番号」のようなものだよ。機器ひとつひとつに割り当てられた番号なんだ。',
        choices: ['IPアドレス', '同期', 'クライアント', 'ローカル'],
        answer: 'IPアドレス',
        explanation: '正解は「IPアドレス」。ネット上の機器に割り当てられた番号（住所）です。ネット上の電話番号のようなものです。'
      },
      {
        id: 'sync',
        name: '同期',
        nickname: '双子の魔法使い',
        icon: 'icon-sync',
        color: '#a679d2',
        npcLine: '「スマホとパソコンのスケジュール帳、いつも同じ内容になるように揃えたいんだけど、その仕組みの名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'スマホとパソコンのスケジュール帳を、いつも同じ内容に揃えてくれる仕組みだよ。',
        choices: ['同期', 'クラウド', 'サーバ', 'IPアドレス'],
        answer: '同期',
        explanation: '正解は「同期（Sync）」。複数端末のデータを同じ状態に揃える仕組みです。スマホとPCのスケジュール帳をいつも同じに保つ、というイメージです。'
      }
    ],
    boss: {
      question: '島の長老が「インターネット上でデータやサービスを使う仕組みで、自分のパソコンの外にある“貸し倉庫”のようなものを何と呼ぶか、教えてくれないか？」と困っています。教えてあげるべき言葉はどれ？',
      hint: '「貸し倉庫」というたとえ話を思い出してみよう。',
      choices: ['クラウド', 'ローカル', 'オンプレミス', 'IPアドレス'],
      answer: 'クラウド',
      explanation: '正解は「クラウド」です。ローカル・サーバ・クライアント・クラウド・オンプレミス・IPアドレス・同期。この7つで、ネットワークとデータの保存場所についての基礎知識がそろいました。「くもの島」マスター認定、おめでとう！'
    }
  },

  /* ===== エリア③：書庫の塔（ファイル・データ） ===== */
  tower: {
    id: 'tower',
    name: '書庫の塔',
    subtitle: 'ファイル・データ',
    residentLabel: '塔',
    bossLabel: '司書長',
    guideSymbol: 'guide-book',
    themeAttr: 'tower',
    badgeTitle: '書庫の塔マスター',
    clearDesc: 'ファイル・データの8語をマスターしました。',
    bossIntro: '司書長が最後の相談を持ちかけてきたようだ。みんなを助けてきた知恵を総動員して、答えてあげよう！',
    // 塔の風景イラスト（本棚が積み重なる塔）
    sceneSvgInner:
      '<defs><linearGradient id="towerSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#f5ecc9" stop-opacity="1"/><stop offset="100%" stop-color="#fbf7e6"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="400" height="100" fill="url(#towerSkyGrad)"/>' +
      '<rect x="150" y="10" width="100" height="90" fill="#e8dcb8" stroke="#a9835a" stroke-width="2"/>' +
      '<rect x="160" y="20" width="80" height="10" fill="#c9a06a"/>' +
      '<rect x="160" y="36" width="80" height="10" fill="#c9a06a"/>' +
      '<rect x="160" y="52" width="80" height="10" fill="#c9a06a"/>' +
      '<rect x="160" y="68" width="80" height="10" fill="#c9a06a"/>' +
      '<path d="M150 10 L200 -6 L250 10 Z" fill="#7a5a37"/>' +
      '<circle cx="80" cy="60" r="12" fill="#8fbf6f"/><rect x="76" y="70" width="7" height="12" fill="#9a7350"/>' +
      '<circle cx="330" cy="64" r="13" fill="#8fbf6f"/><rect x="326" y="75" width="7" height="12" fill="#9a7350"/>',
    terms: [
      {
        id: 'filepath',
        name: 'ファイルパス',
        nickname: '道しるべの巻物',
        icon: 'icon-filepath',
        color: '#c9a227',
        npcLine: '「このファイルがどこにあるのか、道順を説明したいんだけど、その“道順”を何て呼ぶのか忘れちゃった…」と困っておるんじゃ。',
        question: 'この人が説明すべき言葉はどれ？',
        hint: '地図の道順のようなものだよ。ファイルやフォルダの場所を示す道すじなんだ。',
        choices: ['ファイルパス', '拡張子', '文字コード', 'USBコネクタ'],
        answer: 'ファイルパス',
        explanation: '正解は「ファイルパス」。ファイル・フォルダの場所を示す道順のことです。地図の道順のようなイメージです。'
      },
      {
        id: 'extension',
        name: '拡張子',
        nickname: '末尾のしるし使い',
        icon: 'icon-extension',
        color: '#8a6d3b',
        npcLine: '「このファイル名の後ろについている“.〇〇”って部分、何のためにあるのか分からなくて…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '封筒の表書きのようなものだよ。ファイルの種類を教えてくれる印なんだ。',
        choices: ['拡張子', 'ファイルパス', '文字コード', 'CSV'],
        answer: '拡張子',
        explanation: '正解は「拡張子」。ファイル名末尾の「.〇〇」の部分で、ファイルの種類を示します。封筒の表書きのようなものです。'
      },
      {
        id: 'compress',
        name: '圧縮',
        nickname: 'ふとん袋の魔法使い',
        icon: 'icon-compress',
        color: '#5a8f5a',
        npcLine: '「たくさんのファイルをまとめて小さくしたいんだけど、その方法の名前を思い出せない…」と困っておるんじゃ。',
        question: 'この人が使うべき機能はどれ？',
        hint: '掃除機で布団を小さくまとめる袋のようなものだよ。ファイルをまとめて小さくすることを言うんだ。',
        choices: ['圧縮', '拡張子', '容量', 'CSV'],
        answer: '圧縮',
        explanation: '正解は「圧縮」。まとめて小さくすることです。逆に元に戻すことは「展開」といいます。掃除機の布団袋のように、小さくまとめて保管・送信しやすくします。'
      },
      {
        id: 'capacity',
        name: '容量',
        nickname: '器くらべの旅人',
        icon: 'icon-capacity',
        color: '#4a90d9',
        npcLine: '「このファイル、コップくらいの大きさなのか、タンクくらいの大きさなのか、その“大きさ”を表す言葉が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'コップ→バケツ→タンクのように、大きさの単位（B・KB・MB・GB・TB）で表されるものだよ。',
        choices: ['容量', '圧縮', '文字コード', 'PDF'],
        answer: '容量',
        explanation: '正解は「容量」。データの大きさを表す言葉で、B<KB<MB<GB<TBの順で大きくなります。コップ→バケツ→タンクのようなイメージです。'
      },
      {
        id: 'csv',
        name: 'CSV',
        nickname: 'カンマ結びの旅商人',
        icon: 'icon-csv',
        color: '#d9832e',
        npcLine: '「データをカンマで区切っただけの、シンプルなファイル形式があるらしいんだけど、名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '食材だけが入った袋のようなものだよ（Excelは飾り付けた皿）。カンマ区切りのシンプルなテキストファイルなんだ。',
        choices: ['CSV', 'PDF', '拡張子', '容量'],
        answer: 'CSV',
        explanation: '正解は「CSV」。カンマ区切りのシンプルなテキストファイルです。食材だけが入った袋のようなもので、Excelのような「飾り付けた皿」とは違うシンプルさが特徴です。'
      },
      {
        id: 'pdf',
        name: 'PDF',
        nickname: '見た目そのままの絵師',
        icon: 'icon-pdf',
        color: '#b23b3b',
        npcLine: '「この書類、誰が開いても同じ見た目のまま送りたいんだけど、そのためのファイル形式が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '写真に撮った書類のようなものだよ。印刷したときと同じ見た目を保つ、閲覧専用のファイルなんだ。',
        choices: ['PDF', 'CSV', 'ファイルパス', '文字コード'],
        answer: 'PDF',
        explanation: '正解は「PDF」。印刷と同じ見た目を保つ閲覧専用ファイルです。写真に撮った書類のように、どの機器で開いても同じ見た目になります。'
      },
      {
        id: 'charcode',
        name: '文字コード',
        nickname: '暗号表の番人',
        icon: 'icon-charcode',
        color: '#6a4fb0',
        npcLine: '「パソコンが文字をどうやって数字として覚えているのか、その仕組みの名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '暗号表のようなものだよ。文字を数値で管理する仕組み（UTF-8など）のことなんだ。',
        choices: ['文字コード', '拡張子', '容量', 'USBコネクタ'],
        answer: '文字コード',
        explanation: '正解は「文字コード」。文字を数値で管理する仕組みです（UTF-8など）。暗号表のように、文字と数値を対応させています。'
      },
      {
        id: 'usb',
        name: 'USBコネクタ',
        nickname: '形さがしの旅人',
        icon: 'icon-usb',
        color: '#555555',
        npcLine: '「このケーブル、パソコンの差込口の形が合わなくて困っているんだ…この形の違いを表す言葉があるらしいんだけど…」と困っておるんじゃ。',
        question: 'この人が探している言葉はどれ？',
        hint: '国によって違うコンセントの形のようなものだよ。USB-A・USB-C・Micro-USBなど、差込口の形の違いを言うんだ。',
        choices: ['USBコネクタ', '文字コード', 'ファイルパス', '圧縮'],
        answer: 'USBコネクタ',
        explanation: '正解は「USBコネクタ」。USB-A/USB-C/Micro-USBなど、形状の違いがあります。国によって違うコンセントの形のように、差込口の形が合わないと使えません。'
      }
    ],
    boss: {
      question: '司書長が「たくさんのファイルをまとめて小さくする方法と、それを元に戻す方法があるそうじゃが、まとめて小さくする方は何と呼ぶんじゃったかな？（掃除機の布団袋のようなイメージだと聞いたが）」と困っています。教えてあげるべき言葉はどれ？',
      hint: '掃除機で布団を小さくまとめる方の言葉を思い出してみよう。',
      choices: ['圧縮', '展開', '容量', '拡張子'],
      answer: '圧縮',
      explanation: '正解は「圧縮」です。ファイルパス・拡張子・圧縮・容量・CSV・PDF・文字コード・USBコネクタ。この8つで、ファイルやデータの基礎知識がそろいました。「書庫の塔」マスター認定、おめでとう！'
    }
  },

  /* ===== エリア④：砦の街（セキュリティ・認証） ===== */
  fortress: {
    id: 'fortress',
    name: '砦の街',
    subtitle: 'セキュリティ・認証',
    residentLabel: '街',
    bossLabel: '門番長',
    guideSymbol: 'guide-guard',
    themeAttr: 'fortress',
    badgeTitle: '砦の街マスター',
    clearDesc: 'セキュリティ・認証の5語をマスターしました。',
    bossIntro: '門番長が最後の相談を持ちかけてきたようだ。みんなを助けてきた知恵を総動員して、答えてあげよう！',
    // 街の風景イラスト（城壁と旗）
    sceneSvgInner:
      '<defs><linearGradient id="fortressSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#c7d4ea" stop-opacity="1"/><stop offset="100%" stop-color="#eef1f8"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="400" height="100" fill="url(#fortressSkyGrad)"/>' +
      '<rect x="0" y="58" width="400" height="42" fill="#8a97a8"/>' +
      '<rect x="0" y="46" width="30" height="16" fill="#8a97a8"/>' +
      '<rect x="60" y="46" width="30" height="16" fill="#8a97a8"/>' +
      '<rect x="120" y="46" width="30" height="16" fill="#8a97a8"/>' +
      '<rect x="180" y="46" width="30" height="16" fill="#8a97a8"/>' +
      '<rect x="240" y="46" width="30" height="16" fill="#8a97a8"/>' +
      '<rect x="300" y="46" width="30" height="16" fill="#8a97a8"/>' +
      '<rect x="360" y="46" width="30" height="16" fill="#8a97a8"/>' +
      '<rect x="150" y="20" width="10" height="40" fill="#6b7686"/>' +
      '<path d="M160 20 L182 28 L160 36 Z" fill="#d4af37"/>' +
      '<rect x="90" y="34" width="30" height="26" fill="#6b7686"/>',
    terms: [
      {
        id: 'cache',
        name: 'キャッシュ',
        nickname: '机上の書類番人',
        icon: 'icon-cache',
        color: '#d4af37',
        npcLine: '「さっき見たばかりのページなのに、もう一度開いたらすぐ表示された…この“速さの仕組み”の名前が分からない」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'デスクの上に出しておく書類のようなものだよ。一度読んだデータを一時保存して、表示を速くする仕組みなんだ。',
        choices: ['キャッシュ', 'Cookie', 'アクセス権', '二要素認証'],
        answer: 'キャッシュ',
        explanation: '正解は「キャッシュ」。一度読んだデータを一時保存し、表示を速くする仕組みです。デスクの上に出しておく書類のように、すぐ使えるようにしておくイメージです。'
      },
      {
        id: 'cookie',
        name: 'Cookie',
        nickname: '常連客のメモ帳',
        icon: 'icon-cookie',
        color: '#a0724a',
        npcLine: '「このサイト、また来たら“いつものでいいですか？”って聞かれた気がする…どうやって覚えているんだろう」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '常連客への「いつものでいいですか？」のようなものだよ。サイトがブラウザに保存する来店履歴メモなんだ。',
        choices: ['Cookie', 'キャッシュ', '二要素認証', 'アクセス権'],
        answer: 'Cookie',
        explanation: '正解は「Cookie」。サイトがブラウザに保存する来店履歴メモです。常連客への「いつものでいいですか？」のように、あなたの情報を覚えておく仕組みです。'
      },
      {
        id: '2fa',
        name: '二要素認証',
        nickname: '二重かんぬきの番人',
        icon: 'icon-2fa',
        color: '#1a3a6b',
        npcLine: '「パスワードを入れたのに、もう1つ確認コードを求められて…この仕組みの名前が分からない」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'ATMのカード＋暗証番号のようなものだよ。パスワード以外にもう1つ確認する認証方式なんだ。',
        choices: ['二要素認証', 'アクセス権', 'キャッシュ', 'Cookie'],
        answer: '二要素認証',
        explanation: '正解は「二要素認証」。パスワード以外にもう1つ確認する認証方式です。ATMのカード＋暗証番号のように、2つの要素で本人確認をします。'
      },
      {
        id: 'accesskey',
        name: 'アクセス権',
        nickname: '権限カードの管理人',
        icon: 'icon-accesskey',
        color: '#6b4fa0',
        npcLine: '「このフォルダ、見られる人と見られない人がいるらしいんだけど、その設定を何て呼ぶのか分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '図書館の権限カードのようなものだよ。誰が何をできるかを決める設定なんだ。',
        choices: ['アクセス権', '二要素認証', 'Cookie', 'キャッシュ'],
        answer: 'アクセス権',
        explanation: '正解は「アクセス権」。誰が何をできるかの設定です。図書館の権限カードのように、人によってできることが変わります。'
      },
      {
        id: '3tier',
        name: '三層分離',
        nickname: '三重扉の警備隊長',
        icon: 'icon-3tier',
        color: '#2f5c4f',
        npcLine: '「役所の情報システム、なんだか3つのネットワークにきっちり分かれているらしいんだけど、その仕組みの名前が分からなくて…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '銀行の金庫室・事務所・窓口のようなものだよ。地方自治体のネットワークを3つの領域に分けて、大事な情報ほど外部から遠ざけるセキュリティの仕組みなんだ。',
        choices: ['三層分離', '二要素認証', 'アクセス権', 'キャッシュ'],
        answer: '三層分離',
        explanation: '正解は「三層分離」。地方自治体のネットワークを3つの領域に分けてセキュリティを高める仕組みです。銀行の金庫室（最重要情報）・事務所（内部のやりとり）・窓口（外部対応）のように、大事な情報ほど外部から隔離して守るイメージです。'
      }
    ],
    boss: {
      question: '門番長が「パスワードだけでなく、もう1つ確認を求める認証方式があるそうじゃが、何と呼ぶか教えてくれんか？（ATMのカード＋暗証番号のようなイメージだと聞いたが）」と困っています。教えてあげるべき言葉はどれ？',
      hint: 'ATMのカードと暗証番号、2つ必要になる仕組みを思い出してみよう。',
      choices: ['二要素認証', 'アクセス権', 'キャッシュ', '三層分離'],
      answer: '二要素認証',
      explanation: '正解は「二要素認証」です。キャッシュ・Cookie・二要素認証・アクセス権・三層分離。この5つで、セキュリティと認証の基礎知識がそろいました。「砦の街」マスター認定、おめでとう！'
    }
  },

  /* ===== エリア⑤：からくり工房（システム・設計） ===== */
  workshop: {
    id: 'workshop',
    name: 'からくり工房',
    subtitle: 'システム・設計',
    residentLabel: '工房',
    bossLabel: '親方',
    guideSymbol: 'guide-gear',
    themeAttr: 'workshop',
    badgeTitle: 'からくり工房マスター',
    clearDesc: 'システム・設計の5語をマスターしました。',
    bossIntro: '親方が最後の相談を持ちかけてきたようだ。みんなを助けてきた知恵を総動員して、答えてあげよう！',
    // 工房の風景イラスト（歯車と煙突）
    sceneSvgInner:
      '<defs><linearGradient id="workshopSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#f0dcc0" stop-opacity="1"/><stop offset="100%" stop-color="#f7f0e6"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="400" height="100" fill="url(#workshopSkyGrad)"/>' +
      '<rect x="0" y="66" width="400" height="34" fill="#a9835a"/>' +
      '<rect x="40" y="30" width="60" height="36" fill="#b5895a" stroke="#8a6d3b" stroke-width="1.5"/>' +
      '<path d="M40 30 L70 12 L100 30 Z" fill="#7a5a37"/>' +
      '<rect x="82" y="14" width="8" height="18" fill="#6b6b6b"/>' +
      '<g fill="#8a8a8a" opacity=".85">' +
      '<circle cx="300" cy="50" r="20"/><rect x="294" y="20" width="12" height="14"/><rect x="294" y="66" width="12" height="14"/>' +
      '<rect x="270" y="44" width="14" height="12"/><rect x="316" y="44" width="14" height="12"/>' +
      '</g>' +
      '<circle cx="300" cy="50" r="9" fill="#e08a3c"/>' +
      '<g fill="#b5b5b5" opacity=".85">' +
      '<circle cx="335" cy="72" r="12"/><rect x="331" y="52" width="8" height="10"/><rect x="331" y="82" width="8" height="10"/>' +
      '</g>',
    terms: [
      {
        id: 'default',
        name: 'デフォルト',
        nickname: '出荷時の職人',
        icon: 'icon-default',
        color: '#e08a3c',
        npcLine: '「この設定、特に何もいじってないのに、もう最初から決まっている値が入ってるんだけど、これは何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '工場出荷時の設定のようなものだよ。最初から決まっている標準の設定のことなんだ。',
        choices: ['デフォルト', 'パラメータ', 'API', '分岐条件'],
        answer: 'デフォルト',
        explanation: '正解は「デフォルト」。最初から決まっている標準の設定のことです。工場出荷時の設定のようなイメージです。'
      },
      {
        id: 'parameter',
        name: 'パラメータ',
        nickname: '注文カスタムの職人',
        icon: 'icon-parameter',
        color: '#6b6b6b',
        npcLine: '「このシステム、細かい条件を自分で設定できるらしいんだけど、その“設定値”を何て呼ぶのか分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'コーヒーの「砂糖なし・ミルク多め」の注文のようなものだよ。システムの動きを変える条件・設定値のことなんだ。',
        choices: ['パラメータ', 'デフォルト', 'データベース', 'API'],
        answer: 'パラメータ',
        explanation: '正解は「パラメータ」。システムの動きを変える条件・設定値のことです。コーヒーの「砂糖なし・ミルク多め」の注文のようなイメージです。'
      },
      {
        id: 'api',
        name: 'API',
        nickname: '橋渡しのウェイター',
        icon: 'icon-api',
        color: '#d9832e',
        npcLine: '「このアプリとあのアプリ、別々に作られているのに情報をやり取りできているんだ…その“橋渡し役”を何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'レストランのウェイターのようなものだよ。異なるアプリ・システム間をつなぐ橋渡し役なんだ。',
        choices: ['API', 'パラメータ', 'データベース', '分岐条件'],
        answer: 'API',
        explanation: '正解は「API」。異なるアプリ・システム間をつなぐ橋渡し役です。レストランのウェイターのように、注文（リクエスト）と料理（データ）を橋渡しします。'
      },
      {
        id: 'database',
        name: 'データベース',
        nickname: '巨大書庫の司書',
        icon: 'icon-database',
        color: '#4a90d9',
        npcLine: '「大量のデータを整理して、すぐ探し出せるようにする仕組みがあるらしいんだけど、名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '巨大図書館の司書システムのようなものだよ。大量データを整理・保管・高速検索するシステムなんだ。',
        choices: ['データベース', 'API', 'デフォルト', 'パラメータ'],
        answer: 'データベース',
        explanation: '正解は「データベース」。大量データを整理・保管・高速検索するシステムです。巨大図書館の司書システムのようなイメージです。'
      },
      {
        id: 'branch',
        name: '分岐条件',
        nickname: '天気占いの職人',
        icon: 'icon-branch',
        color: '#a679d2',
        npcLine: '「“もし〇〇なら→A、そうでなければ→B”っていう仕組み、プログラムではよく使うらしいんだけど、名前を思い出せない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '「傘を持っていく？」の天気判断のようなものだよ。「もし〇〇なら→A、そうでなければ→B」の仕組みなんだ。',
        choices: ['分岐条件', 'デフォルト', 'パラメータ', 'データベース'],
        answer: '分岐条件',
        explanation: '正解は「分岐条件」。「もし〇〇なら→A、そうでなければ→B」の仕組みです。傘を持っていくかどうかの天気判断のようなイメージです。'
      }
    ],
    boss: {
      question: '親方が「異なるアプリ・システム同士をつなぐ橋渡し役があるそうじゃが、何と呼ぶか教えてくれんか？（レストランのウェイターのようなイメージだと聞いたが）」と困っています。教えてあげるべき言葉はどれ？',
      hint: 'レストランでウェイターが注文と料理を橋渡しする様子を思い出してみよう。',
      choices: ['API', 'データベース', 'パラメータ', '分岐条件'],
      answer: 'API',
      explanation: '正解は「API」です。デフォルト・パラメータ・API・データベース・分岐条件。この5つで、システム・設計の基礎知識がそろいました。「からくり工房」マスター認定、おめでとう！'
    }
  },

  /* ===== エリア⑥：接続の港（ネットワーク・ハードウェア） ===== */
  port: {
    id: 'port',
    name: '接続の港',
    subtitle: 'ネットワーク・ハードウェア',
    residentLabel: '港',
    bossLabel: '港長',
    guideSymbol: 'guide-lighthouse',
    themeAttr: 'port',
    badgeTitle: '接続の港マスター',
    clearDesc: 'ネットワーク・ハードウェアの8語をマスターしました。',
    bossIntro: '港長が最後の相談を持ちかけてきたようだ。みんなを助けてきた知恵を総動員して、答えてあげよう！',
    // 港の風景イラスト（灯台と船）
    sceneSvgInner:
      '<defs><linearGradient id="portSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#c2d6ef"/><stop offset="100%" stop-color="#eaf0fb"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="400" height="100" fill="url(#portSkyGrad)"/>' +
      '<rect x="0" y="70" width="400" height="30" fill="#5c8fc4"/>' +
      '<path d="M0 70 Q40 62 80 70 T160 70 T240 70 T320 70 T400 70 L400 76 Q360 68 320 76 T240 76 T160 76 T80 76 T0 76 Z" fill="#7fa8d4"/>' +
      '<rect x="330" y="30" width="16" height="42" fill="#e8edf2"/>' +
      '<rect x="330" y="30" width="16" height="10" fill="#c9564a"/>' +
      '<circle cx="338" cy="24" r="6" fill="#ffe8a3"/>' +
      '<path d="M40 66 L40 40 L60 30 L80 40 L80 66 Z" fill="#eef1f6" stroke="#4a6fa5" stroke-width="1.5"/>' +
      '<rect x="55" y="20" width="3" height="20" fill="#4a6fa5"/><path d="M58 20 L70 25 L58 30 Z" fill="#c9564a"/>',
    terms: [
      {
        id: 'switchrouterhub',
        name: 'スイッチ・ルータ・ハブ',
        nickname: '港の仕分け人',
        icon: 'icon-switchrouterhub',
        color: '#4a6fa5',
        npcLine: '「機器をたくさん繋ぎたいんだけど、この“繋ぐための箱”、何種類かあるみたいで名前が分からない…」と困っておるんじゃ。',
        question: 'この人が探している言葉はどれ？',
        hint: '郵便局の窓口のようなものだよ。ルータは他の地域への道案内、スイッチは建物内の仕分け係、ハブは全員への一斉配布、という違いがあるんだ。',
        choices: ['スイッチ・ルータ・ハブ', 'ポート番号', 'プロキシ', 'VPN'],
        answer: 'スイッチ・ルータ・ハブ',
        explanation: '正解は「スイッチ・ルータ・ハブ」。どれも複数の機器をネットワークにつなぐ中継機器です。郵便局にたとえると、ルータは他の地域への道案内、スイッチは建物内で宛先ごとに仕分ける係、ハブは全員に一斉配布する掲示板のようなイメージです。'
      },
      {
        id: 'hdmi',
        name: 'HDMI',
        nickname: '一本まとめの運び手',
        icon: 'icon-hdmi',
        color: '#555555',
        npcLine: '「パソコンをテレビにつなぎたいんだけど、映像も音も1本のケーブルで送れるって聞いて…その規格の名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '何本もの配管を1本にまとめた太いホースのようなものだよ。映像・音声をまとめて送るケーブルの規格なんだ。',
        choices: ['HDMI', 'MACアドレス', 'ポート番号', 'ドメイン'],
        answer: 'HDMI',
        explanation: '正解は「HDMI」。映像・音声を1本のケーブルでまとめて送る接続規格です。何本もの配管を1本にまとめた太いホースのようなイメージです。'
      },
      {
        id: 'domain',
        name: 'ドメイン',
        nickname: '名付けの旅商人',
        icon: 'icon-domain',
        color: '#3a8f7a',
        npcLine: '「さっき覚えた数字の並びの住所とは別に、普段は文字の並びでサイトを見ている気がするんだ…この文字の名前を何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '電話番号帳の「お店の名前」のようなものだよ。ネット上の住所（数字の並び）を、人間が覚えやすい文字列にしたものなんだ。',
        choices: ['ドメイン', 'プロキシ', 'MACアドレス', 'VPN'],
        answer: 'ドメイン',
        explanation: '正解は「ドメイン」。IPアドレスを人間が覚えやすい文字列にした、インターネット上の住所名です。電話番号帳の「お店の名前」のように、数字の代わりに覚えやすい名前でアクセスできます。'
      },
      {
        id: 'mac',
        name: 'MACアドレス',
        nickname: '刻印職人',
        icon: 'icon-mac',
        color: '#8a5a3a',
        npcLine: '「このパソコン、ネットワークの機器そのものに、変わらない番号が焼き付けられているらしいんだけど…名前が分からない」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '製品に刻印された「製造番号」のようなものだよ。ネットワーク機器に出荷時から割り振られた、変わらない識別番号（物理アドレス）なんだ。',
        choices: ['MACアドレス', 'ドメイン', 'ポート番号', 'VPN'],
        answer: 'MACアドレス',
        explanation: '正解は「MACアドレス」。ネットワーク機器に工場出荷時から割り振られた固有の識別番号（物理アドレス）です。製品に刻印された「製造番号」のようなイメージです。'
      },
      {
        id: 'proxy',
        name: 'プロキシ',
        nickname: '代理人の案内係',
        icon: 'icon-proxy',
        color: '#6b4fa0',
        npcLine: '「会社のネットワーク、直接インターネットに繋がず、間に何かを挟んでいるらしいんだけど、その“代わりに繋いでくれる仕組み”の名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '秘書が代理で電話をかけてくれるようなものだよ。自分の代わりにインターネットにアクセスする中継役なんだ。',
        choices: ['プロキシ', 'VPN', 'ドメイン', 'スイッチ・ルータ・ハブ'],
        answer: 'プロキシ',
        explanation: '正解は「プロキシ」。自分の代わりにインターネットにアクセスする中継役です。秘書が代理で電話をかけてくれるように、身元を隠したり通信を制御したりします。'
      },
      {
        id: 'portnum',
        name: 'ポート番号',
        nickname: '部屋番号の案内人',
        icon: 'icon-port',
        color: '#4a90d9',
        npcLine: '「このパソコン、1つの住所なのに、いろんなアプリが同時にネットにつながっているんだ…その仕組みの名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: 'マンションの「部屋番号」のようなものだよ（住所が建物、部屋番号が中の1室）。どのアプリ宛の通信かを区別する番号なんだ。',
        choices: ['ポート番号', 'MACアドレス', 'HDMI', 'ドメイン'],
        answer: 'ポート番号',
        explanation: '正解は「ポート番号」。1台のコンピュータの中で、どのアプリ宛の通信かを区別する番号です。マンションの「部屋番号」のように、同じ建物（住所）の中で行き先を分けます。'
      },
      {
        id: 'virtualdesktop',
        name: '仮想デスクトップ',
        nickname: '空間分けの魔術師',
        icon: 'icon-virtualdesktop',
        color: '#2fa5a5',
        npcLine: '「資料作成用の画面と、調べ物用の画面を切り替えて使いたいんだけど、そういう機能の名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '1つの机の上を、仕切りで複数の作業台に分けるようなものだよ。複数の作業スペースを切り替えて使える機能なんだ。',
        choices: ['仮想デスクトップ', 'VPN', 'プロキシ', 'スイッチ・ルータ・ハブ'],
        answer: '仮想デスクトップ',
        explanation: '正解は「仮想デスクトップ」。1台のPC画面の中に、複数の作業スペースを切り替えて使える機能です。1つの机の上を仕切りで複数の作業台に分けるようなイメージです。'
      },
      {
        id: 'vpn',
        name: 'VPN',
        nickname: '秘密トンネルの番人',
        icon: 'icon-vpn',
        color: '#1a5c7a',
        npcLine: '「外出先から会社のネットワークに安全につなぎたいんだけど、そのための仕組みの名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '公道の下に掘った専用の秘密トンネルのようなものだよ。インターネット上に安全な専用の通り道を作る仕組みなんだ。',
        choices: ['VPN', 'プロキシ', '仮想デスクトップ', 'ポート番号'],
        answer: 'VPN',
        explanation: '正解は「VPN」。インターネット上に安全な専用トンネルを作り、外部から見えないようにやり取りする仕組みです。公道の下に掘った専用の秘密トンネルのようなイメージです。'
      }
    ],
    boss: {
      question: '港長が「1台のコンピュータの中で、どのアプリ宛の通信かを区別する番号があるそうじゃが、何と呼ぶか教えてくれんか？（マンションの部屋番号のようなイメージだと聞いたが）」と困っています。教えてあげるべき言葉はどれ？',
      hint: 'マンションの部屋番号と、建物そのものの住所との違いを思い出してみよう。',
      choices: ['ポート番号', 'MACアドレス', 'ドメイン', 'VPN'],
      answer: 'ポート番号',
      explanation: '正解は「ポート番号」です。（スイッチ・ルータ・ハブ）・HDMI・ドメイン・MACアドレス・プロキシ・ポート番号・仮想デスクトップ・VPN。この8つで、接続とネットワーク機器の基礎知識がそろいました。「接続の港」マスター認定、おめでとう！'
    }
  },

  /* ===== エリア⑦：AIの神殿（AI用語） ===== */
  aitemple: {
    id: 'aitemple',
    name: 'AIの神殿',
    subtitle: 'AI用語',
    residentLabel: '神殿',
    bossLabel: '神殿の賢者',
    guideSymbol: 'guide-ai',
    themeAttr: 'aitemple',
    badgeTitle: 'AIの神殿マスター',
    clearDesc: 'AI用語の8語をマスターしました。',
    bossIntro: '神殿の賢者が最後の相談を持ちかけてきたようだ。みんなを助けてきた知恵を総動員して、答えてあげよう！',
    // 神殿の風景イラスト（柱と光の粒子）
    sceneSvgInner:
      '<defs><linearGradient id="aiSkyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#c9bdf0"/><stop offset="100%" stop-color="#f0ecfb"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="400" height="100" fill="url(#aiSkyGrad)"/>' +
      '<rect x="0" y="82" width="400" height="18" fill="#b8a8e0"/>' +
      '<rect x="40" y="40" width="14" height="46" fill="#e6def6"/><rect x="90" y="40" width="14" height="46" fill="#e6def6"/>' +
      '<rect x="140" y="40" width="14" height="46" fill="#e6def6"/><rect x="246" y="40" width="14" height="46" fill="#e6def6"/>' +
      '<rect x="296" y="40" width="14" height="46" fill="#e6def6"/><rect x="346" y="40" width="14" height="46" fill="#e6def6"/>' +
      '<rect x="30" y="30" width="340" height="12" fill="#d6c9f0"/>' +
      '<circle cx="180" cy="30" r="5" fill="#5fd0c0" opacity=".8"/>' +
      '<circle cx="220" cy="55" r="4" fill="#b05fd0" opacity=".8"/>' +
      '<circle cx="200" cy="70" r="3" fill="#ffe8a3" opacity=".9"/>',
    terms: [
      {
        id: 'prompt',
        name: 'プロンプト',
        nickname: '言葉紡ぎの巫女',
        icon: 'icon-prompt',
        color: '#7a5fd0',
        npcLine: '「AIに何か作ってもらいたいときに打ち込む、あの“指示の文章”を何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '店員への「注文の言葉」のようなものだよ。AIに対して出す指示・質問の文章のことなんだ。',
        choices: ['プロンプト', 'トークン', 'コンテキスト', 'LLM'],
        answer: 'プロンプト',
        explanation: '正解は「プロンプト」。AIに対して出す指示・質問の文章です。店員への「注文の言葉」のように、AIに何をしてほしいか伝えるものです。'
      },
      {
        id: 'token',
        name: 'トークン',
        nickname: '刻み職人',
        icon: 'icon-token',
        color: '#b05fd0',
        npcLine: '「AIって、文章をそのまま読んでいるんじゃなくて、細かく刻んで処理しているらしいんだけど、その“刻んだ一片”の名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '文章を細かく刻んだ「パズルのピース」のようなものだよ。AIが文章を処理するときの最小単位なんだ。',
        choices: ['トークン', 'プロンプト', '学習データ', 'ファインチューニング'],
        answer: 'トークン',
        explanation: '正解は「トークン」。AIが文章を処理するときの、文字や単語を区切った最小単位です。文章を細かく刻んだ「パズルのピース」のようなイメージです。'
      },
      {
        id: 'trainingdata',
        name: '学習データ',
        nickname: '教科書の運び手',
        icon: 'icon-trainingdata',
        color: '#5f9fd0',
        npcLine: '「このAI、どうやって色んなことを知っているのか不思議だったんだけど、大量の文章を読んで覚えているらしくて…そのお手本の文章を何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '生徒が読み込む「教科書の山」のようなものだよ。AIが賢くなるために読み込む、大量の文章や情報のことなんだ。',
        choices: ['学習データ', 'トークン', 'コンテキスト', 'RAG'],
        answer: '学習データ',
        explanation: '正解は「学習データ」。AIが賢くなるために読み込んで学ぶ、大量の文章や情報です。生徒が読み込む「教科書の山」のようなイメージです。'
      },
      {
        id: 'hallucination',
        name: 'ハルシネーション',
        nickname: 'でまかせの語り部',
        icon: 'icon-hallucination',
        color: '#d05f8f',
        npcLine: '「AIに聞いたら、もっともらしく答えてくれたんだけど、後で調べたら全然違うことだったんだ…この“もっともらしい嘘”を何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '自信満々に「でまかせ」を答えてしまう案内人のようなものだよ。AIが事実と異なる内容を作り話してしまうことなんだ。',
        choices: ['ハルシネーション', 'プロンプト', 'ファインチューニング', 'RAG'],
        answer: 'ハルシネーション',
        explanation: '正解は「ハルシネーション」。AIが自信満々に、事実とは異なる内容を作り話してしまうことです。自信満々に「でまかせ」を答えてしまう案内人のようなイメージです。'
      },
      {
        id: 'llm',
        name: 'LLM',
        nickname: '大図書館の語り部',
        icon: 'icon-llm',
        color: '#5fd0c0',
        npcLine: '「ChatGPTみたいなAIって、大量の文章を学んで、人間みたいに話せるようになった仕組みらしいんだけど、その総称が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '何百万冊もの本を読んだ、物知りな語り部のようなものだよ。大量の文章を学習した、大規模言語モデルのことなんだ。',
        choices: ['LLM', '学習データ', 'トークン', 'ファインチューニング'],
        answer: 'LLM',
        explanation: '正解は「LLM」（大規模言語モデル）。大量の文章を学習して、人間のような文章を生成できるAIの仕組みです。何百万冊もの本を読んだ、物知りな語り部のようなイメージです。'
      },
      {
        id: 'context',
        name: 'コンテキスト',
        nickname: 'あらすじの記録人',
        icon: 'icon-context',
        color: '#9f7fd0',
        npcLine: '「AIと会話してたら、さっき言ったことをちゃんと覚えていて話を続けてくれたんだけど、その“覚えている範囲”を何て呼ぶんだっけ…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '会話の「これまでのあらすじ」のようなものだよ。AIが会話の流れや前後関係を理解するために覚えている情報なんだ。',
        choices: ['コンテキスト', 'プロンプト', 'トークン', 'RAG'],
        answer: 'コンテキスト',
        explanation: '正解は「コンテキスト」。AIが会話の流れや前後関係を理解するために覚えている情報です。会話の「これまでのあらすじ」のようなイメージです。'
      },
      {
        id: 'finetuning',
        name: 'ファインチューニング',
        nickname: '追加研修の師匠',
        icon: 'icon-finetuning',
        color: '#5fd08f',
        npcLine: '「もとから賢いAIを、うちの会社専用にさらに賢くする方法があるらしいんだけど、その仕組みの名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '基礎を身につけた料理人への「専門店向けの追加研修」のようなものだよ。学習済みのAIに、特定の目的向けの追加訓練をすることなんだ。',
        choices: ['ファインチューニング', 'RAG', '学習データ', 'ハルシネーション'],
        answer: 'ファインチューニング',
        explanation: '正解は「ファインチューニング」。すでに学習済みのAIに、特定の目的に合わせた追加の訓練をすることです。基礎を身につけた料理人への「専門店向けの追加研修」のようなイメージです。'
      },
      {
        id: 'rag',
        name: 'RAG',
        nickname: '資料室の伝令',
        icon: 'icon-rag',
        color: '#6b7fd0',
        npcLine: '「AIが最新の情報や社内資料をもとに答えてくれるようにする仕組みがあるらしいんだけど、その名前が分からない…」と困っておるんじゃ。',
        question: 'この人に教えてあげるべき言葉はどれ？',
        hint: '質問される前に「資料室に走って調べてくる」秘書のようなものだよ。外部の資料を検索して、その情報をもとに回答する仕組みなんだ。',
        choices: ['RAG', 'ファインチューニング', 'コンテキスト', 'LLM'],
        answer: 'RAG',
        explanation: '正解は「RAG」。AIが答える前に、外部の資料を検索して、その情報をもとに回答する仕組みです。質問される前に「資料室に走って調べてくる」秘書のようなイメージです。'
      }
    ],
    boss: {
      question: '神殿の賢者が「AIが自信満々に、事実とは異なる内容を作り話してしまうことがあるそうじゃが、何と呼ぶか教えてくれんか？（自信満々に“でまかせ”を答えてしまう案内人のようなイメージだと聞いたが）」と困っています。教えてあげるべき言葉はどれ？',
      hint: '自信満々に「でまかせ」を答えてしまう、という特徴を思い出してみよう。',
      choices: ['ハルシネーション', 'RAG', 'ファインチューニング', 'コンテキスト'],
      answer: 'ハルシネーション',
      explanation: '正解は「ハルシネーション」です。プロンプト・トークン・学習データ・ハルシネーション・LLM・コンテキスト・ファインチューニング・RAG。この8つで、AIについての基礎知識がそろいました。「AIの神殿」マスター認定、おめでとう！'
    }
  }
};

/* エリアの表示順（エリア選択画面・進捗初期化で使用） */
const AREA_ORDER = ['village', 'cloud', 'tower', 'fortress', 'workshop', 'port', 'aitemple'];

/* ---------- 進捗の保存・読み込み（localStorage） ---------- */
const STORAGE_KEY = 'itquest-mura1-progress';

/**
 * 1エリア分の進捗データの初期状態を作る
 * cleared: 各用語クイズに正解済みかどうか
 * wrong: 一度でも間違えた用語かどうか（復習対象）
 * bossCleared: ボス戦クリア済みかどうか
 */
function createEmptyAreaProgress() {
  return { cleared: {}, wrong: {}, bossCleared: false };
}

/**
 * 全エリア分の進捗データの初期状態を作る
 */
function createEmptyProgress() {
  const result = {};
  AREA_ORDER.forEach((areaId) => {
    result[areaId] = createEmptyAreaProgress();
  });
  return result;
}

/**
 * localStorageから進捗を読み込む。
 * 読み込みに失敗した場合（プライベートブラウジング等で使用不可な場合を含む）は
 * 初期状態を返し、エラーはコンソールに出すのみでゲーム進行は止めない。
 * また、エリア追加前の旧データ形式（cleared/wrong/bossCleardが直下にあった形式）を
 * 検出した場合は、既存の進捗を失わないよう「はじまりの村」のデータとして移行する。
 */
function loadProgress() {
  const empty = createEmptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return empty;

    // 旧形式（エリア①のみ・cleared/wrong/bossClearedが直下にある）からの移行
    if (parsed.cleared && !parsed.village) {
      empty.village = {
        cleared: parsed.cleared || {},
        wrong: parsed.wrong || {},
        bossCleared: !!parsed.bossCleared
      };
      return empty;
    }

    // 新形式：エリアごとにマージ（想定外の欠損に備える）
    AREA_ORDER.forEach((areaId) => {
      const areaData = parsed[areaId];
      if (areaData) {
        empty[areaId] = {
          cleared: areaData.cleared || {},
          wrong: areaData.wrong || {},
          bossCleared: !!areaData.bossCleared
        };
      }
    });
    return empty;
  } catch (err) {
    console.error('進捗の読み込みに失敗しました。初期状態から始めます。', err);
    return empty;
  }
}

/**
 * 進捗をlocalStorageに保存する。
 * 保存に失敗しても（容量超過・保存不可な環境など）ゲームは継続できるようにする。
 */
function saveProgress() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('進捗の保存に失敗しました。', err);
  }
}

let progress = loadProgress();

/* 現在選択中のエリアID・用語ID・復習モードかどうかを保持 */
let currentAreaId = null;
let currentTermId = null;
let isReviewMode = false;

/* ---------- 画面切り替え ---------- */
const SCREENS = ['title', 'area-select', 'map', 'quiz', 'boss', 'clear', 'review'];

/**
 * 指定した名前の画面だけを表示し、他は隠す。
 * @param {string} name - SCREENSに含まれる画面名
 */
function showScreen(name) {
  SCREENS.forEach((s) => {
    const el = document.getElementById('screen-' + s);
    if (!el) return;
    el.classList.toggle('active', s === name);
  });
}

/* ---------- エリア選択画面の描画 ---------- */

/**
 * エリア選択画面のカード一覧を描画する。
 * エリアごとの進捗（クリア数・マスター済みかどうか）を表示する。
 */
function renderAreaSelect() {
  const grid = document.getElementById('area-grid');
  grid.innerHTML = '';

  AREA_ORDER.forEach((areaId) => {
    const area = AREAS[areaId];
    const areaProgress = progress[areaId];
    const clearedCount = area.terms.filter((t) => areaProgress.cleared[t.id]).length;

    const card = document.createElement('button');
    card.className = 'area-card' + (areaProgress.bossCleared ? ' area-cleared' : '');
    card.innerHTML =
      '<div class="area-card-icon"><svg><use href="#' + area.guideSymbol + '"/></svg></div>' +
      '<div class="area-card-body">' +
      '<h3>' + area.name + '</h3>' +
      '<p class="area-card-subtitle">' + area.subtitle + '</p>' +
      '<p class="area-card-progress">' + clearedCount + ' / ' + area.terms.length +
      (areaProgress.bossCleared ? '　✓ マスター済み' : '') + '</p>' +
      '</div>';
    card.addEventListener('click', () => enterArea(areaId));
    grid.appendChild(card);
  });
}

/**
 * 指定したエリアに入り、村マップ画面を表示する。
 * テーマカラーの切り替え（data-area属性）もここで行う。
 * @param {string} areaId - AREASに含まれるエリアID
 */
function enterArea(areaId) {
  const area = AREAS[areaId];
  if (!area) {
    console.error('指定されたエリアが見つかりません: ' + areaId);
    return;
  }
  currentAreaId = areaId;
  document.getElementById('app').setAttribute('data-area', area.themeAttr);
  renderMap();
  showScreen('map');
}

/* ---------- 村マップ画面の描画 ---------- */

/**
 * 村マップのNPC一覧を描画する。
 * クリア状況・弱点フラグに応じてカードの見た目を変え、ボス挑戦ボタンの有効/無効も更新する。
 */
function renderMap() {
  const area = AREAS[currentAreaId];
  const areaProgress = progress[currentAreaId];

  document.getElementById('map-area-title').textContent = area.name;
  document.getElementById('map-guide-use').setAttribute('href', '#' + area.guideSymbol);
  document.getElementById('map-scene').innerHTML = area.sceneSvgInner;

  const grid = document.getElementById('npc-grid');
  grid.innerHTML = '';

  area.terms.forEach((term) => {
    const isCleared = !!areaProgress.cleared[term.id];
    const isWrong = !!areaProgress.wrong[term.id];

    // 未クリアの間は答え（正式名称）が見えないよう、ニックネームで表示する
    const displayName = isCleared ? term.name : term.nickname;

    const card = document.createElement('button');
    card.className = 'npc-card' + (isCleared ? ' cleared' : '') + (isWrong ? ' wrong-flag' : '');
    card.innerHTML =
      '<svg class="npc-icon" style="--npc-color:' + term.color + '"><use href="#npc-blob"/></svg>' +
      '<svg class="npc-icon-badge"><use href="#' + term.icon + '"/></svg>' +
      '<span class="npc-name">' + displayName + '</span>' +
      '<span class="npc-status">' + (isCleared ? '✓ クリア済み' : '未挑戦') + (isWrong ? '（要復習）' : '') + '</span>';
    card.addEventListener('click', () => openQuiz(term.id, false));
    grid.appendChild(card);
  });

  const clearedCount = area.terms.filter((t) => areaProgress.cleared[t.id]).length;
  document.getElementById('map-progress').textContent = clearedCount + ' / ' + area.terms.length;

  const bossBtn = document.getElementById('btn-boss');
  const allCleared = clearedCount === area.terms.length;
  bossBtn.disabled = !allCleared;
  bossBtn.textContent = allCleared
    ? 'ボスに挑む'
    : 'ボスに挑む（全員に話しかけると挑戦できます）';

  const guideMsg = document.getElementById('guide-message');
  if (areaProgress.bossCleared) {
    guideMsg.textContent = 'このエリアはもうマスターしたね！復習の間で腕試しもできるよ。';
  } else if (allCleared) {
    guideMsg.textContent = 'みんなに話しかけ終わったね。次はボスに挑戦してみよう！';
  } else {
    guideMsg.textContent = area.residentLabel + 'のみんなが、なぞかけを持って待っているよ。話しかけて答えてみよう！';
  }

  // 復習の間ボタン：弱点の数が分かるようラベルに反映する
  const wrongCount = Object.keys(areaProgress.wrong).filter((id) => areaProgress.wrong[id]).length;
  const reviewBtn = document.getElementById('btn-map-review');
  reviewBtn.textContent = wrongCount > 0 ? '📖 復習の間（' + wrongCount + '）' : '📖 復習の間';
}

/* ---------- クイズ画面（通常NPC） ---------- */

/**
 * 指定した用語のクイズ画面を開く。
 * @param {string} termId - 現在のエリアのtermsに含まれる用語ID
 * @param {boolean} fromReview - 復習の間から開いたかどうか
 */
function openQuiz(termId, fromReview) {
  const area = AREAS[currentAreaId];
  const term = area.terms.find((t) => t.id === termId);
  if (!term) {
    console.error('指定された用語が見つかりません: ' + termId);
    return;
  }
  currentTermId = termId;
  isReviewMode = !!fromReview;

  // 復習モードは対象の用語がすでに判明している前提のため本名を、
  // 通常プレイでは答えが見えないようニックネームを見出しに使う
  const titleName = isReviewMode ? term.name : term.nickname;
  document.getElementById('quiz-title').textContent = titleName + 'のなぞかけ';
  document.getElementById('npc-speech').textContent = term.npcLine;
  document.getElementById('quiz-question').textContent = term.question;

  const npcFigureSvg = document.getElementById('quiz-npc-figure').querySelector('svg');
  npcFigureSvg.style.setProperty('--npc-color', term.color);

  setHeroFace('hero-normal');
  setNpcFace('quiz-npc-use', 'npc-blob');

  // 選択肢を描画（結果表示はリセット）
  renderChoices(term, 'quiz-choices', (chosen) => handleAnswer(term, chosen));
  document.getElementById('quiz-question-box').classList.remove('hidden');
  document.getElementById('quiz-result-box').classList.add('hidden');

  // ヒントは毎回非表示の状態から始める
  document.getElementById('hint-text').textContent = term.hint;
  document.getElementById('hint-text').classList.add('hidden');
  document.getElementById('btn-hint').textContent = '💡 ヒントを見る';

  showScreen('quiz');
}

/**
 * 配列をシャッフルした新しい配列を返す（Fisher-Yatesアルゴリズム）。
 * 元データ（AREASの用語データ等）を破壊しないよう、コピーした配列に対して並べ替えを行う。
 * @param {Array} array - シャッフル対象の配列
 * @returns {Array} シャッフル済みの新しい配列
 */
function shuffleArray(array) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 選択肢ボタン群を描画する共通処理（通常クイズ・ボス戦の両方で使用）。
 * 正解の位置が偏らないよう、表示のたびに選択肢の順番をシャッフルする。
 * @param {{choices: string[]}} quizData - choicesを持つクイズデータ
 * @param {string} containerId - 描画先要素のid
 * @param {(chosen: string) => void} onChoose - 選択時のコールバック
 */
function renderChoices(quizData, containerId, onChoose) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  const shuffledChoices = shuffleArray(quizData.choices);
  shuffledChoices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => onChoose(choice));
    container.appendChild(btn);
  });
}

/**
 * 主人公の表情（SVGシンボル）を切り替える。
 * @param {string} symbolId - 'hero-normal' | 'hero-worried' | 'hero-happy'
 */
function setHeroFace(symbolId) {
  const heroUse = document.querySelector('#quiz-hero use');
  if (heroUse) heroUse.setAttribute('href', '#' + symbolId);
}

/**
 * NPCの表情（SVGシンボル）を切り替える。
 * @param {string} useElId - 切り替え対象のuse要素のid
 * @param {string} symbolId - 'npc-blob' | 'npc-blob-happy' | 'npc-blob-sad'
 */
function setNpcFace(useElId, symbolId) {
  const useEl = document.getElementById(useElId);
  if (useEl) useEl.setAttribute('href', '#' + symbolId);
}

/**
 * 通常クイズの回答を処理する。正誤判定・進捗更新・結果表示を行う。
 * @param {object} term - 現在のエリアのtermsの要素
 * @param {string} chosen - 選ばれた選択肢
 */
function handleAnswer(term, chosen) {
  const areaProgress = progress[currentAreaId];
  const isCorrect = chosen === term.answer;
  const buttons = document.querySelectorAll('#quiz-choices .choice-btn');
  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === term.answer) btn.classList.add('correct');
    if (btn.textContent === chosen && !isCorrect) btn.classList.add('wrong');
  });

  // 進捗を更新
  if (isCorrect) {
    areaProgress.cleared[term.id] = true;
    if (isReviewMode) {
      // 復習モードで正解したら弱点リストから外す
      delete areaProgress.wrong[term.id];
    }
  } else {
    areaProgress.wrong[term.id] = true;
  }
  saveProgress();

  setHeroFace(isCorrect ? 'hero-happy' : 'hero-worried');
  setNpcFace('quiz-npc-use', isCorrect ? 'npc-blob-happy' : 'npc-blob-sad');
  document.getElementById('npc-speech').textContent = isCorrect
    ? 'ありがとう！おかげで助かったよ！'
    : 'うーん…それだと解決しないかも。もう一度考えてみて。';

  const label = document.getElementById('result-label');
  label.textContent = isCorrect ? '助けてあげられた！' : 'うまく助けられなかった…';
  label.className = 'result-label ' + (isCorrect ? 'is-correct' : 'is-wrong');
  document.getElementById('result-explanation').textContent = term.explanation;

  document.getElementById('quiz-question-box').classList.add('hidden');
  document.getElementById('quiz-result-box').classList.remove('hidden');
}

/* ---------- ボス戦画面 ---------- */

/**
 * ボス戦クイズ画面を開く。
 */
function openBoss() {
  const area = AREAS[currentAreaId];

  document.getElementById('boss-question').textContent = area.boss.question;
  document.getElementById('boss-line').textContent = area.bossIntro;
  document.getElementById('boss-guide-use').setAttribute('href', '#' + area.guideSymbol);

  renderChoices(area.boss, 'boss-choices', handleBossAnswer);
  document.getElementById('boss-result-box').classList.add('hidden');
  document.querySelector('#screen-boss .quiz-box').classList.remove('hidden');

  // ヒントは毎回非表示の状態から始める
  document.getElementById('boss-hint-text').textContent = area.boss.hint;
  document.getElementById('boss-hint-text').classList.add('hidden');
  document.getElementById('btn-boss-hint').textContent = '💡 ヒントを見る';

  showScreen('boss');
}

/**
 * ボス戦の回答を処理する。正解ならクリア画面へ進めるようにする。
 * @param {string} chosen - 選ばれた選択肢
 */
function handleBossAnswer(chosen) {
  const area = AREAS[currentAreaId];
  const areaProgress = progress[currentAreaId];
  const isCorrect = chosen === area.boss.answer;

  const buttons = document.querySelectorAll('#boss-choices .choice-btn');
  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === area.boss.answer) btn.classList.add('correct');
    if (btn.textContent === chosen && !isCorrect) btn.classList.add('wrong');
  });

  if (isCorrect) {
    areaProgress.bossCleared = true;
    saveProgress();
  }

  const label = document.getElementById('boss-result-label');
  label.textContent = isCorrect ? (area.bossLabel + 'を助けられた！') : 'うまく助けられなかった…もう一度考えてみよう';
  label.className = 'result-label ' + (isCorrect ? 'is-correct' : 'is-wrong');
  document.getElementById('boss-result-explanation').textContent = area.boss.explanation;

  document.querySelector('#screen-boss .quiz-box').classList.add('hidden');
  document.getElementById('boss-result-box').classList.remove('hidden');

  // 正解時のボタンだけ「クリア画面へ」に文言を変える
  const finishBtn = document.getElementById('btn-boss-finish');
  finishBtn.textContent = isCorrect ? 'クリア画面へ' : 'もどる';
}

/**
 * クリア画面の称号・説明文を、現在のエリアの内容にセットする。
 */
function prepareClearScreen() {
  const area = AREAS[currentAreaId];
  document.getElementById('clear-badge').textContent = '称号「' + area.badgeTitle + '」を手に入れた！';
  document.getElementById('clear-desc').textContent = area.clearDesc;
}

/* ---------- 復習の間 ---------- */

/**
 * 復習の間の画面を描画する。現在のエリアで間違えたことのある用語だけを一覧表示する。
 */
function renderReview() {
  const area = AREAS[currentAreaId];
  const areaProgress = progress[currentAreaId];

  document.getElementById('review-area-title').textContent = area.name + 'の復習の間';

  const wrongIds = Object.keys(areaProgress.wrong).filter((id) => areaProgress.wrong[id]);
  const emptyEl = document.getElementById('review-empty');
  const listWrap = document.getElementById('review-list-wrap');

  if (wrongIds.length === 0) {
    emptyEl.classList.remove('hidden');
    listWrap.classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  listWrap.classList.remove('hidden');

  const grid = document.getElementById('review-grid');
  grid.innerHTML = '';
  wrongIds.forEach((id) => {
    const term = area.terms.find((t) => t.id === id);
    if (!term) return;
    const card = document.createElement('button');
    card.className = 'npc-card wrong-flag';
    card.innerHTML =
      '<svg class="npc-icon" style="--npc-color:' + term.color + '"><use href="#npc-blob"/></svg>' +
      '<svg class="npc-icon-badge"><use href="#' + term.icon + '"/></svg>' +
      '<span class="npc-name">' + term.name + '</span>' +
      '<span class="npc-status">要復習</span>';
    card.addEventListener('click', () => openQuiz(term.id, true));
    grid.appendChild(card);
  });
}

/**
 * ヒントの表示・非表示を切り替える（詰まった時のガイド表示）。
 * @param {string} textElId - ヒント文を表示する要素のid
 * @param {string} btnElId - ヒント開閉ボタンのid
 */
function toggleHint(textElId, btnElId) {
  const textEl = document.getElementById(textElId);
  const btnEl = document.getElementById(btnElId);
  const isHidden = textEl.classList.contains('hidden');
  textEl.classList.toggle('hidden', !isHidden);
  btnEl.textContent = isHidden ? '💡 ヒントを隠す' : '💡 ヒントを見る';
}

/* ---------- イベント登録 ---------- */

document.addEventListener('DOMContentLoaded', () => {
  // タイトル画面
  document.getElementById('btn-start').addEventListener('click', () => {
    renderAreaSelect();
    showScreen('area-select');
  });
  document.getElementById('btn-reset').addEventListener('click', () => {
    // 進捗リセットは取り消せない操作のため、必ず確認を取る
    const ok = window.confirm('これまでの進捗（すべてのエリアのクリア状況・復習リスト）を消去します。よろしいですか？');
    if (!ok) return;
    progress = createEmptyProgress();
    saveProgress();
    renderAreaSelect();
    alert('進捗をリセットしました。');
  });

  // エリア選択画面
  document.getElementById('btn-area-to-title').addEventListener('click', () => showScreen('title'));

  // 村マップ画面
  document.getElementById('btn-map-to-areas').addEventListener('click', () => {
    renderAreaSelect();
    showScreen('area-select');
  });
  document.getElementById('btn-boss').addEventListener('click', () => openBoss());
  document.getElementById('btn-map-review').addEventListener('click', () => {
    renderReview();
    showScreen('review');
  });

  // クイズ画面
  document.getElementById('btn-quiz-back').addEventListener('click', () => {
    renderMap();
    showScreen('map');
  });
  document.getElementById('btn-hint').addEventListener('click', () => {
    toggleHint('hint-text', 'btn-hint');
  });
  document.getElementById('btn-quiz-next').addEventListener('click', () => {
    if (isReviewMode) {
      renderReview();
      showScreen('review');
    } else {
      renderMap();
      showScreen('map');
    }
  });

  // ボス戦画面
  document.getElementById('btn-boss-back').addEventListener('click', () => {
    renderMap();
    showScreen('map');
  });
  document.getElementById('btn-boss-hint').addEventListener('click', () => {
    toggleHint('boss-hint-text', 'btn-boss-hint');
  });
  document.getElementById('btn-boss-finish').addEventListener('click', () => {
    const areaProgress = progress[currentAreaId];
    if (areaProgress.bossCleared) {
      prepareClearScreen();
      showScreen('clear');
    } else {
      renderMap();
      showScreen('map');
    }
  });

  // クリア画面
  document.getElementById('btn-clear-to-map').addEventListener('click', () => {
    renderMap();
    showScreen('map');
  });
  document.getElementById('btn-clear-to-review').addEventListener('click', () => {
    renderReview();
    showScreen('review');
  });

  // 復習の間
  document.getElementById('btn-review-back').addEventListener('click', () => {
    renderMap();
    showScreen('map');
  });
  document.getElementById('btn-review-empty-back').addEventListener('click', () => {
    renderMap();
    showScreen('map');
  });

  // 初期表示
  showScreen('title');
});
