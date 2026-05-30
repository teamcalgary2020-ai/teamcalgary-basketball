import { useState } from 'react';
import { Mail, Calendar, Eye, FileText, Heart, Image as ImageIcon, ChevronRight, X, AlertCircle } from 'lucide-react';
import { NewsArticle, NewsType, SiteSettings } from '../types';

interface GalleryNewsProps {
  articles: NewsArticle[];
  settings: SiteSettings;
}

export default function GalleryNews({ articles, settings }: GalleryNewsProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | NewsType>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const filters: { id: 'all' | NewsType; label: string }[] = [
    { id: 'all', label: '전체' },
    { id: 'notice', label: '📢 공지사항' },
    { id: 'event', label: '🏆 대회 & 이벤트' },
  ];

  const filteredArticles = activeFilter === 'all'
    ? articles
    : articles.filter(a => a.type === activeFilter);

  const getArticleBgColor = (type: NewsType) => {
    switch (type) {
      case 'notice': return 'bg-purple-950/80 text-purple-300 border-purple-500/30';
      case 'event': return 'bg-orange-955/80 text-orange-300 border-orange-500/30';
      case 'gallery': return 'bg-indigo-950/80 text-indigo-300 border-indigo-500/30';
    }
  };

  const getArticleLabel = (type: NewsType) => {
    switch (type) {
      case 'notice': return '공지사항';
      case 'event': return '이벤트';
      case 'gallery': return '갤러리';
    }
  };

  const incrementViewsAndSelect = (art: NewsArticle) => {
    art.views = (art.views || 0) + 1;
    setSelectedArticle(art);
  };

  return (
    <div className="bg-zinc-950 text-white py-16 md:py-24 relative overflow-hidden border-t border-white/5" id="gallery-news-section">
      {/* Decorative skewed backdrop line from Artistic Flair theme */}
      <div className="absolute top-0 right-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent transform skew-x-[-12deg] -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className="text-[10px] font-black uppercase tracking-[0.3em] block mb-3 font-sport"
            style={{ color: settings.secondaryColor }}
          >
            ACADEMY CMS NEWSBOARD
          </span>
          <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tight mb-4 font-sport">
            팀 캘거리 뉴스 & 소식통
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            아카데미 내부 중요 이벤트를 포함해 주요 공지사항과 대관 세부 일정, 대회 참가 정보를 가장 빠르게 공유합니다.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((flt) => (
            <button
              key={flt.id}
              onClick={() => setActiveFilter(flt.id)}
              className="px-5 py-2.5 rounded-none text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer skew-btn"
              style={
                activeFilter === flt.id
                  ? { backgroundColor: settings.secondaryColor, color: '#000' }
                  : { backgroundColor: '#18181b', color: '#a1a1aa' }
              }
            >
              <span className="skew-btn-inner">{flt.label}</span>
            </button>
          ))}
        </div>

        {/* CMS Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <div 
              key={art.id}
              onClick={() => incrementViewsAndSelect(art)}
              className="bg-zinc-900/80 border border-white/5 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:border-[#E56020]/30 group"
            >
              <div>
                {/* Thumbnail */}
                {art.image ? (
                  <div className="h-48 w-full overflow-hidden relative bg-zinc-950 shrink-0">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge */}
                    <span className={`absolute top-4 left-4 px-2.5 py-1 text-[10px] font-black tracking-widest uppercase border bg-black/80 font-sport ${getArticleBgColor(art.type)}`}>
                      {getArticleLabel(art.type)}
                    </span>
                  </div>
                ) : (
                  <div className="h-48 w-full bg-zinc-950 flex flex-col items-center justify-center p-6 text-zinc-600 shrink-0 relative border-b border-white/5">
                    <FileText className="w-10 h-10 mb-2" />
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-black font-sport">텍스트 공지사항</span>
                    <span className={`absolute top-4 left-4 px-2.5 py-1 text-[10px] font-black tracking-widest uppercase border bg-black/80 font-sport ${getArticleBgColor(art.type)}`}>
                      {getArticleLabel(art.type)}
                    </span>
                  </div>
                )}

                {/* Content Box */}
                <div className="p-6">
                  {/* Date & Views */}
                  <div className="flex items-center space-x-3 text-zinc-500 text-xs mb-3 font-mono font-medium">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{art.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Eye className="w-3.5 h-3.5 shrink-0" />
                      <span>조회수 {art.views}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-black text-white group-hover:text-amber-500 transition-colors tracking-tight leading-snug mb-3 line-clamp-2">
                    {art.title}
                  </h3>

                  {/* Snippet */}
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {art.content}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="px-6 pb-6 pt-2 shrink-0 flex items-center justify-between text-xs font-bold text-zinc-400 group-hover:text-white transition-colors">
                <span className="underline group-hover:no-underline">내용 확인하기</span>
                <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}

          {filteredArticles.length === 0 && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 text-zinc-500 bg-zinc-900/40 border border-dashed border-white/5">
              <AlertCircle className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
              <p className="font-bold text-zinc-300">선택된 카테고리의 게시글이나 갤러리 앨범이 존재하지 않습니다.</p>
              <p className="text-xs text-zinc-500 mt-1">관리자 패널을 이용하여 새로운 뉴스 기사를 남겨주세요.</p>
            </div>
          )}
        </div>

        {/* Modal Article View Dialog */}
        {selectedArticle && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-zinc-900 overflow-hidden max-w-2xl w-full border border-white/10 flex flex-col max-h-[90vh] transition-all transform scale-100">
              
              {/* Header */}
              <div 
                className="p-6 text-white flex items-center justify-between border-b border-white/10"
                style={{ backgroundColor: settings.primaryColor }}
              >
                <div>
                  <span className={`inline-block px-2.5 py-0.5 text-[10px] font-black tracking-widest uppercase mb-2 border bg-black/80 font-sport ${getArticleBgColor(selectedArticle.type)}`}>
                    {getArticleLabel(selectedArticle.type)}
                  </span>
                  <p className="text-xs text-zinc-400 font-mono flex items-center space-x-3">
                    <span>{selectedArticle.date}</span>
                    <span>•</span>
                    <span>조회 {selectedArticle.views}회</span>
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 bg-black/25 hover:bg-black/40 rounded-full transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Scroll Body */}
              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                <h3 className="text-xl sm:text-2xl font-black text-white italic uppercase tracking-tight font-sport">
                  {selectedArticle.title}
                </h3>

                {selectedArticle.image && (
                  <div className="overflow-hidden bg-zinc-950 max-h-[300px] border border-white/5">
                    <img 
                      src={selectedArticle.image} 
                      alt="Selected full aspect article banner" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="w-12 h-1" style={{ backgroundColor: settings.secondaryColor }} />

                <p className="text-zinc-350 text-sm sm:text-base leading-relaxed whitespace-pre-line text-justify font-sans">
                  {selectedArticle.content}
                </p>
              </div>

              {/* Footer */}
              <div className="p-4 bg-zinc-950 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="skew-btn px-6 py-2.5 text-zinc-950 hover:bg-white text-xs font-black tracking-widest uppercase transition-all cursor-pointer"
                  style={{ backgroundColor: settings.secondaryColor }}
                >
                  <span className="skew-btn-inner">확인 완료</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
