import React from 'react';
import { X, Code2, BookOpen } from 'lucide-react';
import { DRAWER_NAV_CATEGORIES } from '../data/articleData';
import { PortalLogo } from './PortalLogo';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigateView: (view: 'article' | 'home', categoryId?: string) => void;
  onOpenSourceModal: () => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  open,
  onClose,
  onNavigateView,
  onOpenSourceModal,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-label="قائمة أقسام بوابة الشورى"
    >
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside className="relative w-[300px] max-w-[85vw] bg-white h-full shadow-2xl flex flex-col overflow-hidden">
        <div className="bg-[#1650A3] px-4 py-4 flex items-center justify-between">
          <PortalLogo inverted compact />
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-md text-white hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="إغلاق القائمة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 border-b border-slate-200 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => {
              onNavigateView('article');
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#EEF4FC] hover:bg-[#dfeafa] text-[#1650A3] text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>قراءة خبر «الجريمة رقم صفر»</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSourceModal();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#F3B433] hover:bg-[#e5a624] text-[#111827] text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>معاينة ونسخ كود HTML</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2" aria-label="أقسام الموقع">
          <ul>
            {DRAWER_NAV_CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateView('home', cat.id);
                    onClose();
                  }}
                  className="w-full text-right px-5 py-3 text-sm font-medium text-slate-800 hover:bg-[#F5F7FA] hover:text-[#1650A3] border-b border-slate-100 transition-colors cursor-pointer"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
};
