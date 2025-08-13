export type Hreflang = {
  lang: string;
  url: string;
};

export interface HeadSetting {
  title: string;
  description: string;
  image: string;
  url: string;
  lang: string;
  hreflang: Hreflang[];
  structuredData: string[] | null;
}

export const headSetting = {
  title: "Wen Hua Lee's Website!",
  description: "",
  image: "/og-image.png",
  url: "https://example.com",
  lang: "zh-Hant",
  hreflang: [],
  structuredData: null,
} as HeadSetting;
