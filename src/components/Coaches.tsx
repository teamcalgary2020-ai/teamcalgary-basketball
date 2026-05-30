import { Award, ShieldAlert } from 'lucide-react';
import { Coach, SiteSettings } from '../types';

interface CoachesProps {
  coaches: Coach[];
  settings: SiteSettings;
}

export default function Coaches({ coaches, settings }: CoachesProps) {
  const headAndMain = coaches.filter(c => c.role === 'HEAD COACH' || c.role === 'MAIN COACH');
  const otherStaff = coaches.filter(c => c.role !== 'HEAD COACH' && c.role !== 'MAIN COACH');

  return (
    <div className="bg-zinc-950 text-white py-16 md:py-24 relative overflow-hidden border-t border-white/5" id="coaches-section">
      {/* Decorative skewed backdrop line */}
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent transform skew-x-[-12deg] -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className="text-[10px] font-black uppercase tracking-[0.3em] block mb-3 font-sport"
            style={{ color: settings.secondaryColor }}
          >
            COACH & STAFF PROFILES
          </span>
          <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tight mb-4 font-sport">
            코치 및 스태프 프로필
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-normal">
            단순히 농구 기술만을 전수하는게 아닌, 아이들의 눈높이에 맞춘 프로그램과 탄탄한 지도 경험으로 아이들이 즐겁게 농구를 배우고 또한 스포츠를 통해 배울 수 있는 협동심과 리더쉽 등을 가르치기 위해 교육하는 전문가들 입니다.
          </p>
        </div>

        {coaches.length === 0 ? (
          <div className="text-center py-20 text-zinc-500 bg-zinc-900 border border-dashed border-white/5">
            <Award className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
            <p className="font-bold text-zinc-300">등록된 코치 및 스태프 프로필이 없습니다.</p>
            <p className="text-xs text-zinc-500 mt-1">관리자 모드에서 프로필을 등록하십시오.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* 1. Head Coach & Main Coach (Large Highlight Cards) */}
            {headAndMain.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {headAndMain.map((coach) => (
                  <div 
                    key={coach.id}
                    className="bg-zinc-900/50 p-8 sm:p-10 border border-zinc-500/10 hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                  >
                    {/* Orange Accent Top Ribbon */}
                    <div className="absolute top-0 left-0 w-full h-[3px]" style={{ backgroundColor: settings.secondaryColor }} />
                    
                    <div>
                      <div className="mb-6 flex justify-between items-start">
                        <div>
                          <span 
                            className="text-xs font-black tracking-widest uppercase font-sport block"
                            style={{ color: settings.secondaryColor }}
                          >
                            {coach.role}
                          </span>
                          <h3 className="text-2xl sm:text-4xl font-black italic tracking-tight text-white mt-1">
                            {coach.name}
                          </h3>
                        </div>
                        <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-[10px] font-black text-amber-400 font-sport tracking-wider uppercase shrink-0">
                          ELITE LEADER
                        </div>
                      </div>

                      {/* Career details */}
                      <div className="space-y-3 mb-4 pt-5 border-t border-white/5">
                        {coach.career.map((cRow, index) => (
                          <div key={index} className="flex items-start space-x-2.5 text-xs sm:text-sm text-zinc-200">
                            <span className="text-amber-500 font-bold shrink-0 mt-0.5">★</span>
                            <span className="leading-relaxed font-normal">{cRow}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 2. Manager, Sub Coach, and others (Compact Cards Grid) */}
            {otherStaff.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-4">
                {otherStaff.map((coach) => (
                  <div 
                    key={coach.id}
                    className="bg-zinc-900/30 p-6 sm:p-8 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                  >
                    {/* Subtle top indicator */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-zinc-800" />

                    <div>
                      <div className="mb-4 flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-black tracking-widest uppercase font-sport block text-zinc-400">
                            {coach.role}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-1">
                            {coach.name}
                          </h3>
                        </div>
                        <div className="bg-zinc-800/80 border border-white/5 px-2.5 py-1 text-[9px] font-bold text-zinc-400 font-sport tracking-wider uppercase shrink-0">
                          OFFICIAL STAFF
                        </div>
                      </div>

                      {/* Career details */}
                      <div className="space-y-2 pt-4 border-t border-white/5">
                        {coach.career.map((cRow, index) => (
                          <div key={index} className="flex items-start space-x-2 text-xs sm:text-sm text-zinc-400">
                            <span className="text-zinc-600 font-bold shrink-0 mt-0.5">•</span>
                            <span className="leading-relaxed font-normal">{cRow}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
