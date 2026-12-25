import React, { useMemo, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  generateFullArticleSnippet,
  generateTopStorySlideSnippet,
} from '../data/articleData';

interface SourceCodeModalProps {
  open: boolean;
  onClose: () => void;
}

export const SourceCodeModal: React.FC<SourceCodeModalProps> = ({
  open,
  onClose,
}) => {
  const [tab, setTab] = useState<'article' | 'slide'>('article');
  const [copied, setCopied] = useState(false);

  const fullArticleCode = useMemo(() => generateFullArticleSnippet(), []);
  const slideCode = useMemo(() => generateTopStorySlideSnippet(), []);

  if (!open) return null;

  const activeCode = tab === 'article' ? fullArticleCode : slideCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = activeCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="كود HTML المرفق للخبر"
    >
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-4xl max-h-[86vh] bg-white rounded-lg shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              كود HTML المرفق للخبر داخل السورس كود
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              جاهز للنسخ والإدراج مباشرة ضمن قالب بوابة الشورى الإخبارية
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label="إغلاق نافذة الكود"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#F6F8FB] border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-md">
            <button
              type="button"
              onClick={() => {
                setTab('article');
                setCopied(false);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'article'
                  ? 'bg-white text-[#1650A3] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              صفحة الخبر الكاملة + JSON-LD
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('slide');
                setCopied(false);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'slide'
                  ? 'bg-white text-[#1650A3] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              شريحة السلايدر (.swiper-topstory)
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1650A3] hover:bg-[#0F3A78] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#F3B433]" aria-hidden="true" />
                <span>تم النسخ بنجاح</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>نسخ الكود</span>
              </>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-[#0F172A] p-4" dir="ltr">
          <pre className="text-[12px] leading-relaxed text-slate-100 font-mono whitespace-pre-wrap break-words">
            <code>{activeCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
