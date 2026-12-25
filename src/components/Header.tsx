import React, { useState } from 'react';
import {
  Calendar,
  Home,
  Menu,
  Search,
  X,
  Code2,
  Newspaper,
  BookOpen,
} from 'lucide-react';
import { MAIN_NAV_CATEGORIES, PORTAL_DATE } from '../data/articleData';
import { PortalLogo } from './PortalLogo';

interface HeaderProps {
  activeView: 'article' | 'home';
  activeCategory: string;
  onNavigateView: (view: 'article' | 'home', categoryId?: string) => void;
  onOpenDrawer: () => void;
  onOpenSourceModal: () => void;
  onSearchSubmit: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  activeCategory,
  onNavigateView,
  onOpenDrawer,
  onOpenSourceModal,
  onSearchSubmit,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(query.trim());
    setSearchOpen(false);
  };

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40">
      {/* Top date strip matching source code header .top */}
      <div className="bg-[#0F3A78] text-white/95 text-xs">
        <div className="max-w-[1140px] mx-auto px-4 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#F3B433]" aria-hidden="true" />
            <span>{PORTAL_DATE}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateView('article')}
              className={`inline-flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'article'
                  ? 'text-[#F3B433] font-semibold'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>الخبر الكامل</span>
            </button>
            <span className="text-white/30" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'home')}
              className={`inline-flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'home'
                  ? 'text-[#F3B433] font-semibold'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
              <span>الصفحة الرئيسية</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Masthead row matching desktop header .md */}
      <div className="hidden md:block bg-white">
        <div className="max-w-[1140px] mx-auto px-4 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigateView('home', 'home')}
            className="text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1650A3] rounded-md cursor-pointer"
            aria-label="الانتقال إلى الصفحة الرئيسية لبوابة الشورى"
          >
            <PortalLogo />
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('article')}
            className="flex-1 max-w-[660px] flex items-center justify-between gap-4 px-5 py-2.5 rounded-md bg-[#F6F8FB] border border-slate-200 hover:border-[#1650A3]/40 transition-colors text-right cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#1650A3] mb-0.5">
                ملف خاص · أدب وروايات
              </div>
              <div className="text-sm font-semibold text-slate-900 truncate">
                سجاد حسن شمير الغياض وتصوره الروائي «الجريمة رقم صفر» (Crime Zero)
              </div>
            </div>
            <span className="text-xs font-semibold text-[#1650A3] whitespace-nowrap shrink-0">
              اقرأ الملف
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSourceModal}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F3A78] bg-[#F3B433] hover:bg-[#e5a624] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>كود HTML</span>
          </button>
        </div>
      </div>

      {/* Royal blue nav bar matching source code .nav-cont */}
      <div className="bg-[#1650A3] text-white">
        <div className="max-w-[1140px] mx-auto px-4 h-12 flex items-center justify-between gap-4">
          {/* Mobile left/right controls */}
          <div className="flex md:hidden items-center justify-between w-full gap-2">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="فتح القائمة الجانبية"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'home')}
              className="cursor-pointer"
              aria-label="الشورى"
            >
              <PortalLogo inverted compact />
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onOpenSourceModal}
                className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="عرض كود HTML المرفق"
              >
                <Code2 className="w-5 h-5 text-[#F3B433]" />
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="البحث"
              >
                {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop nav items */}
          <nav
            className="hidden md:flex items-center h-full overflow-x-auto"
            aria-label="أقسام بوابة الشورى"
          >
            {MAIN_NAV_CATEGORIES.map((cat) => {
              const isActive =
                activeView === 'home'
                  ? activeCategory === cat.id
                  : cat.id === '122' && activeCategory === '122';
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onNavigateView('home', cat.id)}
                  className={`h-full px-3.5 inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F3B433] text-[#111827] font-semibold'
                      : 'text-white hover:bg-[#F3B433] hover:text-[#111827]'
                  }`}
                >
                  {cat.id === 'home' ? (
                    <>
                      <Home className="w-4 h-4" aria-hidden="true" />
                      <span className="sr-only">{cat.label}</span>
                    </>
                  ) : (
                    cat.label
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop utility buttons */}
          <div className="hidden md:flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="القائمة الكاملة"
              title="القائمة الكاملة"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="البحث"
              title="البحث"
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Inline Search panel matching source code #searchInline */}
      {searchOpen && (
        <div className="bg-[#EEF4FC] border-t border-slate-200">
          <form
            onSubmit={handleSubmit}
            className="max-w-[1140px] mx-auto px-4 py-3 flex items-center gap-2"
          >
            <label htmlFor="portal-search" className="sr-only">
              البحث في الأخبار
            </label>
            <input
              id="portal-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب كلمة البحث هنا (مثال: الجريمة رقم صفر، سجاد الغياض)..."
              autoFocus
              className="flex-1 h-10 px-4 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1650A3]"
            />
            <button
              type="submit"
              className="h-10 px-5 bg-[#1650A3] hover:bg-[#0F3A78] text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              بحث
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="h-10 px-3 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm rounded-md transition-colors cursor-pointer"
              aria-label="إغلاق البحث"
            >
              إلغاء
            </button>
          </form>
        </div>
      )}
    </header>
  );
};
