import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Clock3,
  Flame,
  Gem,
  GraduationCap,
  Headphones,
  Home,
  Layers3,
  LineChart,
  LockKeyhole,
  Menu,
  MessageCircleQuestion,
  MoreHorizontal,
  Play,
  PlayCircle,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  WalletCards,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

type Instrument = {
  symbol: string
  name: string
  price: string
  change: string
  up: boolean
  points: number[]
}

const instruments: Instrument[] = [
  { symbol: 'XAU/USD', name: 'طلا / دلار', price: '4,131.50', change: '+0.84%', up: true, points: [30, 35, 31, 43, 40, 52, 49, 61, 57, 67, 65, 78] },
  { symbol: 'EUR/USD', name: 'یورو / دلار', price: '1.1724', change: '+0.21%', up: true, points: [38, 36, 41, 39, 44, 42, 48, 51, 49, 54, 56, 59] },
  { symbol: 'GBP/USD', name: 'پوند / دلار', price: '1.3408', change: '-0.12%', up: false, points: [66, 62, 64, 59, 61, 55, 57, 52, 49, 51, 46, 43] },
  { symbol: 'USD/JPY', name: 'دلار / ین', price: '147.62', change: '+0.35%', up: true, points: [35, 39, 37, 42, 44, 43, 48, 45, 53, 57, 55, 62] },
]

const courses = [
  {
    id: 1,
    level: 'سطح متوسط',
    title: 'ساختار بازار و نقدینگی',
    lesson: 'جلسه ۸ از ۱۲',
    duration: '۲۵ دقیقه',
    progress: 68,
    icon: Layers3,
    color: 'violet',
  },
  {
    id: 2,
    level: 'سطح مقدماتی',
    title: 'پرایس اکشن طلا از صفر',
    lesson: 'جلسه ۵ از ۱۰',
    duration: '۱۸ دقیقه',
    progress: 47,
    icon: LineChart,
    color: 'gold',
  },
  {
    id: 3,
    level: 'مدیریت سرمایه',
    title: 'روانشناسی معامله‌گر',
    lesson: 'جلسه ۳ از ۸',
    duration: '۱۴ دقیقه',
    progress: 32,
    icon: ShieldCheck,
    color: 'cyan',
  },
]

const navItems = [
  { label: 'نمای کلی', icon: Home },
  { label: 'مسیر یادگیری', icon: GraduationCap },
  { label: 'تحلیل بازار', icon: BarChart3 },
  { label: 'تمرین و آزمون', icon: Target },
  { label: 'نشان‌شده‌ها', icon: Bookmark },
]

const symbolLabels: Record<string, string> = {
  'XAU/USD': 'Au',
  'EUR/USD': '€',
  'GBP/USD': '£',
  'USD/JPY': '$',
}

function MiniChart({ points, up, id }: { points: number[]; up: boolean; id: string }) {
  const path = useMemo(() => {
    const max = Math.max(...points)
    const min = Math.min(...points)
    return points
      .map((point, i) => {
        const x = (i / (points.length - 1)) * 100
        const y = 36 - ((point - min) / Math.max(max - min, 1)) * 30
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
      })
      .join(' ')
  }, [points])

  return (
    <svg className="mini-chart" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`mini-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={up ? '#43d9a3' : '#ff6d86'} stopOpacity=".32" />
          <stop offset="100%" stopColor={up ? '#43d9a3' : '#ff6d86'} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L 100 40 L 0 40 Z`} fill={`url(#mini-${id})`} />
      <path d={path} fill="none" stroke={up ? '#43d9a3' : '#ff6d86'} strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function MainChart({ instrument, period }: { instrument: Instrument; period: string }) {
  const variants: Record<string, number[]> = {
    '۱س': instrument.points,
    '۱ر': [22, 27, 25, 35, 31, 40, 38, 46, 43, 52, 49, 56, 53, 64, 59, 68, 65, 76],
    '۱ه': [60, 53, 56, 48, 51, 44, 47, 37, 41, 35, 38, 31, 34, 28, 31, 24, 27, 22],
    '۱م': [24, 31, 27, 38, 35, 45, 40, 54, 48, 58, 53, 68, 62, 74, 69, 80],
  }
  const raw = variants[period] || instrument.points
  const max = Math.max(...raw)
  const min = Math.min(...raw)
  const coords = raw.map((p, i) => ({ x: 6 + (i / (raw.length - 1)) * 88, y: 75 - ((p - min) / Math.max(max - min, 1)) * 52 }))
  const path = coords.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ')
  const area = `${path} L 94 87 L 6 87 Z`

  return (
    <svg className="main-chart" viewBox="0 0 100 92" preserveAspectRatio="none" role="img" aria-label={`نمودار ${instrument.name}`}>
      <defs>
        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9b949" stopOpacity=".34" />
          <stop offset="100%" stopColor="#e9b949" stopOpacity="0" />
        </linearGradient>
        <filter id="lineGlow">
          <feGaussianBlur stdDeviation="1.1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {[20, 40, 60, 80].map((y) => <line key={y} x1="5" x2="95" y1={y} y2={y} stroke="#ffffff" strokeOpacity=".07" strokeWidth=".35" />)}
      <path d={area} fill="url(#chartGlow)" />
      <path d={path} fill="none" stroke="#efc45c" strokeWidth="1.25" vectorEffect="non-scaling-stroke" filter="url(#lineGlow)" strokeLinecap="round" strokeLinejoin="round" className="chart-path" />
      <circle cx={coords[coords.length - 1]?.x} cy={coords[coords.length - 1]?.y} r="2.2" fill="#07090c" stroke="#ffd878" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function App() {
  const [activeNav, setActiveNav] = useState('نمای کلی')
  const [activeInstrument, setActiveInstrument] = useState(0)
  const [period, setPeriod] = useState('۱ر')
  const [lessonOpen, setLessonOpen] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [bookmarked, setBookmarked] = useState(false)
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null)
  const [toast, setToast] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const current = instruments[activeInstrument]
  const filteredCourses = courses.filter((course) => course.title.includes(query.trim()))

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }

  const chooseNav = (label: string) => {
    setActiveNav(label)
    setMobileMenu(false)
    if (label !== 'نمای کلی') showToast(`بخش «${label}» انتخاب شد`)
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <aside className={`sidebar ${mobileMenu ? 'mobile-open' : ''}`}>
        <button className="mobile-close" onClick={() => setMobileMenu(false)} aria-label="بستن منو"><X size={20} /></button>
        <div className="brand">
          <div className="brand-mark"><span /><Gem size={23} /></div>
          <div><strong>زرین‌ترید</strong><small>آکادمی معامله‌گری</small></div>
        </div>

        <nav className="nav-list" aria-label="منوی اصلی">
          <span className="nav-caption">فضای آموزشی</span>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activeNav === label ? 'active' : ''}`} onClick={() => chooseNav(label)}>
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
              {label === 'مسیر یادگیری' && <em>۷۲٪</em>}
              {activeNav === label && <i />}
            </button>
          ))}
        </nav>

        <div className="sidebar-grow" />
        <div className="pro-card">
          <div className="pro-glow" />
          <div className="pro-icon"><Sparkles size={19} /></div>
          <strong>عضویت حرفه‌ای</strong>
          <p>دسترسی کامل به تحلیل‌های روزانه و دوره‌های پیشرفته</p>
          <button onClick={() => showToast('صفحه پلن‌های حرفه‌ای به‌زودی آماده می‌شود')}>مشاهده پلن‌ها <ChevronLeft size={15} /></button>
        </div>

        <div className="sidebar-footer">
          <button onClick={() => showToast('مرکز راهنما باز شد')}><CircleHelp size={19} /><span>راهنما و پشتیبانی</span></button>
          <button onClick={() => showToast('تنظیمات حساب باز شد')}><Settings size={19} /><span>تنظیمات</span></button>
        </div>
      </aside>
      {mobileMenu && <button className="menu-scrim" onClick={() => setMobileMenu(false)} aria-label="بستن منو" />}

      <main className="main-area">
        <header className="topbar">
          <div className="welcome">
            <button className="mobile-menu" onClick={() => setMobileMenu(true)} aria-label="باز کردن منو"><Menu size={21} /></button>
            <div>
              <h1>سلام آرش، آماده‌ای؟ <span>👋🏻</span></h1>
              <p>هر معامله، یک قدم به تسلط نزدیک‌تر.</p>
            </div>
          </div>
          <div className="top-actions">
            <div className={`search-box ${searchOpen ? 'open' : ''}`} onClick={() => setSearchOpen(true)}>
              <Search size={18} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setSearchOpen(true)} placeholder="جست‌وجوی دوره..." aria-label="جست‌وجو" />
              {query && <button onClick={() => setQuery('')}><X size={15} /></button>}
            </div>
            <div className="notification-wrap">
              <button className="icon-button has-dot" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="اعلان‌ها"><Bell size={19} /></button>
              {notificationsOpen && (
                <div className="notification-popover">
                  <div className="popover-head"><strong>اعلان‌ها</strong><span>۲ پیام جدید</span></div>
                  <div className="notice unread"><div className="notice-icon gold"><BarChart3 size={17} /></div><div><b>تحلیل طلای امروز منتشر شد</b><p>سناریوی حرکت قیمت در سشن نیویورک</p><small>۱۲ دقیقه پیش</small></div></div>
                  <div className="notice unread"><div className="notice-icon green"><Check size={17} /></div><div><b>تمرین شما بررسی شد</b><p>امتیاز عالی؛ ۸۸ از ۱۰۰</p><small>۲ ساعت پیش</small></div></div>
                </div>
              )}
            </div>
            <button className="profile-chip" onClick={() => showToast('پروفایل کاربری باز شد')}>
              <div className="avatar">آ</div>
              <div><strong>آرش رضایی</strong><small>دانشجوی سطح ۶</small></div>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>

        <section className="ticker-bar" aria-label="قیمت بازار">
          <div className="market-status"><span /><div><strong>بازار باز است</strong><small>بروزرسانی لحظه‌ای</small></div></div>
          <div className="ticker-scroll">
            {instruments.map((item, index) => (
              <button key={item.symbol} className={`ticker-item ${activeInstrument === index ? 'selected' : ''}`} onClick={() => setActiveInstrument(index)}>
                <div><b dir="ltr">{item.symbol}</b><small>{item.name}</small></div>
                <MiniChart points={item.points.slice(3)} up={item.up} id={`t-${index}`} />
                <div className="ticker-price"><strong dir="ltr">{item.price}</strong><em className={item.up ? 'up' : 'down'} dir="ltr">{item.change}</em></div>
              </button>
            ))}
          </div>
        </section>

        <div className="dashboard-grid">
          <section className="hero-card">
            <img src="/gold-hero.png" alt="سکه طلایی سه‌بعدی با نماد نمودار شمعی" />
            <div className="hero-shade" />
            <div className="hero-content">
              <div className="eyebrow"><span><Zap size={13} fill="currentColor" /> مسیر تخصصی طلا</span><small>فصل ۳ از ۵</small></div>
              <h2>طلا را مثل یک<br /><span>حرفه‌ای</span> معامله کن.</h2>
              <p>از شناخت رفتار قیمت تا ساخت یک استراتژی سودده؛ قدم‌به‌قدم و کاملاً عملی.</p>
              <div className="hero-meta">
                <span><PlayCircle size={16} /> ۲۴ جلسه</span>
                <span><Clock3 size={16} /> ۸ ساعت آموزش</span>
                <span><Trophy size={16} /> گواهی پایان دوره</span>
              </div>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => setLessonOpen(true)}><Play size={16} fill="currentColor" /> ادامه یادگیری</button>
                <button className={`bookmark-button ${bookmarked ? 'saved' : ''}`} onClick={() => { setBookmarked(!bookmarked); showToast(bookmarked ? 'از نشان‌شده‌ها حذف شد' : 'به نشان‌شده‌ها اضافه شد') }} aria-label="نشان کردن"><Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} /></button>
              </div>
              <div className="hero-progress"><div><span>پیشرفت مسیر</span><b>۷۲٪</b></div><div className="progress-track"><i style={{ width: '72%' }} /></div></div>
            </div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          </section>

          <section className="market-card card-surface">
            <div className="card-head">
              <div><span className="live-dot" /> <strong>نبض بازار</strong><small>نمای زنده بازار جهانی</small></div>
              <button aria-label="گزینه‌های بیشتر"><MoreHorizontal size={19} /></button>
            </div>
            <div className="instrument-title">
              <div className="gold-symbol"><span>{symbolLabels[current.symbol]}</span></div>
              <div><small>{current.name}</small><strong dir="ltr">{current.symbol}</strong></div>
              <div className="market-value"><strong dir="ltr">{current.price}</strong><span className={current.up ? 'up' : 'down'} dir="ltr">{current.change} امروز</span></div>
            </div>
            <div className="chart-wrap"><MainChart instrument={current} period={period} /><div className="price-label">{current.price}</div></div>
            <div className="period-tabs">
              {['۱س', '۱ر', '۱ه', '۱م'].map((p) => <button key={p} className={period === p ? 'active' : ''} onClick={() => setPeriod(p)}>{p}</button>)}
            </div>
            <div className="market-note"><Sparkles size={16} /><p><strong>دیدگاه مربی:</strong> مومنتوم خریداران همچنان قدرتمند است؛ محدوده ۴٬۱۰۸ را زیر نظر بگیر.</p></div>
          </section>
        </div>

        <div className="lower-grid">
          <section className="learning-section">
            <div className="section-head">
              <div><h3>ادامه مسیر یادگیری</h3><p>دقیقاً از جایی که متوقف شدی ادامه بده</p></div>
              <button onClick={() => showToast('همه دوره‌ها نمایش داده شدند')}>مشاهده همه <ArrowLeft size={16} /></button>
            </div>
            <div className="course-grid">
              {(query ? filteredCourses : courses).map((course) => {
                const Icon = course.icon
                return (
                  <article className="course-card" key={course.id}>
                    <div className={`course-visual ${course.color}`}>
                      <div className="course-cube"><Icon size={29} strokeWidth={1.5} /></div>
                      <span className="course-level">{course.level}</span>
                      <button onClick={() => { setBookmarked(!bookmarked); showToast('دوره نشان شد') }} aria-label="نشان کردن دوره"><Bookmark size={15} /></button>
                    </div>
                    <div className="course-body">
                      <h4>{course.title}</h4>
                      <div className="course-info"><span><PlayCircle size={14} /> {course.lesson}</span><span><Clock3 size={14} /> {course.duration}</span></div>
                      <div className="course-progress"><div><i style={{ width: `${course.progress}%` }} /></div><b>{course.progress}٪</b></div>
                      <button className="continue-link" onClick={() => setLessonOpen(true)}>ادامه دوره <ChevronLeft size={16} /></button>
                    </div>
                  </article>
                )
              })}
              {query && filteredCourses.length === 0 && <div className="empty-search"><Search size={25} /><strong>دوره‌ای پیدا نشد</strong><p>عبارت دیگری را جست‌وجو کن.</p></div>}
            </div>
          </section>

          <aside className="daily-column">
            <div className="daily-card card-surface">
              <div className="daily-top"><div><span>هدف امروز</span><strong>۳ از ۴ فعالیت</strong></div><div className="streak"><Flame size={17} fill="currentColor" /> ۱۲ روز</div></div>
              <div className="goal-ring" style={{ '--progress': '75%' } as React.CSSProperties}><div><strong>۷۵٪</strong><small>تکمیل شده</small></div></div>
              <div className="goal-list">
                <div className="done"><span><Check size={13} /></span>تماشای یک جلسه</div>
                <div className="done"><span><Check size={13} /></span>مرور تحلیل روز</div>
                <div className="done"><span><Check size={13} /></span>ثبت ژورنال معامله</div>
                <div><span><LockKeyhole size={12} /></span>آزمون کوتاه روزانه</div>
              </div>
              <button onClick={() => { setQuizOpen(true); setQuizAnswer(null) }}>تمرین سریع امروز <ArrowLeft size={16} /></button>
            </div>
            <div className="mentor-card">
              <div className="mentor-avatar"><UserRound size={28} /></div>
              <div><span>سؤال داری؟</span><strong>با مربی در ارتباط باش</strong></div>
              <button onClick={() => showToast('گفت‌وگو با مربی باز شد')}><MessageCircleQuestion size={18} /></button>
            </div>
          </aside>
        </div>
      </main>

      <nav className="mobile-bottom-nav">
        {navItems.slice(0, 4).map(({ label, icon: Icon }) => <button key={label} className={activeNav === label ? 'active' : ''} onClick={() => chooseNav(label)}><Icon size={20} /><span>{label.replace(' و آزمون', '')}</span></button>)}
      </nav>

      {lessonOpen && (
        <div className="modal-layer" role="dialog" aria-modal="true" aria-label="جلسه آموزشی">
          <button className="modal-backdrop" onClick={() => setLessonOpen(false)} aria-label="بستن" />
          <div className="lesson-modal">
            <button className="modal-close" onClick={() => setLessonOpen(false)}><X size={20} /></button>
            <div className="video-placeholder">
              <div className="video-grid" />
              <div className="floating-candle c1" /><div className="floating-candle c2" /><div className="floating-candle c3" />
              <button className="big-play" onClick={() => showToast('پخش جلسه شروع شد')}><Play size={27} fill="currentColor" /></button>
              <span>جلسه ۱۷ • ساختار حرکت طلا در نیویورک</span>
            </div>
            <div className="lesson-details">
              <div className="lesson-main"><span className="lesson-badge">فصل سوم • جلسه ۱۷</span><h3>شکار نقدینگی در بازار طلا</h3><p>در این جلسه یاد می‌گیری چطور نواحی تجمع سفارش را پیدا کنی و ورودهای کم‌ریسک‌تری بسازی.</p><div className="lesson-tags"><span><Clock3 size={15} /> ۲۸ دقیقه</span><span><BookOpen size={15} /> جزوه همراه</span><span><Headphones size={15} /> نسخه صوتی</span></div></div>
              <div className="next-lessons"><strong>جلسات این فصل</strong><button className="current"><span><Play size={13} /></span><div><b>شکار نقدینگی</b><small>در حال مشاهده</small></div><em>۲۸:۱۰</em></button><button><span>۱۸</span><div><b>نقطه ورود بهینه</b><small>جلسه بعدی</small></div><em>۲۲:۴۰</em></button><button><span><LockKeyhole size={12} /></span><div><b>تأییدیه‌های ورود</b><small>قفل شده</small></div><em>۱۹:۲۰</em></button></div>
            </div>
          </div>
        </div>
      )}

      {quizOpen && (
        <div className="modal-layer" role="dialog" aria-modal="true" aria-label="تمرین روزانه">
          <button className="modal-backdrop" onClick={() => setQuizOpen(false)} aria-label="بستن" />
          <div className="quiz-modal">
            <button className="modal-close" onClick={() => setQuizOpen(false)}><X size={20} /></button>
            <div className="quiz-icon"><Target size={27} /></div>
            <span className="quiz-step">تمرین روزانه • سؤال ۱ از ۳</span>
            <h3>در یک روند صعودی، شکست کدام ساختار نشانه ضعف روند است؟</h3>
            <div className="answers">
              {['سقف بالاتر قبلی', 'آخرین کف بالاتر', 'ناحیه عدم تعادل', 'بیشترین حجم روز'].map((answer, index) => (
                <button key={answer} onClick={() => setQuizAnswer(answer)} className={`${quizAnswer === answer ? 'selected' : ''} ${quizAnswer && index === 1 ? 'correct' : ''} ${quizAnswer === answer && index !== 1 ? 'wrong' : ''}`}><span>{['الف', 'ب', 'ج', 'د'][index]}</span>{answer}{quizAnswer && index === 1 && <Check size={18} />}</button>
              ))}
            </div>
            {quizAnswer && <div className={`answer-note ${quizAnswer === 'آخرین کف بالاتر' ? 'success' : ''}`}>{quizAnswer === 'آخرین کف بالاتر' ? 'آفرین! پاسخ کاملاً درست است.' : 'نزدیک بود! پاسخ درست «آخرین کف بالاتر» است.'}</div>}
            <button className="quiz-submit" disabled={!quizAnswer} onClick={() => { setQuizOpen(false); showToast('پاسخ ثبت شد؛ ۲۰ امتیاز گرفتی!') }}>ثبت و ادامه <ArrowLeft size={17} /></button>
          </div>
        </div>
      )}

      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </div>
  )
}

export default App
