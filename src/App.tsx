import { useState, useEffect } from 'react';
import { 
  initialAcademyInfo, 
  initialPrograms, 
  initialCoaches, 
  initialArticles, 
  initialSettings,
  initialInquiries,
  initialCalendarEvents
} from './data/initialData';
import { AcademyInfo, Program, Coach, NewsArticle, Inquiry, SiteSettings, CalendarEvent } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Coaches from './components/Coaches';
import GalleryNews from './components/GalleryNews';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import ConfirmDialog from './components/ConfirmDialog';

import { 
  Instagram, Youtube, MessageSquare, Phone, MapPin, 
  Mail, Settings, RefreshCw, ChevronUp 
} from 'lucide-react';

export default function App() {
  // State initialization with local storage backup
  const [academyInfo, setAcademyInfo] = useState<AcademyInfo>(() => {
    const saved = localStorage.getItem('teamcalgary_academy_info');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        let updated = { ...parsed };
        let hasChanges = false;
        
        if (
          !parsed.phone || 
          parsed.phone.includes('010-') || 
          parsed.email.includes('contact@teamcalgary.com') || 
          parsed.address.includes('테헤란로') ||
          parsed.kakaoLink === '팀캘거리'
        ) {
          updated = {
            ...updated,
            address: "캐나다 캘거리 (체육관 대관 강습 진행)",
            phone: "587-727-1886",
            email: "teamcalgary2020@gamil.com",
            kakaoLink: "teamcalgary"
          };
          hasChanges = true;
        }

        if (!parsed.heroSubtitle || parsed.heroSubtitle.includes("단순한 농구 교육")) {
          updated.heroSubtitle = "농구는 혼자 할 수 없는 '팀 스포츠'입니다.\n팀 캘거리는 코트 위에서 아이들이 서로를 믿고, 양보하며, 서로 응원하는 법을 가장 먼저 가르칩니다. 팀 스포츠에만 존재하는 협동심과 리더십, 그리고 혼자서는 결코 느낄 수 없는 진짜 팀 스포츠의 즐거움을 이제 팀 캘거리에서 경험하게 해주세요.";
          hasChanges = true;
        }

        if (!parsed.philosophyTitle || parsed.philosophyTitle === "실력보다 중요한 건 즐기는 마음" || parsed.philosophyTitle.includes("열정") || parsed.philosophyTitle.includes("도전") || parsed.philosophyTitle.includes("리더십") || parsed.philosophyTitle.includes("성장")) {
          updated.philosophyTitle = "혼자가 아닌 우리, 패스로 나누는 즐거움, 함께 성장하는 코트";
          hasChanges = true;
        }

        if (!parsed.ckbaInstagramLink || parsed.instagramLink === "https://www.instagram.com/teamcalgary" || parsed.youtubeLink === "https://youtube.com/@teamcalgary") {
          updated.instagramLink = "https://www.instagram.com/teamcalgary?igsh=MTZtYmp1NHQxZGFxeA%3D%3D&utm_source=qr";
          updated.youtubeLink = "https://youtube.com/@ckba2024?si=duiXfi_9fjoJ74q-";
          updated.ckbaInstagramLink = "https://www.instagram.com/ckba_basketball?igsh=MWowN2cybThmem9wcw%3D%3D&utm_source=qr";
          hasChanges = true;
        }

        if (hasChanges) {
          localStorage.setItem('teamcalgary_academy_info', JSON.stringify(updated));
        }
        return updated;
      } catch (e) {
        return initialAcademyInfo;
      }
    }
    return initialAcademyInfo;
  });

  const [programs, setPrograms] = useState<Program[]>(() => {
    const saved = localStorage.getItem('teamcalgary_programs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Program[];
        // Force reset if old titles or structures are found
        const hasOldPrograms = parsed.some(p => 
          p.title.includes('봄,가을 정규수업') || 
          p.title.includes('심화반') || 
          (p.id === 'prog-2' && p.title === '여름특강') ||
          (p.id === 'prog-2' && p.target.includes('전원')) ||
          (p.id === 'prog-1' && p.target.includes('초등학교')) ||
          (p.id === 'prog-4' && p.target.includes('개인 스킬')) ||
          (p.id === 'prog-4' && !p.description.includes('김윤성')) ||
          (p.description && p.description.includes('하프코트')) ||
          (p.description && p.description.includes('160,000'))
        );
        if (hasOldPrograms) {
          localStorage.removeItem('teamcalgary_programs');
          return initialPrograms;
        }
        return parsed.map(p => {
          if (p.target && p.target.includes('심화반')) {
            return {
              ...p,
              target: p.target.replace('기초/취미/심화반', '기초/취미반').replace('심화반', '취미반')
            };
          }
          return p;
        });
      } catch (e) {
        return initialPrograms;
      }
    }
    return initialPrograms;
  });

  const [coaches, setCoaches] = useState<Coach[]>(() => {
    const saved = localStorage.getItem('teamcalgary_coaches');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Coach[];
        const hasOldCoaches = parsed.some(c => 
          c.name.includes('이강림') || 
          c.name.includes('박민우') || 
          c.name.includes('김준서') ||
          c.role.includes('총감독') ||
          c.role.includes('수석코치')
        );
        if (hasOldCoaches) {
          localStorage.removeItem('teamcalgary_coaches');
          return initialCoaches;
        }
        return parsed;
      } catch (e) {
        return initialCoaches;
      }
    }
    return initialCoaches;
  });

  const [articles, setArticles] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('teamcalgary_articles');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as NewsArticle[];
        const filtered = parsed.filter(a => 
          a.id !== 'art-1' && 
          a.id !== 'art-2' && 
          a.id !== 'art-3'
        );
        if (filtered.length !== parsed.length) {
          localStorage.setItem('teamcalgary_articles', JSON.stringify(filtered));
        }
        return filtered;
      } catch (e) {
        return initialArticles;
      }
    }
    return initialArticles;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('teamcalgary_inquiries');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Inquiry[];
        return parsed.map(inq => {
          if (inq.level && inq.level.includes('심화반')) {
            return {
              ...inq,
              level: inq.level.replace('심화반', '취미반')
            };
          }
          return inq;
        });
      } catch (e) {
        return initialInquiries;
      }
    }
    return initialInquiries;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('teamcalgary_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem('teamcalgary_calendar_events');
    return saved ? JSON.parse(saved) : initialCalendarEvents;
  });

  // UI state
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [preselectedProgram, setPreselectedProgram] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Sync states with localStorage on changes
  useEffect(() => {
    localStorage.setItem('teamcalgary_academy_info', JSON.stringify(academyInfo));
  }, [academyInfo]);

  useEffect(() => {
    localStorage.setItem('teamcalgary_programs', JSON.stringify(programs));
  }, [programs]);

  useEffect(() => {
    localStorage.setItem('teamcalgary_coaches', JSON.stringify(coaches));
  }, [coaches]);

  useEffect(() => {
    localStorage.setItem('teamcalgary_articles', JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem('teamcalgary_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('teamcalgary_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('teamcalgary_calendar_events', JSON.stringify(calendarEvents));
  }, [calendarEvents]);

  // Handle scroll event to show scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set the dynamic custom property globally on primary & secondary change
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', settings.primaryColor);
    root.style.setProperty('--brand-secondary', settings.secondaryColor);
  }, [settings]);

  // Reset to initial app defaults (For testing the editable demo)
  const handleResetData = () => {
    setResetConfirmOpen(true);
  };

  const executeResetData = () => {
    localStorage.removeItem('teamcalgary_academy_info');
    localStorage.removeItem('teamcalgary_programs');
    localStorage.removeItem('teamcalgary_coaches');
    localStorage.removeItem('teamcalgary_articles');
    localStorage.removeItem('teamcalgary_inquiries');
    localStorage.removeItem('teamcalgary_settings');
    localStorage.removeItem('teamcalgary_calendar_events');

    setAcademyInfo(initialAcademyInfo);
    setPrograms(initialPrograms);
    setCoaches(initialCoaches);
    setArticles(initialArticles);
    setInquiries(initialInquiries);
    setSettings(initialSettings);
    setCalendarEvents(initialCalendarEvents);
    
    setActiveTab('home');
    setIsAdminOpen(false);
  };

  // Callback to navigate and pre-fill inquiry sheets
  const handleRequestCounsel = (programTitle: string) => {
    setPreselectedProgram(programTitle);
    setActiveTab('contact');
    
    // Smooth scroll down to form
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Parent Inquiry Callback
  const handleInquirySubmit = (newInq: Omit<Inquiry, 'id' | 'date'>) => {
    const fullInq: Inquiry = {
      ...newInq,
      id: `inq-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setInquiries([fullInq, ...inquiries]);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      className="min-h-screen bg-stone-950 flex flex-col justify-between selection:bg-amber-500 selection:text-stone-950 font-sans"
      style={{ fontFamily: settings.fontSans }}
      id="teamcalgary-root"
    >
      {/* Dynamic styles insertion for custom theme support */}
      <style>{`
        :root {
          --brand-primary: ${settings.primaryColor};
          --brand-secondary: ${settings.secondaryColor};
        }
        .text-brand-primary { color: var(--brand-primary); }
        .bg-brand-primary { background-color: var(--brand-primary); }
        .border-brand-primary { border-color: var(--brand-primary); }
        
        .text-brand-secondary { color: var(--brand-secondary); }
        .bg-brand-secondary { background-color: var(--brand-secondary); }
        .border-brand-secondary { border-color: var(--brand-secondary); }
      `}</style>

      <div>
        {/* Header Navbar */}
        <Navbar 
          academyInfo={academyInfo}
          settings={settings}
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            // Auto close admin toggle if user opens normal tab so they aren't confused
            setIsAdminOpen(false);
          }}
          isAdmin={isAdminOpen}
          onAdminClick={() => setIsAdminOpen(!isAdminOpen)}
        />

        {/* Live Admin Workspace if toggled */}
        {isAdminOpen && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <AdminPanel 
              academyInfo={academyInfo}
              setAcademyInfo={setAcademyInfo}
              programs={programs}
              setPrograms={setPrograms}
              coaches={coaches}
              setCoaches={setCoaches}
              articles={articles}
              setArticles={setArticles}
              calendarEvents={calendarEvents}
              setCalendarEvents={setCalendarEvents}
              inquiries={inquiries}
              setInquiries={setInquiries}
              settings={settings}
              setSettings={setSettings}
              onClose={() => setIsAdminOpen(false)}
            />
          </div>
        )}

        {/* Dynamic Route Content based on Selected Tab */}
        <main>
          {activeTab === 'home' && (
            <div>
              {/* High Action Hero Banner */}
              <Hero 
                academyInfo={academyInfo}
                settings={settings}
                onJoinClick={() => setActiveTab('contact')}
                onProgramsClick={() => setActiveTab('programs')}
              />
              
              {/* Quick Philosophy Accent */}
              <div className="bg-stone-900 border-y border-stone-800 text-stone-300 py-12 text-center">
                <div className="max-w-3xl mx-auto px-4">
                  <span className="text-[10px] uppercase font-black tracking-widest block mb-2" style={{ color: settings.secondaryColor }}>
                    Play as One. Share the Joy. Grow Up Together.
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    "{academyInfo.philosophyTitle}"
                  </h3>
                </div>
              </div>

              {/* Programs Teaser Grid */}
              <Programs 
                programs={programs.slice(0, 4)} 
                settings={settings} 
                onInquireClick={handleRequestCounsel} 
              />

              {/* Gallery / Announcement Snippets */}
              <GalleryNews 
                articles={articles.slice(0, 3)} 
                setArticles={setArticles}
                calendarEvents={calendarEvents}
                setCalendarEvents={setCalendarEvents}
                settings={settings} 
              />
              
            </div>
          )}

          {activeTab === 'programs' && (
            <Programs 
              programs={programs} 
              settings={settings} 
              onInquireClick={handleRequestCounsel} 
            />
          )}

          {activeTab === 'coaches' && (
            <Coaches coaches={coaches} settings={settings} />
          )}

          {activeTab === 'news' && (
            <GalleryNews 
              articles={articles} 
              setArticles={setArticles} 
              calendarEvents={calendarEvents}
              setCalendarEvents={setCalendarEvents}
              settings={settings} 
            />
          )}

          {activeTab === 'contact' && (
            <div>
              <Contact 
                academyInfo={academyInfo} 
                settings={settings} 
                preselectedProgram={preselectedProgram}
                onInquirySubmit={handleInquirySubmit}
              />
            </div>
          )}
        </main>
      </div>

      {/* Footer Block */}
      <footer className="bg-stone-950 border-t border-stone-850 text-stone-400 py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-8 border-b border-stone-900">
            {/* Academy Branding Footer cell */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-white text-lg tracking-tight uppercase">
                  스포츠그라운드 (Sports Ground)
                </span>
              </div>
              <div className="text-xs text-stone-500 leading-relaxed font-sans space-y-3 pr-2">
                <p>
                  스포츠그라운드(Sports Ground)는 캘거리 지역 유소년들에게 체계적이고 즐거운 스포츠 경험을 제공하는 전문 법인입니다.
                </p>
                <p>
                  우리는 모든 아이가 인생의 첫 스포츠를 부담 없이 시작해, 이를 평생의 건강한 취미로 이어나갈 수 있도록 든든한 발판이 되어 주고자 합니다. 경쟁과 훈련을 넘어 함께 땀 흘리는 기쁨을 가르치는 것이 우리의 미션입니다.
                </p>
                <p>
                  그 첫걸음으로 유소년 농구 전문 브랜드 '팀 캘거리'를 5년째 성공적으로 운영해 오고 있으며, 이를 시작으로 축구, 배드민턴 등 아이들을 위한 다양한 스포츠 종목을 순차적으로 확장해 나갈 계획입니다. 캘거리 유소년 스포츠의 새로운 기준, 스포츠그라운드가 함께합니다.
                </p>
              </div>
            </div>

            {/* Address/Contact Details with School List */}
            <div className="text-xs space-y-3">
              <h4 className="font-black text-stone-300 uppercase tracking-wider text-[11px] mb-2">아카데미 연락 및 수업 안내</h4>
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-stone-400 leading-relaxed font-bold">캐나다 캘거리 (체육관 대관 강습 진행)</span>
              </p>
              
              {/* Gym Locations */}
              <div className="bg-stone-950/80 border border-stone-800 p-3.5 space-y-2.5 rounded-none shadow-xl">
                <p className="text-xs font-black uppercase text-amber-500 tracking-widest font-sport italic">현재 강습 운영 체육관</p>
                <div className="space-y-2 text-stone-300 font-sans">
                  <div className="flex justify-between items-center border-b border-stone-900/80 pb-2">
                    <span className="font-extrabold text-sm tracking-tight text-stone-100">JCS High School</span>
                    <span className="text-[10px] font-black tracking-wider uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 border border-amber-500/15 font-sport italic">Saturday</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-stone-900/80 pb-2">
                    <span className="font-extrabold text-sm tracking-tight text-stone-100">St. Francis High School</span>
                    <span className="text-[10px] font-black tracking-wider uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 border border-amber-500/15 font-sport italic">Sunday</span>
                  </div>
                  <div className="flex justify-between items-center pb-0.5">
                    <span className="font-extrabold text-sm tracking-tight text-stone-100">Lycée Intl. de Calgary</span>
                    <span className="text-[10px] font-black tracking-wider uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 border border-amber-500/15 font-sport italic">Summer</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <p className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-stone-500 shrink-0" />
                  <span className="text-stone-400 font-mono font-bold">{academyInfo.phone} <span className="text-stone-500 text-[10px]">(대표상담)</span></span>
                </p>
                <p className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-stone-500 shrink-0" />
                  <span className="text-stone-400 font-mono font-bold">587-973-2006 <span className="text-stone-500 text-[10px]">(영어상담 한혜영 매니저)</span></span>
                </p>
              </div>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-stone-500 shrink-0" />
                <span className="text-stone-400 font-mono">{academyInfo.email}</span>
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-xs space-y-2">
              <h4 className="font-black text-stone-300 uppercase tracking-wider text-[11px] mb-3">바로가기 메뉴</h4>
              <div className="grid grid-cols-2 gap-2 text-stone-400">
                <span className="hover:text-amber-500 cursor-pointer text-left" onClick={() => { setActiveTab('home'); setIsAdminOpen(false); }}>메인 홈</span>
                <span className="hover:text-amber-500 cursor-pointer text-left" onClick={() => { setActiveTab('programs'); setIsAdminOpen(false); }}>강습안내</span>
                <span className="hover:text-amber-500 cursor-pointer text-left" onClick={() => { setActiveTab('coaches'); setIsAdminOpen(false); }}>코치 및 스태프</span>
                <span className="hover:text-amber-500 cursor-pointer text-left" onClick={() => { setActiveTab('news'); setIsAdminOpen(false); }}>소식뉴스</span>
                <span className="hover:text-amber-500 cursor-pointer text-left" onClick={() => { setActiveTab('contact'); setIsAdminOpen(false); }}>가입신청</span>
              </div>
            </div>

            {/* Admin Bypass quick toggle cell */}
            <div className="text-xs space-y-4">
              <h4 className="font-black text-stone-300 uppercase tracking-wider text-[11px] mb-3">시스템 데모 관리</h4>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setIsAdminOpen(!isAdminOpen)}
                  className="w-full py-2 px-3 bg-stone-900 hover:bg-stone-850 text-stone-300 border border-stone-800 hover:border-stone-700 text-left rounded-xl transition-all font-bold text-[10px] flex items-center justify-between"
                >
                  <span className="flex items-center space-x-1.5 text-stone-300">
                    <Settings className="w-3.5 h-3.5 text-amber-500" />
                    <span>원클릭 데모 관리 스위치</span>
                  </span>
                  <span className="px-1 bg-amber-500/25 text-amber-500 rounded text-[9px] font-mono leading-none py-0.5">ADMIN</span>
                </button>

                <button
                  onClick={handleResetData}
                  className="w-full py-2 px-3 bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-950/40 text-left rounded-xl transition-all font-bold text-[10px] flex items-center space-x-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>데모 편집 내용 공장 리셋</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-stone-600 font-medium">
            <div className="space-y-1.5 text-left">
              <p>© 2026 {academyInfo.name}. Inspired by NBA Phoenix Suns. All Rights Reserved.</p>
              <p className="text-[11px] text-stone-500 font-sans tracking-wide">
                🏀 법인 스포츠그라운드 소속 | 🤝 후원 : 캘거리한인농구협회 (CKBA)
              </p>
            </div>
            
            <div className="flex items-center space-x-3 flex-wrap gap-y-2 mt-4 md:mt-0">
              <span className="text-[11px] uppercase font-black tracking-widest text-stone-500 mr-1">SNS 바로가기:</span>
              <a 
                href={academyInfo.instagramLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-all flex items-center gap-2 bg-stone-900 hover:bg-stone-850 hover:border-stone-700 px-4 py-2.5 rounded-xl text-xs font-bold border border-stone-800" 
                title="팀 캘거리 인스타그램"
              >
                <Instagram className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span className="text-stone-200">팀 인스타그램</span>
              </a>
              <a 
                href={academyInfo.ckbaInstagramLink || "https://www.instagram.com/ckba_basketball?igsh=MWowN2cybThmem9wcw%3D%3D&utm_source=qr"} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-all flex items-center gap-2 bg-stone-900 hover:bg-stone-850 hover:border-stone-700 px-4 py-2.5 rounded-xl text-xs font-bold border border-stone-800" 
                title="캘거리농구협회 인스타그램"
              >
                <Instagram className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span className="text-stone-200">협회 인스타</span>
              </a>
              <a 
                href={academyInfo.youtubeLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-all flex items-center gap-2 bg-stone-900 hover:bg-stone-850 hover:border-stone-700 px-4 py-2.5 rounded-xl text-xs font-bold border border-stone-800" 
                title="협회 유튜브"
              >
                <Youtube className="w-4.5 h-4.5 text-red-500 shrink-0" />
                <span className="text-stone-200">협회 유튜브</span>
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Scroll up back to top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-[80] p-3 bg-orange-600 hover:bg-orange-500 hover:scale-105 active:scale-95 text-white rounded-full shadow-2xl transition-all border border-orange-400/20 animate-fade-in"
          title="위로 이동"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Database Reset Dialog */}
      <ConfirmDialog
        isOpen={resetConfirmOpen}
        title="편집 내역 전체 리셋"
        message="아카데미 원래 홍보 설정(기본값 및 피닉스 선즈 테마)으로 완벽하게 원상 복원하시겠습니까?&#10;&#10;작성하신 모든 소식 기사, 등록 상담 내역, 맟춤 아카데미 정보 등의 로컬 변경 세션 정보가 영구 소실됩니다."
        confirmText="전체 초기화"
        cancelText="돌아가기"
        isDamage={true}
        onConfirm={executeResetData}
        onCancel={() => setResetConfirmOpen(false)}
      />

    </div>
  );
}
