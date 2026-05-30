import { useState } from 'react';
import { Menu, X, ShieldAlert, ShieldCheck } from 'lucide-react';
import { AcademyInfo, SiteSettings } from '../types';

interface NavbarProps {
  academyInfo: AcademyInfo;
  settings: SiteSettings;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
  onAdminClick: () => void;
}

export default function Navbar({
  academyInfo,
  settings,
  activeTab,
  setActiveTab,
  isAdmin,
  onAdminClick,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: '홈' },
    { id: 'programs', label: '교육 프로그램' },
    { id: 'coaches', label: '코치 및 스태프' },
    { id: 'news', label: '공식 소식' },
    { id: 'contact', label: '문의처' },
  ];

  return (
    <nav 
      className="sticky top-0 z-50 text-white shadow-xl backdrop-blur-md border-b border-white/5 bg-zinc-950/90 transition-all duration-300"
      id="app-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer space-x-3" onClick={() => setActiveTab('home')}>
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg select-none shadow-md border border-white/10"
              style={{ backgroundColor: settings.secondaryColor }}
            >
              <span className="text-xl">🏀</span>
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight uppercase font-sport block">
                {academyInfo.name.split(' ')[0]}
              </span>
              <span className="text-[10px] text-zinc-500 block font-mono tracking-wider uppercase">
                {academyInfo.englishName}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-1 items-center">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 text-xs font-black tracking-widest uppercase transition-all duration-200 cursor-pointer skew-btn`}
                style={
                  activeTab === item.id
                    ? { backgroundColor: settings.secondaryColor, color: '#000' }
                    : { color: '#a1a1aa' }
                }
              >
                <span className="skew-btn-inner">{item.label}</span>
              </button>
            ))}

            <div className="h-6 w-px bg-white/10 mx-3" />

            {/* Free Trial Button */}
            <button
              onClick={() => setActiveTab('contact')}
              className="mr-2 px-4 py-2 text-xs font-black tracking-widest uppercase transition-all skew-btn cursor-pointer shadow-lg hover:brightness-110 active:scale-95"
              style={{ backgroundColor: settings.secondaryColor, color: '#191919' }}
            >
              <span className="skew-btn-inner">무료체험 신청하기</span>
            </button>

            {/* Admin Trigger Button */}
            <button
              onClick={onAdminClick}
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-black uppercase tracking-wider transition-all skew-btn cursor-pointer ${
                isAdmin 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'bg-zinc-900 text-zinc-350 hover:bg-zinc-800 border border-white/10'
              }`}
            >
              <span className="skew-btn-inner flex items-center space-x-1.5">
                {isAdmin ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
                    <span>관리자 패널</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                    <span>Admin 인증</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden space-x-2.5">
            <button
              onClick={() => setActiveTab('contact')}
              className="px-4 py-1.5 rounded-full text-[11px] font-black tracking-wider transition-all active:scale-95 text-[#191919] font-sport uppercase"
              style={{ backgroundColor: settings.secondaryColor }}
            >
              무료체험
            </button>

            <button
              onClick={onAdminClick}
              className={`p-1.5 rounded-lg transition-colors ${
                isAdmin ? 'bg-emerald-900/50 text-emerald-200' : 'bg-zinc-900 text-zinc-400'
              }`}
              title="관리자 모드"
            >
              {isAdmin ? (
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-amber-500" />
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-white/5 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-zinc-300" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden px-2 pt-2 pb-4 space-y-1 bg-zinc-950 border-t border-white/10 shadow-2xl">
          {/* Free Trial Mobile Link */}
          <div className="px-2 pb-2">
            <button
              onClick={() => {
                setActiveTab('contact');
                setIsOpen(false);
              }}
              className="w-full text-center py-3 rounded-xl text-xs font-black tracking-widest uppercase transition-all shadow-md block"
              style={{ backgroundColor: settings.secondaryColor, color: '#191919' }}
            >
              무료체험 신청하기 🏀
            </button>
          </div>

          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-sm font-black tracking-widest uppercase transition-colors rounded-lg"
              style={
                activeTab === item.id
                  ? { backgroundColor: settings.secondaryColor, color: '#000' }
                  : { color: '#a1a1aa' }
              }
            >
              {item.label}
            </button>
          ))}
          
          <div className="pt-2 pb-1 border-t border-white/10 px-2">
            <button
              onClick={() => {
                setIsOpen(false);
                onAdminClick();
              }}
              className={`flex items-center justify-center space-x-2 w-full py-3 text-xs font-black tracking-widest uppercase transition-all duration-300 rounded-xl ${
                isAdmin 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-zinc-900 text-amber-500 border border-white/10'
              }`}
            >
              {isAdmin ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  <span>관리자 대시보드 열기</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4 text-amber-500" />
                  <span>관리자 인증 로그인 (Admin)</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
