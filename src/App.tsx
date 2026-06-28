/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { 
  Mountain, 
  BookOpen, 
  Smile, 
  Compass, 
  Mail, 
  MapPin, 
  Star, 
  User, 
  ChevronRight, 
  ChevronLeft,
  Send, 
  Check, 
  Heart, 
  Shield, 
  Award,
  Menu,
  X,
  Sparkles,
  Layers,
  MessageSquare,
  ArrowRight,
  Coffee,
  ShoppingBag
} from 'lucide-react';

interface MessageEcho {
  id: string;
  name: string;
  role: string;
  subject: string;
  message: string;
  date: string;
}

interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'books' | 'ip' | 'outdoors' | 'all';
  description: string;
  longDescription: string;
  tags: string[];
}

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'about' | 'skills' | 'portfolio' | 'contact'>('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Immersive Theater Mini-Game State
  const [theaterStep, setTheaterStep] = useState<number>(1);
  const [theaterChoice, setTheaterChoice] = useState<string | null>(null);
  const [theaterLog, setTheaterLog] = useState<string[]>([]);

  // Portfolio states
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | 'books' | 'ip' | 'outdoors'>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [bookPage, setBookPage] = useState<number>(0);
  const [activeSticker, setActiveSticker] = useState<string | null>(null);
  const [stickerChatHistory, setStickerChatHistory] = useState<Array<{ id: string; name: string; emoji: string }>>([]);
  const [activeProduct, setActiveProduct] = useState<'mug' | 'tshirt' | 'sticker-pack'>('mug');

  // Contact & Echo Board States
  const [contactName, setContactName] = useState<string>('');
  const [contactRole, setContactRole] = useState<string>('家長');
  const [contactSubject, setContactSubject] = useState<string>('溫暖留言');
  const [contactMessage, setContactMessage] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [messageEchoes, setMessageEchoes] = useState<MessageEcho[]>([]);

  // Portfolio items data
  const portfolioItems: PortfolioItem[] = [
    {
      id: 'yushan-song',
      title: '兒童健康教育繪本《玉山之歌》',
      subtitle: '兒童心理與健康教育繪本系列',
      category: 'books',
      description: '將複雜的生理與心理健康知識，化為趣味的探險故事，親手繪製鉛筆與暖色調水彩腳本。',
      longDescription: '這本專為 10-12 歲孩童創作的健康教育圖文書，將原本枯燥的生理發展、自我防護與心理壓力調適等主題，包裝成攀登台灣第一高峰「玉山」的冒險旅程。主角「小杉」在登山過程中，必須面對「暴雨的考驗」（情緒波動）、「窄嶺的跨越」（同儕壓力）以及「發現神祕水晶洞」（身體成長的變化）。全書包含王曉梅老師親筆繪製的 48 頁溫暖水彩分鏡，被多所小學選作心理健康輔助教材。',
      tags: ['健康教育', '鉛筆素描', '暖色調水彩', '情緒調節']
    },
    {
      id: 'healing-stickers',
      title: '療癒系貼圖《小山精靈與朋友們》',
      subtitle: 'LINE 原創角色 IP 與貼圖視覺設計',
      category: 'ip',
      description: '主導開發受百萬用戶喜愛的療癒系角色，簡練線條與微小日常情緒，傳遞強烈的心靈陪伴感。',
      longDescription: '王曉梅老師在知名數位文創工作室擔任角色設計師時主導的明星企劃。以台灣高山生態為靈感，創造了「小山精靈」（代表堅韌與好奇）、「雲豹呼呼」（代表傾聽）與「箭竹草人」（代表小小煩惱）等療癒 IP。擅長捕捉生活日常中的微小情緒（如：「收到」、「OK」、「沒事，有我」、「一起呼吸吧」），用溫暖圓潤的線條，縮短人與人之間的冷漠感，為現代高壓生活注入森林般的綠色療癒力。',
      tags: ['角色IP設計', 'LINE貼圖', '溫暖插畫', '療癒經濟']
    },
    {
      id: 'taiwan-team-goods',
      title: '「TAIWAN TEAM」戶外美學生活雜貨',
      subtitle: '山岳美學文創與登山實體物件設計',
      category: 'outdoors',
      description: '將巍峨玉山與台灣原生動植物意象融入陶瓷器、戶外紀念衫，讓大自然走入日常生活。',
      longDescription: '作為「TAIWAN TEAM」戶外美學的發起者與推動者，王曉梅老師相信大自然的美能帶來內心的平靜。她將多年攀登百岳（尤其是玉山 3952m）所畫下的手稿，轉化為極簡風格的戶外實用產品。包含：採用高山火山灰配方的粗陶山岳馬克杯（杯底印有玉山等高線）、100% 有機棉防潑水紀念 T-Shirt，以及玉山原生植物防水貼紙。每一件商品都融入了「不放棄」的登山精神與自然的儀式感，廣受文青與山友喜愛。',
      tags: ['山岳美學', '陶瓷產品設計', '戶外美學', '儀式感生活']
    }
  ];

  // Pre-seeded message board messages
  const preSeededEchoes: MessageEcho[] = [
    {
      id: '1',
      name: '小宇媽媽',
      role: '家長',
      subject: '溫暖留言',
      message: '真的很謝謝曉梅老師！小宇讀了《玉山之歌》後，現在每次感到考試焦慮、心跳加速，都會學著繪本裡的松鼠，閉上眼睛深呼吸三次。這對他幫助極大！',
      date: '2026-05-12 16:40'
    },
    {
      id: '2',
      name: '彩虹兒童劇團 總監',
      role: '出版社/文創夥伴',
      subject: '兒童劇團編導邀約',
      message: '王老師您好，去年我們合作的「沉浸式健康教育劇場」在台北十所小學巡迴，引起極大迴響。孩子們在角色扮演中自然學會防範危險。希望年底能與您再籌備新劇本！',
      date: '2026-06-02 11:15'
    },
    {
      id: '3',
      name: '阿豪',
      role: '登山愛好者',
      subject: '山岳文創合作',
      message: '每次背著裝備攀登百岳，包包裡一定掛著老師設計的「玉山陶瓷馬克杯」。在山頂喝一杯溫熱的黑咖啡，看著杯身上的山岳等高線，特別有共鳴！真的好期待下一款商品。',
      date: '2026-06-20 08:30'
    }
  ];

  // Initialize Messages from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('wang_xiaomei_echoes');
    if (saved) {
      try {
        setMessageEchoes(JSON.parse(saved));
      } catch (e) {
        setMessageEchoes(preSeededEchoes);
      }
    } else {
      setMessageEchoes(preSeededEchoes);
      localStorage.setItem('wang_xiaomei_echoes', JSON.stringify(preSeededEchoes));
    }
  }, []);

  // Save new messages to localstorage
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) return;

    const newEcho: MessageEcho = {
      id: Date.now().toString(),
      name: contactName.trim(),
      role: contactRole,
      subject: contactSubject,
      message: contactMessage.trim(),
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    const updated = [newEcho, ...messageEchoes];
    setMessageEchoes(updated);
    localStorage.setItem('wang_xiaomei_echoes', JSON.stringify(updated));

    setContactName('');
    setContactMessage('');
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  // Sticker pack interaction logic
  const handleStickerClick = (id: string, name: string, emoji: string) => {
    setActiveSticker(id);
    const newChat = [...stickerChatHistory, { id: Date.now().toString(), name, emoji }];
    // Keep last 4 chats for spacing
    if (newChat.length > 4) {
      newChat.shift();
    }
    setStickerChatHistory(newChat);
    setTimeout(() => setActiveSticker(null), 1200);
  };

  // Play Theatre Logic
  const handleTheaterOption = (option: string, text: string) => {
    setTheaterChoice(option);
    let feedback = '';
    if (option === 'A') {
      feedback = '小山精靈縮了縮脖子說：「假裝不在乎，就像在肚子裡吞下了一顆小石頭，心還是沉沉的...」曉梅老師此時輕輕搭著你的肩膀，指引道：「不舒服的感覺是真實的，我們可以害怕，也可以難過，承認它，石頭就會開始變輕喔。」';
    } else if (option === 'B') {
      feedback = '小山精靈在草地上坐了下來，大哭了一場。曉梅老師微笑著拿出一條手帕遞給你說：「哭泣，是身體在幫疲憊的心靈洗熱水澡喔！這很棒。但是洗完澡後，我們要看著蔚藍的天空，記得：高山上的每棵小樹，也都是從種子慢慢頂著風吹雨打長大的。」';
    } else {
      feedback = '你深深地吸了一口高山上的冰涼空氣，緩緩吐出。曉梅老師欣喜地鼓掌：「太神奇了！這正是自我覺察的金色鑰匙。藉由角色扮演，我們不再被困在自己渺小的無力感中，而是跟大山對話。聽，風吹過杉林，彷彿在說：『你已经很棒了，慢慢走，我就在身旁陪伴你。』」';
    }
    setTheaterLog([feedback, ...theaterLog]);
    setTheaterStep(2);
  };

  const resetTheater = () => {
    setTheaterStep(1);
    setTheaterChoice(null);
    setTheaterLog([]);
  };

  // Filter portfolio list
  const filteredProjects = portfolioItems.filter(item => 
    portfolioFilter === 'all' ? true : item.category === portfolioFilter
  );

  return (
    <div id="wang-portfolio-root" className="min-h-screen bg-[#0D0F0D] text-[#E5E7EB] font-sans flex flex-col justify-between selection:bg-[#7C8E75] selection:text-[#0D0F0D]">
      
      {/* Header Navigation */}
      <header id="main-header" className="sticky top-0 z-40 bg-[#0D0F0D]/90 backdrop-blur-md border-b border-[#2A2E2A] px-6 lg:px-12 py-5 flex items-center justify-between">
        <div id="brand-logo-area" className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('about')}>
          <div id="logo-icon-circle" className="w-12 h-12 bg-[#7C8E75] rounded-full flex items-center justify-center font-serif font-bold text-[#0D0F0D] text-2xl italic shadow-lg shadow-[#7C8E75]/10 hover:scale-105 transition-transform duration-300">
            M
          </div>
          <div id="brand-name-titles" className="flex flex-col">
            <span id="brand-name-tw" className="text-xl font-extrabold tracking-widest text-[#E5E7EB]">王曉梅</span>
            <span id="brand-subtitle-en" className="text-[10px] text-[#7C8E75] uppercase tracking-[0.2em] font-semibold">Mountain Aesthetics & Child Psychology</span>
          </div>
        </div>

        {/* Desktop Navigation Menu */}
        <nav id="desktop-nav-menu" className="hidden md:flex items-center gap-10 text-xs uppercase tracking-widest font-bold">
          <button 
            id="nav-btn-about"
            onClick={() => setActiveTab('about')} 
            className={`transition-all pb-1 border-b-2 hover:text-[#7C8E75] ${activeTab === 'about' ? 'text-[#7C8E75] border-[#7C8E75]' : 'text-gray-400 border-transparent'}`}
          >
            關於我 About
          </button>
          <button 
            id="nav-btn-skills"
            onClick={() => setActiveTab('skills')} 
            className={`transition-all pb-1 border-b-2 hover:text-[#7C8E75] ${activeTab === 'skills' ? 'text-[#7C8E75] border-[#7C8E75]' : 'text-gray-400 border-transparent'}`}
          >
            專業技能 Skills
          </button>
          <button 
            id="nav-btn-portfolio"
            onClick={() => setActiveTab('portfolio')} 
            className={`transition-all pb-1 border-b-2 hover:text-[#7C8E75] ${activeTab === 'portfolio' ? 'text-[#7C8E75] border-[#7C8E75]' : 'text-gray-400 border-transparent'}`}
          >
            經典作品 Portfolio
          </button>
          <button 
            id="nav-btn-contact"
            onClick={() => setActiveTab('contact')} 
            className={`transition-all pb-1 border-b-2 hover:text-[#7C8E75] ${activeTab === 'contact' ? 'text-[#7C8E75] border-[#7C8E75]' : 'text-gray-400 border-transparent'}`}
          >
            與我聯絡 Contact
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <div id="mobile-menu-trigger-container" className="md:hidden flex items-center">
          <button 
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="text-gray-300 hover:text-[#7C8E75] focus:outline-none transition-colors p-1"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay Menu */}
      {mobileMenuOpen && (
        <div id="mobile-drawer-overlay" className="fixed inset-0 top-[88px] z-30 bg-[#0D0F0D]/95 md:hidden flex flex-col justify-start p-8 border-t border-[#2A2E2A] space-y-6 animate-fade-in">
          <button 
            id="mobile-nav-about"
            onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }}
            className={`text-lg font-bold tracking-widest text-left pb-2 border-b border-[#2A2E2A] ${activeTab === 'about' ? 'text-[#7C8E75]' : 'text-gray-300'}`}
          >
            關於我 About
          </button>
          <button 
            id="mobile-nav-skills"
            onClick={() => { setActiveTab('skills'); setMobileMenuOpen(false); }}
            className={`text-lg font-bold tracking-widest text-left pb-2 border-b border-[#2A2E2A] ${activeTab === 'skills' ? 'text-[#7C8E75]' : 'text-gray-300'}`}
          >
            專業技能 Skills
          </button>
          <button 
            id="mobile-nav-portfolio"
            onClick={() => { setActiveTab('portfolio'); setMobileMenuOpen(false); }}
            className={`text-lg font-bold tracking-widest text-left pb-2 border-b border-[#2A2E2A] ${activeTab === 'portfolio' ? 'text-[#7C8E75]' : 'text-gray-300'}`}
          >
            經典作品 Portfolio
          </button>
          <button 
            id="mobile-nav-contact"
            onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }}
            className={`text-lg font-bold tracking-widest text-left pb-2 border-b border-[#2A2E2A] ${activeTab === 'contact' ? 'text-[#7C8E75]' : 'text-gray-300'}`}
          >
            與我聯絡 Contact
          </button>

          {/* Quick Info in Mobile Drawer */}
          <div id="mobile-drawer-footer" className="pt-10 text-xs text-gray-500 space-y-2">
            <p className="flex items-center gap-2"><Mail size={14} className="text-[#7C8E75]" /> mei@mountainart.tw</p>
            <p className="flex items-center gap-2"><MapPin size={14} className="text-[#7C8E75]" /> 台灣，台北市 (隨時向山行)</p>
          </div>
        </div>
      )}

      {/* Main Container Area */}
      <main id="main-content-canvas" className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-16">
        
        {/* TAB 1: ABOUT ME */}
        {activeTab === 'about' && (
          <section id="about-section" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start animate-fade-in">
            
            {/* Left Col: Core Statement & Bio Illustration */}
            <div id="about-left-column" className="lg:col-span-5 flex flex-col gap-8">
              <div>
                <span id="about-badge" className="text-[#7C8E75] text-xs font-extrabold uppercase tracking-[0.3em] bg-[#161816] px-3 py-1.5 border border-[#2A2E2A] rounded-sm inline-block mb-5">
                  Life Philosophy & Calling
                </span>
                <h1 id="about-headline" className="text-4xl sm:text-5xl font-light leading-tight text-[#E5E7EB] mb-6">
                  遊走在故事、<br/>
                  <span id="headline-italic" className="italic font-serif text-[#98A38E] font-medium">大自然</span>與<br/>
                  兒童心靈之間。
                </h1>
                <p id="about-subtext" className="text-sm text-gray-400 leading-relaxed">
                  我是王曉梅，一位52歲、兼具成熟心智韌性與未泯童心的創作者。在我十多年的兒童輔導與戲劇劇本編導生涯中，我始終深信：真正的教育不應是枯燥、生硬的說教，而是一場充滿溫度、好玩且能自我覺察的故事角色扮演體驗。
                </p>
              </div>

              {/* Core Quote Panel */}
              <div id="core-quote-card" className="relative bg-[#161816] p-8 border-l-4 border-[#7C8E75] rounded-r-md shadow-lg shadow-black/40 overflow-hidden">
                <div id="quote-decorative-lines" className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none">
                  <svg viewBox="0 0 100 100" className="w-full h-full fill-[#7C8E75]">
                    <polygon points="50,0 100,100 0,100" />
                  </svg>
                </div>
                <div id="quote-mark" className="text-5xl font-serif text-[#7C8E75] opacity-30 italic leading-none mb-2">“</div>
                <blockquote id="quote-body" className="text-lg sm:text-xl font-medium leading-relaxed italic text-gray-200">
                  每個孩子的身體裡都藏著一座玉山，我的工作是陪他們在故事裡，勇敢地登頂。
                </blockquote>
                <div id="quote-author" className="mt-4 text-xs font-bold tracking-widest text-[#7C8E75] text-right">
                  — 王曉梅 WANG XIAO-MEI
                </div>
              </div>

              {/* Mount Jade Abstract SVG Line Art */}
              <div id="mount-jade-art-card" className="border border-[#2A2E2A] bg-[#161816]/30 p-6 rounded-md flex flex-col gap-3">
                <div id="mount-art-header" className="flex items-center justify-between text-xs tracking-widest uppercase font-bold text-gray-500">
                  <span>靈感泉源：玉山主峰 3952m</span>
                  <Mountain size={16} className="text-[#7C8E75]" />
                </div>
                {/* SVG Landscape representing Taiwan Mountain Range */}
                <svg id="yushan-landscape-svg" viewBox="0 0 400 120" className="w-full stroke-1 stroke-[#7C8E75] fill-none opacity-80 mt-2">
                  {/* Grid Lines */}
                  <line x1="0" y1="10" x2="400" y2="10" stroke="#2A2E2A" strokeDasharray="4 4" />
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#2A2E2A" strokeDasharray="4 4" />
                  <line x1="0" y1="90" x2="400" y2="90" stroke="#2A2E2A" strokeDasharray="4 4" />
                  
                  {/* Mountains (back to front) */}
                  <polygon points="50,110 130,50 200,110" stroke="#2A2E2A" className="fill-[#161816]/20" />
                  <polygon points="180,110 270,30 350,110" stroke="#2A2E2A" className="fill-[#161816]/40" />
                  {/* Mount Jade (Jade Mountain Peak) */}
                  <path d="M 120 110 L 220 20 L 250 50 L 310 110" stroke="#7C8E75" strokeWidth="2" className="fill-none" />
                  {/* Winding Trail Path */}
                  <path d="M 160 110 Q 180 95 170 85 T 220 50 T 215 30" stroke="#98A38E" strokeDasharray="3 3" />
                  {/* Sun / Star */}
                  <circle cx="220" cy="20" r="2" fill="#7C8E75" stroke="none" />
                  {/* Tree graphics */}
                  <path d="M 40 110 L 40 100 M 37 103 L 40 100 L 43 103 M 35 106 L 40 100 L 45 106" stroke="#7C8E75" />
                  <path d="M 330 110 L 330 102 M 328 105 L 330 102 L 332 105" stroke="#7C8E75" />
                </svg>
              </div>
            </div>

            {/* Right Col: Biography & Interactive Details */}
            <div id="about-right-column" className="lg:col-span-7 flex flex-col gap-10">
              
              {/* Detailed Biography Text */}
              <div id="bio-narrative-panel" className="space-y-6">
                <h2 id="bio-title" className="text-2xl font-bold tracking-wider text-[#98A38E] border-b border-[#2A2E2A] pb-3 flex items-center gap-3">
                  <User size={20} /> 個人故事與理念
                </h2>
                <p id="bio-paragraph-1" className="text-gray-300 leading-relaxed text-sm">
                  我是一位遊走在<strong>「故事、大自然與兒童心靈」</strong>之間的創作者。我不喜歡生硬冰冷的知識說教，相反地，我致力於將複雜的身心教育學理轉化為充滿驚奇與角色張力的童書與劇場。
                </p>
                <p id="bio-paragraph-2" className="text-gray-300 leading-relaxed text-sm">
                  十多年來，我深耕兒童健康教育領域，首創將「角色扮演心理輔導法」深度融入圖文書與繪本中。我鼓勵孩子們透過在故事中扮演不同的小動物或精靈，經歷恐懼、接納脆弱、並學會保護自己、健康快樂地成長。我的鉛筆水彩畫作，總是帶著一種使人安定的魔力。
                </p>
                <p id="bio-paragraph-3" className="text-gray-300 leading-relaxed text-sm">
                  除了畫室與劇場，我的靈感更來自台灣遼闊的高山。作為高山嚮導與「TAIWAN TEAM」戶外美學推動者，我多次攀登海拔 3952 公尺的玉山主峰。大山巍峨的脊線、四季更迭的林相、高山植物強韌的生命力，不僅洗滌我的心靈，也成為我設計生活陶瓷、登山紀念 T-shirt 與各種文創小物的極簡符碼。不論是一張小小的暖心貼圖，還是一本厚實的繪本，我都期盼用最溫柔的力量，陪伴每位親近自然的靈魂。
                </p>
              </div>

              {/* Education and Credentials Timeline Grid */}
              <div id="credentials-timeline-area" className="space-y-6">
                <h3 id="edu-title" className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#7C8E75]">
                  EDUCATION & BACKGROUND / 學經歷與專業證照
                </h3>
                <div id="timeline-layout" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Card 1 */}
                  <div id="edu-card-1" className="bg-[#161816] p-6 border border-[#2A2E2A] rounded-md flex flex-col justify-between hover:border-[#7C8E75] transition-colors group">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#7C8E75]">Master of Education</span>
                        <Award size={16} className="text-gray-500 group-hover:text-[#7C8E75] transition-colors" />
                      </div>
                      <h4 className="text-md font-bold text-gray-100">國立臺北教育大學 碩士</h4>
                      <p className="text-xs text-gray-400 mt-1">兒童英語教育學系 碩士班畢業</p>
                      <p className="text-xs text-[#98A38E] mt-3 italic font-serif">專攻：角色扮演法於兒童行為與健康引導之應用研究</p>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div id="edu-card-2" className="bg-[#161816] p-6 border border-[#2A2E2A] rounded-md flex flex-col justify-between hover:border-[#7C8E75] transition-colors group">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#7C8E75]">Alpine Credentials</span>
                        <Compass size={16} className="text-gray-500 group-hover:text-[#7C8E75] transition-colors" />
                      </div>
                      <h4 className="text-md font-bold text-gray-100">臺灣山岳協會 認證</h4>
                      <p className="text-xs text-gray-400 mt-1">專業高山嚮導資格</p>
                      <p className="text-xs text-[#98A38E] mt-3 italic font-serif">野外急救（WFA, Wilderness First Aid）合格證書</p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div id="edu-card-3" className="bg-[#161816] p-6 border border-[#2A2E2A] rounded-md flex flex-col justify-between hover:border-[#7C8E75] transition-colors group">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#7C8E75]">Illustration Design</span>
                        <Layers size={16} className="text-gray-500 group-hover:text-[#7C8E75] transition-colors" />
                      </div>
                      <h4 className="text-md font-bold text-gray-100">精緻手繪插畫設計坊</h4>
                      <p className="text-xs text-gray-400 mt-1">專研學術大師工作坊</p>
                      <p className="text-xs text-[#98A38E] mt-3 italic font-serif">深研：古典鉛筆素描精描與暖色調多層次透明水彩技法</p>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div id="edu-card-4" className="bg-[#161816] p-6 border border-[#2A2E2A] rounded-md flex flex-col justify-between hover:border-[#7C8E75] transition-colors group">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#7C8E75]">Taiwan Team</span>
                        <Mountain size={16} className="text-gray-500 group-hover:text-[#7C8E75] transition-colors" />
                      </div>
                      <h4 className="text-md font-bold text-gray-100">「TAIWAN TEAM」美學</h4>
                      <p className="text-xs text-gray-400 mt-1">戶外自然與生活美學推動者</p>
                      <p className="text-xs text-[#98A38E] mt-3 italic font-serif">結合本土百岳人文、高山生態與極簡北歐風的生活物件開發</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Personality Strengths & Trait Cards */}
              <div id="personality-traits-area" className="space-y-6">
                <h3 id="traits-title" className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#7C8E75]">
                  PERSONAL FACETS & TRAITS / 四大生命特質
                </h3>
                <div id="traits-list-layout" className="space-y-4">
                  
                  {/* Trait 1 */}
                  <div id="trait-row-1" className="flex flex-col sm:flex-row gap-4 p-5 bg-[#161816]/50 border border-[#2A2E2A] rounded-md">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-[#7C8E75]/10 text-[#7C8E75] rounded-full">
                      <Smile size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-200">溫暖的聆聽者 (Warm Listener)</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        擁有無與倫比的同理心。不論面對高壓下的家長，或是內心緊鎖的孩子，我都能一秒切換到孩子清澈的平視視角，用溫和有光澤的語氣和陪伴感消弭隔閡。
                      </p>
                    </div>
                  </div>

                  {/* Trait 2 */}
                  <div id="trait-row-2" className="flex flex-col sm:flex-row gap-4 p-5 bg-[#161816]/50 border border-[#2A2E2A] rounded-md">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-[#7C8E75]/10 text-[#7C8E75] rounded-full">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-200">細膩的觀察家 (Keen Observer)</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        習慣隨身攜帶一本厚實的手繪素描本。無論是在玉山步道旁偶遇的珍稀玉山沙參、玉山龍膽，還是捷運站、街角路人有趣的表情，都用鉛筆流暢地記錄下來，成為故事靈感。
                      </p>
                    </div>
                  </div>

                  {/* Trait 3 */}
                  <div id="trait-row-3" className="flex flex-col sm:flex-row gap-4 p-5 bg-[#161816]/50 border border-[#2A2E2A] rounded-md">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-[#7C8E75]/10 text-[#7C8E75] rounded-full">
                      <Mountain size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-200">堅韌的登山者 (Resilient Climber)</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        外表柔弱、待人親切，內心深處卻擁有著如同巨石一般的意志力。我認為攀登高山是一場神聖的自我修行。在稀薄空氣與刺骨寒風中，鍛鍊出永不妥協的意志力，並將其傾注於給孩子的創作之中。
                      </p>
                    </div>
                  </div>

                  {/* Trait 4 */}
                  <div id="trait-row-4" className="flex flex-col sm:flex-row gap-4 p-5 bg-[#161816]/50 border border-[#2A2E2A] rounded-md">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-[#7C8E75]/10 text-[#7C8E75] rounded-full">
                      <Layers size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-200">生活美學家 (Aesthetic Living)</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        極度講究生活的「儀式感」。我將對台灣百岳、原生森林的深沉之愛，實體化為一系列富有質感的文創小物（如山脈線條陶杯、防潑水輕量化登山帽、精美貼紙），把美學延伸至大眾的生活中。
                      </p>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </section>
        )}

        {/* TAB 2: SKILLS */}
        {activeTab === 'skills' && (
          <section id="skills-section" className="space-y-12 animate-fade-in">
            
            <div id="skills-header-block" className="max-w-3xl">
              <span id="skills-badge" className="text-[#7C8E75] text-xs font-extrabold uppercase tracking-[0.3em] bg-[#161816] px-3 py-1.5 border border-[#2A2E2A] rounded-sm inline-block mb-4">
                Core Expertise & Method
              </span>
              <h2 id="skills-heading-title" className="text-3xl sm:text-4xl font-light tracking-wide mb-4">
                以溫柔的線條，包覆堅實的<span className="italic font-serif text-[#98A38E] font-medium">專業核心</span>
              </h2>
              <p id="skills-intro-paragraph" className="text-sm text-gray-400 leading-relaxed">
                結合「兒童戲劇教育」、「臨床輔導心理學」與「高山美學設計」三項跨領域能力，建立起一套獨一無二的沉浸式心理教育方法論。
              </p>
            </div>

            {/* Grid: Core Skills List (Left) & Immersive Simulator (Right) */}
            <div id="skills-interactive-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              
              {/* Left Column: Visualized Skill Bars */}
              <div id="skills-bars-col" className="lg:col-span-5 bg-[#161816] p-8 border border-[#2A2E2A] rounded-md flex flex-col justify-between">
                <div>
                  <h3 id="skill-meters-title" className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#7C8E75] mb-8 pb-3 border-b border-[#2A2E2A]">
                    PROFESSIONAL CORE / 專業實力指標
                  </h3>

                  <div id="skills-meter-rows" className="space-y-8">
                    {/* Skill 1 */}
                    <div id="skill-progress-1">
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <h4 className="text-sm font-bold text-gray-200">角色扮演劇本編寫</h4>
                          <p className="text-[11px] text-[#7C8E75] mt-0.5">能把乾癟死板的健康知識，變成好玩的探險遊戲</p>
                        </div>
                        <span className="text-xs font-serif font-bold text-[#7C8E75]">5.0 / 5.0</span>
                      </div>
                      <div className="h-1.5 bg-[#0D0F0D] w-full rounded-full overflow-hidden">
                        <div className="h-full bg-[#7C8E75] rounded-full w-full"></div>
                      </div>
                    </div>

                    {/* Skill 2 */}
                    <div id="skill-progress-2">
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <h4 className="text-sm font-bold text-gray-200">手繪與角色 IP 設計</h4>
                          <p className="text-[11px] text-[#7C8E75] mt-0.5">擅長溫暖人心、富有平靜感與陪伴感的線條與色彩</p>
                        </div>
                        <span className="text-xs font-serif font-bold text-[#7C8E75]">5.0 / 5.0</span>
                      </div>
                      <div className="h-1.5 bg-[#0D0F0D] w-full rounded-full overflow-hidden">
                        <div className="h-full bg-[#7C8E75] rounded-full w-full"></div>
                      </div>
                    </div>

                    {/* Skill 3 */}
                    <div id="skill-progress-3">
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <h4 className="text-sm font-bold text-gray-200">山岳美學與文創商品轉化</h4>
                          <p className="text-[11px] text-[#7C8E75] mt-0.5">能將玉山等雄偉台灣山岳線條與生態，轉化成極簡生活器物</p>
                        </div>
                        <span className="text-xs font-serif font-bold text-[#7C8E75]">5.0 / 5.0</span>
                      </div>
                      <div className="h-1.5 bg-[#0D0F0D] w-full rounded-full overflow-hidden">
                        <div className="h-full bg-[#7C8E75] rounded-full w-full"></div>
                      </div>
                    </div>

                    {/* Skill 4 */}
                    <div id="skill-progress-4">
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <h4 className="text-sm font-bold text-gray-200">溫柔堅定指標</h4>
                          <p className="text-[11px] text-[#7C8E75] mt-0.5">面對孩子擁有無限的耐心與愛；面對百岳低溫考驗展現無畏心智</p>
                        </div>
                        <span className="text-xs font-serif font-bold text-[#7C8E75]">5.0 / 5.0</span>
                      </div>
                      <div className="h-1.5 bg-[#0D0F0D] w-full rounded-full overflow-hidden">
                        <div className="h-full bg-[#7C8E75] rounded-full w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div id="skills-experience-badge-row" className="mt-8 pt-6 border-t border-[#2A2E2A] flex justify-between gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  <span>CLINICAL EXPERIENCE: 14+ YEARS</span>
                  <span>BOOKS PUBLISHED: 3 SERIES</span>
                </div>
              </div>

              {/* Right Column: Immersive Drama Mini-Simulator */}
              <div id="skills-theater-simulator" className="lg:col-span-7 bg-[#161816]/40 p-8 border border-[#2A2E2A] rounded-md flex flex-col justify-between">
                
                <div id="sim-header" className="flex items-center justify-between pb-3 border-b border-[#2A2E2A] mb-6">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-[#7C8E75]" />
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#E5E7EB]">沉浸式健康劇本模擬體驗房</span>
                  </div>
                  <span className="text-[10px] bg-[#7C8E75]/10 text-[#7C8E75] px-2 py-0.5 rounded-sm uppercase tracking-widest font-bold">LIVE SIMULATOR</span>
                </div>

                {theaterStep === 1 ? (
                  <div id="sim-step1" className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#7C8E75]/20 flex items-center justify-center font-bold font-serif text-[#7C8E75] flex-shrink-0">
                        美
                      </div>
                      <div className="bg-[#161816] p-5 rounded-md border border-[#2A2E2A] shadow-md flex-grow">
                        <p className="text-xs font-bold text-[#7C8E75] mb-1">【王曉梅 劇本指導】</p>
                        <p className="text-sm text-gray-200 leading-relaxed">
                          「親愛的旅人！今天在我的角色扮演課堂中，你將化身一隻剛學會爬樹的<strong>『小松鼠皮皮』</strong>。
                          你看見隔壁的大松鼠都爬得好快，大家在樹梢跳躍歡笑，而你卻一次次滑落。你覺得臉頰發熱、胸口緊緊麻麻的（這是挫折與沮喪的心靈訊號）。這時候，你會採取哪一種行動呢？」
                        </p>
                      </div>
                    </div>

                    <div id="sim-choices-grid" className="space-y-3 pl-14">
                      <button 
                        id="choice-btn-a"
                        onClick={() => handleTheaterOption('A', '藏起負面情緒，假裝根本不在乎，自己跑去旁邊玩沙。')}
                        className="w-full text-left p-4 bg-[#161816] hover:bg-[#7C8E75]/10 hover:border-[#7C8E75] border border-[#2A2E2A] rounded-md transition-all flex items-center justify-between group"
                      >
                        <span className="text-xs text-gray-300 font-medium leading-relaxed">
                          <strong className="text-[#7C8E75] mr-2">選項 A：</strong> 【藏起情緒】假裝根本不在乎，拍拍手跑去玩沙。
                        </span>
                        <ChevronRight size={14} className="text-gray-600 group-hover:text-[#7C8E75] group-hover:translate-x-1 transition-all" />
                      </button>

                      <button 
                        id="choice-btn-b"
                        onClick={() => handleTheaterOption('B', '在草地坐下來，放聲大哭，沮喪地說自己一輩子都不可能爬得高了。')}
                        className="w-full text-left p-4 bg-[#161816] hover:bg-[#7C8E75]/10 hover:border-[#7C8E75] border border-[#2A2E2A] rounded-md transition-all flex items-center justify-between group"
                      >
                        <span className="text-xs text-gray-300 font-medium leading-relaxed">
                          <strong className="text-[#7C8E75] mr-2">選項 B：</strong> 【徹底宣洩】直接坐在樹下哭，宣布自己永遠爬不會。
                        </span>
                        <ChevronRight size={14} className="text-gray-600 group-hover:text-[#7C8E75] group-hover:translate-x-1 transition-all" />
                      </button>

                      <button 
                        id="choice-btn-c"
                        onClick={() => handleTheaterOption('C', '閉上雙眼、將小手放在心口深呼吸，然後走到一個古老的松樹洞前，輕輕把心事說給樹洞聽。')}
                        className="w-full text-left p-4 bg-[#161816] hover:bg-[#7C8E75]/10 hover:border-[#7C8E75] border border-[#2A2E2A] rounded-md transition-all flex items-center justify-between group"
                      >
                        <span className="text-xs text-gray-300 font-medium leading-relaxed">
                          <strong className="text-[#7C8E75] mr-2">選項 C：</strong> 【溫柔對話】閉上眼睛深呼吸，把秘密心事訴說給老樹洞。
                        </span>
                        <ChevronRight size={14} className="text-gray-600 group-hover:text-[#7C8E75] group-hover:translate-x-1 transition-all" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div id="sim-step2" className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#7C8E75] flex items-center justify-center font-bold text-[#0D0F0D] flex-shrink-0">
                        美
                      </div>
                      <div className="bg-[#161816] p-5 rounded-md border border-[#7C8E75] shadow-md shadow-[#7C8E75]/5 flex-grow animate-fade-in">
                        <p className="text-xs font-bold text-[#7C8E75] mb-1">【角色扮演回饋】王曉梅老師</p>
                        <div className="text-sm text-gray-200 leading-relaxed space-y-4">
                          <p className="border-l-2 border-[#7C8E75]/40 pl-3 italic text-gray-400">
                            你選擇了選項 {theaterChoice === 'A' ? 'A' : theaterChoice === 'B' ? 'B' : 'C'}
                          </p>
                          <p>{theaterLog[0]}</p>
                        </div>
                      </div>
                    </div>

                    <div id="sim-step2-footer" className="pl-14 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="text-[11px] text-gray-500 max-w-sm">
                        透過這種戲劇扮演（Role-playing），孩子能從第三人稱抽離情緒，在安全的故事場域中重組對壓力與創傷的理解。這就是兒童英語戲劇碩士專攻的精髓。
                      </div>
                      <button 
                        id="sim-reset-btn"
                        onClick={resetTheater} 
                        className="px-4 py-2 bg-transparent hover:bg-[#7C8E75] text-[#7C8E75] hover:text-[#0D0F0D] border border-[#7C8E75] text-xs font-bold tracking-widest uppercase rounded-sm transition-all flex items-center gap-2"
                      >
                        重新體驗 Reset
                      </button>
                    </div>
                  </div>
                )}
                
              </div>

            </div>

            {/* Core philosophy row */}
            <div id="skills-philosophy-banners" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#2A2E2A]">
              <div id="phil-block-1" className="p-6 bg-[#161816]/30 border border-[#2A2E2A] rounded-sm">
                <h4 className="text-xs uppercase tracking-widest text-[#7C8E75] font-bold mb-2">角色扮演法學術底蘊</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  將角色扮演法（Role Play Method）與英語教育、健康心理諮商融會貫通。不教條，而是讓孩子在戴上角色面具時，有勇氣吐露日常不敢說出的創傷與防衛。
                </p>
              </div>
              <div id="phil-block-2" className="p-6 bg-[#161816]/30 border border-[#2A2E2A] rounded-sm">
                <h4 className="text-xs uppercase tracking-widest text-[#7C8E75] font-bold mb-2">水彩鉛筆的平靜力量</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  拒絕喧囂刺眼的數位漸層色。王曉梅老師的作品堅持暖調水彩的多層渲染與厚重有質感的鉛筆線條，這種柔和的手工質感能迅速在視覺上穩定孩童的焦躁波長。
                </p>
              </div>
              <div id="phil-block-3" className="p-6 bg-[#161816]/30 border border-[#2A2E2A] rounded-sm">
                <h4 className="text-xs uppercase tracking-widest text-[#7C8E75] font-bold mb-2">高山與百岳的心靈療癒</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  大自然不只是背景，更是強大的身心整合導師。多次引領孩童、家長、文青探索「玉山等高線美學」，藉由山脈的安穩無言，賦予每個人在困境中「慢慢走、必登頂」的底氣。
                </p>
              </div>
            </div>

          </section>
        )}

        {/* TAB 3: PORTFOLIO */}
        {activeTab === 'portfolio' && (
          <section id="portfolio-section" className="space-y-12 animate-fade-in">
            
            {/* Header Title with Subtitle */}
            <div id="portfolio-header-area" className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#2A2E2A]">
              <div>
                <span id="portfolio-badge" className="text-[#7C8E75] text-xs font-extrabold uppercase tracking-[0.3em] bg-[#161816] px-3 py-1.5 border border-[#2A2E2A] rounded-sm inline-block mb-4">
                  Selected Work Showcase
                </span>
                <h2 id="portfolio-headline-title" className="text-3xl sm:text-4xl font-light tracking-wide">
                  歲月與自然精雕的<span className="italic font-serif text-[#98A38E] font-medium">實體創作</span>
                </h2>
              </div>

              {/* Categorization Filters */}
              <div id="portfolio-filters-buttons" className="flex flex-wrap gap-2 text-[10px] tracking-widest font-extrabold uppercase">
                <button 
                  id="filter-all-btn"
                  onClick={() => setPortfolioFilter('all')} 
                  className={`px-4 py-2 border rounded-sm transition-all ${portfolioFilter === 'all' ? 'bg-[#7C8E75] text-[#0D0F0D] border-[#7C8E75]' : 'bg-transparent text-gray-400 border-[#2A2E2A] hover:border-gray-500'}`}
                >
                  ALL WORKS / 全部
                </button>
                <button 
                  id="filter-books-btn"
                  onClick={() => setPortfolioFilter('books')} 
                  className={`px-4 py-2 border rounded-sm transition-all ${portfolioFilter === 'books' ? 'bg-[#7C8E75] text-[#0D0F0D] border-[#7C8E75]' : 'bg-transparent text-gray-400 border-[#2A2E2A] hover:border-gray-500'}`}
                >
                  BOOKS / 心理繪本
                </button>
                <button 
                  id="filter-ip-btn"
                  onClick={() => setPortfolioFilter('ip')} 
                  className={`px-4 py-2 border rounded-sm transition-all ${portfolioFilter === 'ip' ? 'bg-[#7C8E75] text-[#0D0F0D] border-[#7C8E75]' : 'bg-transparent text-gray-400 border-[#2A2E2A] hover:border-gray-500'}`}
                >
                  STICKERS / 療癒 IP
                </button>
                <button 
                  id="filter-outdoors-btn"
                  onClick={() => setPortfolioFilter('outdoors')} 
                  className={`px-4 py-2 border rounded-sm transition-all ${portfolioFilter === 'outdoors' ? 'bg-[#7C8E75] text-[#0D0F0D] border-[#7C8E75]' : 'bg-transparent text-gray-400 border-[#2A2E2A] hover:border-gray-500'}`}
                >
                  DESIGN / 戶外美學
                </button>
              </div>
            </div>

            {/* Grid of Projects */}
            <div id="portfolio-cards-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div 
                  key={project.id} 
                  id={`project-card-${project.id}`}
                  className="bg-[#161816] border border-[#2A2E2A] rounded-md overflow-hidden flex flex-col justify-between hover:border-gray-500 transition-all duration-300 group"
                >
                  {/* Visual Decorative Cover block based on type */}
                  <div className="h-44 bg-[#0D0F0D] relative flex items-center justify-center p-6 border-b border-[#2A2E2A] overflow-hidden">
                    
                    {/* SVG graphics as cover illustrations (fully tailored and non-slop) */}
                    {project.id === 'yushan-song' && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <svg viewBox="0 0 120 120" className="w-20 h-20 fill-none stroke-1 stroke-[#7C8E75] opacity-90">
                          {/* Book cover outline */}
                          <rect x="25" y="15" width="70" height="90" rx="3" strokeWidth="1.5" />
                          <line x1="33" y1="15" x2="33" y2="105" strokeWidth="1" strokeDasharray="2 2" />
                          {/* Child and mountain drawing inside book */}
                          <polygon points="45,85 60,60 75,85" />
                          <circle cx="80" cy="40" r="4" fill="#7C8E75" stroke="none" />
                          <path d="M 40 40 Q 55 35 70 45" stroke="#98A38E" />
                        </svg>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-2 font-bold font-serif">THE SONG OF YUSHAN</span>
                      </div>
                    )}

                    {project.id === 'healing-stickers' && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <svg viewBox="0 0 120 120" className="w-20 h-20 fill-none stroke-1 stroke-[#7C8E75] opacity-90">
                          {/* Cute mountain character sticker */}
                          <path d="M 60 25 C 35 25 35 85 60 85 C 85 85 85 25 60 25 Z" className="fill-[#161816]/50" />
                          {/* Crown elements representing mountain peaks */}
                          <path d="M 45 45 L 60 30 L 75 45" />
                          {/* Little eyes and blushing cheeks */}
                          <circle cx="53" cy="55" r="2" fill="#E5E7EB" stroke="none" />
                          <circle cx="67" cy="55" r="2" fill="#E5E7EB" stroke="none" />
                          <path d="M 57 63 Q 60 66 63 63" stroke="#7C8E75" strokeWidth="1.5" />
                          {/* Blushing cheeks */}
                          <circle cx="49" cy="58" r="1.5" fill="#7C8E75" opacity="0.6" stroke="none" />
                          <circle cx="71" cy="58" r="1.5" fill="#7C8E75" opacity="0.6" stroke="none" />
                        </svg>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-2 font-bold font-serif">MOUNTAIN ELVES IP</span>
                      </div>
                    )}

                    {project.id === 'taiwan-team-goods' && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <svg viewBox="0 0 120 120" className="w-20 h-20 fill-none stroke-1 stroke-[#7C8E75] opacity-90">
                          {/* Ceramic mug mockup outline */}
                          <path d="M 40 30 L 80 30 C 80 30 80 85 75 85 L 45 85 C 40 85 40 30 40 30 Z" className="fill-[#161816]/50" />
                          {/* Handle */}
                          <path d="M 80 40 Q 95 45 95 60 T 80 75" />
                          {/* Mountain design line engraved on mug */}
                          <path d="M 48 65 L 55 52 L 62 65 M 58 65 L 65 43 L 72 65" />
                        </svg>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-2 font-bold font-serif">TAIWAN TEAM MUG</span>
                      </div>
                    )}

                    <div className="absolute top-3 right-3 text-[9px] font-bold text-[#7C8E75] uppercase tracking-wider bg-[#161816] px-2 py-0.5 border border-[#2A2E2A] rounded-sm">
                      {project.category}
                    </div>
                  </div>

                  {/* Card Description */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-md font-bold text-gray-100 group-hover:text-[#7C8E75] transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs text-gray-500 mb-4 font-mono">
                        {project.subtitle}
                      </p>
                      <p className="text-xs text-gray-400 leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((t, idx) => (
                          <span key={idx} className="text-[9px] bg-[#0D0F0D] text-gray-400 px-2 py-0.5 border border-[#2A2E2A] rounded-sm">
                            #{t}
                          </span>
                        ))}
                      </div>

                      {/* Detail triggers */}
                      <button 
                        id={`open-project-btn-${project.id}`}
                        onClick={() => {
                          setSelectedProject(project);
                          setBookPage(0);
                        }}
                        className="w-full text-center py-2.5 bg-[#161816] group-hover:bg-[#7C8E75] text-[#7C8E75] group-hover:text-[#0D0F0D] border border-[#2A2E2A] group-hover:border-[#7C8E75] text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-sm"
                      >
                        進入互動展示 View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* INTERACTIVE WORKSHOP HIGHLIGHT (E.g. Digital Book turner, chat stickers, mug designer) */}
            {selectedProject && (
              <div id="interactive-preview-overlay" className="bg-[#161816] border border-[#7C8E75] rounded-md p-6 sm:p-8 animate-fade-in space-y-6">
                
                {/* Active preview header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#2A2E2A]">
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-[#7C8E75] text-[#0D0F0D] px-2 py-0.5 rounded-sm font-bold uppercase tracking-widest">
                      ACTIVE EXPERIENCE WORKSHOP
                    </span>
                    <h3 className="text-lg font-bold text-gray-100">{selectedProject.title}</h3>
                  </div>
                  <button 
                    id="close-overlay-btn"
                    onClick={() => setSelectedProject(null)} 
                    className="text-gray-400 hover:text-white border border-[#2A2E2A] hover:border-gray-500 rounded-sm p-1 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Left block: description */}
                  <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-[#7C8E75] uppercase tracking-widest font-extrabold block mb-2">專案故事與設計脈絡</span>
                      <p className="text-sm text-gray-200 leading-relaxed font-light">
                        {selectedProject.longDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#2A2E2A]">
                      <h4 className="text-xs font-bold tracking-wider text-gray-400 mb-2">曉梅老師的心靈筆記：</h4>
                      <p className="text-xs text-[#98A38E] italic font-serif leading-relaxed">
                        {selectedProject.id === 'yushan-song' && '「我希望孩子在翻開這一頁時，能察覺到自己的情緒像天空的雲。生氣時就像高山雷雨，雖然可怕，但雨過天晴後，空氣特別乾淨。」'}
                        {selectedProject.id === 'healing-stickers' && '「在現代科技與螢幕之間，我們的字句常常顯得乾癟。這些高山精靈貼圖的線條我全部用鉛筆定稿，希望能傳遞溫暖擁抱與深沉傾聽的感覺。」'}
                        {selectedProject.id === 'taiwan-team-goods' && '「陶瓷粗獷的顆粒和溫潤的釉面，是大地的肌理。當我們手捧這只刻有等高線的杯子，大山就走入了熱咖啡和日常清晨中。」'}
                      </p>
                    </div>
                  </div>

                  {/* Right block: Live interactive component based on ID */}
                  <div className="lg:col-span-7 bg-[#0D0F0D] border border-[#2A2E2A] rounded-sm p-6 flex flex-col justify-center min-h-[300px]">
                    
                    {/* CASE 1: Book Flipping Demo */}
                    {selectedProject.id === 'yushan-song' && (
                      <div id="interactive-book-widget" className="space-y-6">
                        <div className="flex items-center justify-between text-xs text-gray-500 font-bold tracking-widest uppercase">
                          <span>數位電子草稿試閱 (Flip-Book Demo)</span>
                          <span>PAGE {bookPage + 1} / 3</span>
                        </div>

                        {/* Visual book container */}
                        <div className="bg-[#161816] border border-[#2A2E2A] rounded-md p-6 relative aspect-[4/3] flex flex-col justify-between shadow-inner select-none transition-all duration-300 min-h-[220px]">
                          {/* Inner page borders */}
                          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[#2A2E2A]/60 border-dashed border-l border-[#2A2E2A] z-10 hidden sm:block"></div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full relative z-0">
                            
                            {/* Left Page (Illustration) */}
                            <div className="flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-[#2A2E2A]/30 pb-4 sm:pb-0 sm:pr-4">
                              {bookPage === 0 && (
                                <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-1 stroke-[#7C8E75] fill-none animate-pulse">
                                  {/* Sad/nervous little pine tree and thundercloud */}
                                  <path d="M 20 20 Q 50 10 80 20 Q 50 40 20 20" className="fill-[#0D0F0D]" />
                                  <path d="M 35 25 L 35 35 M 50 25 L 50 35 M 65 25 L 65 35" strokeDasharray="2 2" />
                                  <path d="M 50 50 L 50 90 M 40 70 L 50 50 L 60 70 M 35 85 L 50 50 L 65 85" strokeWidth="1.5" />
                                </svg>
                              )}
                              {bookPage === 1 && (
                                <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-1 stroke-[#7C8E75] fill-none">
                                  {/* Breathing wind cloud spirit */}
                                  <path d="M 30 50 C 30 40, 70 40, 70 50 C 70 60, 30 60, 30 50 Z" className="fill-[#161816]" />
                                  {/* Gentle wind lines */}
                                  <path d="M 25 35 Q 40 30 55 35 M 35 65 Q 55 70 75 65 M 15 50 H 25" />
                                  <circle cx="45" cy="48" r="2" fill="#E5E7EB" stroke="none" />
                                  <circle cx="55" cy="48" r="2" fill="#E5E7EB" stroke="none" />
                                </svg>
                              )}
                              {bookPage === 2 && (
                                <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-1 stroke-[#7C8E75] fill-none">
                                  {/* Majestic Peak with Shining Sun */}
                                  <polygon points="20,90 50,30 80,90" strokeWidth="1.5" className="fill-[#0D0F0D]" />
                                  {/* Sun rays */}
                                  <circle cx="50" cy="20" r="5" fill="#7C8E75" stroke="none" />
                                  <line x1="50" y1="5" x2="50" y2="10" strokeWidth="1.5" />
                                  <line x1="35" y1="15" x2="40" y2="17" strokeWidth="1.5" />
                                  <line x1="65" y1="15" x2="60" y2="17" strokeWidth="1.5" />
                                </svg>
                              )}
                            </div>

                            {/* Right Page (Story Text) */}
                            <div className="flex flex-col justify-between pt-2 sm:pt-0 sm:pl-4">
                              <div className="space-y-3">
                                <span className="text-[10px] uppercase font-bold tracking-widest text-[#7C8E75] font-serif">Story Scene</span>
                                <p className="text-xs text-gray-200 leading-relaxed font-serif">
                                  {bookPage === 0 && '「小杉的胸口裡，彷彿藏著一隻隨時會噴火的雷雨雲。每當他感到憤怒或無能為力，胸口就會悶悶黑黑的，冒出刺耳的火光。大松鼠們嘲笑他，這讓他心裡的雷雨雲變得更大了...」'}
                                  {bookPage === 1 && '「就在雷暴要降臨時，溫暖的高山風精靈吹拂過來。風精靈牽起小杉的手說：『深呼吸，閉上眼睛，感受體內山谷流動的空氣。每一次吐氣，都在把黑煙送回天空，雨過天晴後，我們的山嶽會更加翠綠。』」'}
                                  {bookPage === 2 && '「小杉驚奇地睜開眼，發現胸口的雷雲不見了，取而代之的是，山頂上探出了一道溫柔的金黃色朝霞。原來，那些不舒服的感受，都只是高山上會經過的天氣。我們的玉山一直都很安全、很堅毅。」'}
                                </p>
                              </div>
                              <span className="text-[10px] text-[#7C8E75] italic font-serif">《玉山之歌》第三章</span>
                            </div>

                          </div>
                        </div>

                        {/* Pagination controllers */}
                        <div className="flex items-center justify-between">
                          <button 
                            id="book-prev-page-btn"
                            disabled={bookPage === 0}
                            onClick={() => setBookPage(prev => Math.max(0, prev - 1))}
                            className="px-4 py-2 border border-[#2A2E2A] text-gray-400 hover:text-[#7C8E75] hover:border-[#7C8E75] text-xs font-bold tracking-widest disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-2 rounded-sm"
                          >
                            <ChevronLeft size={14} /> 上一頁 Prev Page
                          </button>
                          <span className="text-xs font-mono text-gray-500">PAGE {bookPage + 1} OF 3</span>
                          <button 
                            id="book-next-page-btn"
                            disabled={bookPage === 2}
                            onClick={() => setBookPage(prev => Math.min(2, prev + 1))}
                            className="px-4 py-2 border border-[#2A2E2A] text-gray-400 hover:text-[#7C8E75] hover:border-[#7C8E75] text-xs font-bold tracking-widest disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-2 rounded-sm"
                          >
                            下一頁 Next Page <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* CASE 2: Sticker Interaction Chat Board */}
                    {selectedProject.id === 'healing-stickers' && (
                      <div id="interactive-sticker-widget" className="space-y-6">
                        <div className="flex items-center justify-between text-xs text-gray-500 font-bold tracking-widest uppercase">
                          <span>點擊貼圖與曉梅老師對話 (Interactive Stickers)</span>
                          <span>Chat Simulation</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                          {/* Left: Sticker catalog to choose from */}
                          <div className="md:col-span-7 grid grid-cols-3 gap-3">
                            {[
                              { id: 'st1', label: '收到！', emoji: '🌲' },
                              { id: 'st2', label: '一起加油', emoji: '🏔️' },
                              { id: 'st3', label: '給你抱抱', emoji: '☕' },
                              { id: 'st4', label: '爬山去囉', emoji: '🥾' },
                              { id: 'st5', label: 'Hello!', emoji: '🌻' },
                              { id: 'st6', label: '晚安好夢', emoji: '💤' },
                            ].map((sticker) => (
                              <button 
                                key={sticker.id}
                                id={`sticker-selector-${sticker.id}`}
                                onClick={() => handleStickerClick(sticker.id, sticker.label, sticker.emoji)}
                                className={`aspect-square bg-[#161816] hover:bg-[#7C8E75]/10 border border-[#2A2E2A] hover:border-[#7C8E75] rounded-md transition-all flex flex-col items-center justify-center p-2 relative group ${activeSticker === sticker.id ? 'scale-95 border-[#7C8E75] bg-[#7C8E75]/10' : ''}`}
                              >
                                <span className="text-3xl mb-1 filter drop-shadow-md group-hover:scale-110 transition-transform">{sticker.emoji}</span>
                                <span className="text-[10px] font-bold text-gray-400 tracking-wider">{sticker.label}</span>
                                {activeSticker === sticker.id && (
                                  <span className="absolute inset-0 bg-[#7C8E75]/20 animate-ping rounded-md pointer-events-none"></span>
                                )}
                              </button>
                            ))}
                          </div>

                          {/* Right: Mock chat screen where sticker displays */}
                          <div className="md:col-span-5 bg-[#161816] border border-[#2A2E2A] rounded-md p-4 flex flex-col justify-between min-h-[180px]">
                            <div className="text-[9px] text-[#7C8E75] font-mono tracking-wider uppercase border-b border-[#2A2E2A]/60 pb-1.5 mb-2 flex items-center justify-between">
                              <span>Chat Panel</span>
                              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            </div>

                            {/* Conversation list */}
                            <div className="flex-grow space-y-2 overflow-y-auto max-h-[140px] text-xs">
                              <div className="flex items-start gap-2">
                                <div className="w-5 h-5 bg-[#7C8E75] text-[#0D0F0D] text-[9px] font-bold rounded-full flex items-center justify-center">梅</div>
                                <div className="bg-[#0D0F0D] p-2 rounded-md border border-[#2A2E2A] text-gray-300 max-w-[85%] leading-relaxed">
                                  哈囉！點擊左側的貼圖，看看我是怎麼在對話中溫暖陪伴你的。
                                </div>
                              </div>

                              {stickerChatHistory.map((item) => (
                                <div key={item.id} className="flex items-start gap-2 justify-end animate-fade-in">
                                  <div className="bg-[#7C8E75]/10 p-2 rounded-md border border-[#7C8E75]/30 text-[#E5E7EB] text-right max-w-[85%]">
                                    <span className="text-xl block filter drop-shadow-sm">{item.emoji}</span>
                                    <span className="text-[9px] text-[#7C8E75] font-bold tracking-widest block mt-0.5">「{item.name}」</span>
                                  </div>
                                  <div className="w-5 h-5 bg-[#2A2E2A] text-gray-400 text-[9px] font-bold rounded-full flex items-center justify-center">您</div>
                                </div>
                              ))}
                            </div>

                            <div className="text-[9px] text-gray-500 italic mt-2 text-right">
                              線條手繪細緻定稿，溫暖陪伴。
                            </div>
                          </div>
                        </div>

                      </div>
                    )}

                    {/* CASE 3: Mountain Customizer Mockup */}
                    {selectedProject.id === 'taiwan-team-goods' && (
                      <div id="interactive-goods-widget" className="space-y-6">
                        <div className="flex items-center justify-between text-xs text-gray-500 font-bold tracking-widest uppercase">
                          <span>生活物件美學展示 (Product Customization)</span>
                          <span>Product Line View</span>
                        </div>

                        {/* Selection controls */}
                        <div className="flex gap-2">
                          <button 
                            id="prod-mug-btn"
                            onClick={() => setActiveProduct('mug')}
                            className={`px-3 py-1.5 text-[10px] font-extrabold tracking-wider uppercase border rounded-sm transition-all ${activeProduct === 'mug' ? 'bg-[#7C8E75] text-[#0D0F0D] border-[#7C8E75]' : 'bg-transparent text-gray-400 border-[#2A2E2A] hover:border-gray-500'}`}
                          >
                            粗陶山岳杯
                          </button>
                          <button 
                            id="prod-tshirt-btn"
                            onClick={() => setActiveProduct('tshirt')}
                            className={`px-3 py-1.5 text-[10px] font-extrabold tracking-wider uppercase border rounded-sm transition-all ${activeProduct === 'tshirt' ? 'bg-[#7C8E75] text-[#0D0F0D] border-[#7C8E75]' : 'bg-transparent text-gray-400 border-[#2A2E2A] hover:border-gray-500'}`}
                          >
                            百岳紀念 T-Shirt
                          </button>
                          <button 
                            id="prod-sticker-btn"
                            onClick={() => setActiveProduct('sticker-pack')}
                            className={`px-3 py-1.5 text-[10px] font-extrabold tracking-wider uppercase border rounded-sm transition-all ${activeProduct === 'sticker-pack' ? 'bg-[#7C8E75] text-[#0D0F0D] border-[#7C8E75]' : 'bg-transparent text-gray-400 border-[#2A2E2A] hover:border-gray-500'}`}
                          >
                            防水貼紙包
                          </button>
                        </div>

                        {/* Flat design mockup representation */}
                        <div className="bg-[#161816] border border-[#2A2E2A] rounded-md p-6 flex flex-col sm:flex-row items-center gap-6 shadow-lg min-h-[160px]">
                          
                          {/* Visual representation */}
                          <div className="w-24 h-24 flex-shrink-0 flex items-center justify-center bg-[#0D0F0D] border border-[#2A2E2A] rounded-md relative overflow-hidden">
                            {activeProduct === 'mug' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-1 stroke-[#7C8E75] fill-none">
                                <path d="M 35 25 H 65 V 75 C 65 75 65 80 60 80 H 40 C 35 80 35 25 35 25 Z" className="fill-[#161816]" />
                                <path d="M 65 35 Q 78 40 78 52 T 65 68" />
                                <path d="M 40 60 L 48 50 L 53 60 M 48 60 L 55 45 L 62 60" strokeWidth="1.5" />
                              </svg>
                            )}

                            {activeProduct === 'tshirt' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-1 stroke-[#7C8E75] fill-none">
                                <path d="M 30 20 H 70 L 85 35 L 75 42 L 70 38 V 85 H 30 V 38 L 25 42 L 15 35 Z" className="fill-[#161816]" />
                                <polygon points="45,60 50,45 55,60" />
                                <circle cx="50" cy="35" r="1.5" fill="#7C8E75" stroke="none" />
                              </svg>
                            )}

                            {activeProduct === 'sticker-pack' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-1 stroke-[#7C8E75] fill-none">
                                <rect x="25" y="25" width="30" height="30" rx="2" className="fill-[#161816]" />
                                <circle cx="65" cy="40" r="15" className="fill-[#161816]" />
                                <path d="M 30 75 L 70 55 L 75 75 Z" />
                                <path d="M 58 40 L 65 32 L 72 40" />
                              </svg>
                            )}
                          </div>

                          {/* Technical spec details card */}
                          <div className="space-y-2 flex-grow text-xs text-gray-300">
                            <span className="text-[10px] uppercase font-bold text-[#7C8E75] tracking-widest block">Material Specification</span>
                            <h4 className="text-md font-bold text-gray-100">
                              {activeProduct === 'mug' && '「玉山主峰」粗陶火山灰馬克杯'}
                              {activeProduct === 'tshirt' && '「TAIWAN TEAM」山脈等高線有機棉衫'}
                              {activeProduct === 'sticker-pack' && '「高山行者」原生野花與山徑防水貼紙包'}
                            </h4>
                            <p className="text-xs text-gray-400 leading-relaxed font-light">
                              {activeProduct === 'mug' && '配方混入台灣高山火山泥，粗獷的熟料顆粒觸感搭配溫潤霧面乳白釉，杯底印有玉山主峰等高線地圖、高度標。容量 350ml，具有極佳保溫效果。'}
                              {activeProduct === 'tshirt' && '100% 認證有機棉，防潑水輕量化纖維混織。胸前刺繡極簡山巒脊線，後領印有 TAIWAN TEAM 專屬登山徽章。適合百岳攀登、營地休閒或都市日常。'}
                              {activeProduct === 'sticker-pack' && '一套十入。精選王曉梅攀登百岳時親筆手繪的原生植物（玉山沙參、玉山龍膽等）及登山插圖。採用 3M 高規格防水耐磨材料，抗紫外線，可黏貼於安全帽、水壺與露營裝備上。'}
                            </p>
                            <div className="flex gap-3 text-[10px] text-gray-500 font-bold tracking-wider pt-1">
                              <span>設計師：王曉梅監製</span>
                              <span>•</span>
                              <span>材質：環保再生材料</span>
                            </div>
                          </div>

                        </div>
                      </div>
                    )}

                  </div>

                </div>

              </div>
            )}

            {/* Bottom Info Banner */}
            <div id="portfolio-extra-banner" className="bg-[#161816]/30 border border-[#2A2E2A] p-8 rounded-sm grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-gray-200 tracking-wide mb-2 flex items-center gap-2">
                  <ShoppingBag size={16} className="text-[#7C8E75]" /> 
                  文創實體商品與合作方案
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed font-light">
                  王曉梅老師創作的所有文創產品，皆秉持「環境永續、山林友善」原則。我們捐贈 5% 的產品營收予「台灣山林復育協會」，用於本土高山植物的復育與登山步道修復。
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-3 pt-4 md:pt-0">
                <button 
                  id="collaboration-about-btn"
                  onClick={() => setActiveTab('contact')}
                  className="px-5 py-3 bg-[#7C8E75] text-[#0D0F0D] hover:bg-[#98A38E] text-xs font-extrabold tracking-widest uppercase transition-all rounded-sm flex items-center gap-2 shadow-lg shadow-[#7C8E75]/5"
                >
                  商務授權與文創合作提案 <ArrowRight size={14} />
                </button>
              </div>
            </div>

          </section>
        )}

        {/* TAB 4: CONTACT PAGE */}
        {activeTab === 'contact' && (
          <section id="contact-section" className="space-y-12 animate-fade-in">
            
            <div id="contact-header-block" className="max-w-2xl">
              <span id="contact-badge" className="text-[#7C8E75] text-xs font-extrabold uppercase tracking-[0.3em] bg-[#161816] px-3 py-1.5 border border-[#2A2E2A] rounded-sm inline-block mb-4">
                Get In Touch
              </span>
              <h2 id="contact-headline-title" className="text-3xl sm:text-4xl font-light tracking-wide mb-4">
                在心靈的森林，留下您的<span className="italic font-serif text-[#98A38E] font-medium">溫暖迴音</span>
              </h2>
              <p id="contact-subtext-para" className="text-sm text-gray-400 leading-relaxed">
                若您有繪本企劃出版、兒童心理健康講座邀約、劇團編導合作，或只是想在登頂高山後留下隻字片語，都非常歡迎與我聯繫。
              </p>
            </div>

            <div id="contact-main-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              
              {/* Left Column: Direct channels and mountain wisdom */}
              <div id="contact-channels-col" className="lg:col-span-5 bg-[#161816] p-8 border border-[#2A2E2A] rounded-md flex flex-col justify-between space-y-8">
                
                <div id="cozy-contact-info" className="space-y-6">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#7C8E75] pb-3 border-b border-[#2A2E2A]">
                    CONTACT DIRECTLY / 聯絡途徑
                  </h3>

                  <div className="space-y-4 text-xs">
                    {/* Item 1 */}
                    <div className="flex items-start gap-3">
                      <Mail className="text-[#7C8E75] flex-shrink-0 mt-0.5" size={16} />
                      <div>
                        <p className="font-bold text-gray-200">專屬電子信箱 Email</p>
                        <p className="text-gray-400 mt-1">mei@mountainart.tw</p>
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="flex items-start gap-3">
                      <MapPin className="text-[#7C8E75] flex-shrink-0 mt-0.5" size={16} />
                      <div>
                        <p className="font-bold text-gray-200">工作室據點 Location</p>
                        <p className="text-gray-400 mt-1">台灣，台北市（依偎在草木與畫紙之間的基地）</p>
                      </div>
                    </div>

                    {/* Item 3 */}
                    <div className="flex items-start gap-3">
                      <ClockSection className="text-[#7C8E75] flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-gray-200">山友與合作貼心提醒</p>
                        <p className="text-gray-400 mt-1 leading-relaxed font-light">
                          「當我走在沒有訊號的百岳山徑，或專注在繪本的手繪渲染時，可能無法即時接聽電話。請優先透過電子信箱或下方留言板留言，我下山或畫畢後，必會在 48 小時內回覆您。」
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Warm illustrated quote stamp */}
                <div id="contact-warmth-stamp" className="border-t border-[#2A2E2A] pt-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Heart size={14} className="text-[#7C8E75]" />
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">曉梅阿姨的話</span>
                  </div>
                  <p className="text-xs text-[#98A38E] italic font-serif leading-relaxed">
                    「大山很寬容，它收容雨水，也收容風沙。把你的心事和合作想法投遞給我，就像我們圍坐在營火旁一樣，我會靜靜聆聽。」
                  </p>
                </div>

              </div>

              {/* Right Column: Custom Message Form */}
              <div id="contact-form-col" className="lg:col-span-7 bg-[#161816]/40 p-8 border border-[#2A2E2A] rounded-md">
                
                <h3 id="form-header-title" className="text-xs font-extrabold uppercase tracking-widest text-[#7C8E75] pb-3 border-b border-[#2A2E2A] mb-6 flex items-center justify-between">
                  <span>SEND AN ENQUIRY / 傳送諮詢與留言</span>
                  <span className="text-[9px] bg-[#7C8E75]/10 text-[#7C8E75] px-2 py-0.5 rounded-sm">SECURE MAILBOX</span>
                </h3>

                {formSubmitted ? (
                  <div id="contact-success-panel" className="bg-[#161816] border border-[#7C8E75] p-8 rounded-md text-center space-y-4 animate-fade-in my-8">
                    <div className="w-12 h-12 bg-[#7C8E75]/20 text-[#7C8E75] rounded-full flex items-center justify-center mx-auto">
                      <Check size={24} />
                    </div>
                    <h4 className="text-md font-bold text-gray-100">留言成功傳達！</h4>
                    <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">
                      「謝謝你的留言，你的溫暖信件已經放進了我的登山背包。當我完成繪本渲染或從山上下來時，會第一時間親自給您回信喔！」
                    </p>
                    <button 
                      id="reset-success-btn"
                      onClick={() => setFormSubmitted(false)}
                      className="mt-2 text-xs text-[#7C8E75] underline hover:text-[#98A38E] focus:outline-none"
                    >
                      再次留言 Send Another Message
                    </button>
                  </div>
                ) : (
                  <form id="contact-main-form" onSubmit={handleContactSubmit} className="space-y-5 text-xs">
                    
                    {/* Grid Name & Role */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="flex flex-col gap-2">
                        <label htmlFor="input-name" className="text-gray-400 tracking-wider font-bold">您的姓名 / 單位 Name *</label>
                        <input 
                          type="text" 
                          id="input-name" 
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="例如：林大明 / 陽光國小學輔處"
                          className="w-full bg-[#0D0F0D] border border-[#2A2E2A] focus:border-[#7C8E75] rounded-sm p-3 text-gray-200 placeholder-gray-600 focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="select-role" className="text-gray-400 tracking-wider font-bold">您的身分 Identity</label>
                        <select 
                          id="select-role"
                          value={contactRole}
                          onChange={(e) => setContactRole(e.target.value)}
                          className="w-full bg-[#0D0F0D] border border-[#2A2E2A] focus:border-[#7C8E75] rounded-sm p-3 text-gray-200 focus:outline-none transition-colors"
                        >
                          <option value="學校教師">學校教師 / 輔導人員</option>
                          <option value="出版社/文創夥伴">出版社 / 文創企劃夥伴</option>
                          <option value="家長">關心孩子的家長</option>
                          <option value="登山愛好者">喜愛自然的登山友</option>
                          <option value="其他">其他合作提案</option>
                        </select>
                      </div>

                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="select-subject" className="text-gray-400 tracking-wider font-bold">諮詢與留言主題 Subject</label>
                      <select 
                        id="select-subject"
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        className="w-full bg-[#0D0F0D] border border-[#2A2E2A] focus:border-[#7C8E75] rounded-sm p-3 text-gray-200 focus:outline-none transition-colors"
                      >
                        <option value="繪本出版合作">兒童繪本策劃與出版合作</option>
                        <option value="兒童劇團編導邀約">兒童劇團編導或演講邀約</option>
                        <option value="心理諮商與健康教育">兒童心理諮商與健康教育諮詢</option>
                        <option value="山岳文創合作">「TAIWAN TEAM」山岳文創開發合作</option>
                        <option value="溫暖留言">給王曉梅老師的溫馨打氣/留言</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="textarea-message" className="text-gray-400 tracking-wider font-bold">留言內容 Message *</label>
                      <textarea 
                        id="textarea-message" 
                        required
                        rows={5}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="請在這裡寫下您想要對我說的話，不論是公務邀請，還是溫柔的鼓勵..."
                        className="w-full bg-[#0D0F0D] border border-[#2A2E2A] focus:border-[#7C8E75] rounded-sm p-3 text-gray-200 placeholder-gray-600 focus:outline-none transition-colors leading-relaxed"
                      />
                    </div>

                    {/* Action buttons */}
                    <div className="pt-2">
                      <button 
                        type="submit"
                        id="submit-form-btn"
                        className="w-full py-3 bg-[#7C8E75] hover:bg-[#98A38E] text-[#0D0F0D] font-extrabold tracking-widest uppercase transition-colors rounded-sm flex items-center justify-center gap-2 shadow-lg shadow-[#7C8E75]/10 cursor-pointer"
                      >
                        傳送訊息 Send Message <Send size={14} />
                      </button>
                    </div>

                  </form>
                )}

              </div>

            </div>

            {/* MESSAGE ECHO VALLEY BOARD */}
            <div id="valley-echo-board" className="space-y-6 pt-6 border-t border-[#2A2E2A]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-[#7C8E75]" />
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#E5E7EB]">
                    玉山山谷留言板 (Valley Echo Board)
                  </h3>
                </div>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                  PERSISTENT VISITOR BOARD
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-2xl font-light">
                山谷能傳遞聲音，您的心聲與肯定也會在留言板上化為一朵高山雲霧，溫暖隨後的旅人。下方是讀者、山友與家長留下的真實迴響：
              </p>

              {/* Grid representation of visitor messages */}
              <div id="messages-echo-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {messageEchoes.map((echo) => (
                  <div 
                    key={echo.id} 
                    id={`message-echo-card-${echo.id}`}
                    className="bg-[#161816]/60 border border-[#2A2E2A] p-5 rounded-md flex flex-col justify-between hover:border-[#7C8E75]/40 transition-colors relative group"
                  >
                    {/* Tiny leaf badge to match watercolor aesthetics */}
                    <div className="absolute top-3 right-3 text-lg opacity-30 select-none group-hover:opacity-60 transition-opacity">
                      🍃
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="font-extrabold text-sm text-gray-200">{echo.name}</span>
                        <span className="text-[9px] bg-[#0D0F0D] text-[#7C8E75] px-1.5 py-0.5 border border-[#2A2E2A] rounded-sm font-bold">
                          {echo.role}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed font-light line-clamp-4">
                        「{echo.message}」
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#2A2E2A]/60 flex justify-between items-center text-[9px] text-gray-500 font-mono">
                      <span className="uppercase tracking-wider">{echo.subject}</span>
                      <span>{echo.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>
        )}

      </main>

      {/* Footer Element */}
      <footer id="main-footer" className="bg-[#121412] border-t border-[#2A2E2A] py-8 px-6 lg:px-12">
        <div id="footer-inner" className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div id="footer-left-info" className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#7C8E75] rounded-full"></span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#7C8E75]">
                WANG XIAO-MEI CREATIVE STUDIO / 王曉梅創作基地
              </span>
            </div>
            <p className="text-[9px] text-gray-500 font-mono tracking-widest">
              MOUNTAIN SPIRIT • CHILD DRAMA EDUCATION • COZY WATERCOLOR ART
            </p>
          </div>

          <div id="footer-right-copyright" className="text-[10px] text-gray-600 font-bold uppercase tracking-widest text-center md:text-right">
            © 2026 WANG XIAO-MEI. ALL RIGHTS RESERVED. IN TW_TEAM WITH NATURE.
          </div>
        </div>
      </footer>

    </div>
  );
}

// Simple custom Lucide Clock icon since lucide-react clock isn't imported
function ClockSection(props: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      width="16" 
      height="16" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={props.className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
