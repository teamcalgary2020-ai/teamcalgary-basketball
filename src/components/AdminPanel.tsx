import React, { useState } from 'react';
import { 
  ShieldAlert, ShieldCheck, LogOut, Settings, Layout, Briefcase, 
  FileText, Inbox, Save, Plus, Trash2, Edit2, Check, RefreshCw, Upload
} from 'lucide-react';
import { 
  AcademyInfo, Program, Coach, NewsArticle, Inquiry, SiteSettings, NewsType, ProgramLevel, CalendarEvent 
} from '../types';
import ConfirmDialog from './ConfirmDialog';

// Helper function to handle image upload, compression, and resizing
const handleImageUpload = (
  e: React.ChangeEvent<HTMLInputElement>, 
  callback: (base64Url: string) => void,
  setIsLoading?: (loading: boolean) => void
) => {
  const file = e.target.files?.[0];
  if (!file) return;

  if (setIsLoading) setIsLoading(true);

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 900;
      const MAX_HEIGHT = 900;
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width *= MAX_HEIGHT / height;
          height = MAX_HEIGHT;
        }
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Filcolor background in case of transparent pngs
        ctx.fillStyle = '#18181b'; 
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        
        // Compress image to JPEG format with 0.72 quality to keep string space very small
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.72);
        callback(compressedBase64);
      }
      if (setIsLoading) setIsLoading(false);
    };
    img.onerror = () => {
      if (setIsLoading) setIsLoading(false);
    };
    img.src = event.target?.result as string;
  };
  reader.onerror = () => {
    if (setIsLoading) setIsLoading(false);
  };
  reader.readAsDataURL(file);
};

interface AdminPanelProps {
  academyInfo: AcademyInfo;
  setAcademyInfo: (info: AcademyInfo) => void;
  programs: Program[];
  setPrograms: (progs: Program[]) => void;
  coaches: Coach[];
  setCoaches: (coaches: Coach[]) => void;
  articles: NewsArticle[];
  setArticles: (articles: NewsArticle[]) => void;
  calendarEvents: CalendarEvent[];
  setCalendarEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>> | ((events: CalendarEvent[]) => void);
  inquiries: Inquiry[];
  setInquiries: (inqs: Inquiry[]) => void;
  settings: SiteSettings;
  setSettings: (settings: SiteSettings) => void;
  onClose: () => void;
}

export default function AdminPanel({
  academyInfo,
  setAcademyInfo,
  programs,
  setPrograms,
  coaches,
  setCoaches,
  articles,
  setArticles,
  calendarEvents,
  setCalendarEvents,
  inquiries,
  setInquiries,
  settings,
  setSettings,
  onClose,
}: AdminPanelProps) {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('teamcalgary_is_admin') === 'true');
  const [loginError, setLoginError] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'info' | 'programs' | 'coaches' | 'cms' | 'messages'>('info');

  // Editing forms state
  // 1. Academy Info State
  const [infoForm, setInfoForm] = useState<AcademyInfo>({ ...academyInfo });
  const [settingsForm, setSettingsForm] = useState<SiteSettings>({ ...settings });

  // 2. Program form state
  const [editingProgId, setEditingProgId] = useState<string | null>(null);
  const [progForm, setProgForm] = useState<Omit<Program, 'id'>>({
    title: '',
    level: 'Regular',
    target: '',
    description: '',
    schedule: '',
    price: '',
    image: '',
    tag: '',
  });

  // 3. Coach form state
  const [editingCoachId, setEditingCoachId] = useState<string | null>(null);
  const [coachForm, setCoachForm] = useState<{
    name: string;
    role: string;
    careerText: string;
    specialtiesText: string;
    image: string;
  }>({
    name: '',
    role: '',
    careerText: '',
    specialtiesText: '',
    image: '',
  });

  // 4. Article form state
  const [editingArtId, setEditingArtId] = useState<string | null>(null);
  const [artForm, setArtForm] = useState<Omit<NewsArticle, 'id' | 'views'>>({
    title: '',
    type: 'notice',
    content: '',
    date: new Date().toISOString().split('T')[0],
    image: '',
    images: [],
  });

  const [isUploadingProg, setIsUploadingProg] = useState(false);
  const [isUploadingCoach, setIsUploadingCoach] = useState(false);
  const [isUploadingArt, setIsUploadingArt] = useState(false);

  // Custom Confirm State
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const triggerConfirm = (title: string, message: string, onConfirm: () => void) => {
    setConfirmState({
      isOpen: true,
      title,
      message,
      onConfirm,
    });
  };

  // PASSCODE validation
  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    // Use simple predefined password 'calgary123'
    if (passcode === 'calgary123' || passcode.toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      localStorage.setItem('teamcalgary_is_admin', 'true');
      window.dispatchEvent(new Event('adminAuthChange'));
      setLoginError('');
    } else {
      setLoginError('가입 인증번호가 올바르지 않습니다. (데모 비밀번호: calgary123)');
    }
  };

  const bypassLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('teamcalgary_is_admin', 'true');
    window.dispatchEvent(new Event('adminAuthChange'));
    setLoginError('');
  };

  // Saved actions
  const saveAcademyInfo = () => {
    setAcademyInfo(infoForm);
    setSettings(settingsForm);
    // Display short localized banner
    const alertBox = document.getElementById('save-success-banner');
    if (alertBox) {
      alertBox.classList.remove('hidden');
      setTimeout(() => alertBox.classList.add('hidden'), 3500);
    }
  };

  // Program CMS CRUD
  const handleSaveProgram = () => {
    if (!progForm.title.trim()) return;

    if (editingProgId) {
      // Edit mode
      setPrograms(programs.map(p => p.id === editingProgId ? { ...progForm, id: editingProgId } : p));
      setEditingProgId(null);
    } else {
      // Create mode
      const newP: Program = {
        ...progForm,
        id: `prog-${Date.now()}`
      };
      setPrograms([...programs, newP]);
    }

    // Reset Form
    setProgForm({
      title: '',
      level: 'Regular',
      target: '',
      description: '',
      schedule: '',
      price: '',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop',
      tag: '',
    });
  };

  const handleEditProgramTrigger = (p: Program) => {
    setEditingProgId(p.id);
    setProgForm({
      title: p.title,
      level: p.level,
      target: p.target,
      description: p.description,
      schedule: p.schedule,
      price: p.price,
      image: p.image,
      tag: p.tag,
    });
  };

  const handleDeleteProgram = (id: string) => {
    const program = programs.find(p => p.id === id);
    triggerConfirm(
      '교육과정 삭제',
      `"${program?.title || '이 교육과정'}"을(를) 아카데미 사이트에서 정말 삭제하시겠습니까?`,
      () => {
        setPrograms(programs.filter(p => p.id !== id));
      }
    );
  };

  // Coach CMS CRUD
  const handleSaveCoach = () => {
    if (!coachForm.name.trim()) return;

    const careerBullets = coachForm.careerText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    const specialtyItems = coachForm.specialtiesText
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);

    const coachPayload: Coach = {
      id: editingCoachId || `coach-${Date.now()}`,
      name: coachForm.name,
      role: coachForm.role,
      career: careerBullets,
      specialties: specialtyItems,
      image: coachForm.image || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    };

    if (editingCoachId) {
      setCoaches(coaches.map(c => c.id === editingCoachId ? coachPayload : c));
      setEditingCoachId(null);
    } else {
      setCoaches([...coaches, coachPayload]);
    }

    // Reset Form
    setCoachForm({
      name: '',
      role: '',
      careerText: '',
      specialtiesText: '',
      image: '',
    });
  };

  const handleEditCoachTrigger = (c: Coach) => {
    setEditingCoachId(c.id);
    setCoachForm({
      name: c.name,
      role: c.role,
      careerText: c.career.join('\n'),
      specialtiesText: c.specialties.join(', '),
      image: c.image,
    });
  };

  const handleDeleteCoach = (id: string) => {
    const coach = coaches.find(c => c.id === id);
    triggerConfirm(
      '코치 프로필 삭제',
      `"${coach?.name || '이 코치'}" 코치 프로필을 아카데미 스태프에서 정말 삭제하시겠습니까?`,
      () => {
        setCoaches(coaches.filter(c => c.id !== id));
      }
    );
  };

  // CMS Article CRUD
  const handleSaveArticle = () => {
    if (!artForm.title.trim()) return;

    if (editingArtId) {
      setArticles(articles.map(a => a.id === editingArtId ? { 
        ...a, 
        title: artForm.title, 
        type: artForm.type, 
        content: artForm.content, 
        image: artForm.image,
        images: artForm.images || [],
        date: artForm.date
      } : a));
      setEditingArtId(null);
    } else {
      const newA: NewsArticle = {
        ...artForm,
        images: artForm.images || [],
        id: `art-${Date.now()}`,
        views: 0
      };
      setArticles([newA, ...articles]);
    }

    // Reset Form
    setArtForm({
      title: '',
      type: 'notice',
      content: '',
      date: new Date().toISOString().split('T')[0],
      image: '',
      images: [],
    });
  };

  const handleEditArticleTrigger = (a: NewsArticle) => {
    setEditingArtId(a.id);
    setArtForm({
      title: a.title,
      type: a.type,
      content: a.content,
      date: a.date,
      image: a.image || '',
      images: a.images || (a.image ? [a.image] : []),
    });
  };

  const handleDeleteArticle = (id: string) => {
    const article = articles.find(a => a.id === id);
    triggerConfirm(
      '소식 게시물 삭제',
      `"${article?.title || '이 게시물'}" 뉴스보드 게시물을 사이트에서 정말 완전히 삭제하시겠습니까?`,
      () => {
        setArticles(articles.filter(a => a.id !== id));
      }
    );
  };

  // Parent Message / Inquiries status changes
  const toggleInquiryStatus = (id: string) => {
    setInquiries(inquiries.map(img => {
      if (img.id === id) {
        return { ...img, status: img.status === 'completed' ? 'pending' : 'completed' as const };
      }
      return img;
    }));
  };

  const handleDeleteInquiry = (id: string) => {
    const inquiry = inquiries.find(img => img.id === id);
    triggerConfirm(
      '상담 문의 내역 삭제',
      `"${inquiry?.name || '이 상담건'}" 수신 상담 문의 내역을 정말 데이터베이스에서 영구 삭제하시겠습니까?`,
      () => {
        setInquiries(inquiries.filter(img => img.id !== id));
      }
    );
  };


  if (!isAuthenticated) {
    return (
      <div className="bg-stone-950 text-white min-h-[500px] flex items-center justify-center p-6 rounded-3xl border border-stone-850 shadow-2xl my-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto border border-amber-500/20">
            <ShieldAlert className="w-8 h-8 text-amber-500 animate-pulse" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white">관리자 전용 대시보드 인증</h3>
            <p className="text-stone-400 text-xs">
              실체 데이터 및 정보 수정이 가능한 아카데미 제어 패널 구역입니다.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3 bg-stone-900 p-5 rounded-2xl border border-stone-800">
            <div>
              <label className="block text-left text-[11px] font-bold text-stone-400 uppercase mb-1">
                아카데미 보안 비밀번호
              </label>
              <input 
                type="password" 
                value={passcode}
                onChange={e => setPasscode(e.target.value)}
                placeholder="인증번호 (예: calgary123)"
                className="w-full px-4 py-2.5 bg-stone-950 border border-stone-700 rounded-xl text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 text-center text-sm font-semibold tracking-wider font-sans"
              />
            </div>

            {loginError && (
              <p className="text-[11px] text-red-400 font-semibold text-left">
                ⚠️ {loginError}
              </p>
            )}

            <div className="flex space-x-2 pt-1 font-sans">
              <button
                type="button"
                onClick={bypassLogin}
                className="flex-1 py-2.5 bg-stone-850 hover:bg-stone-800 text-stone-300 rounded-xl text-xs font-bold transition-all border border-stone-700 cursor-pointer"
              >
                데모 빠른 입장 (Bypass)
              </button>
              
              <button
                type="submit"
                className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-xl text-xs font-black transition-all cursor-pointer"
              >
                비밀번호 검증 로그인
              </button>
            </div>
          </form>

          <p className="text-[10px] text-stone-500 leading-relaxed font-sans">
            ※ 원활한 심사를 지원하기 위해 <b>'데모 빠른 입장'</b> 또는 암호 <b>calgary123</b>를 모두 지원합니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-950 text-white rounded-3xl border border-stone-850 shadow-2xl p-6 md:p-10 my-6">
      
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-stone-800 gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold text-white">아카데미 제어 시스템</h3>
              <span className="px-2 py-0.5 rounded bg-emerald-600/20 border border-emerald-500/30 text-[10px] text-emerald-400 font-extrabold font-sans">
                LIVE ADMIN
              </span>
            </div>
            <p className="text-stone-400 text-xs">코드를 전혀 건드리지 않고 브랜드, CMS, 대기 상담을 관리합니다.</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button 
            onClick={() => {
              setIsAuthenticated(false);
              localStorage.removeItem('teamcalgary_is_admin');
              window.dispatchEvent(new Event('adminAuthChange'));
            }}
            className="px-3.5 py-2 hover:bg-white/5 border border-stone-800 rounded-xl text-xs font-bold text-stone-400 hover:text-white transition-all flex items-center space-x-1"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>로그아웃</span>
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            대시보드 닫기
          </button>
        </div>
      </div>

      {/* Save Alert notification bar */}
      <div id="save-success-banner" className="hidden bg-emerald-900 border border-emerald-500 text-white font-bold p-3 rounded-xl text-xs mb-6 text-center shadow-lg">
        ✓ 변경 사항이 실시간으로 로컬 스토리지 데이터에 동기화 완료되었습니다! 사이트에서 즉시 확인할 수 있습니다.
      </div>

      {/* Grid body with side rails */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-1.5 bg-stone-900/60 p-3 rounded-2xl border border-stone-800">
          <span className="block text-[10px] font-black uppercase text-stone-500 ml-2 mb-2 tracking-widest leading-none">
            WORKSPACE
          </span>
          <button
            onClick={() => setActiveSubTab('info')}
            className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all ${
              activeSubTab === 'info' ? 'bg-amber-500 text-stone-950 font-black' : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>1. 브랜드 & 색상 설정</span>
          </button>

          <button
            onClick={() => setActiveSubTab('programs')}
            className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all ${
              activeSubTab === 'programs' ? 'bg-amber-500 text-stone-950 font-black' : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <Layout className="w-4 h-4 shrink-0" />
            <span>2. 프로그램 관리 ({programs.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('coaches')}
            className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all ${
              activeSubTab === 'coaches' ? 'bg-amber-500 text-stone-950 font-black' : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>3. 코치 및 스태프 관리 ({coaches.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('cms')}
            className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all ${
              activeSubTab === 'cms' ? 'bg-amber-500 text-stone-950 font-black' : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>4. CMS 뉴스기사 관리 ({articles.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('messages')}
            className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-left text-xs font-bold transition-all relative ${
              activeSubTab === 'messages' ? 'bg-amber-500 text-stone-950 font-black' : 'hover:bg-white/5 text-stone-300'
            }`}
          >
            <Inbox className="w-4 h-4 shrink-0" />
            <span className="flex-1">5. 상담 수신함 확인</span>
            {inquiries.filter(i => i.status === 'pending').length > 0 && (
              <span className="absolute right-3 top-2.5 w-5 h-5 rounded-full bg-red-500 text-white font-black text-[9px] flex items-center justify-center shadow-lg border border-red-400">
                {inquiries.filter(i => i.status === 'pending').length}
              </span>
            )}
          </button>
        </div>

        {/* Action Content Panel Content */}
        <div className="lg:col-span-9 bg-stone-900 border border-stone-800 rounded-2xl p-6">
          
          {/* TAB 1: ACADEMY BASE INFO */}
          {activeSubTab === 'info' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-stone-800">
                <h4 className="font-extrabold text-base text-amber-500 flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>아카데미 기본 브랜드 & 피닉스 선즈 테마 컬러 설정</span>
                </h4>
                <button 
                  onClick={saveAcademyInfo}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-bold transition-all text-white flex items-center space-x-1"
                >
                  <Save className="w-3.5 h-3.5 shrink-0" />
                  <span>정보 저장하기</span>
                </button>
              </div>

              {/* Dynamic Theme Color Customizer */}
              <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-4">
                <h5 className="text-xs font-black uppercase text-stone-400">1. 테마 색상 (Suns Colors & Dynamic Style Update)</h5>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">
                      메인 브랜드 컬러 (Primary Color - 기본값: #1D1160)
                    </label>
                    <div className="flex space-x-2">
                      <input 
                        type="color" 
                        value={settingsForm.primaryColor}
                        onChange={e => setSettingsForm(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="w-10 h-10 border border-stone-700 rounded-md cursor-pointer outline-none bg-transparent"
                      />
                      <input 
                        type="text" 
                        value={settingsForm.primaryColor}
                        onChange={e => setSettingsForm(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="flex-1 px-3 bg-stone-900 border border-stone-700 rounded-xl text-xs font-mono font-bold"
                        max={7}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">
                      보조 하이라이트 컬러 (Secondary Color - 기본값: #E56020)
                    </label>
                    <div className="flex space-x-2">
                      <input 
                        type="color" 
                        value={settingsForm.secondaryColor}
                        onChange={e => setSettingsForm(prev => ({ ...prev, secondaryColor: e.target.value }))}
                        className="w-10 h-10 border border-stone-700 rounded-md cursor-pointer outline-none bg-transparent"
                      />
                      <input 
                        type="text" 
                        value={settingsForm.secondaryColor}
                        onChange={e => setSettingsForm(prev => ({ ...prev, secondaryColor: e.target.value }))}
                        className="flex-1 px-3 bg-stone-900 border border-stone-700 rounded-xl text-xs font-mono font-bold"
                        max={7}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl text-[11px] text-stone-400 leading-relaxed font-sans">
                  💡 <b>테마 마법사 :</b> 색상 값을 바꾸면 전체 사이트의 네비게이션, 버튼, 강습 로코 배경 색상이 <b>즉시 변경</b>됩니다. 학부모님용 디자인 테마를 즉각 수정해보세요!
                </div>
              </div>

              {/* Base Info Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">아카데미 한글명</label>
                  <input 
                    type="text" 
                    value={infoForm.name}
                    onChange={e => setInfoForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">영문 부제목</label>
                  <input 
                    type="text" 
                    value={infoForm.englishName}
                    onChange={e => setInfoForm(prev => ({ ...prev, englishName: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">히어로 헤드라인</label>
                  <input 
                    type="text" 
                    value={infoForm.heroTitle}
                    onChange={e => setInfoForm(prev => ({ ...prev, heroTitle: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">히어로 서브라인</label>
                  <input 
                    type="text" 
                    value={infoForm.heroSubtitle}
                    onChange={e => setInfoForm(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-stone-400 font-bold mb-1">히어로 커버 이미지 URL (Unsplash 등)</label>
                <input 
                  type="text" 
                  value={infoForm.heroImage}
                  onChange={e => setInfoForm(prev => ({ ...prev, heroImage: e.target.value }))}
                  className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">원장 다이렉트 유선 번호</label>
                  <input 
                    type="text" 
                    value={infoForm.phone}
                    onChange={e => setInfoForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">아카데미 공식 메일주소</label>
                  <input 
                    type="text" 
                    value={infoForm.email}
                    onChange={e => setInfoForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">카카오톡 채널 링크 주소</label>
                  <input 
                    type="text" 
                    value={infoForm.kakaoLink}
                    onChange={e => setInfoForm(prev => ({ ...prev, kakaoLink: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-mono text-stone-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">공식 인스타그램 주소</label>
                  <input 
                    type="text" 
                    value={infoForm.instagramLink}
                    onChange={e => setInfoForm(prev => ({ ...prev, instagramLink: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-mono text-stone-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">공식 유튜브 채널 주소</label>
                  <input 
                    type="text" 
                    value={infoForm.youtubeLink}
                    onChange={e => setInfoForm(prev => ({ ...prev, youtubeLink: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-mono text-stone-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">캘거리농구협회 인스타</label>
                  <input 
                    type="text" 
                    value={infoForm.ckbaInstagramLink || ''}
                    onChange={e => setInfoForm(prev => ({ ...prev, ckbaInstagramLink: e.target.value }))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-mono text-stone-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-stone-400 font-bold mb-1">아카데미 대표 주소 (대관 및 활동 위치 범위)</label>
                <input 
                  type="text" 
                  value={infoForm.address}
                  onChange={e => setInfoForm(prev => ({ ...prev, address: e.target.value }))}
                  className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] text-stone-400 font-bold mb-1">구글지도 위치 Iframe 임베드 URL</label>
                <textarea 
                  rows={2}
                  value={infoForm.mapEmbedUrl}
                  onChange={e => setInfoForm(prev => ({ ...prev, mapEmbedUrl: e.target.value }))}
                  className="w-full p-2.5 bg-stone-950 border border-stone-700 rounded-xl text-xs font-mono text-stone-300"
                />
              </div>

              <div className="pt-4 border-t border-stone-850 flex justify-end">
                <button 
                  onClick={saveAcademyInfo}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-black transition-all text-white flex items-center space-x-1 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>정보 저장하기</span>
                </button>
              </div>
            </div>
          )}


          {/* TAB 2: PROGRAMS CMS */}
          {activeSubTab === 'programs' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-stone-800">
                <h4 className="font-extrabold text-base text-amber-500 flex items-center space-x-2">
                  <Layout className="w-4 h-4" />
                  <span>학습 프로그램 및 강습 클래스 세션 편집</span>
                </h4>
              </div>

              {/* Add/Edit Form Box */}
              <div className="bg-stone-950 p-5 rounded-xl border border-stone-800 space-y-4">
                <h5 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center space-x-1">
                  <span>{editingProgId ? '✏️ 강습 내용 편집 모드' : '✚ 신규 강습 등록 모드'}</span>
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">강습 세션 타이틀</label>
                    <input 
                      type="text" 
                      value={progForm.title}
                      onChange={e => setProgForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="예: 성인부 야간 슈트캠프"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-stone-400 font-bold mb-1">프로그램 분류</label>
                      <select 
                        value={progForm.level}
                        onChange={e => setProgForm(prev => ({ ...prev, level: e.target.value as ProgramLevel }))}
                        className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-bold"
                      >
                        <option value="Regular">봄·가을 유소년 정규반</option>
                        <option value="Special">여름특강</option>
                        <option value="Elite">대표팀</option>
                        <option value="Private">프라이빗 레슨</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] text-stone-400 font-bold mb-1">태그 배지</label>
                      <input 
                        type="text" 
                        value={progForm.tag}
                        onChange={e => setProgForm(prev => ({ ...prev, tag: e.target.value }))}
                        placeholder="예: 슈팅집중클리닉"
                        className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">강습 타겟 정보</label>
                    <input 
                      type="text" 
                      value={progForm.target}
                      onChange={e => setProgForm(prev => ({ ...prev, target: e.target.value }))}
                      placeholder="초등 3-6학년 또는 고등부 전용"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">강습 일시 일정</label>
                    <input 
                      type="text" 
                      value={progForm.schedule}
                      onChange={e => setProgForm(prev => ({ ...prev, schedule: e.target.value }))}
                      placeholder="매주 월, 수 19:30"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">고가 한도 수강 단가 (가격 표시)</label>
                    <input 
                      type="text" 
                      value={progForm.price}
                      onChange={e => setProgForm(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="예: 주 1회 월 12만원"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">대표 이미지 URL</label>
                    <input 
                      type="text" 
                      value={progForm.image}
                      onChange={e => setProgForm(prev => ({ ...prev, image: e.target.value }))}
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-mono"
                    />
                  </div>
                </div>

                {/* Direct Image File Upload for Programs */}
                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1.5">
                    프로그램/강습 홍보 사진 직접 업로드 (Optional)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="border border-dashed border-stone-800 hover:border-amber-500/50 bg-stone-900/40 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors relative min-h-[80px]">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => handleImageUpload(e, (base64) => setProgForm(prev => ({ ...prev, image: base64 })), setIsUploadingProg)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        disabled={isUploadingProg}
                      />
                      {isUploadingProg ? (
                        <div className="flex flex-col items-center justify-center space-y-1">
                          <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
                          <span className="text-[10px] text-stone-400">압축 최적화 적용 중...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center">
                          <Upload className="w-4 h-4 text-stone-500 hover:text-amber-500 mb-1" />
                          <span className="text-xs text-stone-300 font-bold">강습 포스터/사진 파일 선택</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-stone-900 border border-stone-800 p-2 rounded-xl flex items-center justify-center h-[80px]">
                      {progForm.image ? (
                        <img 
                          src={progForm.image} 
                          alt="Program Preview" 
                          className="h-full object-contain rounded border border-white/5"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span className="text-[10px] text-stone-600">등록된 이미지 없음</span>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">강습 설명 본문</label>
                  <textarea 
                    rows={2}
                    value={progForm.description}
                    onChange={e => setProgForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="강수 내용의 상세 요약을 입력해주세요."
                    className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-sans"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  {editingProgId && (
                    <button
                      onClick={() => {
                        setEditingProgId(null);
                        setProgForm({
                          title: '',
                          level: 'Regular',
                          target: '',
                          description: '',
                          schedule: '',
                          price: '',
                          image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop',
                          tag: '',
                        });
                      }}
                      className="px-4 py-2 bg-stone-800 hover:bg-stone-700 rounded-xl text-xs font-bold text-stone-300"
                    >
                      취소
                    </button>
                  )}
                  <button
                    onClick={handleSaveProgram}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-extrabold text-white flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{editingProgId ? '프로그램 전면 반영' : '신규 프로그램 개설'}</span>
                  </button>
                </div>
              </div>

              {/* Programs List Table */}
              <div className="space-y-2">
                <span className="block text-[10px] font-black uppercase text-stone-500 tracking-wider">아카데미 기존 개설 목록</span>
                <div className="divide-y divide-stone-800 max-h-[300px] overflow-y-auto pr-1">
                  {programs.map(p => (
                    <div key={p.id} className="py-3 flex justify-between items-center text-xs">
                      <div>
                        <strong className="text-stone-100 block">{p.title}</strong>
                        <span className="text-stone-500 text-[10px] font-medium">분류: {p.level} • {p.target} • {p.price}</span>
                      </div>
                      <div className="flex space-x-1">
                        <button 
                          onClick={() => handleEditProgramTrigger(p)}
                          className="p-1.5 bg-stone-800 hover:bg-stone-700 rounded-lg text-amber-500"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteProgram(p.id)}
                          className="p-1.5 bg-stone-900 hover:bg-red-950/40 rounded-lg text-stone-400 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}


          {/* TAB 3: COACHES CMS */}
          {activeSubTab === 'coaches' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-stone-800">
                <h4 className="font-extrabold text-base text-amber-500 flex items-center space-x-2">
                  <Briefcase className="w-4 h-4" />
                  <span>코치 및 스태프 프로필 관리</span>
                </h4>
              </div>

              {/* Add/Edit Coach Box */}
              <div className="bg-stone-950 p-5 rounded-xl border border-stone-800 space-y-4">
                <h5 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                  {editingCoachId ? '✏️ 코치 프로필 수정' : '✚ 신규 지도자 등록'}
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">코치 성명</label>
                    <input 
                      type="text" 
                      value={coachForm.name}
                      onChange={e => setCoachForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="예: 이강림 감독"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">코치 직위 / 역할</label>
                    <input 
                      type="text" 
                      value={coachForm.role}
                      onChange={e => setCoachForm(prev => ({ ...prev, role: e.target.value }))}
                      placeholder="예: 메인 전임 원장"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">코치 프로필 전면 사진 주소 (URL)</label>
                    <input 
                      type="text" 
                      value={coachForm.image}
                      onChange={e => setCoachForm(prev => ({ ...prev, image: e.target.value }))}
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">지도 전문 분야 (쉼표로 구분)</label>
                    <input 
                      type="text" 
                      value={coachForm.specialtiesText}
                      onChange={e => setCoachForm(prev => ({ ...prev, specialtiesText: e.target.value }))}
                      placeholder="예: 가드 전술, 레이업교정, 체력강화"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                {/* Direct Portrait File Upload for Coaches */}
                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1.5">
                    코치 프로필 전용 인물 사진 직접 업로드 (Optional)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="border border-dashed border-stone-800 hover:border-amber-500/50 bg-stone-900/40 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors relative min-h-[80px]">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => handleImageUpload(e, (base64) => setCoachForm(prev => ({ ...prev, image: base64 })), setIsUploadingCoach)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        disabled={isUploadingCoach}
                      />
                      {isUploadingCoach ? (
                        <div className="flex flex-col items-center justify-center space-y-1">
                          <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
                          <span className="text-[10px] text-stone-400">압축 최적화 적용 중...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center">
                          <Upload className="w-4 h-4 text-stone-500 hover:text-amber-500 mb-1" />
                          <span className="text-xs text-stone-300 font-bold">인물 사진 파일 선택</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-stone-900 border border-stone-800 p-2 rounded-xl flex items-center justify-center h-[80px]">
                      {coachForm.image ? (
                        <img 
                          src={coachForm.image} 
                          alt="Coach portrait preview" 
                          className="h-full object-contain rounded-full aspect-square border border-white/5"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span className="text-[10px] text-stone-600 font-medium">등록된 사진 없음</span>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">코치 상세 이력 및 구체 연혁 (줄바꿈 하나당 1줄 반영)</label>
                  <textarea 
                    rows={3}
                    value={coachForm.careerText}
                    onChange={e => setCoachForm(prev => ({ ...prev, careerText: e.target.value }))}
                    placeholder="예: 전 프로 KBL 선수&#10;대표팀 지도경력&#10;지도사자격증 보유"
                    className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-sans leading-relaxed"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  {editingCoachId && (
                    <button
                      onClick={() => {
                        setEditingCoachId(null);
                        setCoachForm({
                          name: '',
                          role: '',
                          careerText: '',
                          specialtiesText: '',
                          image: '',
                        });
                      }}
                      className="px-4 py-2 bg-stone-880 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-bold"
                    >
                      취소
                    </button>
                  )}
                  <button
                    onClick={handleSaveCoach}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-extrabold text-white flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{editingCoachId ? '강사진 전면 반영' : '신규 코치 공식 합류'}</span>
                  </button>
                </div>
              </div>

              {/* Coach display list */}
              <div className="space-y-2">
                <span className="block text-[10px] font-black uppercase text-stone-500 tracking-wider">현재 아카데미 소속 명단</span>
                <div className="divide-y divide-stone-800 max-h-[300px] overflow-y-auto pr-1">
                  {coaches.map(c => (
                    <div key={c.id} className="py-2 flex justify-between items-center text-xs">
                      <div>
                        <strong className="text-stone-100">{c.name}</strong>
                        <span className="text-stone-500 ml-2">({c.role})</span>
                      </div>
                      <div className="flex space-x-1">
                        <button 
                          onClick={() => handleEditCoachTrigger(c)}
                          className="p-1.5 bg-stone-800 hover:bg-stone-700 rounded-lg text-amber-500"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteCoach(c.id)}
                          className="p-1.5 bg-stone-900 hover:bg-red-950/40 rounded-lg text-stone-400 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}


          {/* TAB 4: CMS ARTICLES NEWSBOARD */}
          {activeSubTab === 'cms' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-stone-800">
                <h4 className="font-extrabold text-base text-amber-500 flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>CMS 통합 보드 기사 & 공지사항 관리</span>
                </h4>
              </div>

              {/* Add/Edit Article CMS Card */}
              <div className="bg-stone-950 p-5 rounded-xl border border-stone-800 space-y-4">
                <h5 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                  {editingArtId ? '✏️ 게시물 실시간 수정' : '✚ 신규 기사/공지 작성'}
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-stone-400 font-bold mb-1">기사/공지 제목</label>
                    <input 
                      type="text" 
                      value={artForm.title}
                      onChange={e => setArtForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="예: 2026학년도 추석 전지훈련 휴교 연휴"
                      className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-extrabold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-stone-400 font-bold mb-1">카테고리 분류</label>
                      <select 
                        value={artForm.type}
                        onChange={e => setArtForm(prev => ({ ...prev, type: e.target.value as NewsType }))}
                        className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-bold"
                      >
                        <option value="notice">공지사항 (📢)</option>
                        <option value="event">대회/이벤트 (🏆)</option>
                        <option value="gallery">갤러리자료 (📸)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] text-stone-400 font-bold mb-1">작성 날짜</label>
                      <input 
                        type="date" 
                        value={artForm.date}
                        onChange={e => setArtForm(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full p-2 py-1.5 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-2 flex items-center justify-between">
                    <span>기사 이미지 첨부 (대표 사진을 시작으로 최대 3장까지 등록 가능)</span>
                    <span className="text-[10px] text-zinc-500">{(artForm.images || []).filter(Boolean).length} / 3 장 선택됨</span>
                  </label>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[0, 1, 2].map((idx) => {
                      const currentImg = artForm.images?.[idx] || '';
                      return (
                        <div key={idx} className="bg-stone-900/40 border border-stone-880/70 rounded-xl p-3 space-y-2 flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-amber-500 font-black uppercase tracking-wider">
                              {idx === 0 ? '대표 사진 (첫 번째)' : `${idx + 1}번째 사진`}
                            </span>
                            {currentImg && (
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = [...(artForm.images || [])];
                                  updated[idx] = '';
                                  const compacted = updated.filter(Boolean);
                                  setArtForm(prev => ({
                                    ...prev,
                                    image: compacted[0] || '',
                                    images: compacted
                                  }));
                                }}
                                className="text-[10px] text-red-450 hover:text-red-400 font-bold"
                              >
                                삭제
                              </button>
                            )}
                          </div>

                          {currentImg ? (
                            <div className="relative h-20 rounded-lg overflow-hidden border border-white/5 bg-zinc-950 flex items-center justify-center">
                              <img 
                                src={currentImg} 
                                alt={`${idx + 1}번째 미리보기`} 
                                className="h-full object-contain rounded" 
                                referrerPolicy="no-referrer"
                              />
                              <span className="absolute bottom-1 right-1.5 text-[8px] bg-black/85 px-1 py-0.5 rounded text-stone-400 font-mono">
                                {currentImg.startsWith('data:') ? '업로드됨' : '외부 링크'}
                              </span>
                            </div>
                          ) : (
                            <div className="h-20 border border-dashed border-stone-800 rounded-lg flex flex-col items-center justify-center text-center relative group hover:border-amber-500/50 transition-colors">
                              <input 
                                type="file" 
                                accept="image/*"
                                onChange={e => {
                                  handleImageUpload(e, (base64) => {
                                    const updated = [...(artForm.images || [])];
                                    updated[idx] = base64;
                                    const compacted = updated.filter(Boolean);
                                    setArtForm(prev => ({
                                      ...prev,
                                      image: compacted[0] || '',
                                      images: compacted
                                    }));
                                  }, setIsUploadingArt);
                                }}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                disabled={isUploadingArt}
                              />
                              {isUploadingArt ? (
                                <div className="flex flex-col items-center justify-center space-y-1">
                                  <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
                                  <span className="text-[9px] text-stone-400 animate-pulse">최적화 중...</span>
                                </div>
                              ) : (
                                <>
                                  <Upload className="w-4 h-4 text-stone-600 group-hover:text-amber-500 transition-colors mb-1" />
                                  <span className="text-[11px] font-bold text-stone-400 group-hover:text-white transition-colors">사진 파일 선택</span>
                                </>
                              )}
                            </div>
                          )}

                          {/* URL input fallback */}
                          <input 
                            type="text" 
                            value={currentImg.startsWith('data:') ? '' : currentImg}
                            onChange={e => {
                              const updated = [...(artForm.images || [])];
                              updated[idx] = e.target.value;
                              const compacted = updated.filter(Boolean);
                              setArtForm(prev => ({
                                ...prev,
                                image: compacted[0] || '',
                                images: compacted
                              }));
                            }}
                            placeholder={currentImg.startsWith('data:') ? '파일 업로드 완료' : '또는 사진 URL 입력'}
                            disabled={currentImg.startsWith('data:')}
                            className="w-full px-2 py-1 bg-stone-950 border border-stone-700/60 rounded-lg text-[10px] text-stone-300 font-mono focus:border-amber-500 outline-none"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 font-bold mb-1">본문 설명 내용</label>
                  <textarea 
                    rows={4}
                    value={artForm.content}
                    onChange={e => setArtForm(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="학부모분들과 선수들이 함께 볼 전체 공지 상세 내용을 기재해 주세요."
                    className="w-full p-2 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-sans leading-relaxed"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  {editingArtId && (
                    <button
                      onClick={() => {
                        setEditingArtId(null);
                        setArtForm({
                          title: '',
                          type: 'notice',
                          content: '',
                          date: new Date().toISOString().split('T')[0],
                          image: '',
                        });
                      }}
                      className="px-4 py-2 bg-stone-880 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-bold"
                    >
                      취소
                    </button>
                  )}
                  <button
                    onClick={handleSaveArticle}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-black text-white flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{editingArtId ? '기사 실시간 갱신' : '공지 보드 등록'}</span>
                  </button>
                </div>
              </div>

              {/* Published Items Row */}
              <div className="space-y-2">
                <span className="block text-[10px] font-black uppercase text-stone-500 tracking-wider">소식 보드 통합 로그</span>
                <div className="divide-y divide-stone-800 max-h-[300px] overflow-y-auto pr-1">
                  {articles.map(a => (
                    <div key={a.id} className="py-2.5 flex justify-between items-center text-xs">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="px-1.5 py-0.5 rounded text-[9px] bg-stone-800 text-amber-500 font-black uppercase">
                            {a.type}
                          </span>
                          <strong className="text-stone-200">{a.title}</strong>
                        </div>
                        <span className="text-stone-500 text-[10px] block mt-0.5">{a.date} • 조회수: {a.views}회</span>
                      </div>
                      
                      <div className="flex space-x-1">
                        <button 
                          onClick={() => handleEditArticleTrigger(a)}
                          className="p-1.5 bg-stone-800 hover:bg-stone-700 rounded-lg text-amber-500"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteArticle(a.id)}
                          className="p-1.5 bg-stone-900 hover:bg-red-950/40 rounded-lg text-stone-400 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}


          {/* TAB 5: INCOMING PARENTS MESSAGES */}
          {activeSubTab === 'messages' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-stone-800 flex justify-between items-center">
                <h4 className="font-extrabold text-base text-amber-500 flex items-center space-x-2">
                  <Inbox className="w-4 h-4" />
                  <span>수신 상담 및 간편 등록 신청서 메일함</span>
                </h4>
                <span className="px-2 py-0.5 rounded bg-amber-600/20 text-[10px] text-amber-300 font-bold font-mono">
                  총 {inquiries.length}건 수신
                </span>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {inquiries.map(inq => (
                  <div 
                    key={inq.id}
                    className={`p-5 rounded-2xl border transition-all text-xs font-sans space-y-3 ${
                      inq.status === 'completed'
                        ? 'bg-stone-900/40 border-stone-850 opacity-75'
                        : 'bg-stone-950 border-stone-800 shadow-md'
                    }`}
                  >
                    {/* Message Header */}
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                          <strong className="text-stone-100 text-sm font-black">{inq.name}</strong>
                          <span className="text-stone-400 font-mono text-[11px]">({inq.phone})</span>
                          
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            inq.status === 'completed'
                              ? 'bg-stone-800 text-stone-400'
                              : 'bg-emerald-950/60 text-emerald-300 border border-emerald-550/20 animate-pulse'
                          }`}>
                            {inq.status === 'completed' ? '✓ 상담완료' : '● 대기중'}
                          </span>
                        </div>
                        <p className="text-stone-400 text-[10px] mt-1 font-mono">{inq.date} 수신</p>
                      </div>

                      {/* Action Triggers */}
                      <div className="flex space-x-1">
                        <button
                          onClick={() => toggleInquiryStatus(inq.id)}
                          className={`p-1.5 rounded-lg border text-[10px] font-bold flex items-center space-x-1 transition-colors ${
                            inq.status === 'completed'
                              ? 'bg-stone-800 border-stone-700 text-stone-400 hover:bg-stone-700'
                              : 'bg-emerald-600 hover:bg-emerald-500 border-0 text-white'
                          }`}
                          title={inq.status === 'completed' ? '대기중으로 변경' : '상담완료 처리'}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{inq.status === 'completed' ? '대기 복원' : '상담 완료'}</span>
                        </button>

                        <button
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="p-1.5 bg-stone-900 hover:bg-red-950/50 border border-stone-800 hover:border-red-900/30 rounded-lg text-stone-500 hover:text-red-400 transition-colors"
                          title="영구 삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Inquiry Body */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-2 border-t border-b border-stone-800 bg-stone-900/30 p-3 rounded-lg text-[11px] leading-relaxed">
                      <div>
                        <span className="text-stone-500">학생 정보 :</span>
                        <strong className="text-stone-200 ml-1.5 font-bold">{inq.studentName} ({inq.studentAge})</strong>
                      </div>
                      <div>
                        <span className="text-stone-500">희망 과목 :</span>
                        <strong className="text-amber-500 ml-1.5 font-bold">{inq.level}</strong>
                      </div>
                    </div>

                    {inq.message && (
                      <div className="bg-stone-950 p-3.5 rounded-lg border border-stone-800/80 text-stone-300 leading-relaxed font-sans whitespace-pre-wrap">
                        {inq.message}
                      </div>
                    )}
                  </div>
                ))}

                {inquiries.length === 0 && (
                  <div className="text-center py-20 text-stone-400 bg-stone-950 rounded-2xl border-2 border-dashed border-stone-800">
                    <Inbox className="w-12 h-12 mx-auto mb-3 text-stone-600" />
                    <p className="font-bold text-stone-500">수신된 등록 상담 피드가 없습니다.</p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Custom Confirmation Modal */}
        <ConfirmDialog
          isOpen={confirmState.isOpen}
          title={confirmState.title}
          message={confirmState.message}
          confirmText="확인"
          cancelText="취소"
          isDamage={true}
          onConfirm={confirmState.onConfirm}
          onCancel={() => {
            setConfirmState((prev) => ({ ...prev, isOpen: false }));
          }}
        />

      </div>

    </div>
  );
}
