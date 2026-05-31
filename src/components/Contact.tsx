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
  const [formType, setFormType] = useState<'trial' | 'enroll'>('trial');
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

  // States for interactive multi-student registration (up to 3 students)
  const [studentCount, setStudentCount] = useState<number>(1);
  const [isSibling, setIsSibling] = useState(false);
  const [sessionsWeekly, setSessionsWeekly] = useState<number>(1); // 1 = 주 1회, 2 = 주 2회

  const [student2Name, setStudent2Name] = useState('');
  const [student2Age, setStudent2Age] = useState('');
  const [student2Class, setStudent2Class] = useState('');
  const [student2Frequency, setStudent2Frequency] = useState<number>(1);

  const [student3Name, setStudent3Name] = useState('');
  const [student3Age, setStudent3Age] = useState('');
  const [student3Class, setStudent3Class] = useState('');
  const [student3Frequency, setStudent3Frequency] = useState<number>(1);

  // Real-time pricing calculator for a single student
  const getSingleStudentPrice = (lvl: string, freq: number, isMultiStudent: boolean) => {
    if (!lvl) {
      return { base: 0, final: 0, show: false, text: '-', desc: '' };
    }
    
    // Private lesson or generic inquiry does not have standardized price display
    if (lvl.includes('프라이빗') || lvl.includes('상담')) {
      return { base: 0, final: 0, show: true, text: '개별 유선 협의', desc: '개별 유선 상담 대상' };
    }

    if (lvl.includes('대표팀')) {
      // 대표팀은 정규수업료에서 10%할인 되고 거기에 +450불이야.
      const regularBase = freq === 2 ? 520 : 325;
      const regularDiscounted = Math.round(regularBase * 0.9);
      const addedEliteFee = 450;
      const final = regularDiscounted + addedEliteFee;
      
      let desc = `정규 주 ${freq}회 10% 감면($${regularDiscounted}) + 대표팀 세션($${addedEliteFee})`;
      return { base: regularBase + addedEliteFee, final, show: true, text: `CAD $${final}`, desc };
    }

    // Regular Class options: $325 per semester
    const baseUnit = 325;
    let originalTotal = freq === 2 ? baseUnit * 2 : baseUnit;
    let discounted = freq === 2 ? baseUnit * 2 * 0.8 : baseUnit; // 20% discount if 2 sessions
    
    let calcDesc = freq === 2 ? '주 2회 등록 (20% 주2회 할인)' : '정규 주 1회 등록';

    if (isMultiStudent) {
      discounted = discounted * 0.9; // 10% sibling discount
      calcDesc += ' + 형제/자매 10% 추가 우대 할인 적용';
    }

    return {
      base: originalTotal,
      final: Math.round(discounted),
      show: true,
      text: `CAD $${Math.round(discounted)}`,
      desc: calcDesc
    };
  };

  // Real-time grand pricing calculator for all students combined
  const getCalculatedPrice = () => {
    if (!formData.level) {
      return { base: 0, final: 0, show: false, text: '-', desc: '' };
    }

    const isMultiStudent = studentCount >= 2;
    
    // First Student
    const s1 = getSingleStudentPrice(formData.level, sessionsWeekly, isMultiStudent);
    
    let totalBase = s1.base;
    let totalFinal = s1.final;
    let show = s1.show;
    let hasPrivateOrConsultation = formData.level.includes('프라이빗') || formData.level.includes('상담');
    let descList = [`학생1(${formData.studentName || '미입력'}): ${s1.text} (${s1.desc})`];

    // Second Student
    if (studentCount >= 2 && student2Class) {
      const s2 = getSingleStudentPrice(student2Class, student2Frequency, true);
      totalBase += s2.base;
      totalFinal += s2.final;
      if (student2Class.includes('프라이빗') || student2Class.includes('상담')) {
        hasPrivateOrConsultation = true;
      }
      descList.push(`학생2(${student2Name || '미입력'}): ${s2.text} (${s2.desc})`);
    }

    // Third Student
    if (studentCount >= 3 && student3Class) {
      const s3 = getSingleStudentPrice(student3Class, student3Frequency, true);
      totalBase += s3.base;
      totalFinal += s3.final;
      if (student3Class.includes('프라이빗') || student3Class.includes('상담')) {
        hasPrivateOrConsultation = true;
      }
      descList.push(`학생3(${student3Name || '미입력'}): ${s3.text} (${s3.desc})`);
    }

    if (hasPrivateOrConsultation) {
      const text = totalFinal > 0 ? `CAD $${totalFinal} + 프라이빗 개별 안내` : '별도 개별 유선 안내';
      return {
        base: totalBase,
        final: totalFinal,
        show: true,
        text,
        desc: descList.join(' | ')
      };
    }

    return {
      base: totalBase,
      final: totalFinal,
      show: true,
      text: `CAD $${totalFinal}`,
      desc: descList.join(' | ')
    };
  };

  // Subdivided class options requested by the user
  const classesOptions = [
    '토요일 10:00 - 11:00 | U9 (2017년-2019년생) [정원 12명]',
    '토요일 10:00 - 11:00 | U11 (2015년-2016년생) [정원 12명]',
    '토요일 11:00 - 12:00 | U13 (2013년-2014년생) [정원 16명]',
    '토요일 11:00 - 12:00 | U15 (2011년-2012년생) [정원 16명]',
    '일요일 14:00 - 15:00 | U9 (2017년-2019년생) [정원 12명]',
    '일요일 14:00 - 15:00 | U11 (2015년-2016년생) [정원 12명]',
    '일요일 15:00 - 16:00 | U13 (2013년-2014년생) [정원 16명]',
    '일요일 15:00 - 16:00 | U15 (2011년-2012년생) [정원 16명]',
    '팀 캘거리 대표팀 (Elite Team 세션)',
    '1:1 프라이빗 개인 및 맞춤 레슨',
    '기타 프로그램 가입/등록 상담'
  ];

  // Update selected class if user requested a specific program in parent screen
  useEffect(() => {
    if (preselectedProgram) {
      if (preselectedProgram.includes('대표팀')) {
        setFormData(prev => ({ ...prev, level: '팀 캘거리 대표팀 (Elite Team 세션)' }));
      } else if (preselectedProgram.includes('레슨') || preselectedProgram.includes('코칭')) {
        setFormData(prev => ({ ...prev, level: '1:1 프라이빗 개인 및 맞춤 레슨' }));
      } else {
        setFormData(prev => ({ ...prev, level: classesOptions[0] }));
      }
    }
  }, [preselectedProgram]);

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

    if (formType === 'enroll') {
      if (studentCount >= 2 && (!student2Name.trim() || !student2Age.trim() || !student2Class)) {
        setErrorMessage('두 번째 등록 자녀의 성명, 나이/학년, 희망 클래스를 모두 기입해 주셔야 할인율이 적용됩니다.');
        return;
      }
      if (studentCount >= 3 && (!student3Name.trim() || !student3Age.trim() || !student3Class)) {
        setErrorMessage('세 번째 등록 자녀의 성명, 나이/학년, 희망 클래스를 모두 기입해 주셔야 할인율이 적용됩니다.');
        return;
      }
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const formattedLevel = `${formType === 'enroll' ? '[바로가입 신청] ' : '[무료체험 신청] '}${formData.level || classesOptions[0]}`;
    const priceDetails = getCalculatedPrice();

    try {
      // Send data to Formspree
      const payload: any = {
        parentName: formData.name,
        parentPhone: formData.phone,
        studentCount: formType === 'enroll' ? studentCount : 1,
        student1Name: formData.studentName,
        student1Age: formData.studentAge,
        student1Class: formattedLevel,
        student1Frequency: sessionsWeekly === 2 ? '주 2회 (20% 할인)' : '주 1회',
        estimatedTuitionPrice: priceDetails.show ? priceDetails.text : 'N/A',
        message: `[신청유형: ${formType === 'enroll' ? '기존/정규반 바로가입' : '1회 무료체험 및 상담'}] [설명: ${priceDetails.desc || ''}] ` + formData.message,
      };

      if (formType === 'enroll') {
        if (studentCount >= 2) {
          payload.student2Name = student2Name;
          payload.student2Age = student2Age;
          payload.student2Class = student2Class;
          payload.student2Frequency = student2Frequency === 2 ? '주 2회 (20% 할인)' : '주 1회';
        }
        if (studentCount >= 3) {
          payload.student3Name = student3Name;
          payload.student3Age = student3Age;
          payload.student3Class = student3Class;
          payload.student3Frequency = student3Frequency === 2 ? '주 2회 (20% 할인)' : '주 1회';
        }
      }

      const response = await fetch('https://formspree.io/f/mojbbyde', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      }

      onInquirySubmit({
        name: formData.name,
        phone: formData.phone,
        studentName: formData.studentName,
        studentAge: formData.studentAge,
        level: formattedLevel,
        message: `${priceDetails.desc || ''} | ${formData.message}`,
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
      setStudentCount(1);
      setStudent2Name('');
      setStudent2Age('');
      setStudent2Class('');
      setStudent2Frequency(1);
      setStudent3Name('');
      setStudent3Age('');
      setStudent3Class('');
      setStudent3Frequency(1);

      // Reset success banner after 6 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 6050);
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
              우측의 수강 신청서를 작성해 주시면, 확인 후 빠른 시일 내에 연락드리겠습니다. 아이가 농구와 친해질 수 있는 첫걸음, 팀 캘거리가 함께합니다.
            </p>

            <div className="pt-6 border-t border-white/5 space-y-4">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest font-mono">
                공식 아카데미 연락처 및 이메일
              </h3>

              <div className="grid grid-cols-1 gap-4">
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
                        <span className="block text-[10px] text-emerald-400 font-black uppercase tracking-wider mb-0.5">REPRESENTATIVE CALL</span>
                        <h4 className="text-sm font-black text-white">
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
                        <h4 className="text-sm font-black text-white">
                          영어상담: <span className="group-hover:text-amber-500 transition-colors font-mono font-bold">587-973-2006</span>
                        </h4>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Email Address Container */}
                <div className="border border-white/5 bg-zinc-950/40 p-5 flex flex-col justify-between space-y-4 relative">
                  <div className="flex items-start space-x-3.5 relative z-10">
                    <div className="p-2.5 bg-zinc-800 text-zinc-300 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-zinc-500 font-black uppercase tracking-wider mb-0.5">EMAIL INQUIRY</span>
                      <h4 className="text-base font-black text-white">
                        대표 이메일: <span className="font-mono text-zinc-300 select-all">{academyInfo.email}</span>
                      </h4>
                    </div>
                  </div>
                </div>

                {/* ID Search Kakao Card */}
                <div className="border border-[#FEE500]/30 bg-zinc-950/80 p-5 rounded-none flex flex-col justify-between space-y-4 relative overflow-hidden">
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FEE500] rounded-full blur-[45px] opacity-10"></div>
                  <div className="flex items-start space-x-3.5 relative z-10">
                    <div className="p-2.5 bg-[#FEE500] text-[#191919] shrink-0 font-black">
                      <MessageSquare className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#FEE500] font-black uppercase tracking-wider mb-0.5 font-sport">KAKAO TALK ID</span>
                      <h4 className="text-base font-black text-white">
                        카카오톡 ID : <span className="text-[#FEE500] font-mono select-all font-bold">{academyInfo.kakaoLink || 'teamcalgary'}</span>
                      </h4>
                      <p className="text-zinc-400 text-[11px] mt-1.5 leading-relaxed font-normal">
                        카카오톡 상단 돋보기 클릭 ➡️ ID로 추가 ➡️ <span className="text-[#FEE500] font-bold select-all">{academyInfo.kakaoLink || 'teamcalgary'}</span> 검색 후 문의해 주시면 친절히 안내 도와드리겠습니다.
                      </p>
                    </div>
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

            <div className="pt-2 text-[10px] text-zinc-600 leading-relaxed">
              ※ teamcalgary 농구아카데미는 캐나다 유소년 대표팀 및 기초 트레이닝 전문 브랜드입니다.
            </div>
          </div>

          {/* Right Inquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-900/80 border border-white/5 p-6 sm:p-10 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 border-[16px] border-white/5 rounded-full translate-x-12 -translate-y-12"></div>
              
              <div className="flex items-center space-x-3 mb-4 relative z-10">
                <Users className="w-5 h-5" style={{ color: settings.secondaryColor }} />
                <h3 className="text-xl sm:text-2xl font-black text-white italic tracking-tight font-sport">아카데미 수강 및 가입 신청</h3>
              </div>

              {/* Form Tab Switcher - Custom Designed */}
              <div className="flex border border-white/5 bg-zinc-950 p-1 rounded-xl mb-6 relative z-10">
                <button
                  type="button"
                  onClick={() => setFormType('trial')}
                  className={`flex-1 py-3 text-xs sm:text-sm font-black tracking-wider transition-all duration-300 flex items-center justify-center gap-2 rounded-lg cursor-pointer ${
                    formType === 'trial'
                      ? 'bg-amber-500 text-black shadow-lg font-black italic'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  🏀 1회 무료 체험/상담 신청
                </button>
                <button
                  type="button"
                  onClick={() => setFormType('enroll')}
                  className={`flex-1 py-3 text-xs sm:text-sm font-black tracking-wider transition-all duration-300 flex items-center justify-center gap-2 rounded-lg cursor-pointer ${
                    formType === 'enroll'
                      ? 'bg-amber-500 text-black shadow-lg font-black italic'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  ⚡ 정규반 바로 가입/수강 신청
                </button>
              </div>

              {/* Dynamic Information Banner */}
              <div className="bg-stone-950/90 border border-stone-850 p-4 rounded-xl mb-6 relative z-10 text-xs text-stone-200 space-y-2.5 leading-relaxed font-sans">
                <div className="flex items-center gap-1.5 text-amber-500 font-black tracking-wider text-[11px] uppercase">
                  <span>📢 정규수업 운영 원칙 및 마감 현황</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-stone-300">
                  <li><strong className="text-white">U9 / U11 소그룹</strong>: <strong className="text-amber-500">정원 최대 12명</strong> (선착순 마감)</li>
                  <li><strong className="text-white">U13 / U15 클래스</strong>: <strong className="text-amber-500">정원 최대 16명</strong> (선착순 마감)</li>
                  <li><strong className="text-emerald-400 font-extrabold">메인코치 1명 + 서브코치 1명</strong> 코치 2명 수업 진행</li>
                  <li>대상 학년: <strong className="text-white">G1 - G9 (2019년생 ~ 2011년생)</strong></li>
                </ul>
                {formType === 'enroll' && (
                  <p className="text-[10px] text-zinc-500 italic font-medium leading-normal border-t border-white/5 pt-2">
                    * 기존 회원분들의 신속 수강 연장 및 즉시 정규반 등록을 예약하고자 정식으로 가입 정보를 기입하는 페이지입니다.
                  </p>
                )}
              </div>

              {submitted ? (
                <div 
                  className="bg-emerald-950/40 border border-emerald-500/30 p-8 text-center space-y-4 animate-fade-in relative z-10"
                >
                  <CheckCircle2 className="w-16 h-16 mx-auto text-emerald-400" />
                  <h4 className="text-lg font-bold text-emerald-300">신청서가 안전하게 접수되었습니다!</h4>
                  <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed max-w-md mx-auto font-sans">
                    {formType === 'enroll' 
                      ? '기존/정규반 즉시 가입 신청이 접수되었습니다! 신청서 검토와 정원 확인 후, 수강료 일괄 정산 및 첫 등원 일정 안내 피드백 연락을 드리겠습니다. 대단히 감사합니다.' 
                      : '1회 무료 체험 및 상세 상담 신청서가 안전하게 도착했습니다! 확인 후 빠르게 유선전화를 드려 예약 일자를 확정해 드리겠습니다. 감사합니다.'}
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-xs font-bold transition-all text-white cursor-pointer"
                  >
                    새 신청서 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={executeSubmit} className="space-y-4 relative z-10 font-sans">
                  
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
                        required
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
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="예: 587-727-1886"
                        className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Student Count Selector - only shown when Enrolling */}
                  {formType === 'enroll' && (
                    <div className="bg-zinc-950 p-4 border border-white/5 rounded-xl space-y-2 mb-4 animate-fade-in z-10 relative">
                      <span className="block text-[10px] font-black text-amber-500 uppercase tracking-widest font-mono">
                        👨‍👩‍👧‍👦 수강 등록 인원 선택 (최대 3명 동시 등록 가능)
                      </span>
                      <p className="text-xs text-zinc-400">
                        2명 이상 등록 시 <strong className="text-emerald-400">형제/자매 10% 우대 할인</strong>이 자동으로 합산 적용됩니다!
                      </p>
                      <div className="grid grid-cols-3 gap-2 pt-2">
                        {[1, 2, 3].map((count) => (
                          <button
                            type="button"
                            key={count}
                            onClick={() => {
                              setStudentCount(count);
                              if (count >= 2) {
                                setIsSibling(true);
                              } else {
                                setIsSibling(false);
                              }
                            }}
                            className={`py-2 text-xs font-bold transition-all border ${
                              studentCount === count
                                ? 'bg-amber-500 border-amber-500 text-stone-950 font-black'
                                : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 bg-zinc-950'
                            }`}
                          >
                            {count === 1 ? '🏀 수강생 1명' : count === 2 ? '👥 수강생 2명 (10% OFF)' : '🔥 수강생 3명 (10% OFF)'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* STUDENT 1 CONTAINER */}
                  <div className="bg-zinc-950 p-4 border border-white/5 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <span className="text-xs font-black text-amber-500 uppercase tracking-wider font-sport">
                        {formType === 'enroll' ? '🏀 학생 1의 정보 (Student 1)' : '🏀 학생 정보 (Student info)'}
                      </span>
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
                          required
                          value={formData.studentName}
                          onChange={handleInputChange}
                          placeholder="예: 김준희"
                          className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors font-semibold"
                        />
                      </div>

                      {/* Student Age */}
                      <div>
                        <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                          학생 학년 / 나이 (또는 생년월일)*
                        </label>
                        <input 
                          type="text" 
                          name="studentAge"
                          required
                          value={formData.studentAge}
                          onChange={handleInputChange}
                          placeholder="예: 2015년생, G4 학년 표시"
                          className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors font-semibold"
                        />
                      </div>
                    </div>

                    {/* Class Select */}
                    <div>
                      <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                        {formType === 'enroll' ? '학생 1 희망 가입 클래스 선택 *' : '체험/상담 희망 클래스 선택 *'}
                      </label>
                      <select
                        name="level"
                        required
                        value={formData.level}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-xs sm:text-sm text-zinc-200 focus:outline-none focus:border-white transition-all font-semibold"
                      >
                        <option value="">-- 희망 참여 강습반을 필히 선택해주십시오 --</option>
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

                    {/* Student 1 Frequency select (주 1회 vs 주 2회) */}
                    {formType === 'enroll' && formData.level && !formData.level.includes('대표팀') && !formData.level.includes('프라이빗') && !formData.level.includes('상담') && (
                      <div>
                        <span className="block text-[10px] font-black text-zinc-500 mb-2 uppercase tracking-wide font-mono">
                          학생 1 주간 수강 횟수 선택 (주 2회 등록 시 20% 대폭 할인!)
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setSessionsWeekly(1)}
                            className={`py-2 px-3 text-xs font-bold transition-all border ${
                              sessionsWeekly === 1
                                ? 'bg-amber-500 border-amber-500 text-stone-950 font-black'
                                : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 bg-zinc-950'
                            }`}
                          >
                            🏀 주 1회 수강 ($325)
                          </button>
                          <button
                            type="button"
                            onClick={() => setSessionsWeekly(2)}
                            className={`py-2 px-3 text-xs font-bold transition-all border ${
                              sessionsWeekly === 2
                                ? 'bg-amber-500 border-amber-500 text-stone-950 font-black'
                                : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 bg-zinc-950'
                            }`}
                          >
                            🔥 주 2회 수강 (20% OFF)
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* STUDENT 2 CONTAINER (SIBLING) */}
                  {formType === 'enroll' && studentCount >= 2 && (
                    <div className="bg-zinc-950 p-4 border border-white/5 space-y-4 animate-fade-in relative z-10">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-xs font-black text-emerald-400 uppercase tracking-wider font-sport flex items-center gap-1.5">
                          🎁 학생 2의 정보 (Student 2 - 형제할인 10% 자동적용)
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Student Name */}
                        <div>
                          <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                            학생 2 성명 <span className="text-red-400">*</span>
                          </label>
                          <input 
                            type="text" 
                            required
                            value={student2Name}
                            onChange={(e) => setStudent2Name(e.target.value)}
                            placeholder="예: 김민선"
                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors font-semibold"
                          />
                        </div>

                        {/* Student Age */}
                        <div>
                          <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                            학생 2 학년 / 나이 (또는 생년월일)*
                          </label>
                          <input 
                            type="text" 
                            required
                            value={student2Age}
                            onChange={(e) => setStudent2Age(e.target.value)}
                            placeholder="예: 2017년생, G2 학년 표시"
                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors font-semibold"
                          />
                        </div>
                      </div>

                      {/* Class Select */}
                      <div>
                        <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                          학생 2 희망 가입 클래스 선택 *
                        </label>
                        <select
                          required
                          value={student2Class}
                          onChange={(e) => setStudent2Class(e.target.value)}
                          className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-xs sm:text-sm text-zinc-200 focus:outline-none focus:border-white transition-all font-semibold"
                        >
                          <option value="">-- 희망 참여 강습반을 필히 선택해주십시오 --</option>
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

                      {/* Student 2 Frequency select (주 1회 vs 주 2회) */}
                      {student2Class && !student2Class.includes('대표팀') && !student2Class.includes('프라이빗') && !student2Class.includes('상담') && (
                        <div>
                          <span className="block text-[10px] font-black text-zinc-500 mb-2 uppercase tracking-wide font-mono">
                            학생 2 주간 수강 횟수 선택 (주 2회 등록 시 20% 대폭 할인!)
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setStudent2Frequency(1)}
                              className={`py-2 px-3 text-xs font-bold transition-all border ${
                                student2Frequency === 1
                                  ? 'bg-amber-500 border-amber-500 text-stone-950 font-black'
                                  : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 bg-zinc-950'
                              }`}
                            >
                              🏀 주 1회 수강 ($325)
                            </button>
                            <button
                              type="button"
                              onClick={() => setStudent2Frequency(2)}
                              className={`py-2 px-3 text-xs font-bold transition-all border ${
                                student2Frequency === 2
                                  ? 'bg-amber-500 border-amber-500 text-stone-950 font-black'
                                  : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 bg-zinc-950'
                              }`}
                            >
                              🔥 주 2회 수강 (20% OFF)
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* STUDENT 3 CONTAINER (SIBLING 2) */}
                  {formType === 'enroll' && studentCount >= 3 && (
                    <div className="bg-zinc-950 p-4 border border-white/5 space-y-4 animate-fade-in relative z-10">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-xs font-black text-emerald-400 uppercase tracking-wider font-sport flex items-center gap-1.5">
                          🎁 학생 3의 정보 (Student 3 - 형제할인 10% 자동적용)
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Student Name */}
                        <div>
                          <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                            학생 3 성명 <span className="text-red-400">*</span>
                          </label>
                          <input 
                            type="text" 
                            required
                            value={student3Name}
                            onChange={(e) => setStudent3Name(e.target.value)}
                            placeholder="예: 김동희"
                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors font-semibold"
                          />
                        </div>

                        {/* Student Age */}
                        <div>
                          <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                            학생 3 학년 / 나이 (또는 생년월일)*
                          </label>
                          <input 
                            type="text" 
                            required
                            value={student3Age}
                            onChange={(e) => setStudent3Age(e.target.value)}
                            placeholder="예: 2019년생, G1 학년 표시"
                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-sm text-zinc-150 placeholder-zinc-700 focus:outline-none focus:border-white transition-colors font-semibold"
                          />
                        </div>
                      </div>

                      {/* Class Select */}
                      <div>
                        <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                          학생 3 희망 가입 클래스 선택 *
                        </label>
                        <select
                          required
                          value={student3Class}
                          onChange={(e) => setStudent3Class(e.target.value)}
                          className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-xs sm:text-sm text-zinc-200 focus:outline-none focus:border-white transition-all font-semibold"
                        >
                          <option value="">-- 희망 참여 강습반을 필히 선택해주십시오 --</option>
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

                      {/* Student 3 Frequency select (주 1회 vs 주 2회) */}
                      {student3Class && !student3Class.includes('대표팀') && !student3Class.includes('프라이빗') && !student3Class.includes('상담') && (
                        <div>
                          <span className="block text-[10px] font-black text-zinc-500 mb-2 uppercase tracking-wide font-mono">
                            학생 3 주간 수강 횟수 선택 (주 2회 등록 시 20% 대폭 할인!)
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setStudent3Frequency(1)}
                              className={`py-2 px-3 text-xs font-bold transition-all border ${
                                student3Frequency === 1
                                  ? 'bg-amber-500 border-amber-500 text-stone-950 font-black'
                                  : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 bg-zinc-950'
                              }`}
                            >
                              🏀 주 1회 수강 ($325)
                            </button>
                            <button
                              type="button"
                              onClick={() => setStudent3Frequency(2)}
                              className={`py-2 px-3 text-xs font-bold transition-all border ${
                                student3Frequency === 2
                                  ? 'bg-amber-500 border-amber-500 text-stone-950 font-black'
                                  : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 bg-zinc-950'
                              }`}
                            >
                              🔥 주 2회 수강 (20% OFF)
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Real-time Tuition Price Calculator and Selection Options */}
                  {formType === 'enroll' && formData.level && (
                    <div className="bg-zinc-950 p-4 border border-white/5 rounded-xl space-y-4 animate-fade-in relative z-10">
                      <div className="flex items-center justify-between pb-2 border-b border-white/5">
                        <span className="text-[10px] font-black tracking-wider text-amber-500 uppercase font-mono">📊 수강료 및 할인율 연동 계산기 (CAD)</span>
                      </div>

                      {/* Sibling registration automatic alert */}
                      {studentCount >= 2 && (
                        <div className="flex items-center space-x-3 bg-emerald-950/40 p-3 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                          <span>🎁 형제 / 자매 {studentCount}인 동시 등록 감지가 정상 작동하여 가입 대상 자녀 전체에 <b>10% 형제우대 할인</b>이 자동으로 전면 안전 반영되었습니다!</span>
                        </div>
                      )}

                      {/* Redesigned interactive bill receipt widget */}
                      <div className="bg-zinc-900 p-4 border border-zinc-800/40 space-y-3.5">
                        <div className="text-[10px] font-black tracking-wider text-amber-500 uppercase pb-1 border-b border-zinc-800 font-mono">
                          🧾 실시간 청구 및 청약 영수증
                        </div>

                        {/* Student 1 Breakdown inline */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-zinc-300 font-bold">학생 1 ({formData.studentName || '이름 미기입'}) :</span>
                            <span className="font-mono text-zinc-100 font-bold">
                              {getSingleStudentPrice(formData.level, sessionsWeekly, studentCount >= 2).show
                                ? getSingleStudentPrice(formData.level, sessionsWeekly, studentCount >= 2).text
                                : '-'}
                            </span>
                          </div>
                          {getSingleStudentPrice(formData.level, sessionsWeekly, studentCount >= 2).show && (
                            <div className="text-[10px] text-zinc-500 italic pl-2 leading-relaxed">
                              ↳ {getSingleStudentPrice(formData.level, sessionsWeekly, studentCount >= 2).desc}
                            </div>
                          )}
                        </div>

                        {/* Student 2 Breakdown inline */}
                        {studentCount >= 2 && (
                          <div className="space-y-1 pt-1.5 border-t border-zinc-800">
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-zinc-305 font-bold text-emerald-400">학생 2 ({student2Name || '이름 미기입'}) :</span>
                              <span className="font-mono text-emerald-400 font-bold">
                                {getSingleStudentPrice(student2Class, student2Frequency, true).show
                                  ? getSingleStudentPrice(student2Class, student2Frequency, true).text
                                  : '-'}
                              </span>
                            </div>
                            {getSingleStudentPrice(student2Class, student2Frequency, true).show && (
                              <div className="text-[10px] text-zinc-500 italic pl-2 leading-relaxed">
                                ↳ {getSingleStudentPrice(student2Class, student2Frequency, true).desc}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Student 3 Breakdown inline */}
                        {studentCount >= 3 && (
                          <div className="space-y-1 pt-1.5 border-t border-zinc-800">
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-zinc-305 font-bold text-emerald-400">학생 3 ({student3Name || '이름 미기입'}) :</span>
                              <span className="font-mono text-emerald-400 font-bold">
                                {getSingleStudentPrice(student3Class, student3Frequency, true).show
                                  ? getSingleStudentPrice(student3Class, student3Frequency, true).text
                                  : '-'}
                              </span>
                            </div>
                            {getSingleStudentPrice(student3Class, student3Frequency, true).show && (
                              <div className="text-[10px] text-zinc-500 italic pl-2 leading-relaxed">
                                ↳ {getSingleStudentPrice(student3Class, student3Frequency, true).desc}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Grand Total section */}
                        <div className="border-t border-zinc-800 my-2 pt-3 flex justify-between items-end">
                          <div>
                            <span className="block text-[9px] text-zinc-500 font-mono uppercase">GRAND FAMILY TOTAL BILL</span>
                            <span className="text-xs font-bold text-zinc-350">신청 총액 (최종 청구 수강료) :</span>
                          </div>
                          <div className="text-right">
                            <span className="text-xl sm:text-2xl font-black text-amber-500 font-sport">
                              {getCalculatedPrice().text}
                            </span>
                          </div>
                        </div>

                        {getCalculatedPrice().desc && (
                          <p className="text-[9px] text-zinc-500 border-t border-zinc-850/60 pt-2 font-mono leading-relaxed italic">
                            * {getCalculatedPrice().desc}
                          </p>
                        )}

                        {/* E-Transfer Details */}
                        <div className="bg-zinc-950 p-4 border border-amber-500/20 rounded-lg mt-3 text-xs leading-relaxed space-y-2">
                          <span className="block text-[9px] text-amber-500 font-extrabold tracking-wider uppercase mb-1 font-mono">
                            💳 E-TRANSFER 수강료 입금 안내
                          </span>
                          <div className="space-y-1.5 font-sans">
                            <div className="text-zinc-200">
                              이메일 주소: <strong className="text-amber-400 select-all font-mono text-xs md:text-sm">sportsgroundinc@gmail.com</strong>
                            </div>
                            <div className="text-zinc-300 text-[11px] space-y-1 pt-1.5 border-t border-white/5">
                              <div>👉 <span className="font-bold">보안 질문 (Security Question):</span> <span className="text-stone-300 select-all font-mono bg-zinc-900 px-1 py-0.5 rounded border border-white/5">What is this for?</span></div>
                              <div>👉 <span className="font-bold">비밀번호 (Password):</span> <span className="text-amber-400 select-all font-mono font-bold bg-zinc-900 px-1.5 py-0.5 rounded border border-amber-500/10">basketball</span> <span className="text-zinc-500 text-[10px]">(공백 및 대문자 없음 / no spaces, no capitals)</span></div>
                              <div>👉 <span className="font-bold text-amber-400">※ 메시지 (Message) 필독:</span> <span className="text-zinc-300">이체 메시지 상자에 반드시 <strong className="text-white underline decoration-amber-500 underline-offset-2">자녀(수강생)의 영문/한글 이름</strong>을 기재해 주시기 바랍니다 (Please include your child's name).</span></div>
                            </div>
                          </div>
                          <p className="text-zinc-400 text-[10px] mt-1.5 border-t border-white/5 pt-1.5 leading-snug font-normal">
                            ※ 상담 완료 및 가입 확정 후 위 정보로 수강료를 이체(E-Transfer)해 주시면 정상 등록이 완료됩니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Custom Message */}
                  <div>
                    <label className="block text-[10px] font-black text-zinc-500 mb-1.5 uppercase font-mono tracking-wider">
                      추가 건의 및 요청사항 (선택)
                    </label>
                    <textarea 
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={formType === 'enroll' 
                        ? '수강 연장 여부, 희망 결제 수단, 기존 등록 히스토리, 자녀 편의사항 등을 기재해주세요.'
                        : '체험 수업 희망 날짜, 자녀 농구 수준, 전달 사항 등을 입력해주세요.'}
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
                      <span>
                        {isSubmitting 
                          ? '전송 중...' 
                          : formType === 'enroll' 
                            ? '정규반 바로 가입 및 수강 신청서 접수하기' 
                            : '1회 무료 체험 및 상담 신청서 전송하기'}
                      </span>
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
