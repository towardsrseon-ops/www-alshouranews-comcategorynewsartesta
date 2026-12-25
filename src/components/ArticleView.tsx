import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  Clock,
  Calendar,
  Share2,
  Printer,
  Code2,
  Minus,
  Plus,
  Newspaper,
  BookOpen,
} from 'lucide-react';
import {
  ARTICLE_INTRO,
  ARTICLE_SECTIONS,
  AUTHOR_PHOTO_URL,
  FEATURED_ARTICLE_META,
  MOST_READ_STORIES,
  OPENING_SCENE_LINES,
  PROPOSED_CHAPTERS,
  WRITER_PROFILE,
} from '../data/articleData';

interface ArticleViewProps {
  onGoHome: (categoryId?: string) => void;
  onOpenSourceModal: () => void;
  onNotify: (message: string) => void;
}

export const ArticleView: React.FC<ArticleViewProps> = ({
  onGoHome,
  onOpenSourceModal,
  onNotify,
}) => {
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [progress, setProgress] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      const next = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
      setProgress(next);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bodySizeClass =
    fontScale === 'sm'
      ? 'text-[15px] leading-[1.9]'
      : fontScale === 'lg'
        ? 'text-[19px] leading-[2]'
        : 'text-[17px] leading-[1.95]';

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onNotify('تم نسخ رابط الخبر إلى الحافظة');
    } catch {
      onNotify('تعذّر نسخ الرابط تلقائيًا');
    }
  };

  return (
    <div className="relative">
      {/* Subtle reading progress bar */}
      <div
        className="fixed top-0 right-0 left-0 h-[3px] bg-transparent z-50 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#F3B433] transition-[width] duration-150"
          style={{ width: `${progress}%`, marginRight: 0, marginLeft: 'auto' }}
        />
      </div>

      <div className="max-w-[1140px] mx-auto px-4 pt-6 pb-4">
        {/* Breadcrumb */}
        <nav
          className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-5"
          aria-label="مسار الصفحة"
        >
          <button
            type="button"
            onClick={() => onGoHome('home')}
            className="hover:text-[#1650A3] transition-colors cursor-pointer"
          >
            الرئيسية
          </button>
          <ChevronLeft className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onGoHome('122')}
            className="hover:text-[#1650A3] transition-colors cursor-pointer"
          >
            {FEATURED_ARTICLE_META.category}
          </button>
          <ChevronLeft className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-[#1650A3] font-medium">
            {FEATURED_ARTICLE_META.subCategory}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Article Column */}
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-lg overflow-hidden">
            {/* Article Header */}
            <header className="px-5 sm:px-8 pt-6 sm:pt-8 pb-6 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-3">
                <span className="font-semibold text-[#1650A3]">
                  {FEATURED_ARTICLE_META.category}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{FEATURED_ARTICLE_META.subCategory}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>ملف أدبي</span>
              </div>

              <h1 className="text-2xl sm:text-[30px] font-bold leading-[1.45] text-[#111827] mb-3">
                {FEATURED_ARTICLE_META.title}
              </h1>

              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 mb-5">
                {FEATURED_ARTICLE_META.subtitle}
              </p>

              {/* Metadata and Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">
                    {FEATURED_ARTICLE_META.authorCredit}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1650A3]" aria-hidden="true" />
                    <span>{FEATURED_ARTICLE_META.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1650A3]" aria-hidden="true" />
                    <span>{FEATURED_ARTICLE_META.readTime}</span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5 print:hidden">
                  <div
                    className="inline-flex items-center border border-slate-200 rounded-md overflow-hidden bg-[#F6F8FB]"
                    role="group"
                    aria-label="تغيير حجم الخط"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setFontScale((s) => (s === 'lg' ? 'md' : 'sm'))
                      }
                      disabled={fontScale === 'sm'}
                      className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-200/70 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      title="تصغير الخط"
                      aria-label="تصغير الخط"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 text-[11px] font-semibold text-slate-600 select-none">
                      ع
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFontScale((s) => (s === 'sm' ? 'md' : 'lg'))
                      }
                      disabled={fontScale === 'lg'}
                      className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-200/70 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      title="تكبير الخط"
                      aria-label="تكبير الخط"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded-md text-slate-600 hover:text-[#1650A3] hover:border-[#1650A3]/40 transition-colors cursor-pointer"
                    title="نسخ رابط الخبر"
                    aria-label="نسخ رابط الخبر"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded-md text-slate-600 hover:text-[#1650A3] hover:border-[#1650A3]/40 transition-colors cursor-pointer"
                    title="طباعة الخبر"
                    aria-label="طباعة الخبر"
                  >
                    <Printer className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenSourceModal}
                    className="inline-flex items-center gap-1.5 h-8 px-2.5 border border-[#1650A3]/25 bg-[#EEF4FC] text-[#1650A3] hover:bg-[#1650A3] hover:text-white rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                    title="عرض كود HTML المرفق"
                  >
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">كود الخبر</span>
                  </button>
                </div>
              </div>
            </header>

            {/* Lead Photo Figure */}
            <figure className="bg-[#06091A]">
              {!imgFailed ? (
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[520px] flex items-center justify-center overflow-hidden bg-[#06091A]">
                  <img
                    src={AUTHOR_PHOTO_URL}
                    alt={FEATURED_ARTICLE_META.imageCaption}
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-contain object-top"
                  />
                </div>
              ) : (
                <div className="w-full aspect-[16/9] bg-gradient-to-br from-[#0F3A78] to-[#06091A] flex flex-col items-center justify-center text-white p-8 text-center">
                  <BookOpen className="w-10 h-10 text-[#F3B433] mb-3" />
                  <p className="text-base font-semibold">سجاد حسن شمير الغياض</p>
                  <p className="text-xs text-white/75 mt-1">الجريمة رقم صفر — Crime Zero</p>
                </div>
              )}
              <figcaption className="px-5 sm:px-8 py-3 bg-[#F6F8FB] border-b border-slate-200 text-xs text-slate-600 flex items-center justify-between gap-4">
                <span>{FEATURED_ARTICLE_META.imageCaption}</span>
                <span className="text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                  أرشيف الشورى
                </span>
              </figcaption>
            </figure>

            {/* Article Body */}
            <div className={`px-5 sm:px-8 py-7 sm:py-9 article-prose text-[#1F2937] ${bodySizeClass}`}>
              {/* Intro Paragraphs */}
              <div className="space-y-5 mb-9">
                {ARTICLE_INTRO.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'font-medium text-[#111827]' : ''}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Article Sections */}
              <div className="space-y-10">
                {ARTICLE_SECTIONS.map((section) => {
                  if (section.kind === 'chapters') {
                    return (
                      <section
                        key={section.id}
                        id={section.id}
                        className="scroll-mt-32 pt-6 border-t border-slate-200"
                      >
                        <h2 className="text-xl sm:text-[22px] font-bold text-[#0F3A78] mb-4 flex items-center gap-2.5">
                          <span className="inline-block w-2 h-2 rounded-xs bg-[#F3B433] shrink-0" aria-hidden="true" />
                          <span>{section.heading}</span>
                        </h2>
                        <p className="mb-5 text-slate-700">{section.paragraphs[0]}</p>

                        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-0 border-t border-slate-200 bg-[#F9FBFD] rounded-md px-4 sm:px-5 py-2 mb-5">
                          {PROPOSED_CHAPTERS.map((chapter, index) => (
                            <li
                              key={index}
                              className="flex items-baseline gap-3 py-2.5 border-b border-slate-200/80 text-[15px]"
                            >
                              <span className="text-xs font-bold text-[#1650A3] tabular-nums w-6 shrink-0">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <span className="text-slate-800">{chapter}</span>
                            </li>
                          ))}
                        </ol>

                        <p className="text-slate-700">{section.paragraphs[1]}</p>
                      </section>
                    );
                  }

                  if (section.kind === 'excerpt') {
                    return (
                      <section
                        key={section.id}
                        id={section.id}
                        className="scroll-mt-32 pt-6 border-t border-slate-200"
                      >
                        <h2 className="text-xl sm:text-[22px] font-bold text-[#0F3A78] mb-5 flex items-center gap-2.5">
                          <span className="inline-block w-2 h-2 rounded-xs bg-[#F3B433] shrink-0" aria-hidden="true" />
                          <span>{section.heading}</span>
                        </h2>

                        <blockquote className="bg-[#0B1730] text-white/95 rounded-lg px-6 sm:px-10 py-8 sm:py-10 space-y-5 editorial-serif text-[20px] sm:text-[22px] leading-[1.95]">
                          {OPENING_SCENE_LINES.map((line, idx) => {
                            const isQuote = line.startsWith('«');
                            const isZero = line === 'صفر.';
                            if (isQuote) {
                              return (
                                <p
                                  key={idx}
                                  className="text-[#F3B433] text-center font-bold text-[22px] sm:text-[25px] py-2 border-y border-white/15"
                                >
                                  {line}
                                </p>
                              );
                            }
                            if (isZero) {
                              return (
                                <p
                                  key={idx}
                                  className="text-[#F3B433] text-center font-bold text-[34px] sm:text-[42px] leading-none py-2 tracking-wide"
                                >
                                  {line}
                                </p>
                              );
                            }
                            return (
                              <p key={idx} className="text-slate-100">
                                {line}
                              </p>
                            );
                          })}
                        </blockquote>
                      </section>
                    );
                  }

                  if (section.kind === 'profile') {
                    return (
                      <section
                        key={section.id}
                        id={section.id}
                        className="scroll-mt-32 pt-6 border-t border-slate-200"
                      >
                        <h2 className="text-xl sm:text-[22px] font-bold text-[#0F3A78] mb-5 flex items-center gap-2.5">
                          <span className="inline-block w-2 h-2 rounded-xs bg-[#F3B433] shrink-0" aria-hidden="true" />
                          <span>{section.heading}</span>
                        </h2>

                        <div className="bg-[#F6F8FB] border border-slate-200 rounded-lg overflow-hidden">
                          <dl className="divide-y divide-slate-200">
                            {WRITER_PROFILE.map((item) => (
                              <div
                                key={item.label}
                                className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline text-[15px]"
                              >
                                <dt className="sm:col-span-5 font-semibold text-[#0F3A78]">
                                  {item.label}
                                </dt>
                                <dd
                                  className="sm:col-span-7 text-slate-800"
                                  dir={item.isEnglish ? 'ltr' : 'rtl'}
                                  style={item.isEnglish ? { textAlign: 'right' } : undefined}
                                >
                                  {item.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </section>
                    );
                  }

                  if (section.kind === 'conclusion') {
                    return (
                      <section
                        key={section.id}
                        id={section.id}
                        className="scroll-mt-32 pt-6 border-t border-slate-200"
                      >
                        <h2 className="text-xl sm:text-[22px] font-bold text-[#0F3A78] mb-4 flex items-center gap-2.5">
                          <span className="inline-block w-2 h-2 rounded-xs bg-[#F3B433] shrink-0" aria-hidden="true" />
                          <span>{section.heading}</span>
                        </h2>
                        <div className="space-y-5">
                          {section.paragraphs.map((paragraph, idx) => {
                            const isFinalLine = idx === section.paragraphs.length - 1;
                            return (
                              <p
                                key={idx}
                                className={
                                  isFinalLine
                                    ? 'mt-6 pt-5 border-t border-slate-200 text-center font-bold text-[#0F3A78] text-lg sm:text-[20px]'
                                    : ''
                                }
                              >
                                {paragraph}
                              </p>
                            );
                          })}
                        </div>
                      </section>
                    );
                  }

                  return (
                    <section
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-32 pt-6 border-t border-slate-200"
                    >
                      <h2 className="text-xl sm:text-[22px] font-bold text-[#0F3A78] mb-4 flex items-center gap-2.5">
                        <span className="inline-block w-2 h-2 rounded-xs bg-[#F3B433] shrink-0" aria-hidden="true" />
                        <span>{section.heading}</span>
                      </h2>
                      <div className="space-y-4">
                        {section.paragraphs.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>

              {/* Clean unboxed topic tags at end of article */}
              <div className="mt-10 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">الكلمات المفتاحية:</span>
                <span>سجاد حسن شمير الغياض</span>
                <span aria-hidden="true">·</span>
                <span>الجريمة رقم صفر</span>
                <span aria-hidden="true">·</span>
                <span>Crime Zero</span>
                <span aria-hidden="true">·</span>
                <span>الروايات البوليسية</span>
                <span aria-hidden="true">·</span>
                <span>التشويق النفسي</span>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[128px] print:hidden">
            {/* Switch to homepage portal preview */}
            <div className="bg-[#0F3A78] text-white rounded-lg p-5">
              <div className="flex items-center gap-2 text-[#F3B433] text-xs font-semibold mb-2">
                <Newspaper className="w-4 h-4" aria-hidden="true" />
                <span>معاينة داخل البوابة</span>
              </div>
              <p className="text-sm leading-relaxed text-white/90 mb-4">
                استعرض موقع هذا الخبر داخل الصفحة الرئيسية لبوابة الشورى ضمن «أهم الأخبار» و«الأكثر قراءة».
              </p>
              <button
                type="button"
                onClick={() => onGoHome('home')}
                className="w-full py-2.5 px-4 bg-[#F3B433] hover:bg-[#e5a624] text-[#111827] text-xs font-bold rounded-md transition-colors cursor-pointer"
              >
                العودة إلى الصفحة الرئيسية
              </button>
            </div>

            {/* Table of Contents */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-4 py-3 bg-[#F6F8FB] border-b border-slate-200">
                <h3 className="text-sm font-bold text-[#0F3A78]">محاور المقال</h3>
              </div>
              <ul className="divide-y divide-slate-100 max-h-[340px] overflow-y-auto">
                {ARTICLE_SECTIONS.map((sec, i) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex items-baseline gap-2.5 px-4 py-2.5 text-xs leading-relaxed text-slate-700 hover:bg-[#EEF4FC] hover:text-[#1650A3] transition-colors"
                    >
                      <span className="text-[11px] font-semibold text-[#1650A3] tabular-nums shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{sec.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Most Read matching source template .wide-topread */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-4 py-3 bg-[#F6F8FB] border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0F3A78]">الأكثر قراءة</h3>
                <span className="text-[11px] text-slate-500">الشورى</span>
              </div>
              <ul className="divide-y divide-slate-100">
                {MOST_READ_STORIES.map((story) => (
                  <li key={story.id}>
                    <button
                      type="button"
                      onClick={() =>
                        story.isCrimeZero
                          ? window.scrollTo({ top: 0, behavior: 'smooth' })
                          : onGoHome('home')
                      }
                      className="w-full text-right flex items-start gap-3 px-4 py-3 hover:bg-[#F6F8FB] transition-colors cursor-pointer"
                    >
                      <span className="w-6 h-6 rounded bg-[#EEF4FC] text-[#1650A3] text-xs font-bold flex items-center justify-center tabular-nums shrink-0 mt-0.5">
                        {story.rank}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-500 mb-0.5">
                          {story.category}
                        </div>
                        <div className="text-xs font-medium leading-relaxed text-slate-800 line-clamp-2">
                          {story.title}
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
