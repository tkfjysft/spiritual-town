// src/data/jp/index/townNews.ts

export interface NewsItem {
  date: string;
  name: string;
  siteName: string;
  description: string;
  image: string;
  url: string;
}

export interface TownNewsData {
  title: string;
  subtitle: string;
  items: NewsItem[];
}

export const townNewsData: TownNewsData = {
  "title": "お知らせ",
  "subtitle": "「スピリチュアルタウン」にご登録いただいた、今話題の素敵なおすすめウェブサイトをご紹介します。",
  "items": [
	{
      "date": "2026/12/9",
      "name": "「カフェ じぇみに」様にご登録いただきました。",
	  "siteName": "カフェ じぇみに",
      "description": "千葉県松戸市の占いサロン「カフェ じぇみに」。開運プロデューサー・鑑定士 秀斗が、算命学・九星方位気学・手相・神通力（霊感）を組み合わせた鑑定を行っています。完全予約制で、落ち着いた空間でじっくりとお話を伺います。東京スピフェス等のイベントにも出展しています。",
      "image": "/thum/cafegemini07.avif",
      "url": "https://cafegemini07.wixsite.com/home/"
    },
	{
      "date": "2026/12/1",
      "name": "「luckyスマイルNico」様にご登録いただきました。",
	  "siteName": "luckyスマイルNico",
      "description": "旭川市を拠点に活動する占い師・山中綾子（Nico）の公式サイトです。タロット、数秘術（ナンバロジー）、西洋占星術、オラクルカードで鑑定しています。「怖くない、笑える占い師」がモットーで、初めての方にも分かりやすくお伝えします。対面（旭川市内）とZoomオンラインに対応。ご予約・お問い合わせは公式LINEからのみ受け付けています。",
      "image": "/thum/luckysmile-nico.com.avif",
      "url": "https://luckysmile-nico.com/"
    },
	{
      "date": "2026/8/9",
      "name": "「ルナ宵町」様にご登録いただきました。",
	  "siteName": "ルナ宵町",
      "description": "ココナラで活動する占い師の口コミを、鑑定動画つきで比較できるようにまとめている情報メディアです。 実際の鑑定動画から話し方や雰囲気を確認できるため、「相性が合わなかった」というミスマッチを減らせます。 復縁・彼の気持ち・音信不通・複雑な恋のご相談先を探している方に向けて、7問の無料診断や相性占いもご用意しています。",
      "image": "/thum/uranai-luna.com.avif",
      "url": "https://uranai-luna.com/"
    },
	{
      "date": "2026/8/6",
      "name": "「THEM 前島気功療法センター」様にご登録いただきました。",
	  "siteName": "THEM 前島気功療法センター",
      "description": "横浜を拠点に、やさしく触れる気功と、頭部への軽いタッチと微細な振動を用いた「脳内トリートメント」を行っています。眠りの浅さ、緊張が抜けない、慢性的な不調などのご相談に、身体と心の両面から丁寧に向き合います。対面施術のほか、遠隔ヒーリング、全国出張、ヒーラー養成講座にも対応。35年以上「気」と身体感覚を探究してきた前島豊が、一人ひとりの状態に合わせて施術します。",
      "image": "/thum/them335.com.avif",
      "url": "https://them335.com/"
    },
	{
      "date": "2026/7/27",
      "name": "「ダンススタジオ ベアーレ」様にご登録いただきました。",
	  "siteName": "ダンススタジオ ベアーレ",
      "description": "神戸市東灘区にある【ダンススタジオ ベアーレ】では、はじめての方、お子様からご高齢の方までダンスを楽しんでいただけます。当スタジオで大好評なのが、「BTS施術（Body Trunk Switch）」です。医療（治療・リハビリ）にも対応できるこのメソッドは、下肢を中心に体全体まで小さな刺激で大きな効果を得ることが特徴です。「接骨院に通っているのに痛みが取れない」「もっと身体を使えるようになりたい」といったお悩みを抱える方から、一般の方、お子様、アスリートまで、年齢性別を問わず多くの方に大好評をいただいております。",
      "image": "/thum/www.dance-bearle.com.avif",
      "url": "https://www.dance-bearle.com/"
    },
	{
      "date": "2026/7/21",
      "name": "「ろぉたすりっぷる」様にご登録いただきました。",
	  "siteName": "ろぉたすりっぷる",
      "description": "意識の覚醒は生まれ変わりよみがえり　うつ　人間関係　恋愛の問題　子育て　仕事　家族の問題　特に悩みは無いけれど調子が悪い方、その他。悩み苦しむことに疲れた方、飽き飽きした方、もう頑張れない方、どうぞお越し下さい。あなたが新しい次元に出会うたび、問題や環境も変化していきます。頑張って行動しない方法で生まれ変わりましょう。本来の自分を発見する旅へ出発です。",
      "image": "/thum/lotusripple.wpx.jp.avif",
      "url": "https://lotusripple.wpx.jp/"
    },
	{
      "date": "2026/7/20",
      "name": "「ミラクルアカデミー」様にご登録いただきました。",
	  "siteName": "ミラクルアカデミー",
      "description": "神戸市板宿にある「ミラクルアカデミー」は、実績あるカウンセラーが運営するサロン兼スクールです。人生相談だけでなく、初心者からプロまで学べる本格的なスピリチュアル講座も開講しており、神戸エリアで信頼できる学びの場を求める方におすすめです。",
      "image": "/thum/www.eonet.ne.jp_~miracles.avif",
      "url": "http://www.eonet.ne.jp/~miracles/"
    },
    {
      "date": "2026/7/14",
      "name": "「西宮 あすか 公式サイト」様が参加しました",
	  "siteName": "西宮 あすか 公式サイト",
      "description": "高次元のエネルギーと繋がる、ライトワーカー・西宮あすか様の公式ポータルサイトです。スピリチュアルセッションや遠隔ヒーリングをはじめ、魂を癒やすオリジナルアートやフィギュアの制作、ライトワーカーのためのサポート情報など、癒やしと創造性に満ちた世界をお届けしています。",
      "image": "/thum/asuka-nishimiya.com.avif",
      "url": "https://asuka-nishimiya.com/"
    },
    {
      "date": "2026/7/14",
      "name": "「ASUKARTE（アスカルテ）」様が参加しました",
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