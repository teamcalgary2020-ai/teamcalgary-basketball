import React, { useState, useEffect } from 'react';
import { Mail, Calendar, Eye, FileText, Heart, Image as ImageIcon, ChevronRight, X, AlertCircle, Trash2, ChevronLeft, Plus, Edit3, Clock, MapPin, Sparkles } from 'lucide-react';
import { NewsArticle, NewsType, SiteSettings, CalendarEvent, CalendarEventType } from '../types';
import ConfirmDialog from './ConfirmDialog';

interface GalleryNewsProps {
  articles: NewsArticle[];
  setArticles?: React.Dispatch<React.SetStateAction<NewsArticle[]>> | ((articles: NewsArticle[]) => void);
  calendarEvents: CalendarEvent[];
  setCalendarEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>> | ((events: CalendarEvent[]) => void);
  settings: SiteSettings;
}

export default function GalleryNews({ articles, setArticles, calendarEvents = [], setCalendarEvents, settings }: GalleryNewsProps) {
  const [activeSegment, setActiveSegment] = useState<'news' | 'calendar'>('news');
  const [activeFilter, setActiveFilter] = useState<'all' | NewsType>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('teamcalgary_is_admin') === 'true');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState<NewsArticle | null>(null);

  // Calendar Specific States
  const [curYear, setCurYear] = useState(2026);
  const [curMonth, setCurMonth] = useState(4); // 4 = May (0-indexed)
  const [selectedDate, setSelectedDate] = useState('2026-05-30'); // YYYY-MM-DD
  const [calendarFilter, setCalendarFilter] = useState<'all' | CalendarEventType>('all');

  // Calendar Event Editor State
  const [eventEditorOpen, setEventEditorOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [eventForm, setEventForm] = useState<{
    title: string;
    date: string;
    time: string;
    description: string;
    type: CalendarEventType;
    recurrence: 'none' | 'weekly_4' | 'weekly_8' | 'weekly_12' | 'weekly_16' | 'weekly_24' | 'daily_7' | 'daily_14' | 'custom_end';
    recurrenceEndDate: string;
  }>({
    title: '',
    date: '',
    time: '',
    description: '',
    type: 'spring',
    recurrence: 'none',
    recurrenceEndDate: '',
  });

  // Calendar Delete Confirm
  const [calDeleteConfirm, setCalDeleteConfirm] = useState(false);
  const [calEventToDelete, setCalEventToDelete] = useState<CalendarEvent | null>(null);

  useEffect(() => {
    const handleAuthChange = () => {
      setIsAdmin(localStorage.getItem('teamcalgary_is_admin') === 'true');
    };
    window.addEventListener('adminAuthChange', handleAuthChange);
    window.addEventListener('focus', handleAuthChange);
    return () => {
      window.removeEventListener('adminAuthChange', handleAuthChange);
      window.removeEventListener('focus', handleAuthChange);
    };
  }, []);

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

  // Calendar Helpers
  const getEventBgColor = (type: CalendarEventType) => {
    switch (type) {
      case 'spring': return 'bg-emerald-950/80 text-emerald-355 border-emerald-500/40 hover:border-emerald-500/60 font-semibold';
      case 'fall': return 'bg-amber-950/80 text-amber-300 border-amber-500/40 hover:border-amber-500/60 font-semibold';
      case 'summer': return 'bg-teal-950/80 text-teal-300 border-teal-500/40 hover:border-teal-500/60 font-semibold';
      case 'game': return 'bg-red-650 text-white border-red-500 font-extrabold shadow-lg shadow-red-950/50 animate-pulse scale-[1.03]';
      case 'event': return 'bg-purple-650 text-purple-100 border-purple-500 font-extrabold shadow-md scale-[1.03]';
      case 'off': return 'bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:border-zinc-700/60 font-medium';
    }
  };

  const getEventBadgeColor = (type: CalendarEventType) => {
    switch (type) {
      case 'spring': return 'bg-emerald-900/50 border border-emerald-550/30 text-emerald-400';
      case 'fall': return 'bg-amber-900/50 border border-amber-550/30 text-amber-400';
      case 'summer': return 'bg-teal-900/50 border border-teal-550/30 text-teal-400';
      case 'game': return 'bg-gradient-to-r from-red-600 to-rose-600 border border-red-400 text-white font-extrabold text-xs px-3 py-1 shadow-md ring-2 ring-red-500/20';
      case 'event': return 'bg-gradient-to-r from-purple-600 to-indigo-600 border border-purple-400 text-white font-extrabold text-xs px-3 py-1 shadow-md ring-2 ring-purple-500/20';
      case 'off': return 'bg-stone-900 border border-stone-800 text-stone-400';
    }
  };

  const getEventLabel = (type: CalendarEventType) => {
    switch (type) {
      case 'spring': return '🌸 봄 클래스';
      case 'fall': return '🍂 가을 클래스';
      case 'summer': return '☀️ 여름특강';
      case 'game': return '🏆 대회';
      case 'event': return '✨ 이벤트';
      case 'off': return '🚫 휴강';
    }
  };

  // Month Math Utils
  const handlePrevMonth = () => {
    if (curMonth === 0) {
      setCurMonth(11);
      setCurYear(prev => prev - 1);
    } else {
      setCurMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (curMonth === 11) {
      setCurMonth(0);
      setCurYear(prev => prev + 1);
    } else {
      setCurMonth(prev => prev + 1);
    }
  };

  const resetToToday = () => {
    setCurYear(2026);
    setCurMonth(4); // May
    setSelectedDate('2026-05-30');
  };

  const generateCalendarCells = (year: number, month: number) => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevMonthTotalDays = new Date(year, month, 0).getDate();

    const cells = [];

    // Previous month padding days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const d = prevMonthTotalDays - i;
      const prevMonthIdx = month === 0 ? 11 : month - 1;
      const prevYearIdx = month === 0 ? year - 1 : year;
      const dateStr = `${prevYearIdx}-${String(prevMonthIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({
        dayNum: d,
        isCurrentMonth: false,
        dateString: dateStr,
      });
    }

    // Current month days
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({
        dayNum: d,
        isCurrentMonth: true,
        dateString: dateStr,
      });
    }

    // Next month padding days
    const columnsNeeded = Math.ceil(cells.length / 7) * 7;
    const nextMonthDaysCount = columnsNeeded - cells.length;
    for (let d = 1; d <= nextMonthDaysCount; d++) {
      const nextMonthIdx = month === 11 ? 0 : month + 1;
      const nextYearIdx = month === 11 ? year + 1 : year;
      const dateStr = `${nextYearIdx}-${String(nextMonthIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({
        dayNum: d,
        isCurrentMonth: false,
        dateString: dateStr,
      });
    }

    return cells;
  };

  // Event creation handlers
  const handleOpenAddEvent = (dateStr?: string) => {
    setEditingEvent(null);
    setEventForm({
      title: '',
      date: dateStr || `${curYear}-${String(curMonth + 1).padStart(2, '0')}-01`,
      time: '',
      description: '',
      type: 'spring',
      recurrence: 'none',
      recurrenceEndDate: '',
    });
    setEventEditorOpen(true);
  };

  const handleOpenEditEvent = (evt: CalendarEvent) => {
    setEditingEvent(evt);
    setEventForm({
      title: evt.title,
      date: evt.date,
      time: evt.time || '',
      description: evt.description || '',
      type: evt.type,
      recurrence: 'none',
      recurrenceEndDate: '',
    });
    setEventEditorOpen(true);
  };

  // Helper to shift Date safely
  const getFutureDateString = (startDateStr: string, daysOffset: number): string => {
    const [year, month, day] = startDateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() + daysOffset);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.date) {
      alert('제목과 일정 날짜를 입력하셔야 합니다.');
      return;
    }

    if (editingEvent) {
      const updated = calendarEvents.map(evt => evt.id === editingEvent.id 
        ? { ...evt, ...eventForm } 
        : evt
      );
      setCalendarEvents(updated);
    } else {
      // Handle recurrence generation
      const newEvents: CalendarEvent[] = [];
      const baseIdStr = `cal-${Date.now()}`;

      if (eventForm.recurrence === 'none') {
        newEvents.push({
          id: baseIdStr,
          title: eventForm.title,
          date: eventForm.date,
          time: eventForm.time,
          description: eventForm.description,
          type: eventForm.type,
        });
      } else {
        let maxCount = 1;
        let isDaily = false;
        let isCustomEnd = false;

        if (eventForm.recurrence === 'weekly_4') maxCount = 4;
        else if (eventForm.recurrence === 'weekly_8') maxCount = 8;
        else if (eventForm.recurrence === 'weekly_12') maxCount = 12;
        else if (eventForm.recurrence === 'weekly_16') maxCount = 16;
        else if (eventForm.recurrence === 'weekly_24') maxCount = 24;
        else if (eventForm.recurrence === 'daily_7') { maxCount = 7; isDaily = true; }
        else if (eventForm.recurrence === 'daily_14') { maxCount = 14; isDaily = true; }
        else if (eventForm.recurrence === 'custom_end') { isCustomEnd = true; }

        if (isCustomEnd) {
          const endDate = eventForm.recurrenceEndDate || eventForm.date;
          let currentOffset = 0;
          let currentCreatedDate = eventForm.date;
          
          while (currentCreatedDate <= endDate) {
            newEvents.push({
              id: `${baseIdStr}-${currentOffset}`,
              title: eventForm.title,
              date: currentCreatedDate,
              time: eventForm.time,
              description: eventForm.description,
              type: eventForm.type,
            });
            currentOffset += 7;
            currentCreatedDate = getFutureDateString(eventForm.date, currentOffset);
            
            // Safety guard: max 52 occurrences (1 year limit) to prevent browser-hanging loops
            if (newEvents.length >= 52) break;
          }
        } else {
          for (let i = 0; i < maxCount; i++) {
            const daysOffset = isDaily ? i : i * 7;
            const targetDateStr = getFutureDateString(eventForm.date, daysOffset);
            newEvents.push({
              id: `${baseIdStr}-${i}`,
              title: eventForm.title,
              date: targetDateStr,
              time: eventForm.time,
              description: eventForm.description,
              type: eventForm.type,
            });
          }
        }
      }

      setCalendarEvents([...newEvents, ...calendarEvents]);
    }
    setEventEditorOpen(false);
    setEditingEvent(null);
  };

  return (
    <div className="bg-zinc-950 text-white py-16 md:py-24 relative overflow-hidden border-t border-white/5" id="gallery-news-section">
      {/* Decorative skewed backdrop line from Artistic Flair theme */}
      <div className="absolute top-0 right-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent transform skew-x-[-12deg] -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span 
            className="text-[10px] font-black uppercase tracking-[0.3em] block mb-3 font-sport"
            style={{ color: settings.secondaryColor }}
          >
            ACADEMY BOARD & CALENDAR
          </span>
          <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tight mb-4 font-sport">
            팀 캘거리 소식 & 일정 안내
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            아카데미 공지사항과 최신 뉴스 피드 및 매주 업데이트되는 경기 일정, 체육관 소식, 휴강 안내 등을 실시간으로 제공합니다.
          </p>
        </div>

        {/* Dynamic Navigation Mode Switcher Segment Header */}
        <div className="flex border border-stone-850 bg-stone-950/80 p-1 rounded-2xl max-w-md mx-auto mb-12">
          <button
            onClick={() => setActiveSegment('news')}
            className={`flex-1 py-3 text-xs font-black tracking-widest uppercase transition-all duration-200 flex items-center justify-center space-x-2 rounded-xl cursor-pointer ${
              activeSegment === 'news'
                ? 'bg-zinc-900 text-white shadow-xl border border-white/5'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>📢 아카데미 뉴스</span>
          </button>
          <button
            onClick={() => setActiveSegment('calendar')}
            className={`flex-1 py-3 text-xs font-black tracking-widest uppercase transition-all duration-200 flex items-center justify-center space-x-2 rounded-xl cursor-pointer ${
              activeSegment === 'calendar'
                ? 'bg-zinc-900 text-white shadow-xl border border-white/5'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>📆 아카데미 캘린더</span>
          </button>
        </div>

        {activeSegment === 'news' ? (
          <div>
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

                    {/* Multi-image Indicator */}
                    {art.images && art.images.length > 1 && (
                      <span className="absolute bottom-3 right-4 bg-black/85 border border-white/10 px-2 py-1 rounded text-[9px] font-black tracking-wider uppercase text-amber-500 z-10 flex items-center space-x-1">
                        <ImageIcon className="w-3" />
                        <span>+{art.images.length - 1}장 더</span>
                      </span>
                    )}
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
                {isAdmin && setArticles ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setArticleToDelete(art);
                      setDeleteConfirmOpen(true);
                    }}
                    className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-red-950/70 hover:bg-red-850/90 border border-red-800/35 hover:border-red-600 text-red-400 hover:text-white transition-all cursor-pointer z-10"
                  >
                    <Trash2 className="w-3 h-3 shrink-0" />
                    <span>삭제</span>
                  </button>
                ) : (
                  <span className="underline group-hover:no-underline">내용 확인하기</span>
                )}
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
        </div>
        ) : (
          /* Calendar Segment Content */
          <div className="space-y-10 animate-fade-in">
            {/* Calendar Controls & Filters */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-zinc-900/60 border border-white/5 p-6 rounded-2xl">
              {/* Year/Month Navigation */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={handlePrevMonth}
                  className="p-2.5 bg-stone-950 hover:bg-zinc-800 border border-stone-850 hover:border-white/10 text-white rounded-xl transition-all cursor-pointer"
                  aria-label="이전 달"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="text-center min-w-[140px]">
                  <span className="text-xs text-zinc-500 font-bold block leading-none select-none tracking-widest">{curYear}년</span>
                  <span className="text-2xl font-black italic tracking-tight text-white uppercase font-sport block mt-1">
                    {curMonth + 1}월 (MAY)
                  </span>
                </div>
                <button
                  onClick={handleNextMonth}
                  className="p-2.5 bg-stone-950 hover:bg-zinc-800 border border-stone-850 hover:border-white/10 text-white rounded-xl transition-all cursor-pointer"
                  aria-label="다음 달"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={resetToToday}
                  className="px-4 py-2.5 bg-zinc-800/80 hover:bg-zinc-700 hover:text-white text-zinc-300 rounded-xl text-xs font-black tracking-tight border border-white/5 transition-all cursor-pointer"
                >
                  오늘 (5월)
                </button>
              </div>

              {/* Type Category Legend Filter Badges */}
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[10px] uppercase font-black tracking-wider text-zinc-500 mr-2 block">필터 분류:</span>
                {[
                  { id: 'all', label: '목록 전체' },
                  { id: 'spring', label: '🌸 봄 클래스' },
                  { id: 'fall', label: '🍂 가을 클래스' },
                  { id: 'summer', label: '☀️ 여름특강' },
                  { id: 'game', label: '🏆 대회' },
                  { id: 'event', label: '✨ 이벤트' },
                  { id: 'off', label: '🚫 휴강' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCalendarFilter(cat.id as any)}
                    className="px-3 py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer"
                    style={{
                      backgroundColor: calendarFilter === cat.id ? settings.secondaryColor : '#1c1917',
                      color: calendarFilter === cat.id ? '#000000' : '#d6d3d1',
                      borderColor: calendarFilter === cat.id ? settings.secondaryColor : '#292524',
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Quick Admin action */}
              {isAdmin && (
                <button
                  onClick={() => handleOpenAddEvent()}
                  className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 hover:scale-[1.02] active:scale-95 text-white text-xs font-black tracking-tight flex items-center justify-center space-x-1.5 transition-all shadow-lg shadow-orange-950/20 w-full md:w-auto cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>새 일정 추가</span>
                </button>
              )}
            </div>

            {/* Calendar Main Grid Board */}
            <div className="bg-zinc-950 border border-stone-850 rounded-2xl overflow-hidden shadow-2xl">
              {/* Day Headers */}
              <div className="grid grid-cols-7 border-b border-stone-900 bg-stone-950 text-center py-4 text-xs font-black uppercase tracking-wider select-none">
                <div className="text-red-500 font-black">일 (SUN)</div>
                <div className="text-zinc-500">월 (MON)</div>
                <div className="text-zinc-500">화 (TUE)</div>
                <div className="text-zinc-500">수 (WED)</div>
                <div className="text-zinc-500">목 (THU)</div>
                <div className="text-zinc-500">금 (FRI)</div>
                <div className="text-blue-400 font-black">토 (SAT)</div>
              </div>

              {/* Days Cells */}
              <div className="grid grid-cols-7 bg-zinc-900/10 grid-rows-5 divide-x divide-y divide-zinc-900/60 min-h-[480px]">
                {generateCalendarCells(curYear, curMonth).map((cell, index) => {
                  const isSelected = cell.dateString === selectedDate;
                  const dayEvents = calendarEvents.filter(evt => evt.date === cell.dateString);
                  const filteredDayEvents = dayEvents.filter(evt => calendarFilter === 'all' || evt.type === calendarFilter);
                  
                  // Today Highlighter (2026-05-30)
                  const isToday = cell.dateString === '2026-05-30';

                  const isSunday = index % 7 === 0;
                  const isSaturday = index % 7 === 6;

                  return (
                    <div
                      key={index}
                      onClick={() => setSelectedDate(cell.dateString)}
                      className={`min-h-[90px] sm:min-h-[110px] p-2 flex flex-col justify-between transition-all relative group cursor-pointer border-t border-r border-zinc-900/40 ${
                        cell.isCurrentMonth ? 'bg-zinc-950 hover:bg-zinc-900/40' : 'bg-stone-950/50 text-zinc-700'
                      } ${isSelected ? 'ring-1 ring-inset ring-amber-500 bg-stone-900/70 z-10' : ''}`}
                    >
                      {/* Day Number Row */}
                      <div className="flex items-center justify-between">
                        <span className={`text-sm sm:text-base font-black italic select-none ${
                          !cell.isCurrentMonth ? 'text-zinc-700' :
                          isSunday ? 'text-red-500' :
                          isSaturday ? 'text-blue-400' : 'text-zinc-300'
                        }`}>
                          {cell.dayNum}
                        </span>

                        {isToday && (
                          <span className="text-[8px] font-black tracking-tight px-1.5 py-0.5 rounded-md bg-stone-950 text-amber-550 border border-amber-550/30">
                            TODAY
                          </span>
                        )}
                      </div>

                      {/* Small Event Pills List inside Cell day */}
                      <div className="space-y-1 mt-2 flex-grow overflow-hidden flex flex-col justify-end">
                        {filteredDayEvents.slice(0, 2).map((evt) => (
                          <div
                            key={evt.id}
                            className={`px-2 py-0.5 sm:py-1 rounded text-[11px] sm:text-xs font-black tracking-tight truncate border leading-normal transition-all ${getEventBgColor(evt.type)}`}
                            title={evt.title}
                          >
                            {evt.title}
                          </div>
                        ))}
                        {filteredDayEvents.length > 2 && (
                          <div className="text-[8px] text-zinc-500 font-black text-right italic select-none pr-1">
                            +{filteredDayEvents.length - 2}건 일정
                          </div>
                        )}
                      </div>

                      {/* Selected highlights bottom dash */}
                      {isSelected && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-550 animate-pulse" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Date Details Box Section (Timeline layout) */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800 pb-4 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white tracking-tight leading-none uppercase">
                      캘린더 상세 세부 일정
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 font-medium font-mono">
                      선택된 날짜: <span className="text-amber-500">{selectedDate}</span> ({
                        (() => {
                          const parts = selectedDate.split('-');
                          const dayOfWeek = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])).getDay();
                          return ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'][dayOfWeek];
                        })()
                      })
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <button
                    onClick={() => handleOpenAddEvent(selectedDate)}
                    className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white rounded-xl text-xs font-black border border-white/5 flex items-center justify-center space-x-1 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span>이 날짜에 새 일정 등록</span>
                  </button>
                )}
              </div>

              {/* Event Cards render list */}
              <div className="space-y-4">
                {(() => {
                  const dayEvents = calendarEvents.filter(evt => evt.date === selectedDate);
                  if (dayEvents.length === 0) {
                    return (
                      <div className="text-center py-12 bg-stone-950/40 border border-dashed border-stone-850 rounded-xl text-zinc-500">
                        <Sparkles className="w-10 h-10 mx-auto mb-3 text-zinc-700 animate-pulse" />
                        <p className="text-sm font-bold text-zinc-400">지정된 단체 일정이 없습니다.</p>
                        <p className="text-xs text-zinc-500 mt-1.5 max-w-sm mx-auto">
                          이날은 정규 강습이 없는 날이며, 개별 연락 또는 사전 예약된 프라이빗 레슨만을 제한적으로 운영합니다.
                        </p>
                      </div>
                    );
                  }

                  return dayEvents.map((evt) => (
                    <div
                      key={evt.id}
                      className="bg-stone-950/80 border border-stone-850 hover:border-zinc-800 p-5 rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-5 transition-all group"
                    >
                      {/* Left: Info */}
                      <div className="space-y-3 flex-grow text-left">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${getEventBadgeColor(evt.type)}`}>
                            {getEventLabel(evt.type)}
                          </span>
                          {evt.time && (
                            <span className="text-xs text-zinc-400 font-mono font-medium flex items-center gap-1 bg-zinc-900 border border-white/5 py-0.5 px-2 rounded">
                              <Clock className="w-3 h-3 text-amber-500 shrink-0" />
                              <span>{evt.time}</span>
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className="text-base sm:text-lg font-black text-white group-hover:text-amber-500 transition-colors tracking-tight leading-snug">
                            {evt.title}
                          </h4>
                          {evt.description && (
                            <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 leading-relaxed whitespace-pre-line font-medium text-zinc-300">
                              {evt.description}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Right: Actions for admin */}
                      {isAdmin && (
                        <div className="flex items-center space-x-2 shrink-0 self-end md:self-auto">
                          <button
                            onClick={() => handleOpenEditEvent(evt)}
                            className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 hover:text-white rounded-lg text-xs font-black transition-all cursor-pointer flex items-center space-x-1"
                            title="일정 수정"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">수정</span>
                          </button>
                          <button
                            onClick={() => {
                              setCalEventToDelete(evt);
                              setCalDeleteConfirm(true);
                            }}
                            className="p-2 bg-red-950/60 hover:bg-red-900/80 border border-red-900/30 text-red-400 hover:text-white rounded-lg text-xs font-black transition-all cursor-pointer flex items-center space-x-1"
                            title="일정 삭제"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">삭제</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ));
                })()}
              </div>
            </div>

            {/* Quick Informational Guide */}
            <div className="flex items-start space-x-3.5 bg-amber-500/5 border border-amber-500/10 p-5 rounded-2xl">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-left text-xs sm:text-sm leading-relaxed text-zinc-400 space-y-1">
                <p className="font-extrabold text-zinc-200">💡 캘러리 아카데미 캘린더 안내 보드</p>
                <p className="font-medium text-zinc-400 text-xs">
                  - 각 날짜를 마우스로 클릭하시면 상세 교육 지침, 경기 장소, 세부 소집 시간 등의 중요 변동 사항을 조회할 수 있습니다.
                  <br />- 캘거리는 로컬 체육관 사정에 따른 대관 일정 변동이 수시로 발생하므로, 주말 출발 전 반드시 본 안내판 일정을 교차로 확인해 주시기 바랍니다.
                </p>
              </div>
            </div>
          </div>
        )}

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

                {/* Image display system (Supports up to 3 images) */}
                {(() => {
                  const articleImages = selectedArticle.images && selectedArticle.images.length > 0 
                    ? selectedArticle.images.filter(Boolean) 
                    : (selectedArticle.image ? [selectedArticle.image] : []);
                  
                  if (articleImages.length === 0) return null;

                  return (
                    <div className="space-y-3">
                      <span className="block text-[10px] font-black uppercase text-zinc-500 tracking-wider">
                        첨부 파일 / 사진 앨범 ({articleImages.length}장)
                      </span>
                      <div className={`grid gap-3.5 ${
                        articleImages.length === 1 ? 'grid-cols-1' :
                        articleImages.length === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                      }`}>
                        {articleImages.map((imgSrc, imgIdx) => (
                          <div 
                            key={imgIdx}
                            onClick={() => setZoomedImage(imgSrc)}
                            className={`${articleImages.length === 1 ? 'aspect-[16/9] max-h-[350px]' : 'aspect-[4/3]'} rounded-xl overflow-hidden bg-zinc-950 border border-white/5 cursor-zoom-in relative group`}
                          >
                            <img 
                              src={imgSrc} 
                              alt={`첨부 이미지 ${imgIdx + 1}`} 
                              className="w-full h-full object-cover transition-transform duration-355 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center text-center p-2">
                              <Eye className="w-5 h-5 text-white animate-pulse mb-1" />
                              <span className="text-white text-[10px] font-black tracking-wider leading-none">확대보기</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                <div className="w-12 h-1" style={{ backgroundColor: settings.secondaryColor }} />

                <p className="text-zinc-350 text-sm sm:text-base leading-relaxed whitespace-pre-line text-justify font-sans">
                  {selectedArticle.content}
                </p>
              </div>

              {/* Footer */}
              <div className="p-4 bg-zinc-950 border-t border-white/10 flex items-center justify-between">
                {isAdmin && setArticles ? (
                  <button
                    type="button"
                    onClick={() => {
                      setArticleToDelete(selectedArticle);
                      setDeleteConfirmOpen(true);
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-red-950/70 hover:bg-red-850/90 border border-red-800/35 hover:border-red-650 rounded-lg text-xs font-black text-red-400 hover:text-white transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 shrink-0" />
                    <span>이 공지 삭제하기 (관리자)</span>
                  </button>
                ) : (
                  <div />
                )}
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

        {/* Dynamic Zoom Lightbox Dialog */}
        {zoomedImage && (
          <div 
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 transition-all duration-300 animate-fade-in"
            onClick={() => setZoomedImage(null)}
          >
            {/* Close Button on top */}
            <button 
              onClick={() => setZoomedImage(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-3 bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-white rounded-full transition-colors z-[130] cursor-pointer shadow-lg"
              aria-label="닫기"
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Image container fitted to viewport ratios */}
            <div 
              className="relative max-w-full max-h-[85vh] flex items-center justify-center p-2" 
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={zoomedImage} 
                alt="Zoomed poster or schedule details" 
                className="max-w-full max-h-[82vh] object-contain select-none shadow-2xl rounded-lg border border-white/10 cursor-zoom-out"
                onClick={() => setZoomedImage(null)}
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-stone-400 text-xs font-bold tracking-tight whitespace-nowrap bg-zinc-900/80 px-4 py-1.5 rounded-full border border-white/5 shadow-md flex items-center gap-1.5">
                <span>💡 주변 검은 화면이나 사진을 다시 클릭하면 닫힙니다.</span>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Inline Calendar Event Editor Form Modal */}
        {eventEditorOpen && (
          <div className="fixed inset-0 z-[150] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
            <form 
              onSubmit={handleSaveEvent}
              className="bg-zinc-900 border border-white/10 max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="p-5 border-b border-white/5 flex items-center justify-between bg-stone-955" style={{ borderLeft: `4px solid ${settings.secondaryColor}` }}>
                <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  <span>{editingEvent ? '아카데미 기존 일정 수정' : '아카데미 신규 외부 일정 등록'}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setEventEditorOpen(false)}
                  className="p-1.5 bg-stone-900 hover:bg-stone-850 rounded-lg text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4 text-left">
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">일정명 (제목)*</label>
                  <input
                    type="text"
                    required
                    value={eventForm.title}
                    onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-950 border border-stone-850 focus:border-orange-500/50 rounded-xl text-xs text-white"
                    placeholder="예) 토요 유소년 정규반 A코트 훈련"
                  />
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">일정 날짜*</label>
                    <input
                      type="date"
                      required
                      value={eventForm.date}
                      onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-950 border border-stone-850 focus:border-orange-500/50 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">강습 시간 (선택)</label>
                    <input
                      type="text"
                      value={eventForm.time}
                      onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-950 border border-stone-850 focus:border-orange-500/50 rounded-xl text-xs text-white"
                      placeholder="예) 14:00 - 16:30 또는 종일"
                    />
                  </div>
                </div>

                {/* Event Type */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">분류 유형</label>
                  <select
                    value={eventForm.type}
                    onChange={(e) => setEventForm({ ...eventForm, type: e.target.value as CalendarEventType })}
                    className="w-full px-3 py-2 bg-stone-950 border border-stone-850 focus:border-orange-500/50 rounded-xl text-xs text-white"
                  >
                    <option value="spring">🌸 봄 클래스 (Spring Class)</option>
                    <option value="fall">🍂 가을 클래스 (Fall Class)</option>
                    <option value="summer">☀️ 여름특강 (Summer Special)</option>
                    <option value="game">🏆 대회 (Competition/Tournament)</option>
                    <option value="event">✨ 이벤트 (Special Event)</option>
                    <option value="off">🚫 휴강 (Class Off)</option>
                  </select>
                </div>

                {/* Recurrence Setup (Show only for additions) */}
                {!editingEvent && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">🗓️ 반복 일정 설정 (선택)</label>
                      <select
                        value={eventForm.recurrence}
                        onChange={(e) => setEventForm({ ...eventForm, recurrence: e.target.value as any })}
                        className="w-full px-3 py-2 bg-stone-950 border border-stone-850 focus:border-orange-500/50 rounded-xl text-xs text-white"
                      >
                        <option value="none">단발성 일정 (반복 없음)</option>
                        <option value="weekly_4">매주 반복 (4주 / 4회)</option>
                        <option value="weekly_8">매주 반복 (8주 / 8회)</option>
                        <option value="weekly_12">매주 반복 (12주 / 12회)</option>
                        <option value="weekly_16">매주 반복 (16주 / 16회)</option>
                        <option value="weekly_24">매주 반복 (24주 / 24회)</option>
                        <option value="daily_7">매일 연속 반복 (7일간)</option>
                        <option value="daily_14">매일 연속 반복 (14일간)</option>
                        <option value="custom_end">매주 요일 반복 (종료 날짜 지정)</option>
                      </select>
                    </div>

                    {eventForm.recurrence === 'custom_end' && (
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">반복 종료 날짜*</label>
                        <input
                          type="date"
                          required
                          value={eventForm.recurrenceEndDate}
                          onChange={(e) => setEventForm({ ...eventForm, recurrenceEndDate: e.target.value })}
                          className="w-full px-3 py-2 bg-stone-950 border border-stone-850 focus:border-orange-500/50 rounded-xl text-xs text-white"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">교육 세부 내용 & 강습 장소</label>
                  <textarea
                    rows={4}
                    value={eventForm.description}
                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-950 border border-stone-850 focus:border-orange-500/50 rounded-xl text-xs text-white resize-none"
                    placeholder="대관 체체육관 위치나 모집 연령구분, 셔틀 가동 유무 등의 구체적 안내사항을 기입해주세요."
                  />
                </div>
              </div>

              <div className="p-5 bg-stone-950/80 border-t border-white/5 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEventEditorOpen(false)}
                  className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-black tracking-tight text-zinc-300 hover:bg-zinc-850 cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-black tracking-tight text-white cursor-pointer"
                  style={{ backgroundColor: settings.secondaryColor }}
                >
                  {editingEvent ? '수정 데이터 저장' : '새 강습 일정 등록 완료'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Calendar Event Delete Confirm Dialog */}
        <ConfirmDialog
          isOpen={calDeleteConfirm}
          title="일정 삭제 확인"
          message={`"${calEventToDelete?.title}" 일정을 캘린더에서 정말 영구히 완전히 삭제하시겠습니까?\n이 작업은 원래대로 복구할 수 없습니다.`}
          confirmText="일정 삭제"
          cancelText="취소"
          isDamage={true}
          onConfirm={() => {
            if (calEventToDelete) {
              const updated = calendarEvents.filter(evt => evt.id !== calEventToDelete.id);
              setCalendarEvents(updated);
            }
          }}
          onCancel={() => {
            setCalDeleteConfirm(false);
            setCalEventToDelete(null);
          }}
        />

        {/* Existing Article Delete Confirm Dialog */}
        <ConfirmDialog
          isOpen={deleteConfirmOpen}
          title="공지/뉴스 게시물 영구 삭제"
          message={`"${articleToDelete?.title || '이 게시물'}"\n\n해당 게시물을 정말로 완전히 삭제하시겠습니까?\n이 작업은 복구할 수 없습니다.`}
          confirmText="삭제하기"
          cancelText="취소"
          isDamage={true}
          onConfirm={() => {
            if (articleToDelete && setArticles) {
              if (typeof setArticles === 'function') {
                setArticles((prev) => {
                  const updated = prev.filter(item => item.id !== articleToDelete.id);
                  localStorage.setItem('teamcalgary_articles', JSON.stringify(updated));
                  return updated;
                });
              }
              if (selectedArticle && selectedArticle.id === articleToDelete.id) {
                setSelectedArticle(null);
              }
            }
          }}
          onCancel={() => {
            setDeleteConfirmOpen(false);
            setArticleToDelete(null);
          }}
        />

      </div>
    </div>
  );
}
