import { useState } from 'react';
import { Calendar, Users, Award, Ticket, Check, MapPin } from 'lucide-react';
import { Program, ProgramLevel, SiteSettings } from '../types';

interface ProgramsProps {
  programs: Program[];
  settings: SiteSettings;
  onInquireClick: (programTitle: string) => void;
}

export default function Programs({ programs, settings, onInquireClick }: ProgramsProps) {
  const [filter, setFilter] = useState<'All' | ProgramLevel>('All');

  const levels: { id: 'All' | ProgramLevel; label: string }[] = [
    { id: 'All', label: '전체 클래스' },
    { id: 'Regular', label: '유소년 정규반' },
    { id: 'Elite', label: '대표팀' },
    { id: 'Private', label: '프라이빗 레슨' },
  ];

  const filteredPrograms = filter === 'All'
    ? programs
    : programs.filter(p => p.level === filter);

  return (
    <div className="bg-zinc-950 text-white py-16 md:py-24 relative overflow-hidden border-t border-white/5" id="programs-section">
      {/* Decorative skewed backdrop line from Artistic Flair theme */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent transform skew-x-[-12deg] -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className="text-[10px] font-black uppercase tracking-[0.3em] block mb-3 font-sport"
            style={{ color: settings.secondaryColor }}
          >
            TRAINING CORES & CLASSES
          </span>
          <h2 className="text-3xl md:text-6xl font-black italic uppercase tracking-tight mb-4 font-sport">
            아카데미 프로그램 소개
          </h2>
          <p className="text-zinc-350 text-sm sm:text-base leading-relaxed font-bold tracking-wide">
            "Play New" (새로운 즐거움을 플레이하다)
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {levels.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setFilter(lvl.id)}
              className={`px-5 py-2.5 rounded-none text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer skew-btn`}
              style={
                filter === lvl.id
                  ? { backgroundColor: settings.secondaryColor, color: '#000' }
                  : { backgroundColor: '#18181b', color: '#a1a1aa' }
              }
            >
              <span className="skew-btn-inner">{lvl.label}</span>
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {filteredPrograms.map((prog) => {
            const isFullWidthRange = prog.id === 'prog-1' || prog.id === 'prog-2' || prog.id === 'prog-3';

            return (
              <div 
                key={prog.id}
                className={`bg-zinc-900/80 border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#E56020]/30 shadow-xl ${
                  isFullWidthRange ? 'md:col-span-2' : ''
                }`}
              >
                {/* Program details */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  {/* Category & Tag badges (removed images per request) */}
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    <span 
                      className="inline-block px-3 py-1 text-[10px] font-black tracking-widest uppercase text-white font-sport rounded-full"
                      style={{ backgroundColor: settings.primaryColor }}
                    >
                      {prog.level} Class
                    </span>
                    <span 
                      className="inline-block px-3 py-1 bg-zinc-800 text-[10px] font-bold text-zinc-300 border border-white/10 font-sport rounded-full"
                    >
                      {prog.tag}
                    </span>
                  </div>

                  {/* Custom render for Spring/Autumn regular class */}
                  {prog.id === 'prog-1' ? (
                    <div>
                      <h3 className="text-xl sm:text-3xl font-black text-white italic uppercase tracking-tight mb-2 font-sport flex items-center gap-2">
                        {prog.title}
                      </h3>
                      <p className="text-xs font-bold text-amber-500 mb-4 block leading-relaxed">
                        "잘하고 못하고를 떠나, 처음 접하는 농구를 부담 없이 배우고 즐기다!"
                      </p>
                      <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                        팀 캘거리는 단순히 기술만 가르치는 농구아카데미가 아닙니다. 아이들이 주눅 들지 않고 농구의 본질인 <strong className="text-white">'즐거움(Play)'</strong>과 <strong className="text-white">'배움(Learn)'</strong>을 경험하며, 다 함께 웃고 성장하는게 목표입니다.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {/* 1. 프로그램 개요 */}
                        <div className="bg-zinc-950/80 p-5 border border-white/5 rounded-2xl space-y-3.5">
                          <h4 className="text-xs font-black text-amber-500 uppercase tracking-wider border-b border-white/5 pb-2">
                            1. 프로그램 개요
                          </h4>
                          <ul className="space-y-2.5 text-xs text-zinc-400">
                            <li className="flex items-start">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">대상:</span>
                              <span className="text-zinc-200">G1-G9 (2019년생-2011년생)<br/><span className="text-zinc-500 text-[10px]">(학년 및 수준별 분반 편성)</span></span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">정원:</span>
                              <span className="text-zinc-200">
                                U9/U11 클래스 소그룹 최대 12명 <span className="text-amber-500 font-bold">(선착순 마감)</span><br/>
                                U13/U15 클래스 최대 16명 <span className="text-amber-500 font-bold">(선착순 마감)</span>
                              </span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">강사:</span>
                              <span className="text-emerald-400 font-extrabold flex items-center gap-1">모든 수업은 메인코치 1명 + 서브코치 1명이 함께 진행합니다. 🏀</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">기간:</span>
                              <span className="text-zinc-200">학기별 총 10회 수업 (일정은 변경 될 수 있음.)</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">비용:</span>
                              <span className="text-white font-black">CAD $325</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">할인:</span>
                              <span className="text-emerald-400 font-extrabold">형제/자매 추가 등록 시 10% 즉시 OFF 🎁</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">주 2회:</span>
                              <span className="text-emerald-400 font-extrabold">토/일 주 2회 등록 가능 (20% 특별 대폭 할인) ⚡</span>
                            </li>
                            <li className="flex items-center">
                              <span className="text-zinc-500 font-bold w-16 shrink-0">혜택:</span>
                              <span className="text-emerald-400 font-bold">무료 1회 시범 수업(Tryout) 제공</span>
                            </li>
                          </ul>

                          {/* 실력별 유연한 분반 가이드라인 */}
                          <div className="mt-4 p-3 bg-zinc-900 border border-white/5 space-y-1.5">
                            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest block font-mono">📢 정규반 수준별 클래스 조율 원칙</span>
                            <p className="text-zinc-300 text-[11px] leading-relaxed">
                              정규반은 연령/나이 기준으로 우선 분반되어 있지만, <strong className="text-white">학생의 농구 숙련도 및 실력에 따라 원하는 자녀는 상위 클래스로 올려서 등록하여 참가가 상시 가능</strong>합니다. (*단, 기준 연령 밑으로 하향 등록하는 것은 불가능합니다.)
                            </p>
                          </div>
                        </div>
 
                        {/* 2. 수업 시간 및 장소 설명 */}
                        <div className="bg-zinc-950/85 px-4 py-3 border border-amber-500/20 rounded-xl flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
                          <div className="space-y-0.5">
                            <h4 className="text-[11px] font-black text-white uppercase tracking-wider">
                              2. 수업 시간 및 장소 (Schedule & Location)
                            </h4>
                            <p className="text-[10px] text-zinc-400 leading-snug">
                              캘거리 현지의 정식 규격 고등학교 체육관 대관 진행. 학교명을 클릭하시면 구글 지도로 자동 연동되어 길 찾기 경로를 확인하실 수 있습니다.
                            </p>
                          </div>
                        </div>
                      </div>
 
                      {/* 토요일반 & 일요일반 */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {/* Saturday Class */}
                        <div className="border border-white/5 bg-zinc-950/40 p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden">
                          <span className="absolute top-0 right-0 px-3 py-1 bg-zinc-800 text-[9px] font-black text-zinc-400 uppercase">SATURDAY</span>
                          <div>
                            <h5 className="text-base font-black text-white italic mb-4 flex items-center gap-1.5 font-sport">
                              토요일반 <span className="text-amber-500 text-sm sm:text-base font-black ml-1.5 bg-amber-500/10 px-2 py-0.5 border border-amber-500/10 rounded-full">10:00 - 12:00 (2시간)</span>
                            </h5>
                            <div className="space-y-4 mb-6 font-sans">
                              <div className="border-l-2 border-amber-500 pl-3 py-0.5">
                                <span className="text-zinc-150 font-black block text-sm sm:text-base tracking-wide">10:00 - 11:00 Class</span>
                                <p className="text-sm font-extrabold text-white mt-1">U9 Class <span className="text-amber-400 text-sm sm:text-base">(2017년생 ~ 2019년생)</span></p>
                                <p className="text-sm font-extrabold text-white">U11 Class <span className="text-amber-400 text-sm sm:text-base">(2015년생 ~ 2016년생)</span></p>
                              </div>
                              <div className="border-l-2 border-amber-500 pl-3 py-0.5">
                                <span className="text-zinc-150 font-black block text-sm sm:text-base tracking-wide">11:00 - 12:00 Class</span>
                                <p className="text-sm font-extrabold text-white mt-1">U13 Class <span className="text-amber-400 text-sm sm:text-base">(2013년생 ~ 2014년생)</span></p>
                                <p className="text-sm font-extrabold text-white">U15 Class <span className="text-amber-400 text-sm sm:text-base">(2011년생 ~ 2012년생)</span></p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <span className="block text-[10px] text-amber-500 font-extrabold uppercase tracking-wider">📍 토요일 수업 장소 (클릭 시 길찾기) :</span>
                            <a 
                              href="https://maps.google.com/?q=Joane+Cardinal-Schubert+High+School+Calgary"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between text-xs px-3.5 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 hover:from-amber-500/10 hover:to-amber-500/5 text-amber-400 font-extrabold transition-all border border-amber-500/30 rounded-xl shadow-lg ring-1 ring-amber-500/10 hover:border-amber-500/60 active:scale-[0.98]"
                            >
                              <span className="truncate">🏫 Joane Cardinal-Schubert HS</span>
                              <span className="text-[10px] text-amber-500 font-black shrink-0 ml-2 animate-pulse">지도보기 ➔</span>
                            </a>
                          </div>
                        </div>
 
                        {/* Sunday Class */}
                        <div className="border border-white/5 bg-zinc-950/40 p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden">
                          <span className="absolute top-0 right-0 px-3 py-1 bg-zinc-800 text-[9px] font-black text-zinc-400 uppercase">SUNDAY</span>
                          <div>
                            <h5 className="text-base font-black text-white italic mb-4 flex items-center gap-1.5 font-sport">
                              일요일반 <span className="text-amber-500 text-sm sm:text-base font-black ml-1.5 bg-amber-500/10 px-2 py-0.5 border border-amber-500/10 rounded-full">14:00 - 17:00 (3시간)</span>
                            </h5>
                            <div className="space-y-4 mb-6 font-sans">
                              <div className="border-l-2 border-amber-500 pl-3 py-0.5">
                                <span className="text-zinc-150 font-black block text-sm sm:text-base tracking-wide">14:00 - 15:00 Class</span>
                                <p className="text-sm font-extrabold text-white mt-1">U9 Class <span className="text-amber-400 text-sm sm:text-base">(2017년생 ~ 2019년생)</span></p>
                                <p className="text-sm font-extrabold text-white">U11 Class <span className="text-amber-400 text-sm sm:text-base">(2015년생 ~ 2016년생)</span></p>
                              </div>
                              <div className="border-l-2 border-amber-500 pl-3 py-0.5">
                                <span className="text-zinc-150 font-black block text-sm sm:text-base tracking-wide">15:00 - 16:00 Class</span>
                                <p className="text-sm font-extrabold text-white mt-1">U13 Class <span className="text-amber-400 text-sm sm:text-base">(2013년생 ~ 2014년생)</span></p>
                                <p className="text-sm font-extrabold text-white">U15 Class <span className="text-amber-400 text-sm sm:text-base">(2011년생 ~ 2012년생)</span></p>
                              </div>
                              <div className="border-l-2 border-emerald-500 pl-3 py-0.5">
                                <span className="text-emerald-400 font-black block text-sm sm:text-base tracking-wide">★ 16:00 - 17:30 Class</span>
                                <p className="text-sm font-extrabold text-white mt-1">대표팀 정예 전술 세션 <span className="text-emerald-400 text-xs sm:text-sm">(Elite Team Only)</span></p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <span className="block text-[10px] text-emerald-400 font-extrabold uppercase tracking-wider">📍 일요일 수업 장소 (클릭 시 길찾기) :</span>
                            <a 
                              href="https://maps.google.com/?q=St.+Francis+High+School+Calgary"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between text-xs px-3.5 py-3 bg-gradient-to-r from-zinc-900 to-zinc-950 hover:from-emerald-500/10 hover:to-emerald-500/5 text-emerald-400 font-extrabold transition-all border border-emerald-500/30 rounded-xl shadow-lg ring-1 ring-emerald-500/10 hover:border-emerald-500/60 active:scale-[0.98]"
                            >
                              <span className="truncate">🏫 St. Francis High School</span>
                              <span className="text-[10px] text-emerald-400 font-black shrink-0 ml-2 animate-pulse">지도보기 ➔</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : prog.id === 'prog-2' ? (
                    <div>
                      {/* Custom render for Summer School */}
                      <h3 className="text-xl sm:text-3xl font-black text-white italic uppercase tracking-tight mb-2 font-sport flex items-center gap-2">
                        {prog.title}
                      </h3>
                      <p className="text-xs font-bold text-amber-500 mb-5 block">
                        📢 이번 여름방학, 우리 아이의 키와 운동능력을 키우는 가장 확실한 5주!
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {/* 1. 키성장 특강 */}
                        <div className="border border-white/5 bg-zinc-950/40 p-5 flex flex-col justify-between relative overflow-hidden">
                          <span className="absolute top-0 right-0 px-3 py-1 bg-emerald-950 text-[9px] font-black text-emerald-400 uppercase tracking-wider border-b border-l border-emerald-500/25">
                            PREMIUM HEIGHT
                          </span>
                          <div>
                            <h4 className="text-base font-black text-white italic mb-1 flex items-center gap-1.5 font-sport text-emerald-400">
                              소수정예 (8명) 프리미엄 키 성장 특강
                            </h4>
                            <p className="text-[11px] text-zinc-400 mb-4 font-bold">
                              Gr. 3 - 5 전용 키 성장 멀티 스포츠 클래스
                            </p>
                            
                            <div className="space-y-4 text-xs font-sans text-zinc-300 mb-6">
                              <p className="text-zinc-400 text-[11px] leading-relaxed bg-zinc-900/40 p-3 border border-white/5">
                                성장판 자극에 최고인 <strong className="text-white">줄넘기</strong>와 체밀 제어 <strong className="text-white">스트레칭</strong>, 그리고 <strong className="text-white">멀티 스포츠</strong>(축구·농구·배구·피구·달리기·점프 등)를 결합하여 아이들의 숨겨진 신체 발달과 잠재 키를 가꿔줍니다. 5주간 수업 후 체계적인 <strong>성장 리포트</strong>를 제공합니다.
                              </p>

                              <div className="space-y-1.5 bg-zinc-900/20 p-3 border border-white/5">
                                <div className="flex items-center">
                                  <span className="text-emerald-400 font-bold w-16 shrink-0 text-[11px]">일정/회수:</span>
                                  <span className="text-zinc-200 text-[11px]">7월 14일 ~ 8월 14일 (5주 총 10회)</span>
                                </div>
                                <div className="flex items-center">
                                  <span className="text-emerald-400 font-bold w-16 shrink-0 text-[11px]">강습 시간:</span>
                                  <span className="text-zinc-100 font-bold text-[11px]">매주 화요일 & 금요일 18:00 - 19:00</span>
                                </div>
                                <div className="flex items-center">
                                  <span className="text-emerald-400 font-bold w-16 shrink-0 text-[11px]">최대 정원:</span>
                                  <span className="text-amber-500 font-bold text-[11px]">정예 소그룹 8명</span>
                                </div>
                                <div className="flex items-center">
                                  <span className="text-emerald-400 font-bold w-16 shrink-0 text-[11px]">강습 요금:</span>
                                  <span className="text-white font-black text-sm">$389 (1시간 수업 × 총 10회)</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-2 bg-emerald-500/5 text-[10px] text-emerald-400 font-bold border border-emerald-500/10 text-center">
                            🎁 수강 혜택: 5주 수강 완료 후 맞춤형 성장 지표 발달 리포트 제공
                          </div>
                        </div>

                        {/* 2. 스킬향상 특강 */}
                        <div className="border border-white/5 bg-zinc-950/40 p-5 flex flex-col justify-between relative overflow-hidden">
                          <span className="absolute top-0 right-0 px-3 py-1 bg-amber-950 text-[9px] font-black text-amber-500 uppercase tracking-wider border-b border-l border-amber-500/25">
                            SKILLS TRAINING
                          </span>
                          <div>
                            <h4 className="text-base font-black text-white italic mb-1 flex items-center gap-1.5 font-sport text-amber-500">
                              여름방학 5주 집중 농구 스킬 향상 특강
                            </h4>
                            <p className="text-[11px] text-zinc-400 mb-4 font-bold">
                              Gr. 5 - 9 고학년&중급 레벨 전용 특강
                            </p>
                            
                            <div className="space-y-4 text-xs font-sans text-zinc-300 mb-6 font-sans">
                              <p className="text-zinc-400 text-[11px] leading-relaxed bg-zinc-900/40 p-3 border border-white/5">
                                농구 중급 실력으로 도약하도록 돕는 개인 기술 업그레이드 트레이닝 클래스입니다. 탄탄한 <strong className="text-white">점프 훈련</strong>, 밀착 <strong className="text-white">실전 드리블</strong>, 원포인트 <strong className="text-white">슈팅 폼 개선</strong> 및 세세한 <strong className="text-white">원핸드/투핸드 패스</strong> 중심의 밀도 높은 5주 집중 교환 훈련이 이루어집니다.
                              </p>

                              <div className="space-y-1.5 bg-zinc-900/20 p-3 border border-white/5">
                                <div className="flex items-center">
                                  <span className="text-amber-500 font-bold w-16 shrink-0 text-[11px]">일정/회수:</span>
                                  <span className="text-zinc-200 text-[11px]">7월 14일 ~ 8월 14일 (5주 총 10회)</span>
                                </div>
                                <div className="flex items-center">
                                  <span className="text-amber-500 font-bold w-16 shrink-0 text-[11px]">강습 시간:</span>
                                  <span className="text-zinc-100 font-bold text-[11px]">매주 화요일 & 금요일 19:00 - 21:00 (2시간)</span>
                                </div>
                                <div className="flex items-center">
                                  <span className="text-amber-500 font-bold w-16 shrink-0 text-[11px]">모집 정원:</span>
                                  <span className="text-zinc-300 text-[11px]">정예 소그룹 8명 ~ 12명</span>
                                </div>
                                <div className="flex items-center">
                                  <span className="text-amber-500 font-bold w-16 shrink-0 text-[11px]">강습 요금:</span>
                                  <span className="text-white font-black text-sm">$585 (2시간 수업 × 총 10회)</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                        </div>
                      </div>

                      {/* 공통 장소 및 패밀리 혜택 정보 */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        <div className="p-4 bg-zinc-900 border border-white/5 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-zinc-500 font-black block uppercase mb-1">여름특강 수업 장소</span>
                            <span className="text-xs font-bold text-white block mb-2 font-sans">🏫 Lycée international de Calgary 실내 체육관</span>
                          </div>
                          <a 
                            href="https://maps.google.com/?q=Lycee+International+de+Calgary"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-amber-500 hover:text-amber-400 font-black flex items-center gap-1 mt-2.5 transition-colors"
                          >
                            <span>구글 지도에서 정확한 길찾기 확인하기 →</span>
                          </a>
                        </div>

                        <div className="p-4 bg-zinc-900 border border-zinc-500/10 flex flex-col justify-center">
                          <span className="text-[10px] text-amber-500 font-black block uppercase mb-1">🎁 형제/자매 추가 특별 혜택</span>
                          <span className="text-xs font-bold text-zinc-200 leading-relaxed">
                            두 자녀 이상 함께 등록 시, 전체 수업료 총 요금의 <strong className="text-emerald-400">10% 즉시 OFF</strong> 할인 리베이트를 차등 자동 제공해 드립니다.
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : prog.id === 'prog-3' ? (
                    <div>
                      {/* Custom render for Team plan */}
                      <h3 className="text-xl sm:text-3xl font-black text-white italic uppercase tracking-tight mb-2 font-sport flex items-center gap-2">
                        {prog.title}
                      </h3>
                      <p className="text-xs font-bold text-amber-500 mb-5 block">
                        🏅 캘거리 공식 유소년 무대 최고 성적에 지속 도전하는 팀 캘거리 대표팀(Elite Team) 운영 계획
                      </p>

                      <div className="space-y-4 mb-8">
                        {/* 참가 자격 (중요) */}
                        <div className="bg-amber-500/5 border border-amber-500/25 p-4.5">
                          <h5 className="text-[11px] font-black text-amber-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                            <span>⚠️ 참가 자격 (중요)</span>
                          </h5>
                          <p className="text-zinc-200 text-xs sm:text-sm font-black leading-relaxed">
                            "대표팀은 팀 캘거리 정규 수업에 등록한 학생에 한하여 지원 및 참여가 가능합니다."
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* 수업 방식 및 일정 */}
                          <div className="border border-white/5 bg-zinc-950/40 p-4.5">
                            <h5 className="text-xs font-black text-zinc-200 mb-2 pb-1.5 border-b border-white/5 flex items-center gap-1.5">
                              <span className="text-amber-500">🏀</span> 수업 방식 및 일정
                            </h5>
                            <p className="text-zinc-400 text-xs leading-relaxed">
                              기존의 정규 수업 일정(토/일)은 그대로 유지됩니다. 대표팀으로 정식 선발된 학생들의 경우, 기존 정규 수업 일정을 정상으로 하는 조건 하에, 기존 정규 수업 외에 <strong>주 1회 추가 전술 수업(훈련)</strong>을 추가로 하게 됩니다.
                            </p>
                          </div>

                          {/* 참가 대상 */}
                          <div className="border border-white/5 bg-zinc-950/40 p-4.5">
                            <h5 className="text-xs font-black text-zinc-200 mb-2 pb-1.5 border-b border-white/5 flex items-center gap-1.5">
                              <span className="text-amber-500">👥</span> 참가 대상
                            </h5>
                            <p className="text-zinc-400 text-xs leading-relaxed">
                              로컬대회 참가에 관심이 있고 농구에 대한 열정으로 더 큰 무대를 경험해 보고 싶은 팀 캘거리 학생 모두에게 기회가 열려 있습니다.
                            </p>
                          </div>
                        </div>

                        {/* 선발 및 정원 제한 */}
                        <div className="border border-white/5 bg-zinc-950/20 p-5 space-y-3">
                          <h5 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                            <span>⚡</span> 선발 방식 및 정원 제한 (Tryouts)
                          </h5>
                          <p className="text-zinc-300 text-xs leading-relaxed">
                            대표팀에 도전 의사를 밝힌 정규반 학생들을 대상으로 전술 테스트 및 트라이아웃을 진행합니다. 단, 공식 대회 참가 인원 제한으로 인해 대표팀은 최종 10~12명 정예 인원으로만 구성됩니다.
                          </p>
                          <div className="p-3 bg-zinc-900/90 border border-white/5 text-[11px] text-zinc-400 flex items-center justify-between flex-wrap gap-2">
                            <div>
                              🏆 <strong className="text-white">시즌 목표 대상 대회:</strong> 4월 앨리웁 대회 및 4~6월 CMBA 봄 공식 유소년 리그
                            </div>
                            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/20 border border-emerald-500/10 px-2 py-0.5">CMBA / Alley-Oop Target</span>
                          </div>
                        </div>

                        {/* 대표팀 비용 및 특별 기프트 패키지 혜택 (멋있게 특별 구성) */}
                        <div className="bg-gradient-to-r from-zinc-950 to-zinc-900 border-2 border-amber-500/50 p-6 relative overflow-hidden">
                          <div className="absolute top-0 right-0 px-4 py-1.5 bg-amber-500 text-[10px] font-black text-stone-950 uppercase tracking-widest font-sport">
                            PREMIUM SELECTION
                          </div>
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="shrink-0 max-w-sm">
                              <span className="text-[10px] text-amber-500 font-black tracking-wider uppercase block mb-1">ELITE TEAM MEMBERSHIP</span>
                              <h4 className="text-xl sm:text-2xl font-black text-white italic tracking-tight font-sport">
                                대표팀 참가 비용
                              </h4>
                              <p className="text-2xl sm:text-3xl font-black text-amber-400 font-sport mt-2 leading-tight">
                                정규수업료 10%할인 + $450
                              </p>
                              <p className="text-zinc-400 text-xs mt-1.5 font-medium leading-relaxed">
                                *(기존 정규 수업 등록 필수) 주 1회 연습 + 대회 참가비 + 대표팀 유니폼 + 티셔츠 + 후드가 모두 포함된 시즌 가격입니다.
                              </p>
                            </div>
                            
                            <div className="border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-6 pt-4 lg:pt-0 flex-1">
                              <span className="text-xs font-black text-zinc-300 uppercase tracking-widest block mb-3 flex items-center gap-1.5">
                                <span className="text-amber-500">🎁</span> 대표팀 멤버 공식 무료 지급 품목
                              </span>
                              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                                <div className="bg-zinc-950 p-3 border border-white/5 group hover:border-amber-500/30 transition-all flex flex-col justify-center items-center">
                                  <span className="text-2xl mb-1">🎽</span>
                                  <strong className="text-white font-extrabold block text-[11px] sm:text-xs">공식 유니폼</strong>
                                  <span className="text-[10px] text-zinc-500 block mt-0.5">프리미엄 세트</span>
                                </div>
                                <div className="bg-zinc-950 p-3 border border-white/5 group hover:border-amber-500/30 transition-all flex flex-col justify-center items-center">
                                  <span className="text-2xl mb-1">👕</span>
                                  <strong className="text-white font-extrabold block text-[11px] sm:text-xs">훈련 티셔츠</strong>
                                  <span className="text-[10px] text-zinc-500 block mt-0.5">기능성 슈팅셔츠</span>
                                </div>
                                <div className="bg-zinc-950 p-3 border border-white/5 group hover:border-amber-500/30 transition-all flex flex-col justify-center items-center">
                                  <span className="text-2xl mb-1">🧥</span>
                                  <strong className="text-white font-extrabold block text-[11px] sm:text-xs">팀 후드티</strong>
                                  <span className="text-[10px] text-zinc-500 block mt-0.5">아카데미 후디</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {/* Default render for normal programs */}
                      <h3 className="text-xl sm:text-2xl font-black text-white italic uppercase tracking-tight mb-4 font-sport">
                        {prog.title}
                      </h3>
                      <p className="text-zinc-400 text-sm leading-relaxed mb-6 whitespace-pre-line">
                        {prog.description}
                      </p>

                      <div className="space-y-3 pt-4 border-t border-white/5 mb-8 text-xs sm:text-sm text-zinc-400">
                        <div className="flex items-center space-x-3">
                          <Users className="w-4 h-4 text-zinc-600 shrink-0" />
                          <span className="font-medium text-zinc-500">
                            {prog.id === 'prog-4' ? '레슨 형태 :' : '대상 연령 :'}
                          </span>
                          <strong className="text-zinc-300 font-bold">{prog.target}</strong>
                        </div>

                        <div className="flex items-center space-x-3">
                          <Calendar className="w-4 h-4 text-zinc-600 shrink-0" />
                          <span className="font-medium text-zinc-500">강습 시간 :</span>
                          <strong className="text-zinc-300 font-bold">{prog.schedule}</strong>
                        </div>

                        <div className="flex items-center space-x-3">
                          <Ticket className="w-4 h-4 text-zinc-600 shrink-0" />
                          <span className="font-medium text-zinc-500">교육 비용 :</span>
                          <strong className="text-white font-black font-sport text-base" style={{ color: settings.secondaryColor }}>
                            {prog.price}
                          </strong>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Counselor Trigger Button using Skew style */}
                  <button
                    onClick={() => onInquireClick(prog.title)}
                    className="w-full skew-btn py-3.5 px-5 text-xs font-black tracking-widest uppercase text-center transition-all bg-zinc-950 border text-white cursor-pointer hover:bg-white hover:text-black hover:border-white"
                    style={{ borderColor: `${settings.secondaryColor}40` }}
                  >
                    <span className="skew-btn-inner flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>이 클래스로 간편 상담 문의</span>
                    </span>
                  </button>
                </div>
              </div>
            );
          })}

          {filteredPrograms.length === 0 && (
            <div className="col-span-1 md:col-span-2 text-center py-20 text-zinc-500 bg-zinc-900/40 border border-dashed border-white/10">
              <Award className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
              <p className="font-bold text-zinc-300">선택한 분류에 해당하는 강습이 현재 개설되어 있지 않습니다.</p>
              <p className="text-xs text-zinc-500 mt-1">문의처를 통해 개인 레슨이나 수시 증설 협의를 진행해주십시오.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
