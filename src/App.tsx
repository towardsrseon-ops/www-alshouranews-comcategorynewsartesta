import { useState } from 'react';
import { Header } from './components/Header';
import { SideDrawer } from './components/SideDrawer';
import { SourceCodeModal } from './components/SourceCodeModal';
import { ArticleView } from './components/ArticleView';
import { HomeView } from './components/HomeView';
import { Footer } from './components/Footer';

export default function App() {
  const [activeView, setActiveView] = useState<'article' | 'home'>('article');
  const [activeCategory, setActiveCategory] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sourceModalOpen, setSourceModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleNavigateView = (view: 'article' | 'home', categoryId?: string) => {
    setActiveView(view);
    if (categoryId) {
      setActiveCategory(categoryId);
    }
    if (view === 'article') {
      setSearchQuery('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    if (query) {
      setActiveView('home');
      setActiveCategory('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#111827]">
      <Header
        activeView={activeView}
        activeCategory={activeCategory}
        onNavigateView={handleNavigateView}
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenSourceModal={() => setSourceModalOpen(true)}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="flex-1">
        {activeView === 'article' ? (
          <ArticleView
            onGoHome={(catId) => handleNavigateView('home', catId ?? 'home')}
            onOpenSourceModal={() => setSourceModalOpen(true)}
            onNotify={showToast}
          />
        ) : (
          <HomeView
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onClearCategory={() => setActiveCategory('home')}
            onOpenArticle={() => handleNavigateView('article')}
          />
        )}
      </main>

      <Footer onNavigateView={handleNavigateView} />

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigateView={handleNavigateView}
        onOpenSourceModal={() => setSourceModalOpen(true)}
      />

      <SourceCodeModal
        open={sourceModalOpen}
        onClose={() => setSourceModalOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-md bg-[#0F3A78] text-white text-xs font-semibold shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
