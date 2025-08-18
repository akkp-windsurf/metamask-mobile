export interface BrowserTab {
  url: string;
  id: string;
  linkType?: string;
}

export interface BrowserHistoryItem {
  url: string;
  name: string;
}

export interface FaviconItem {
  origin: string;
  url: string;
}

export interface BrowserState {
  history: BrowserHistoryItem[];
  whitelist: string[];
  tabs: BrowserTab[];
  favicons: FaviconItem[];
  activeTab: string | null;
  visitedDappsByHostname: Record<string, boolean>;
}
