import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Phone, MessageSquare, Instagram, Youtube, Users, Mail, CreditCard } from 'lucide-react';
import { AcademyInfo, Inquiry, SiteSettings } from '../types';

interface ContactProps {
  academyInfo: AcademyInfo;
  settings: SiteSettings;
  preselectedProgram: string;
  onInquirySubmit: (inquiry: Omit<Inquiry, 'id' | 'date'>) => void;
}

export default function Contact({
  academyInfo,
  settings,
  preselectedProgram,
  onInquirySubmit,
}: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    studentName: '',
    studentAge: '',
    level: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update selected class if user requested a specific program in parent screen
  useEffect(() => {
    if (preselectedProgram) {
      setFormData(prev => ({ ...prev, level: preselectedProgram }));
    }
  }, [preselectedProgram]);

  const classesOptions = [
    '봄·가을 유소년 정규반 (취미/기초)',
    '여름특강',
    '팀 캘거리 대표팀 (Elite Team)',
    '프라이빗 레슨',
    '기타 프로그램 등록 상담'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrorMessage('');
  };

  const executeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!formData.name.trim()) {
      setErrorMessage('학부모 성함을 입력해주세요.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage('연락처 전화번호를 입력해주세요.');
      return;
    }
    if (!formData.studentName.trim()) {
      setErrorMessage('학생 이름을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Send data to Formspree
      const response = await fetch('https://formspree.io/f/mojbbyde', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          parentName: formData.name,
          parentPhone: formData.phone,
          studentName: formData.studentName,
          studentAge: formData.studentAge,
          programClass: formData.level || classesOptions[0],
          message: formData.message,
        })
      });

      if (!response.ok) {
        throw new Error('전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      }

      onInquirySubmit({
        name: formData.name,
        phone: formData.phone,
        studentName: formData.studentName,
        studentAge: formData.studentAge,
        level: formData.level || classesOptions[0],
        message: formData.message,
        status: 'pending'
      });

      setSubmitted(true);
      // Reset form
      setFormData({
        name: '',
        phone: '',
        studentName: '',
        studentAge: '',
        level: '',
        message: '',
      });

      // Reset success banner after 6 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 6000);
    } catch (error: any) {
      setErrorMessage(error.message || '인터넷 연결을 확인하고 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-zinc-950 text-white py-16 md:py-24 relative overflow-hidden border-t border-white/5" id="contact-section">
      {/* Decorative skewed backdrop line from Artistic Flair theme */}
      <div className="absolute top-0 left-2/3 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent transform skew-x-[-12deg] -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Text Column: Branding & SNS Buttons */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span 
                className="text-[10px] font-black uppercase tracking-[0.3em] block mb-3 font-sport"
                style={{ color: settings.secondaryColor }}
              >
                JOIN THE ACADEMY
              </span>
              <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tight leading-tight font-sport mb-6">
                지금, 팀 캘거리의 <br/>
                <span className="text-stroke-white font-black">즐거운 코트 위로</span> <br/>
                합류하세요!
              </h2>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              우측의 <strong className="text-amber-500">[무료 체험 신청서]</strong>를 작성해 주시면, 확인 후 빠른 시일 내에 안내 연락(문자/전화)을 드리겠습니다. 아이가 농구와 친해질 수 있는 첫걸음, 팀 캘거리가 함께합니다.
            </p>

            <div className="pt-6 border-t border-white/5 space-y-4">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-mono">
                공식 실시간 등록 상담 및 연락 채널
              </h3>

              <div className="grid grid-cols-1 gap-4">
                {/* ID Search Kakao Card */}
                <div className="border border-[#FEE500]/35 bg-[#FEE500]/5 p-5 flex flex-col justify-between space-y-4 relative overflow-hidden">
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FEE500] rounded-full blur-[45px] opacity-15"></div>
                  <div className="flex items-start space-x-3.5 relative z-10">
                    <div className="p-2.5 bg-[#FEE500] text-[#191919] shrink-0 font-black">
                      <MessageSquare className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#FEE500] font-black uppercase tracking-wider mb-0.5">KAKAO TALK ID</span>
                      <h4 className="text-lg font-black text-white flex items-center gap-1.5">
                        카카오톡 ID 검색: <span className="text-[#FEE500]">{academyInfo.kakaoLink || 'teamcalgary'}</span>
                      </h4>
                      <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
                        카카오톡 상단 돋보기 클릭 ➡️ 친구 추가 선택 ➡️ <b>ID로 추가</b> ➡️ <span className="text-[#FEE500] underline select-all">{academyInfo.kakaoLink || 'teamcalgary'}</span> 입력 후 메시지 발송!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Live Mobile Phone Call Containers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a 
                    href={`tel:${academyInfo.phone}`}
                    className="group border border-emerald-500/20 hover:border-emerald-500/40 bg-zinc-950/80 p-5 flex flex-col justify-between space-y-4 relative transition-all duration-300"
                  >
                    <div className="flex items-start space-x-3.5 relative z-10">
                      <div className="p-2.5 bg-emerald-600 group-hover:bg-emerald-500 text-white shrink-0 transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-emerald-400 font-black uppercase tracking-wider mb-0.5">KOREAN CONSULTATION</span>
                        <h4 className="text-base font-black text-white">
                          대표상담: <span className="group-hover:text-amber-500 transition-colors font-mono">{academyInfo.phone}</span>
                        </h4>
                      </div>
                    </div>
                  </a>

                  <a 
                    href="tel:587-973-2006"
                    className="group border border-sky-500/20 hover:border-sky-500/40 bg-zinc-950/80 p-5 flex flex-col justify-between space-y-4 relative transition-all duration-300"
                  >
                    <div className="flex items-start space-x-3.5 relative z-10">
                      <div className="p-2.5 bg-sky-600 group-hover:bg-sky-500 text-white shrink-0 transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-sky-400 font-black uppercase tracking-wider mb-0.5">ENGLISH CONSULTATION</span>
                        <h4 className="text-base font-black text-white">
                          영어상담: <span className="group-hover:text-amber-500 transition-colors font-mono">587-973-2006</span>
                        </h4>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Email Address Container */}
                <div className="border border-white/5 bg-zinc-950/40 p-5 rounded-2xl flex flex-col justify-between space-y-4 relative">
                  <div className="flex items-start space-x-3.5 relative z-10">
                    <div className="p-2.5 bg-zinc-800 text-zinc-300 rounded-xl shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-zinc-500 font-black uppercase tracking-wider mb-0.5">EMAIL SEND</span>
                      <h4 className="text-lg font-black text-white">
                        대표 이메일: <span className="font-mono text-zinc-300 select-all">{academyInfo.email}</span>
                      </h4>
                      <p className="text-zinc-400 text-xs mt-1.5">
                        수업 등록 및 특별 제휴 문의는 공식 메일로 주시면 검토 후 처리됩니다.
                      </p>
                    </div>
                  </div>
                </div>

                {/* E-Transfer Info Box */}
                <div className="border border-amber-500/20 bg-zinc-950/80 p-5 rounded-2xl flex flex-col justify-between space-y-4 relative overflow-hidden transition-all duration-300 hover:border-amber-500/40">
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-500 rounded-full blur-[45px] opacity-10"></div>
                  <div className="flex items-start space-x-3.5 relative z-10">
                    <div className="p-2.5 bg-amber-500 text-stone-950 rounded-xl shrink-0 font-black">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-amber-400 font-black uppercase tracking-wider mb-0.5">E-TRANSFER DETAILS</span>
                      <h4 className="text-base font-black text-white">
                        E-Transfer : <span className="text-amber-400 font-mono select-all font-bold">teamcalgary2020@gmail.com</span>
                      </h4>
                      <p className="text-zinc-450 text-[11px] mt-1.5 leading-relaxed font-normal">
                        ※ 수업 상담 후 입금 해주시면 됩니다.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links Sub Group */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                  <a 
                    href={academyInfo.instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 py-3.5 bg-zinc-900 hover:bg-zinc-850 border border-white/5 hover:border-amber-500/30 text-zinc-200 hover:text-white transition-all text-xs font-black"
                  >
                    <Instagram className="w-4 h-4 text-amber-500" />
                    <span>팀 인스타그램</span>
                  </a>
                  <a 
                    href={academyInfo.ckbaInstagramLink || "https://www.instagram.com/ckba_basketball?igsh=MWowN2cybThmem9wcw%3D%3D&utm_source=qr"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 py-3.5 bg-zinc-900 hover:bg-zinc-850 border border-white/5 hover:border-amber-500/30 text-zinc-200 hover:text-white transition-all text-xs font-black"
                  >
                    <Instagram className="w-4 h-4 text-amber-500" />
                    <span>협회 인스타그램</span>
                  </a>
                  <a 
                    href={academyInfo.youtubeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 py-3.5 bg-zinc-900 hover:bg-zinc-850 border border-white/5 hover:border-amber-500/30 text-zinc-200 hover:text-white transition-all text-xs font-black"
                  >
                    <Youtube className="w-4 h-4 text-red-500" />
                    <span>협회 유튜브</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[10px] text-zinc-600 leading-relaxed">
              ※ teamcalgary 농구아카데미는 캐나다 유소년 대표팀 및 기초 트레이닝 전문 브랜드입니다.
            </div>
          </div>

          {/* Right Inquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-900/80 border border-white/5 p-6 sm:p-10 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 border-[16px] border-white/5 rounded-full translate-x-12 -translate-y-12"></div>
              
              <div className="flex items-center space-x-3 mb-6 relative z-10">
                <Users className="w-5 h-5" style={{ color: settings.secondaryColor }} />
                <h3 className="text-xl sm:text-2xl font-black text-white italic tracking-tight font-sport">상담 및 체험 신청서</h3>
              </div>

              {submitted ? (
                <div 
                  className="bg-emerald-950/40 border border-emerald-500/30 p-8 text-center space-y-4 animate-fade-in relative z-10"
                >
                  <CheckCircle2 className="w-16 h-16 mx-auto text-emerald-400" />
                  <h4 className="text-lg font-bold text-emerald-300">신청서가 안전하게 접수되었습니다!</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed max-w-md mx-auto">
                    남겨주신 번호로 금일 중 원장님 혹은 관리실 코치님께서 상세한 등원 편의시설, 셔틀버스 유무, 수강료 일괄 계산 등의 피드백 유선전화를 드립니다. 감사합니다.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-none text-xs font-bold transition-all text-white cursor-pointer"
                  >
                    새 신청서 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={executeSubmit} className="space-y-5 relative z-10">
                  
                  {errorMessage && (
                    <div className="bg-red-950/50 border border-red-500/30 p-3 text-xs font-bold text-red-350 leading-relaxed">
                      ⚠️ {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Parent Name */}
                    <div>
                      <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                        학부모 성함 <span className="text-red-400">*</span>
                      </label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="예: 김상현"
                        className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    {/* Contact Number */}
                    <div>
                      <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                        연락처 전화번호 <span className="text-red-400">*</span>
                      </label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="예: 587-727-1886"
                        className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Student Name */}
                    <div>
                      <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                        학생 성명 <span className="text-red-400">*</span>
                      </label>
                      <input 
                        type="text" 
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleInputChange}
                        placeholder="예: 김준희"
                        className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    {/* Student Age */}
                    <div>
                      <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                        학생 학년 / 나이
                      </label>
                      <input 
                        type="text" 
                        name="studentAge"
                        value={formData.studentAge}
                        onChange={handleInputChange}
                        placeholder="예: 생년월일, G1-G9 학년 표시"
                        className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Program Level Select Option */}
                  <div>
                    <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                      희망 참여 클래스 (상담 희망반)
                    </label>
                    <select
                      name="level"
                      value={formData.level}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-200 focus:outline-none focus:border-white transition-all font-semibold"
                    >
                      <option value="">-- 희망 클래스를 선택해주십시오 --</option>
                      {classesOptions.map((opt, i) => (
                        <option 
                          key={i} 
                          value={opt}
                          className="font-sans font-medium bg-zinc-900 text-white"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Custom Message */}
                  <div>
                    <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                      상담 추가내용
                    </label>
                    <textarea 
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="수업 시간 선택, 기타 학생 특이사항 등 전하고 싶으신 메세지를 기재해 주세요."
                      className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors font-sans"
                    />
                  </div>

                  {/* Submission Trigger using skew brand styling */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`skew-btn w-full py-4 text-xs font-black tracking-widest uppercase transition-all shadow-lg flex items-center justify-center space-x-2 mt-2 ${
                      isSubmitting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                    style={{ backgroundColor: settings.secondaryColor, color: '#000' }}
                  >
                    <span className="skew-btn-inner flex items-center justify-center space-x-2">
                      <Send className="w-4 h-4 text-zinc-950" />
                      <span>{isSubmitting ? '전송 중...' : '안전하게 상담 신청서 전송'}</span>
                    </span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
