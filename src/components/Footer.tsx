import React from 'react';
import { DRAWER_NAV_CATEGORIES } from '../data/articleData';
import { PortalLogo } from './PortalLogo';

interface FooterProps {
  onNavigateView: (view: 'article' | 'home', categoryId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateView }) => {
  return (
    <footer className="bg-[#0F3A78] text-white mt-14 border-t-4 border-[#F3B433]">
      <div className="max-w-[1140px] mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <button
            type="button"
            onClick={() => onNavigateView('home', 'home')}
            className="cursor-pointer text-right"
          >
            <PortalLogo inverted />
          </button>
          <p className="text-xs leading-relaxed text-white/80 max-w-md">
            بوابة الشورى الإخبارية — تغطية متكاملة للأخبار والتقارير والملفات الثقافية والأدبية
            والتحقيقات والرياضة والفن والاقتصاد.
          </p>
        </div>

        <nav className="py-6 border-b border-white/15" aria-label="روابط الأقسام">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/85">
            {DRAWER_NAV_CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', cat.id)}
                  className="hover:text-[#F3B433] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigateView('article')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              ملف «الجريمة رقم صفر»
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'home')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              الصفحة الرئيسية
            </button>
          </div>
          <div>© 2026 alshouranews.com — معاينة تحريرية</div>
        </div>
      </div>
    </footer>
  );
};
