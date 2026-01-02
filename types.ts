export interface MarketData {
  symbol: string;
  name: string;
  price: string;
  change: string;
  positive: boolean;
}

export interface SectionContent {
  id: string;
  title: string;
  content: (
    | string 
    | { type: 'chart'; dataKey: string } 
    | { type: 'anchor'; text: string; link: string } 
    | { type: 'widget'; widgetType: 'btc-chart' | 'heatmap' | 'converter' | 'ticker-list' }
  )[];
}

export enum FutureCategory {
  REAL_TIME_ANALYSIS = "Análisis de Mercado en Tiempo Real",
  TRADING_STRATEGIES = "Estrategias de Trading Comprobadas",
  CRYPTO_GUIDES = "Guías de Criptomonedas y Blockchain",
  BROKER_REVIEWS = "Reviews de Brokers y Plataformas",
  FINANCIAL_EDUCATION = "Educación Financiera desde Cero",
  TOOLS_SOFTWARE = "Herramientas y Software Trading",
  COMMUNITY_MENTORSHIP = "Comunidad y Mentoría"
}

export interface ArticleData {
  id: string;
  categoryId: string;
  title: string;
  seoTitle: string; // <title> tag
  metaDescription: string; // <meta name="description">
  keywords: string[];
  heroImageUrl: string; // Main article image
  imageAlt: string; // Alt text for SEO
  publishDate: string;
  author: string;
  content: (
    | string 
    | { type: 'h2'; text: string } 
    | { type: 'h3'; text: string } 
    | { type: 'list'; items: string[] } 
    | { type: 'cta'; text: string; url: string; subtext?: string }
    | { type: 'internal-link'; text: string; articleId: string } // Link to another internal post
    | { type: 'external-link'; text: string; url: string; source: string } // Link to authority site
  )[];
  relatedArticles?: string[]; 
}

export interface CategoryDetailData {
  id: string; 
  title: string;
  seoTitle: string;
  metaDescription: string;
  heroImageUrl: string; // Category specific hero image
  subtitle: string;
  heroImageGradient: string;
  content: (string | { type: 'anchor'; text: string; link: string })[];
  features: string[];
  articles?: { id: string; title: string; excerpt: string; imageUrl: string }[]; 
}

export interface ChartDataPoint {
  month: string;
  value: number;
}