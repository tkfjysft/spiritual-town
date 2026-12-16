// src/data/jp/townCategoryInfo.ts

export interface SubCategory {
  title: string;
  icon: string;
  items: string[];
}

export interface TownCategory {
  id: string;
  name: string;
  TranslationOfWelcome: string;
  linkName: string;
  icon: string;
  categoriesRead: string;
  description: string;
  detailDescription: string;
  subCategories: SubCategory[];
}

export interface TownCategoryInfoData {
  title: string;
  subTitle: string;
  categories: TownCategory[];
}

const A_ID = "fortune";
const B_ID = "healing";
const C_ID = "shop";
const D_ID = "counseling";
const E_ID = "meditation";

const A_NAME = "占い番地";
const B_NAME = "ヒーリング番地";
const C_NAME = "ショップ番地";
const D_NAME = "カウンセリング番地";
const E_NAME = "瞑想番地";

export const townCategoryInfo: TownCategoryInfoData = {
  "title": "街の案内所<br class=\"block sm:hidden\" />（スピリチュアル・<br class=\"block sm:hidden\" />癒やしのカテゴリ一覧）",
  "subTitle": "占い、ヒーリング、ショップ、カウンセリング、瞑想など、あなたの目的にぴったりのジャンルやお店をここから見つけてみましょう。",
  "categories": [
    {
      "id": A_ID,
      "name": A_NAME,
      "TranslationOfWelcome": `${A_NAME}へようこそ`,	  
      "linkName": `${A_NAME}を散策する`,
      "icon": "🔮",
      "categoriesRead": "おすすめのオンライン占い・無料占いサイト一覧",
      "description": "恋愛占い・タロット・占術など、運命の糸を解き明かし、進むべき未来を優しく照らす館が集まるエリアです。",
      "detailDescription": "星やカードなど、さまざまな占術から今のあなたへのメッセージをお届けします。タロット、占星術、手相などで未来や運命を優しく読み解く館が集まるエリアです。",
      "subCategories": [
        {
          "title": "命術（生年月日などで占う）",
          "icon": "⭐",
          "items": ["西洋占星術（星占い）", "四柱推命", "九星気学", "数秘術", "動物占い", "紫微斗数", "インド占星術", "マヤ暦占い", "算命学", "宿曜占星術"]
        },
        {
          "title": "相術（姿・形・配置で占う）",
          "icon": "🏡",
          "items": ["手相", "風水", "姓名判断", "人相（顔相）", "家相", "ほくろ占い", "夢占い"]
        },
        {
          "title": "卜術（偶然の結果で占う）",
          "icon": "🎲",
          "items": ["タロットカード", "おみくじ", "オラクルカード", "易術（易学・周易）", "ルーン占い", "ダイス占い（サイコロ占い）", "ペンデュラム（ダウジング）", "ジオマンシー（土占い）"]
        },
        {
          "title": "スピリチュアル・その他",
          "icon": "✨",
          "items": ["霊感・霊視", "オーラ鑑定", "チャネリング"]
        }
      ]
    },
    {
      "id": B_ID,
      "name": B_NAME,
      "TranslationOfWelcome": `${B_NAME}へようこそ`,	  
      "linkName": `${B_NAME}を散策する`,
      "icon": "🌿",
      "categoriesRead": "ヒーリングサロン、癒やし、リラクゼーション等",
      "description": "BTS（ボディトランクスイッチ）・ヒーリングサロン・オーラ診断・心身の調和など、日々の疲れを解きほぐし、心を整えるセラピーが満載です。",
      "detailDescription": "心と体を優しく癒やし、エネルギーを整えるスポットです。ヒーリングサロンやオーラ診断など、日々の疲れを解きほぐす癒やしのセラピーが集まっています。",
      "subCategories": [
        {
          "title": "癒し系一覧",
          "icon": "🍃",
          "items": ["レイキヒーラー / レイキマスター", "アクセスバーズ・プラクティショナー", "クリスタルヒーラー", "音響セラピスト / サウンドヒーラー/クリスタルボウル奏者", "スピリチュアルアロマセラピスト", "ボディライトワーカー / ボディヒーラー", "アーユルヴェーダセラピスト", "タイ古式マッサージセラピスト", "気功師 / 氣功整体師", "経絡エネルギーセラピスト", "チャクラセラピスト / チャクラヒーラー", "シータヒーリング・プラクティショナー", "ハンズ・オブ・ライトヒーラー", "ロミロミセラピスト", "スピリチュアルボディカウンセラー", "エネルギー整体師"]
        }
      ]
    },
    {
      "id": C_ID,
      "name": C_NAME,
      "TranslationOfWelcome": `${C_NAME}へようこそ`,	  
      "linkName": `${C_NAME}を散策する`,
      "icon": "🛍️",
      "categoriesRead": "パワーストーン通販、オラクルカード取扱店、スピリチュアルグッズ等",
      "description": "パワーストーンやオラクルカード、香りのアイテムなど、日常を彩る特別なスピリチュアルグッズや通販ショップを集めました。",
      "detailDescription": "パワーストーンやオラクルカード、香りのアイテムなど、日常を彩る開運グッズやお気に入りのお守りに出会えるお店が集まるショップエリアです。",
      "subCategories": [
        {
          "title": "ショップ系一覧",
          "icon": "💎",
          "items": ["パワーストーン / 天然石ショップ", "スピリチュアルグッズ・オカルトショップ", "タロット・オラクルカード専門店", "アロマ・ヒーリングハーブショップ", "メディカルハーブ / レメディショップ（バッチフラワーレメディなど）", "インセンス（お香）・セージ専門店", "クリスタルボウル / シンギングボウル専門店", "魔法具 / 魔術用品店（ウィッカ・マジカルショップ）", "ヒーリングミュージック / 音響ツール専門店", "オーラソーマ・カラーセラピー用品店", "開運グッズ・風水用品店", "スピリチュアルジュエリー / 波動アクセサリーショップ"]
        }
      ]
    },
    {
      "id": D_ID,
      "name": D_NAME,
      "TranslationOfWelcome": `${D_NAME}へようこそ`,	  
      "linkName": `${D_NAME}を散策する`,
      "icon": "☕",
      "categoriesRead": "カウンセリング、心の悩み・相談、スピリチュアルカウンセラー等",
      "description": "一人で抱えきれない悩みに寄り添い、心の声を丁寧に聴いてくれる専門家たちが待っています。",
      "detailDescription": "誰にも言えないお悩みを優しく受け止め、整理する場所です。一人で抱えきれない不安や心の声にそっと寄り添い、優しく導いてくれる専門家たちが待っています。",
      "subCategories": [
        {
          "title": "カウンセリング系一覧",
          "icon": "💬",
          "items": ["ヒプノセラピスト（催眠療法士）", "前世療法士 / パストライフセラピスト", "インナーチャイルドセラピスト", "チャネラー / チャネリングカウンセラー", "スピリチュアルカウンセラー", "ソウルナビゲーター", "アカシックレコードリーダー", "エンジェルセラピスト", "過去世リーディングセラピスト", "潜在意識書き換えセラピスト", "オーラカウンセラー / カラーセラピスト", "波動カウンセラー"]
        }
      ]
    },
    {
      "id": E_ID,
      "name": E_NAME,
      "TranslationOfWelcome": `${E_NAME}へようこそ`,	  
      "linkName": `${E_NAME}を散策する`,
      "icon": "🧘",
      "categoriesRead": "マインドフルネス、瞑想ワークショップ、瞑想の方法・やり方等",
      "description": "マインドフルネスや瞑想ワークショップなど、内なる静けさと繋がるためのヒントが集まる場所です。",
      "detailDescription": "静寂の中で内観し、本来の自分を取り戻すための場所です。マインドフルネスや瞑想の講座やセッションなど、内なる静けさと繋がるヒントが集まっています。",
      "subCategories": [
        {
          "title": "瞑想系一覧",
          "icon": "🌙",
          "items": ["ヨガインストラクター（ハタヨガ、クンダリーニヨガなど）", "瞑想ガイド / メディテーションコーチ", "マインドフルネス講師", "呼吸法トレーナー / ブレスワークガイド", "舞踊セラピスト", "ボイスヒーラー / ボイスワーク・インストラクター", "太極拳・気功指導員", "氣道インストラクター", "スピリチュアル・ウォーキング（瞑想歩行）ガイド", "ソウルダンス・インストラクター"]
        }
      ]
    }
  ]
};