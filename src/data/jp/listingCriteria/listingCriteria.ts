// src/data/jp/privacyPolicy/privacyPolicy.ts

export interface ListingSection {
  title?: string;
  content?: string;
}

export interface ListingData {
  pageTitle: string;
  heading: string;
  explaining: string;
  sections: ListingSection[];
  subSections: ListingSection[];
  effectiveDate: string;
}





export const listingCriteriaData: ListingData = {
  pageTitle: "サイト掲載基準・注意事項",
  heading: "サイト掲載基準・注意事項",
  effectiveDate: "制定日：2027年1月1日",
  explaining: "安心してご利用いただけるサイトを維持するため、掲載に際しては事前確認を行います。以下に該当すると判断した場合は、掲載を見送らせていただきます。",
  sections: [
    {
      title: "セキュリティ上の危険判定が出ているサイト、またはリダイレクト等の不審な仕組み・誘導・挙動があるサイト",
    },
    {
      title: "過激・公序良俗に反する表現、違法性、詐欺・迷惑行為など閲覧者に不快感や不利益を与えるおそれがあるサイト",
    },
    {
      title: "当サイトの基準にそぐわないサイト、または確認時点で内容・運営実態が十分に確認できないサイト",
    },
    {
      title: "既存掲載サイトと構成・内容等が類似するサイト、または同一運営者様・同一ドメイン（サブドメイン・サブフォルダ含む）からの複数申し込みとみなされるサイト",
    },
    {
      title: "その他、当サイトの運営方針上掲載不適切と判断したサイト",
    }
  ],
  subSections: [
	{
	  content: "※事前確認の結果、<span class=\"font-bold text-red-900\">掲載が決定した場合のみ、お申し込みから2週間以内にご連絡</span>いたします。なお、<span class=\"font-bold text-red-900\">見送りとなった場合のご連絡および個別理由のご案内は行っておりません</span>ので、あらかじめご了承ください。"
	},
		{
	  content: "※掲載順序は予告・事前通知等せず変更させていただく場合がございます。"
	},
		{
	  content: "※掲載後であっても、上記の基準に該当すると判明した場合やリンク切れ・大幅な内容変更等の際は、予告・事前通知等せず掲載を取り下げさせていただく場合がございます。"
	},
		{
	  content: "※本掲載基準および注意事項は、予告なく変更・改定する場合がございます。"
	},
  ]
};