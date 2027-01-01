export interface NavChildText {
  label: string;
}

export interface NavItemText {
  label: string;
  children?: NavChildText[];
}

export interface SubNavItemText {
  label: string;
}

export interface SiteText {
  langPrefix: string;
  titleJp: string;
  subtitle: string;
  mainKeyword: string;
  description: string;
  contact: {
    tel: string;
    address: string;
  };
  navigation: {
    links: NavItemText[];
  };
  subNavigation: {
    links: SubNavItemText[];
  };  
  copyright: string;
}

export const siteText: SiteText = {
  langPrefix: "",
  titleJp: "スピリチュアルタウン",
  subtitle: "あなたの心に寄り添う、小さなお店が集まる街",
  mainKeyword: "（占い・ヒーリング・カウンセリング・癒しのポータルサイト）",
  description: `
    人間関係の悩みや、日々のメンテナンスに疲れた心の癒やしを求めていませんか？<br class="block sm:hidden">
    「スピリチュアルタウン」は、厳選された占い・ヒーリング・カウンセリングの小さなお店やサロンが集まるポータルサイトです。
  `,
  contact: {
    tel: "0000000000",
    address: "東京都千代田区丸の内1丁目9-1",
  },
  navigation: {
    links: [
      { label: "" },
      { 
        label: "街のマップ", 
        children: [
          { label: "街の案内所" },
          { label: "街について" },
          { label: "掲載サイト一覧" }
        ]
      },
      { 
        label: "オラクルカードを引く", 
        children: [
          { label: "オラクルカード一覧" }
        ]
      },
      { label: "ブログ" },
      {
        label: "お問い合わせ",
        children: [
          { label: "掲載を申し込む" }
        ]
      }
    ]
  },
  subNavigation: {
    links: [
      { label: "プライバシーポリシー" },
      { label: "免責事項" },
      { label: "サイト掲載基準・注意事項" }
    ]
  },
  copyright: "Spiritual Town. All rights reserved."
}; 