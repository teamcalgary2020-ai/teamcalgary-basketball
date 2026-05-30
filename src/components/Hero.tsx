import React from 'react';
import { Calendar, Compass, Star, ChevronRight } from 'lucide-react';
import { AcademyInfo, SiteSettings } from '../types';

interface HeroProps {
  academyInfo: AcademyInfo;
  settings: SiteSettings;
  onJoinClick: () => void;
  onProgramsClick: () => void;
}

export default function Hero({ academyInfo, settings, onJoinClick, onProgramsClick }: HeroProps) {
  // We can overlay a rich gradient to blend standard high quality action basketball photos
  return (
    <div className="relative overflow-hidden bg-stone-950 text-white min-h-[550px] md:min-h-[660px] flex items-center">
      {/* Dynamic Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={academyInfo.heroImage}
          alt="Basketball action background"
          className="w-full h-full object-cover object-center opacity-30 select-none scale-105 transition-all duration-700 hover:scale-100"
          referrerPolicy="no-referrer"
        />
        {/* Suns color gradient overlays */}
        <div 
          className="absolute inset-0 mix-blend-multiply opacity-50"
          style={{ 
            background: `linear-gradient(135deg, ${settings.primaryColor} 0%, #000 100%)` 
          }}
        />
        <div 
          className="absolute inset-0 opacity-40 mix-blend-screen"
          style={{ 
            background: `radial-gradient(circle at top right, ${settings.secondaryColor} 0%, transparent 60%)` 
          }}
        />
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950 via-stone-950/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Background skew shapes and ambient glow specific to Artistic Flair theme */}
        <div 
          className="absolute top-0 right-0 w-1/2 h-full transform skew-x-[-12deg] translate-x-24 -z-10 opacity-30 hidden md:block"
          style={{ backgroundColor: settings.primaryColor }}
        />
        <div 
          className="absolute bottom-0 left-0 w-1/3 h-1/2 blur-[120px] opacity-20 -z-10"
          style={{ backgroundColor: settings.secondaryColor }}
        />

        <div className="max-w-3xl">
          {/* Heading */}
          <h1 className="text-5xl sm:text-8xl font-black italic uppercase leading-[0.95] tracking-tight mb-6 font-sport">
            <span className="block text-white mb-1">TEAM CALGARY</span>
            <span className="block">
              {academyInfo.heroTitle.split(' ')[0]} <br/>
              <span className="text-hero-basketball" style={{ '--brand-secondary': settings.secondaryColor } as React.CSSProperties}>
                {academyInfo.heroTitle.split(' ').slice(1).join(' ') || 'BASKETBALL'}
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-stone-300 font-medium mb-10 max-w-2xl leading-relaxed whitespace-pre-line">
            {academyInfo.heroSubtitle}
          </p>

          {/* Buttons CTA with skew-btn style */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={onJoinClick}
              className="skew-btn px-8 py-4 text-xs font-black tracking-widest uppercase transition-all shadow-lg hover:bg-white hover:text-black flex items-center justify-center space-x-2 cursor-pointer"
              style={{ backgroundColor: settings.secondaryColor, color: '#000' }}
            >
              <span className="skew-btn-inner flex items-center space-x-2">
                <span>지금 등록 문의하기</span>
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
            <button
              onClick={onProgramsClick}
              className="skew-btn px-8 py-4 bg-zinc-900/80 hover:bg-[#1D1160] border rounded-none text-xs font-extrabold tracking-widest uppercase transition-all text-white flex items-center justify-center space-x-2 backdrop-blur-sm"
              style={{ borderColor: `${settings.secondaryColor}40` }}
            >
              <span className="skew-btn-inner">프로그램 정보 보기</span>
            </button>
          </div>



        </div>
      </div>
    </div>
  );
}
