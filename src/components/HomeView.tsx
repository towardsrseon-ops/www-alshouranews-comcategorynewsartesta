import React, { useMemo, useState } from 'react';
import { ChevronRight, ChevronLeft, BookOpen, X } from 'lucide-react';
import {
  AUTHOR_PHOTO_URL,
  FEATURED_ARTICLE_META,
  MOST_READ_STORIES,
  PORTAL_SECTIONS,
  TOP_STORIES,
} from '../data/articleData';

interface HomeViewProps {
  activeCategory: string;
  searchQuery: string;
  onClearSearch: () => void;
  onClearCategory: () => void;
  onOpenArticle: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  activeCategory,
  searchQuery,
  onClearSearch,
  onClearCategory,
  onOpenArticle,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = TOP_STORIES[slideIndex] ?? TOP_STORIES[0];

  const handlePrev = () => {
    setSlideIndex((i) => (i === 0 ? TOP_STORIES.length - 1 : i - 1));
  };

  const handleNext = () => {
    setSlideIndex((i) => (i === TOP_STORIES.length - 1 ? 0 : i + 1));
  };

  const visibleSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTAL_SECTIONS.filter((sec) => {
      if (activeCategory !== 'home' && sec.id !== activeCategory) {
        return false;
      }
      return true;
    })
      .map((sec) => ({
        ...sec,
        stories: q
          ? sec.stories.filter(
              (s) =>
                s.title.toLowerCase().includes(q) ||
                s.category.toLowerCase().includes(q)
            )
          : sec.stories,
      }))
      .filter((sec) => sec.stories.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-[1140px] mx-auto px-4 pt-6 pb-8 space-y-10">
      {/* Active filter / search notice */}
      {(searchQuery || activeCategory !== 'home') && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#EEF4FC] border border-[#1650A3]/20 rounded-md text-xs text-[#0F3A78]">
          <div className="flex items-center gap-2">
            {searchQuery && (
              <span>
                نتائج البحث عن: <strong>«{searchQuery}»</strong>
              </span>
            )}
            {activeCategory !== 'home' && !searchQuery && (
              <span>عرض أخبار القسم المختار داخل البوابة</span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {searchQuery && (
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-1 font-semibold hover:underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                مسح البحث
              </button>
            )}
            {activeCategory !== 'home' && (
              <button
                type="button"
                onClick={onClearCategory}
                className="inline-flex items-center gap-1 font-semibold hover:underline cursor-pointer"
              >
                عرض كل الأقسام
              </button>
            )}
          </div>
        </div>
      )}

      {/* Top Story section mirroring source .topstory */}
      {activeCategory === 'home' && !searchQuery && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <div className="relative rounded-lg overflow-hidden bg-[#0B1730] aspect-[16/10] sm:aspect-[16/9] min-h-[290px]">
              {currentSlide.isCrimeZero ? (
                <img
                  src={AUTHOR_PHOTO_URL}
                  alt={currentSlide.title}
                  className="w-full h-full object-contain object-top bg-[#06091A]"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#1650A3] via-[#0F3A78] to-[#0B1730] p-8 flex flex-col justify-center">
                  <span className="text-xs font-semibold text-[#F3B433] mb-3">
                    بوابة الشورى الإخبارية
                  </span>
                </div>
              )}

              {/* Contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

              {/* Navigation arrows */}
              <button
                type="button"
                onClick={handlePrev}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-[#1650A3] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="الخبر السابق"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-[#1650A3] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="الخبر التالي"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Story overlay */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 text-right">
                <div className="text-xs font-semibold text-[#F3B433] mb-2">
                  {currentSlide.category}
                  {currentSlide.isCrimeZero && (
                    <>
                      <span className="mx-2 text-white/40" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-white/90">خبر مرفق جديد</span>
                    </>
                  )}
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-white leading-snug mb-3">
                  {currentSlide.isCrimeZero ? (
                    <button
                      type="button"
                      onClick={onOpenArticle}
                      className="text-right hover:text-[#F3B433] transition-colors cursor-pointer"
                    >
                      {currentSlide.title}
                    </button>
                  ) : (
                    currentSlide.title
                  )}
                </h2>
                {currentSlide.isCrimeZero && (
                  <button
                    type="button"
                    onClick={onOpenArticle}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F3B433] hover:bg-[#e5a624] text-[#111827] text-xs font-bold rounded-md transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>اقرأ التغطية الكاملة</span>
                  </button>
                )}
              </div>
            </div>

            {/* Thumbnail strip mirroring .swiper-thumb */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {TOP_STORIES.map((story, i) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setSlideIndex(i)}
                  className={`p-2 rounded-md border text-right transition-colors cursor-pointer min-h-[54px] flex items-center ${
                    slideIndex === i
                      ? 'bg-[#EEF4FC] border-[#1650A3] text-[#0F3A78]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[11px] font-medium leading-tight line-clamp-2">
                    {story.isCrimeZero ? 'الجريمة رقم صفر' : story.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Side spotlight card matching col-xl-4 beside topstory */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-[#1650A3] text-white flex items-center justify-between">
              <h2 className="text-sm font-bold">ملف العدد</h2>
              <span className="text-[11px] text-[#F3B433] font-semibold">
                أدب وروايات
              </span>
            </div>
            <div className="aspect-[16/10] bg-[#06091A] overflow-hidden">
              <img
                src={AUTHOR_PHOTO_URL}
                alt={FEATURED_ARTICLE_META.imageCaption}
                className="w-full h-full object-contain object-top"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-base font-bold leading-snug text-[#111827] mb-2">
                  {FEATURED_ARTICLE_META.shortTitle}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {FEATURED_ARTICLE_META.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenArticle}
                className="w-full py-2.5 px-4 bg-[#1650A3] hover:bg-[#0F3A78] text-white text-xs font-bold rounded-md transition-colors cursor-pointer"
              >
                افتح الخبر الكامل
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Most Read section mirroring .wide-topread */}
      {activeCategory === 'home' && !searchQuery && (
        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F6F8FB] border-b border-slate-200 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#F3B433]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#0F3A78]">الأكثر قراءة</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-slate-100">
            {MOST_READ_STORIES.map((story) => (
              <div
                key={story.id}
                className="border-b border-slate-100 md:odd:border-l"
              >
                <button
                  type="button"
                  onClick={() => (story.isCrimeZero ? onOpenArticle() : undefined)}
                  className={`w-full text-right flex items-start gap-4 px-5 py-4 transition-colors ${
                    story.isCrimeZero
                      ? 'hover:bg-[#EEF4FC]/70 cursor-pointer'
                      : 'cursor-default'
                  }`}
                >
                  <span className="w-8 h-8 rounded bg-[#1650A3] text-white text-sm font-bold flex items-center justify-center tabular-nums shrink-0">
                    {story.rank}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-slate-500 mb-1">
                      {story.category}
                    </div>
                    <h3
                      className={`text-sm font-semibold leading-relaxed ${
                        story.isCrimeZero ? 'text-[#0F3A78]' : 'text-slate-800'
                      }`}
                    >
                      {story.title}
                    </h3>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Portal Sections matching source .box blocks */}
      {visibleSections.length > 0 ? (
        <div className="space-y-8">
          {visibleSections.map((section) => (
            <section
              key={section.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-[#F6F8FB] border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0F3A78] flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#F3B433]" aria-hidden="true" />
                  <span>{section.title}</span>
                </h2>
                <span className="text-xs text-slate-500">أحدث الأخبار</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-slate-100">
                {section.stories.map((story) => (
                  <article
                    key={story.id}
                    className={`p-5 flex flex-col justify-between gap-3 ${
                      story.isCrimeZero
                        ? 'bg-[#EEF4FC]/45 hover:bg-[#EEF4FC]/80 transition-colors'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="text-[11px] font-medium text-[#1650A3] mb-2">
                        {story.category}
                        {story.isCrimeZero && (
                          <span className="mr-2 text-[#C88C12]">· ملف مرفق</span>
                        )}
                      </div>
                      {story.isCrimeZero && (
                        <div className="mb-3 rounded overflow-hidden bg-[#06091A] aspect-[16/10]">
                          <img
                            src={AUTHOR_PHOTO_URL}
                            alt={story.title}
                            className="w-full h-full object-contain object-top"
                          />
                        </div>
                      )}
                      <h3 className="text-sm font-semibold leading-relaxed text-slate-900">
                        {story.isCrimeZero ? (
                          <button
                            type="button"
                            onClick={onOpenArticle}
                            className="text-right hover:text-[#1650A3] transition-colors cursor-pointer"
                          >
                            {story.title}
                          </button>
                        ) : (
                          story.title
                        )}
                      </h3>
                    </div>

                    {story.isCrimeZero && (
                      <button
                        type="button"
                        onClick={onOpenArticle}
                        className="self-start text-xs font-bold text-[#1650A3] hover:underline cursor-pointer"
                      >
                        اقرأ الخبر كاملًا ←
                      </button>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
          <p className="text-sm font-semibold text-slate-800 mb-2">
            لا توجد نتائج مطابقة للبحث في هذا القسم
          </p>
          <p className="text-xs text-slate-500 mb-5">
            يمكنك استعراض خبر «الجريمة رقم صفر» أو العودة إلى الصفحة الرئيسية.
          </p>
          <button
            type="button"
            onClick={onOpenArticle}
            className="px-4 py-2 bg-[#1650A3] text-white text-xs font-semibold rounded-md cursor-pointer"
          >
            فتح خبر «الجريمة رقم صفر»
          </button>
        </div>
      )}
    </div>
  );
};
