// src/data/en/listingCriteria/listingCriteria.ts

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
  pageTitle: "Listing Criteria & Notes",
  heading: "Listing Criteria & Notes",
  effectiveDate: "Effective Date: January 1, 2027",
  explaining: "To maintain a safe and reliable website for all visitors, we review each site prior to listing. We will decline to list any website that falls into the following categories:",
  sections: [
    {
      title: "Websites flagged for security risks, or those exhibiting suspicious mechanisms, redirects, or behavior.",
    },
    {
      title: "Websites containing extreme or offensive content, illegal material, scams, or spam that may cause discomfort or harm to visitors.",
    },
    {
      title: "Websites that do not meet our standards, or whose content and operational status cannot be sufficiently verified at the time of review.",
    },
    {
      title: "Websites similar in structure or content to already listed sites, or multiple submissions deemed to be from the same operator or domain (including subdomains and subdirectories).",
    },
    {
      title: "Any other websites deemed inappropriate for listing under our operational policies.",
    }
  ],
  subSections: [
    {
      content: "*As a result of our review, <span class=\"font-bold text-red-900\">we will contact you within two weeks only if your site is approved for listing</span>. Please note that <span class=\"font-bold text-red-900\">we do not send notifications or provide individual reasons for declined applications</span>."
    },
    {
      content: "*The listing order may be changed without prior notice."
    },
    {
      content: "*Even after a site is listed, we may remove it without prior notice if it is found to fall under any of the criteria above, contains broken links, or undergoes major content changes."
    },
    {
      content: "*These listing criteria and notes are subject to change or revision without prior notice."
    },
  ]
};