// src/data/jp/index/townNews.ts

export interface NewsItem {
  date: string;
  name?: string;
  siteName: string;
  description: string;
  image: string;
  url: string;
}

export interface TownNewsData {
  title: string;
  subtitle: string;
  btnName: string;
  items: NewsItem[];
}

export const townNewsData: TownNewsData = {
  "title": "掲載サイトのお知らせ",
  "subtitle": "「スピリチュアルタウン」にご登録いただいた、今話題の素敵なおすすめウェブサイトをご紹介します。",
  "btnName": "すべての掲載サイトを見る",
  "items": [
	{
      "date": "2026/12/18",
	  "siteName": "幻龍 GENRYU",
      "description": "幻龍 GENRYUは、12星座ランキング、おみくじ、タロット、相性占いなどを登録なしで楽しめる占いサイトです。開運神社では、好みの守護尊を選び、お試し参拝で自分の境内を育てる体験もできます。占いは、毎日を楽しみながら自分の気持ちや行動を考えるきっかけとしてお使いください。",
      "image": "/thum/genryuikemoto.com.avif",
      "url": "https://genryuikemoto.com/"
    },
	{
      "date": "2026/12/17",
	  "siteName": "星座占い",
      "description": "自分の星座を選ぶだけで、今日の運勢と12星座の順位が見られます。恋愛・仕事・金運の項目別の運勢と、二人の相性も占えます。毎朝更新、登録はいりません。詳しい読み物の一部は有料ですが、今日の運勢と基本の占いは無料です。入力した内容は端末の中だけで計算し、外へ送りません。※最初にホーム画面追加の案内が出ますが、「閉じる」を押すと内容を閲覧できます。",
      "image": "/thum/monbit.sakura.ne.jp.seiza.avif",
      "url": "https://monbit.sakura.ne.jp/seiza/"
    },
	{
      "date": "2026/12/14",
	  "siteName": "数秘術占い",
      "description": "誕生日を入れるだけで、あなたの数字を出す数秘術の占いサイトです。数字から、性格の傾向や人との相性、今日の運勢などを占います。項目は恋愛・仕事・金運・人間関係・健康・今年と来年の流れの6つ。今日の運勢は無料で見られます。誕生日は端末の中だけで計算し、外へ送りません。登録もいりません。※最初にホーム画面追加の案内が出ますが、「そのまま見る」を押すとすぐ占えます。",
      "image": "/thum/monbit.sakura.ne.jp.uranai.avif",
      "url": "https://monbit.sakura.ne.jp/uranai/"
    },
	{
      "date": "2026/12/13",
	  "siteName": "2027年パーソナルイヤー診断（星律堂）",
      "description": "ココナラで占い鑑定を行う星律堂が運営する、2027年の運勢を数秘術で読み解く無料診断ツールです。生年月日を入れるとパーソナルイヤーから2027年のテーマと月ごとの流れがその場で表示されます。入力した情報は端末内でのみ処理し、送信・保存はしません。結果は完結した内容で、不安を煽る表現は使っていません。",
      "image": "/thum/seiritsudo-tool.pages.dev.avif",
      "url": "https://seiritsudo-tool.pages.dev/"
    },
	{
      "date": "2026/12/11",
	  "siteName": "九星方位",
      "description": "九星気学の命星や吉方位・凶方位を無料で計算できるサイトです。年盤・月盤・日盤を重ねた祐気取り候補の判定、方位地図、旅行先の方位判定、家族や友人との共通吉方位の検索、年間・月別吉方位カレンダーなどを提供しています。宇宙盤による性格診断や相性診断も利用できます。九星気学を学んだ運営者が、実践や相談経験を生かして独自に開発。判定理由や計算方法も公開しています。会員登録不要・全機能無料で、スマートフォンからも利用できます。",
      "image": "/thum/kyuseihoui.com.avif",
      "url": "https://kyuseihoui.com/"
    },
	{
      "date": "2026/12/9",
	  "siteName": "カフェ じぇみに",
      "description": "千葉県松戸市の占いサロン「カフェ じぇみに」。開運プロデューサー・鑑定士 秀斗が、算命学・九星方位気学・手相・神通力（霊感）を組み合わせた鑑定を行っています。完全予約制で、落ち着いた空間でじっくりとお話を伺います。東京スピフェス等のイベントにも出展しています。",
      "image": "/thum/cafegemini07.avif",
      "url": "https://cafegemini07.wixsite.com/home/"
    },
	{
      "date": "2026/12/1",
	  "siteName": "luckyスマイルNico",
      "description": "旭川市を拠点に活動する占い師・山中綾子（Nico）の公式サイトです。タロット、数秘術（ナンバロジー）、西洋占星術、オラクルカードで鑑定しています。「怖くない、笑える占い師」がモットーで、初めての方にも分かりやすくお伝えします。対面（旭川市内）とZoomオンラインに対応。ご予約・お問い合わせは公式LINEからのみ受け付けています。",
      "image": "/thum/luckysmile-nico.com.avif",
      "url": "https://luckysmile-nico.com/"
    },
	{
      "date": "2026/8/9",
	  "siteName": "ルナ宵町",
      "description": "ココナラで活動する占い師の口コミを、鑑定動画つきで比較できるようにまとめている情報メディアです。 実際の鑑定動画から話し方や雰囲気を確認できるため、「相性が合わなかった」というミスマッチを減らせます。 復縁・彼の気持ち・音信不通・複雑な恋のご相談先を探している方に向けて、7問の無料診断や相性占いもご用意しています。",
      "image": "/thum/uranai-luna.com.avif",
      "url": "https://uranai-luna.com/"
    },
	{
      "date": "2026/8/6",
	  "siteName": "THEM 前島気功療法センター",
      "description": "横浜を拠点に、やさしく触れる気功と、頭部への軽いタッチと微細な振動を用いた「脳内トリートメント」を行っています。眠りの浅さ、緊張が抜けない、慢性的な不調などのご相談に、身体と心の両面から丁寧に向き合います。対面施術のほか、遠隔ヒーリング、全国出張、ヒーラー養成講座にも対応。35年以上「気」と身体感覚を探究してきた前島豊が、一人ひとりの状態に合わせて施術します。",
      "image": "/thum/them335.com.avif",
      "url": "https://them335.com/"
    },
	{
      "date": "2026/7/27",
	  "siteName": "ダンススタジオ ベアーレ",
      "description": "神戸市東灘区にある【ダンススタジオ ベアーレ】では、はじめての方、お子様からご高齢の方までダンスを楽しんでいただけます。当スタジオで大好評なのが、「BTS施術（Body Trunk Switch）」です。医療（治療・リハビリ）にも対応できるこのメソッドは、下肢を中心に体全体まで小さな刺激で大きな効果を得ることが特徴です。「接骨院に通っているのに痛みが取れない」「もっと身体を使えるようになりたい」といったお悩みを抱える方から、一般の方、お子様、アスリートまで、年齢性別を問わず多くの方に大好評をいただいております。",
      "image": "/thum/www.dance-bearle.com.avif",
      "url": "https://www.dance-bearle.com/"
    },
	{
      "date": "2026/7/21",
	  "siteName": "ろぉたすりっぷる",
      "description": "意識の覚醒は生まれ変わりよみがえり　うつ　人間関係　恋愛の問題　子育て　仕事　家族の問題　特に悩みは無いけれど調子が悪い方、その他。悩み苦しむことに疲れた方、飽き飽きした方、もう頑張れない方、どうぞお越し下さい。あなたが新しい次元に出会うたび、問題や環境も変化していきます。頑張って行動しない方法で生まれ変わりましょう。本来の自分を発見する旅へ出発です。",
      "image": "/thum/lotusripple.wpx.jp.avif",
      "url": "https://lotusripple.wpx.jp/"
    },
	{
      "date": "2026/7/20",
	  "siteName": "ミラクルアカデミー",
      "description": "神戸市板宿にある「ミラクルアカデミー」は、実績あるカウンセラーが運営するサロン兼スクールです。人生相談だけでなく、初心者からプロまで学べる本格的なスピリチュアル講座も開講しており、神戸エリアで信頼できる学びの場を求める方におすすめです。",
      "image": "/thum/www.eonet.ne.jp_~miracles.avif",
      "url": "http://www.eonet.ne.jp/~miracles/"
    },
    {
      "date": "2026/7/14",
	  "siteName": "西宮 あすか 公式サイト",
      "description": "高次元のエネルギーと繋がる、ライトワーカー・西宮あすか様の公式ポータルサイトです。スピリチュアルセッションや遠隔ヒーリングをはじめ、魂を癒やすオリジナルアートやフィギュアの制作、ライトワーカーのためのサポート情報など、癒やしと創造性に満ちた世界をお届けしています。",
      "image": "/thum/asuka-nishimiya.com.avif",
      "url": "https://asuka-nishimiya.com/"
    },
    {
      "date": "2026/7/14",
	  "siteName": "ASUKARTE",
      "description": "「ASUKARTE（アスカルテ）」のショップです。お願い事を書いてそばに置いておくだけで、日々の暮らしにそっと癒やしとポジティブなエネルギーを届けてくれます。見ているだけで心がときめく、特別なスピリチュアル・アイテムをお探しの方におすすめです。Kana-L(カナエル)とは、「あなたの願いを叶えるマスコット」です。スピリチュアルアーティストの西宮あすかが源(みなもと)と繋がり、手作りしました。※「源」とはワンネス、万物の生まれる根源的な中心です。",
      "image": "/thum/asukarte.stores.jp.avif",
      "url": "https://asukarte.stores.jp/"
    }
    // {
    //   "date": "2026/7/14",
    //   "name": "「Kalinart」様が参加しました",
	//   "siteName": "Kalinart",
    //   "description": "パステルカラーのポップで可愛い世界観が広がる「kalinart」のショップです。お願い事を書いてそばに置いておくだけで、日々の暮らしにそっと癒やしとポジティブなエネルギーを届けてくれます。見ているだけで心がときめく、特別なスピリチュアル・アイテムをお探しの方におすすめです。",
    //   "image": "/thum/kalinart.base.shop.avif",
    //   "url": "https://kalinart.base.shop/"
    // }
  ]
};