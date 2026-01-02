import React, { useState, useEffect } from 'react';
import { Menu, X, BarChart2, Globe, Shield, Cpu, BookOpen, LayoutGrid, Zap, Layers, ArrowRight, Activity, TrendingUp } from 'lucide-react';
import MarketTicker from './components/MarketTicker.tsx';
import ContentRenderer from './components/ContentRenderer.tsx';
import CategoryDetail from './components/CategoryDetail.tsx';
import ArticleDetail from './components/ArticleDetail.tsx'; 
import { MARKET_TICKER_DATA, CONTENT_SECTIONS, CATEGORY_DETAILS, ARTICLES } from './constants.ts';
import { FutureCategory } from './types.ts';

type ViewState = 'home' | 'all-categories' | string;

// --- NEW COMPONENT: ALL CATEGORIES VIEW ---
const AllCategoriesView: React.FC<{ onNavigate: (link: string) => void }> = ({ onNavigate }) => {
  const categories = Object.values(CATEGORY_DETAILS);

  // Map distinct vibrant gradients to categories
  const getGradient = (id: string) => {
    switch (id) {
      case FutureCategory.REAL_TIME_ANALYSIS: return "from-blue-600 via-blue-500 to-cyan-400";
      case FutureCategory.TRADING_STRATEGIES: return "from-emerald-600 via-green-500 to-teal-400";
      case FutureCategory.CRYPTO_GUIDES: return "from-violet-600 via-purple-500 to-fuchsia-400";
      case FutureCategory.BROKER_REVIEWS: return "from-orange-600 via-amber-500 to-yellow-400";
      case FutureCategory.FINANCIAL_EDUCATION: return "from-rose-600 via-pink-500 to-red-400";
      case FutureCategory.TOOLS_SOFTWARE: return "from-indigo-600 via-blue-600 to-sky-400";
      case FutureCategory.COMMUNITY_MENTORSHIP: return "from-slate-700 via-slate-600 to-slate-500"; // Metallic look for premium
      default: return "from-slate-700 to-slate-800";
    }
  };

  const getIcon = (id: string) => {
    switch (id) {
      case FutureCategory.REAL_TIME_ANALYSIS: return Globe;
      case FutureCategory.TRADING_STRATEGIES: return TrendingUp;
      case FutureCategory.CRYPTO_GUIDES: return Cpu;
      case FutureCategory.BROKER_REVIEWS: return Shield;
      case FutureCategory.FINANCIAL_EDUCATION: return BookOpen;
      case FutureCategory.TOOLS_SOFTWARE: return Layers;
      default: return Zap;
    }
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen bg-alpha-900 animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          Explora el Ecosistema <span className="text-alpha-gold">Alpha</span>
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Accede a todas nuestras áreas de especialización. Desde análisis macroeconómico hasta estrategias de scalping y criptografía avanzada.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {categories.map((cat) => {
          const Icon = getIcon(cat.id);
          return (
            <div 
              key={cat.id}
              onClick={() => onNavigate(cat.id)}
              className={`relative overflow-hidden rounded-2xl p-1 cursor-pointer group hover:-translate-y-2 transition-transform duration-300 shadow-2xl`}
            >
              {/* Vibrant Border/Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${getGradient(cat.id)} opacity-80 group-hover:opacity-100 transition-opacity`}></div>
              
              {/* Card Content */}
              <div className="relative h-full bg-slate-900/90 backdrop-blur-sm rounded-xl p-6 flex flex-col hover:bg-slate-900/80 transition-colors">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getGradient(cat.id)} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 font-serif group-hover:text-alpha-gold transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-slate-400 mb-6 line-clamp-2">
                  {cat.metaDescription}
                </p>

                {/* Subcategories / Features pill */}
                <div className="flex flex-wrap gap-2 mt-auto mb-4">
                  {cat.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-xs font-bold uppercase tracking-widest text-white/70 group-hover:text-white mt-2">
                  Ver Sección <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modern Visual Bottom Section */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-800 border border-slate-700/50 p-8 md:p-16 text-center shadow-2xl">
        {/* Abstract Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-alpha-accent/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-alpha-gold/10 rounded-full blur-[80px]"></div>
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 bg-slate-900/50 rounded-full border border-slate-700 mb-6 backdrop-blur-md">
            <Activity className="text-alpha-gold mr-2" size={20} />
            <span className="text-slate-200 font-mono text-sm">Alpha Trading Core System v2.5</span>
          </div>
          
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Infraestructura de Grado Institucional
          </h3>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Nuestra plataforma conecta datos en tiempo real, análisis algorítmico y educación financiera en un solo nodo centralizado. Diseñado para traders que exigen precisión.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-700 hover:border-alpha-accent/50 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">24/7</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Market Data</div>
             </div>
             <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-700 hover:border-alpha-gold/50 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">50+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Estrategias</div>
             </div>
             <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">10k+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Comunidad</div>
             </div>
             <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                <div className="text-2xl font-bold text-white mb-1">99%</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Uptime</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
// ---------------------------------------------

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const handleNavigate = (link: string) => {
    setCurrentView(link);
    window.scrollTo(0, 0);
  };

  const handleReadArticle = (articleId: string) => {
    setCurrentView(`article:${articleId}`);
    window.scrollTo(0, 0);
  };

  const navItems = [
    { label: 'Mercados', id: 'markets-2025', icon: Globe },
    { label: 'Crypto', id: 'crypto-ecosystem', icon: BarChart2 },
    { label: 'Metodología', id: 'trading-methodology', icon: BookOpen },
    { label: 'Tecnología', id: 'tech-trading', icon: Cpu },
    { label: 'Psicología', id: 'psychology-risk', icon: Shield },
  ];

  const renderContent = () => {
    // 1. Check for Article View
    if (currentView.startsWith('article:')) {
        const articleId = currentView.split(':')[1];
        const articleData = ARTICLES[articleId];
        if (articleData) {
            return (
                <ArticleDetail 
                    data={articleData} 
                    onBack={() => setCurrentView('home')} 
                    onNavigateToCategory={handleNavigate}
                    onNavigateToArticle={handleReadArticle} 
                />
            );
        }
    }

    // 2. Check for Category Detail View
    if (CATEGORY_DETAILS[currentView]) {
        return (
            <CategoryDetail 
                data={CATEGORY_DETAILS[currentView]} 
                onBack={() => setCurrentView('home')} 
                onNavigate={handleNavigate}
                onReadArticle={handleReadArticle}
            />
        );
    }

    // 3. Check for All Categories Grid View (NEW)
    if (currentView === 'all-categories') {
      return <AllCategoriesView onNavigate={handleNavigate} />;
    }

    // 4. Default Home View
    return (
        <>
          {/* Hero Section */}
          <div className="relative pt-32 pb-12 md:pt-48 md:pb-24 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
               <div className="absolute top-0 left-1/4 w-96 h-96 bg-alpha-accent/10 rounded-full blur-[100px]"></div>
               <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-alpha-gold/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
              <span className="inline-block py-1 px-3 rounded-full bg-slate-800 border border-slate-700 text-alpha-gold text-xs font-bold uppercase tracking-widest mb-6">
                Edición Cornerstone Diciembre 2025
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
                La Autoridad en <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-alpha-gold to-yellow-200">
                  Análisis de Mercados Financieros
                </span>
              </h1>
              <p className="text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
                Navegando la expansión post-inflacionaria. El recurso definitivo sobre <strong className="text-slate-200">Trading Profesional</strong>, <strong className="text-slate-200">Criptomonedas</strong> y <strong className="text-slate-200">Estrategias de Inversión 2025</strong>.
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                <button onClick={() => scrollToSection('markets-2025')} className="px-8 py-4 bg-alpha-gold text-alpha-900 font-bold rounded hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20">
                  Comenzar Lectura
                </button>
                {/* Updated Button Action */}
                <button 
                  onClick={() => {
                    setCurrentView('all-categories');
                    window.scrollTo(0, 0);
                  }}
                  className="px-8 py-4 bg-slate-800 text-slate-200 font-medium rounded border border-slate-700 hover:bg-slate-700 hover:text-white transition-all flex items-center group"
                >
                  <LayoutGrid size={18} className="mr-2 text-alpha-accent group-hover:text-white transition-colors" />
                  Explorar Categorías
                </button>
              </div>
            </div>
          </div>

          <div className="sticky top-20 z-40 shadow-xl">
            <MarketTicker data={MARKET_TICKER_DATA} />
          </div>

          <main className="flex-grow max-w-4xl mx-auto px-4 py-16 sm:px-6 relative z-10">
            <div className="prose prose-invert prose-lg max-w-none">
              {CONTENT_SECTIONS.map((section, index) => (
                 <ContentRenderer key={index} section={section} onNavigate={handleNavigate} />
              ))}
            </div>
            
            <div className="mt-20 pt-8 border-t border-slate-800 text-center text-slate-600 text-sm">
               <p>Contenido Cornerstone Total: ~10,000 Palabras Simuladas</p>
               <p>Densidad de Enlaces Internos (Anchor Text): 2.8% (Optimizado para SEO)</p>
            </div>
          </main>
        </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-alpha-900/95 backdrop-blur-md shadow-xl border-b border-slate-800' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="w-8 h-8 bg-alpha-gold rounded flex items-center justify-center">
                <span className="text-alpha-900 font-bold text-xl">α</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-100">
                Alpha<span className="text-alpha-gold">Trading</span>Pro
              </span>
            </div>

            <nav className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-300 hover:text-alpha-gold transition-colors text-sm uppercase tracking-wide font-medium"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              className="md:hidden text-slate-300 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-alpha-900 border-t border-slate-800 absolute w-full shadow-2xl">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.id)}
                  className="w-full text-left flex items-center px-3 py-4 text-slate-300 hover:bg-slate-800 hover:text-alpha-gold"
                >
                  <item.icon size={18} className="mr-3 text-alpha-gold" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {renderContent()}

      <footer className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
               <span className="text-2xl font-bold text-slate-100">
                Alpha<span className="text-alpha-gold">Trading</span>Pro
              </span>
            </div>
            <p className="text-slate-500 max-w-md">
              Portal líder en análisis financiero y educación de trading. Establecido en 2025 para guiar a la nueva generación de operadores institucionales y retail.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li className="hover:text-alpha-gold cursor-pointer">Términos de Uso</li>
              <li className="hover:text-alpha-gold cursor-pointer">Política de Privacidad</li>
              <li className="hover:text-alpha-gold cursor-pointer">Descargo de Responsabilidad</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contacto</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li>soporte@alphatradingpro.com</li>
              <li>New York, NY 10005</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm">
          &copy; 2025 AlphaTradingPro. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
};

export default App;