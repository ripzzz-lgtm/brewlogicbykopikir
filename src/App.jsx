react
import React, { useState, useEffect, useMemo } from 'react';
import {
  Coffee, Home, Package, BookOpen, Sparkles, Settings, Plus, Search,
  Edit3, Trash2, Star, Flame, X, ChevronRight, CheckCircle2,
  AlertCircle, Wrench, Play, Pause, SkipForward, RotateCcw,
  Check, Bookmark, Globe, Copy, Download, ExternalLink,
  GitCompare, Wifi, WifiOff, RefreshCw
} from 'lucide-react';

const BRAND_LOGO_SVG_STRING = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">',
  '<rect width="64" height="64" rx="16" fill="#122118"/>',
  '<rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#C69B62" stroke-opacity="0.45" stroke-width="1.5"/>',
  '<path d="M16 18H48L37.5 38H26.5L16 18Z" stroke="#C69B62" stroke-width="3" stroke-linejoin="round"/>',
  '<path d="M24 25H40" stroke="#F6F2E9" stroke-width="2" stroke-linecap="round" stroke-opacity="0.65"/>',
  '<rect x="22" y="38" width="20" height="3.5" rx="1.75" fill="#C69B62"/>',
  '<path d="M32 45C32 45 27 50.2 27 53C27 55.76 29.24 58 32 58C34.76 58 37 55.76 37 53C37 50.2 32 45 32 45Z" fill="#C69B62"/>',
  '</svg>'
].join('');

function BrandLogo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="shrink-0">
      <rect width="64" height="64" rx="16" fill="#122118" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#C69B62" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M16 18H48L37.5 38H26.5L16 18Z" stroke="#C69B62" strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 25H40" stroke="#F6F2E9" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
      <rect x="22" y="38" width="20" height="3.5" rx="1.75" fill="#C69B62" />
      <path d="M32 45C32 45 27 50.2 27 53C27 55.76 29.24 58 32 58C34.76 58 37 55.76 37 53C37 50.2 32 45 32 45Z" fill="#C69B62" />
    </svg>
  );
}

const ROAST_LEVELS = [
  { value: 'light', label: 'Light Roast' },
  { value: 'medium-light', label: 'Medium-Light' },
  { value: 'medium', label: 'Medium Roast' },
  { value: 'medium-dark', label: 'Medium-Dark' },
  { value: 'dark', label: 'Dark Roast' }
];

const GEAR_CATEGORIES = [
  { value: 'brewer', label: 'Brewer' },
  { value: 'grinder', label: 'Grinder' },
  { value: 'kettle', label: 'Kettle' },
  { value: 'scale', label: 'Scale' },
  { value: 'filter', label: 'Filter' },
  { value: 'server', label: 'Server / Cup' }
];

const BREW_METHODS = [
  {
    value: 'v60',
    label: 'V60 / Pour-Over',
    short: 'V60',
    defaultDose: 15,
    defaultRatio: 15,
    defaultTemp: 93,
    defaultGrind: 'Medium-fine (seperti garam meja)',
    stages: [
      { id: 's1', name: 'Bloom', duration_s: 45, target_water_g: 45, instruction: 'Tuang memutar dari tengah ke luar hingga seluruh kopi basah merata.' },
      { id: 's2', name: 'Pour 2 (Body)', duration_s: 30, target_water_g: 135, instruction: 'Tuang perlahan dengan aliran stabil menjaga ketinggian air.' },
      { id: 's3', name: 'Final Pour (Sweetness)', duration_s: 30, target_water_g: 225, instruction: 'Tuang sisa air memutar lembut di bagian tengah.' },
      { id: 's4', name: 'Drawdown', duration_s: 60, target_water_g: 225, instruction: 'Goyang perlahan (swirl) dan tunggu hingga air tiris sempurna.' }
    ]
  },
  {
    value: 'espresso',
    label: 'Espresso',
    short: 'Espresso',
    defaultDose: 18,
    defaultRatio: 2,
    defaultTemp: 93,
    defaultGrind: 'Fine (Espresso)',
    stages: [
      { id: 'e1', name: 'Pre-Infusion', duration_s: 6, target_water_g: 4, instruction: 'Basahi puck dengan tekanan rendah secara merata.' },
      { id: 'e2', name: 'Main Extraction', duration_s: 22, target_water_g: 36, instruction: 'Ekstraksi stabil hingga mencapai target beverage yield.' }
    ]
  },
  {
    value: 'cold_brew',
    label: 'Cold Brew',
    short: 'Cold Brew',
    defaultDose: 60,
    defaultRatio: 12,
    defaultTemp: 22,
    defaultGrind: 'Coarse (Kasar)',
    stages: [
      { id: 'c1', name: 'Wet & Stir', duration_s: 120, target_water_g: 720, instruction: 'Tuang air suhu ruang dan aduk agar tidak ada bubuk kering.' },
      { id: 'c2', name: 'Steep in Fridge', duration_s: 43080, target_water_g: 720, instruction: 'Tutup rapat dan simpan di kulkas selama 12–16 jam sebelum disaring.' }
    ]
  },
  {
    value: 'french_press',
    label: 'French Press',
    short: 'French Press',
    defaultDose: 20,
    defaultRatio: 15,
    defaultTemp: 94,
    defaultGrind: 'Medium-coarse',
    stages: [
      { id: 'f1', name: 'Pour All Water', duration_s: 30, target_water_g: 300, instruction: 'Tuang seluruh air panas dan pasang tutup tanpa menekan plunger.' },
      { id: 'f2', name: 'Steep & Break Crust', duration_s: 210, target_water_g: 300, instruction: 'Diamkan 4 menit, pecahkan crust di permukaan, lalu tekan perlahan.' }
    ]
  },
  {
    value: 'aeropress',
    label: 'AeroPress',
    short: 'AeroPress',
    defaultDose: 15,
    defaultRatio: 14,
    defaultTemp: 90,
    defaultGrind: 'Medium-fine',
    stages: [
      { id: 'a1', name: 'Pour & Stir', duration_s: 30, target_water_g: 210, instruction: 'Tuang air, aduk 3x, lalu pasang plunger untuk menahan vakum.' },
      { id: 'a2', name: 'Steep & Press', duration_s: 90, target_water_g: 210, instruction: 'Tunggu hingga 01:30 lalu tekan perlahan selama 30 detik.' }
    ]
  }
];

const QUICK_TAGS = [
  'Balanced', 'Sweet', 'Floral', 'Fruity', 'Clean', 'Chocolatey',
  'Nutty', 'Heavy Body', 'Sour', 'Bitter', 'Thin / Watery', 'Astringent / Drying'
];

const SEED_BEANS = [
  {
    id: 'bean-1',
    name: 'Ethiopia Yirgacheffe Worka',
    roaster: 'Fuglen Coffee Roasters',
    origin_country: 'Ethiopia',
    region: 'Gedeb, Yirgacheffe',
    variety: 'Heirloom',
    process: 'Washed',
    roast_level: 'light',
    roast_date: '2026-11-28',
    bag_size_g: 250,
    remaining_g: 165,
    roaster_tasting_notes: 'Jasmine, Bergamot, White Peach',
    user_tasting_notes: 'Sangat aromatik saat diseduh di suhu 92–93°C.',
    status: 'active'
  },
  {
    id: 'bean-2',
    name: 'Kerinci Kayu Aro Natural',
    roaster: 'Space Roastery',
    origin_country: 'Indonesia',
    region: 'Jambi, Sumatra',
    variety: 'Andungsari, Sigarar Utang',
    process: 'Anaerobic Natural',
    roast_level: 'medium-light',
    roast_date: '2026-12-02',
    bag_size_g: 200,
    remaining_g: 32,
    roaster_tasting_notes: 'Red Apple, Brown Sugar, Cacao Nibs',
    user_tasting_notes: 'Manis tebal, cocok untuk V60 maupun AeroPress.',
    status: 'active'
  }
];

const SEED_GEAR = [
  {
    id: 'gear-1',
    name: 'Hario V60 Ceramic 02',
    category: 'brewer',
    brand: 'Hario',
    model: 'VDC-02W',
    compatible_methods: ['v60'],
    notes: 'Gunakan kertas filter Hario 02 unbleached.',
    is_favorite: true
  },
  {
    id: 'gear-2',
    name: '1Zpresso ZP6 Special',
    category: 'grinder',
    brand: '1Zpresso',
    model: 'ZP6',
    compatible_methods: ['v60', 'aeropress', 'french_press', 'cold_brew'],
    notes: 'Setting V60: klik 4.2 – 4.8 (zeroed at burr lock).',
    is_favorite: true
  },
  {
    id: 'gear-3',
    name: 'Timemore Black Mirror Basic+',
    category: 'scale',
    brand: 'Timemore',
    model: 'Basic+',
    compatible_methods: ['v60', 'espresso', 'aeropress', 'french_press', 'cold_brew'],
    notes: 'Presisi 0.1g dengan auto-timer.',
    is_favorite: true
  }
];

const SEED_RECIPES = [
  {
    id: 'rec-1',
    bean_id: 'bean-1',
    name: 'V60 Floral Clarity (3 Pours)',
    method: 'v60',
    provenance: 'user-created',
    dose_g: 15,
    water_g: 225,
    ratio: 15,
    temp_c: 93,
    grind: 'ZP6 klik 4.5 (Medium-fine)',
    stages: BREW_METHODS[0].stages
  }
];

const SEED_SESSIONS = [
  {
    id: 'sess-1',
    date: '2026-12-09',
    bean_id: 'bean-1',
    bean_name: 'Ethiopia Yirgacheffe Worka',
    recipe_name: 'V60 Fine Test #1',
    method: 'v60',
    dose_g: 15,
    water_g: 225,
    ratio: 15,
    temp_c: 94,
    grind: 'ZP6 klik 4.0',
    duration_s: 168,
    rating: 3,
    sensory: { acidity: 7, sweetness: 5, bitterness: 6, body: 5, clarity: 6, balance: 5 },
    tags: ['Floral', 'Astringent / Drying'],
    what_worked: 'Aroma jasmine sangat wangi.',
    what_did_not_work: 'Aftertaste agak kering/sepat karena gilingan terlalu halus.',
    next_experiment: 'Ubah satu variabel: kasarkan gilingan ke klik 4.5 dan turunkan suhu ke 92°C.'
  },
  {
    id: 'sess-2',
    date: '2026-12-10',
    bean_id: 'bean-1',
    bean_name: 'Ethiopia Yirgacheffe Worka',
    recipe_name: 'V60 Coarser 4.5 #2',
    method: 'v60',
    dose_g: 15,
    water_g: 225,
    ratio: 15,
    temp_c: 92,
    grind: 'ZP6 klik 4.5',
    duration_s: 152,
    rating: 5,
    sensory: { acidity: 8, sweetness: 8, bitterness: 2, body: 6, clarity: 9, balance: 9 },
    tags: ['Floral', 'Sweet', 'Clean', 'Balanced'],
    what_worked: 'Rasa white peach dan bergamot keluar bersih tanpa rasa sepat.',
    what_did_not_work: 'Hampir tidak ada kekurangan.',
    next_experiment: 'Coba rasio 1:16 untuk body lebih ringan.'
  }
];

function formatSeconds(totalSec) {
  const safe = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
  }
  return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
}

function Card({ children, className = '', variant = 'paper', onClick }) {
  const variants = {
    paper: 'bg-[#FFFFFF] border border-[#C8BFA8] text-[#122118] shadow-[0_6px_20px_rgba(18,33,24,0.08)]',
    forest: 'bg-[#122118] border border-[#243B2E] text-[#F6F2E9] shadow-[0_10px_28px_rgba(10,20,15,0.22)]',
    stone: 'bg-[#F4EFE4] border border-[#C8BFA8] text-[#122118]'
  };
  return (
    <div
      onClick={onClick}
      className={[
        'rounded-[16px] p-5 transition-all duration-150',
        variants[variant],
        onClick ? 'cursor-pointer hover:border-[#122118] hover:shadow-[0_8px_24px_rgba(18,33,24,0.13)]' : '',
        className
      ].join(' ')}
    >
      {children}
    </div>
  );
}

function Button({ children, variant = 'primary', size = 'md', icon: Icon, onClick, disabled = false, className = '', type = 'button' }) {
  const variants = {
    primary: 'bg-[#122118] text-[#FFFFFF] hover:bg-[#0B150F] active:scale-[0.99] shadow-sm',
    caramel: 'bg-[#C69B62] text-[#122118] font-bold hover:bg-[#B88B4F] active:scale-[0.99] shadow-sm',
    secondary: 'bg-[#FFFFFF] text-[#122118] border border-[#B5AB92] hover:border-[#122118] hover:bg-[#F4EFE4]',
    ghost: 'bg-transparent text-[#3D2B21] hover:bg-[#D8CEB8]/60',
    danger: 'bg-[#A63A33] text-white hover:bg-[#8F2D27]'
  };
  const sizes = {
    sm: 'min-h-[38px] px-3.5 text-xs font-semibold rounded-[10px]',
    md: 'min-h-[44px] px-5 text-sm font-semibold rounded-[12px]',
    lg: 'min-h-[52px] px-6 text-base font-bold rounded-[14px]'
  };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={[
        'inline-flex items-center justify-center gap-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#C69B62] disabled:opacity-45 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      ].join(' ')}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
    </button>
  );
}

function Badge({ children, tone = 'neutral', className = '' }) {
  const tones = {
    neutral: 'bg-[#EDE6D6] text-[#3D2B21] border-[#C8BFA8]',
    sage: 'bg-[#DDE6D8] text-[#122118] border-[#96AA8D]',
    caramel: 'bg-[#F3E2C7] text-[#3D2B21] border-[#C69B62]',
    forest: 'bg-[#122118] text-[#FFFFFF] border-[#122118]',
    success: 'bg-[#DDF0E4] text-[#1F5436] border-[#6FA685]',
    error: 'bg-[#F9E1DF] text-[#8F2D27] border-[#D47A73]'
  };
  return (
    <span className={'inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full border ' + tones[tone] + ' ' + className}>
      {children}
    </span>
  );
}

function NumberStepper({ label, value, onChange, unit, step = 1, min = 0.5, max = 5000, helper }) {
  const adjust = (delta) => {
    const next = Math.max(min, Math.min(max, Number((Number(value || 0) + delta).toFixed(1))));
    onChange(next);
  };
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">{label}</label>
        {helper && <span className="text-xs font-medium text-[#4A463F]">{helper}</span>}
      </div>
      <div className="flex items-center bg-[#F4EFE4] border border-[#B5AB92] rounded-[12px] p-1 focus-within:border-[#122118] focus-within:bg-white">
        <button
          type="button"
          onClick={() => adjust(-step)}
          aria-label={'Kurangi ' + label}
          className="w-10 h-10 rounded-[8px] flex items-center justify-center text-lg font-bold text-[#122118] hover:bg-[#E4DCCB]"
        >
          −
        </button>
        <div className="flex-1 flex items-baseline justify-center gap-1 px-1">
          <input
            type="number"
            inputMode="decimal"
            value={value}
            step={step}
            min={min}
            max={max}
            onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full text-center text-2xl font-bold text-[#122118] bg-transparent focus:outline-none tabular-nums"
          />
          {unit && <span className="text-xs font-bold text-[#4A463F]">{unit}</span>}
        </div>
        <button
          type="button"
          onClick={() => adjust(step)}
          aria-label={'Tambah ' + label}
          className="w-10 h-10 rounded-[8px] flex items-center justify-center text-lg font-bold text-[#122118] hover:bg-[#E4DCCB]"
        >
          +
        </button>
      </div>
    </div>
  );
}

function V60SplashOverlay({ onComplete }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          setTimeout(onComplete, 200);
          return 100;
        }
        return p + 10;
      });
    }, 55);
    return () => clearInterval(id);
  }, [onComplete]);

  return (
    <div role="dialog" aria-label="Preparing brew space" className="fixed inset-0 z-50 bg-[#E8E0D0] flex flex-col items-center justify-center p-6 text-center">
      <div className="mb-5">
        <BrandLogo size={76} />
      </div>
      <p className="text-xs uppercase tracking-[0.22em] text-[#3D2B21] font-bold mb-1">Brew Logic</p>
      <h2 className="font-serif text-3xl font-bold text-[#122118] mb-2">Preparing your brew space</h2>
      <p className="text-sm text-[#4A463F] mb-6">Menyiapkan inventaris biji kopi, kalkulator rasio, dan jurnal seduh...</p>
      <div className="w-56 h-2 bg-[#C8BFA8] rounded-full overflow-hidden mb-5">
        <div className="h-full bg-[#122118] transition-all duration-100" style={{ width: progress + '%' }} />
      </div>
      <button onClick={onComplete} className="text-xs font-bold text-[#122118] underline underline-offset-4">
        Lewati animasi →
      </button>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [confirmClearData, setConfirmClearData] = useState(false);
  const [activeRoute, setActiveRoute] = useState('home');
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const readLS = (key, fallback) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  const [beans, setBeans] = useState(() => readLS('brewlogic_beans_v3', SEED_BEANS));
  const [gear, setGear] = useState(() => readLS('brewlogic_gear_v3', SEED_GEAR));
  const [recipes, setRecipes] = useState(() => readLS('brewlogic_recipes_v3', SEED_RECIPES));
  const [sessions, setSessions] = useState(() => readLS('brewlogic_sessions_v3', SEED_SESSIONS));

  // Simpan & baca OpenRouter API Key (mendukung env window.OPENROUTER_API_KEY jika ada)
  const [apiKey, setApiKey] = useState(() => {
    try {
      const winKey =
        typeof window !== 'undefined' &&
        window.OPENROUTER_API_KEY &&
        !String(window.OPENROUTER_API_KEY).startsWith('%VITE_')
          ? window.OPENROUTER_API_KEY
          : '';
      return localStorage.getItem('brewlogic_openrouter_key') || winKey;
    } catch {
      return '';
    }
  });
  const activeApiKey = (apiKey || '').trim();

  useEffect(() => { try { localStorage.setItem('brewlogic_beans_v3', JSON.stringify(beans)); } catch {} }, [beans]);
  useEffect(() => { try { localStorage.setItem('brewlogic_gear_v3', JSON.stringify(gear)); } catch {} }, [gear]);
  useEffect(() => { try { localStorage.setItem('brewlogic_recipes_v3', JSON.stringify(recipes)); } catch {} }, [recipes]);
  useEffect(() => { try { localStorage.setItem('brewlogic_sessions_v3', JSON.stringify(sessions)); } catch {} }, [sessions]);

  // Inventory States
  const [beanSearch, setBeanSearch] = useState('');
  const [beanStatusFilter, setBeanStatusFilter] = useState('active');
  const [beanRoastFilter, setBeanRoastFilter] = useState('all');
  const [beanModalOpen, setBeanModalOpen] = useState(false);
  const [editingBean, setEditingBean] = useState(null);
  const [beanForm, setBeanForm] = useState({
    name: '', roaster: '', origin_country: '', region: '', variety: '',
    process: 'Washed', roast_level: 'medium-light', roast_date: '',
    bag_size_g: 250, remaining_g: 250, roaster_tasting_notes: '',
    user_tasting_notes: '', status: 'active'
  });

  const [gearCategoryFilter, setGearCategoryFilter] = useState('all');
  const [gearModalOpen, setGearModalOpen] = useState(false);
  const [editingGear, setEditingGear] = useState(null);
  const [gearForm, setGearForm] = useState({
    name: '', category: 'brewer', brand: '', model: '',
    compatible_methods: ['v60'], notes: '', is_favorite: false
  });

  // Calculator & Guided Timer States
  const [selectedMethod, setSelectedMethod] = useState('v60');
  const [selectedBeanId, setSelectedBeanId] = useState('bean-1');
  const [selectedBrewerId] = useState('gear-1');
  const [selectedGrinderId] = useState('gear-2');
  const [recipeName, setRecipeName] = useState('V60 Floral Clarity');
  const [doseG, setDoseG] = useState(15);
  const [ratio, setRatio] = useState(15);
  const [waterG, setWaterG] = useState(225);
  const [tempC, setTempC] = useState(93);
  const [grindNote, setGrindNote] = useState('ZP6 klik 4.5 (Medium-fine)');
  const [stages, setStages] = useState(BREW_METHODS[0].stages);
  const [coldBrewMode, setColdBrewMode] = useState('ready_to_drink');
  const [dilutionWaterG, setDilutionWaterG] = useState(360);

  const [timerSession, setTimerSession] = useState(() => readLS('brewlogic_active_timer_v3', null));
  const [nowMs, setNowMs] = useState(Date.now());
  const [confirmReset, setConfirmReset] = useState(false);
  const [tastingModalSession, setTastingModalSession] = useState(null);

  useEffect(() => {
    try {
      if (timerSession) localStorage.setItem('brewlogic_active_timer_v3', JSON.stringify(timerSession));
      else localStorage.removeItem('brewlogic_active_timer_v3');
    } catch {}
  }, [timerSession]);

  useEffect(() => {
    if (!timerSession || timerSession.status !== 'running') return;
    const interval = setInterval(() => setNowMs(Date.now()), 250);
    return () => clearInterval(interval);
  }, [timerSession]);

  const elapsedSeconds = useMemo(() => {
    if (!timerSession) return 0;
    const endPoint = timerSession.status === 'paused' ? timerSession.pausedAt : nowMs;
    const activeMs = Math.max(0, endPoint - timerSession.startedAt - timerSession.totalPausedMs);
    return Math.floor(activeMs / 1000) + (timerSession.stageSkipOffsetSec || 0);
  }, [timerSession, nowMs]);

  const handleMethodChange = (methodVal) => {
    const preset = BREW_METHODS.find((m) => m.value === methodVal) || BREW_METHODS[0];
    setSelectedMethod(preset.value);
    setDoseG(preset.defaultDose);
    setRatio(preset.defaultRatio);
    setWaterG(Number((preset.defaultDose * preset.defaultRatio).toFixed(1)));
    setTempC(preset.defaultTemp);
    setGrindNote(preset.defaultGrind);
    setStages(preset.stages);
    setRecipeName(preset.short + ' Starting Recipe');
  };

  const rescaleStages = (newTotalWater, prevTotalWater) => {
    if (!prevTotalWater || prevTotalWater <= 0) return;
    const scale = newTotalWater / prevTotalWater;
    setStages((prev) =>
      prev.map((st, idx) => ({
        ...st,
        target_water_g: idx === prev.length - 1 ? Math.round(newTotalWater) : Math.round(st.target_water_g * scale)
      }))
    );
  };

  const handleDoseChange = (nextDose) => {
    const safeDose = Math.max(1, Number(nextDose) || 1);
    const nextWater = Number((safeDose * ratio).toFixed(1));
    rescaleStages(nextWater, waterG);
    setDoseG(safeDose);
    setWaterG(nextWater);
  };

  const handleRatioChange = (nextRatio) => {
    const safeRatio = Math.max(1, Number(nextRatio) || 1);
    const nextWater = Number((doseG * safeRatio).toFixed(1));
    rescaleStages(nextWater, waterG);
    setRatio(safeRatio);
    setWaterG(nextWater);
  };

  const handleWaterChange = (nextWater) => {
    const safeWater = Math.max(1, Number(nextWater) || 1);
    rescaleStages(safeWater, waterG);
    setWaterG(safeWater);
    if (doseG > 0) setRatio(Number((safeWater / doseG).toFixed(1)));
  };

  const startBrewTimer = () => {
    const beanObj = beans.find((b) => b.id === selectedBeanId) || null;
    const brewerObj = gear.find((g) => g.id === selectedBrewerId) || null;
    const grinderObj = gear.find((g) => g.id === selectedGrinderId) || null;

    setTimerSession({
      id: 'active-' + Date.now(),
      status: 'running',
      startedAt: Date.now(),
      pausedAt: null,
      totalPausedMs: 0,
      stageSkipOffsetSec: 0,
      recipe: {
        name: recipeName || 'Custom Brew',
        method: selectedMethod,
        bean_id: beanObj ? beanObj.id : null,
        bean_name: beanObj ? beanObj.name : 'Seduh Bebas',
        brewer_name: brewerObj ? brewerObj.name : '-',
        grinder_name: grinderObj ? grinderObj.name : '-',
        dose_g: doseG,
        water_g: waterG,
        ratio,
        temp_c: tempC,
        grind: grindNote,
        stages
      }
    });
    setNowMs(Date.now());
    setConfirmReset(false);
  };

  const finishBrewTimer = () => {
    if (!timerSession) return;
    const rec = timerSession.recipe;
    const newSession = {
      id: 'sess-' + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      bean_id: rec.bean_id,
      bean_name: rec.bean_name,
      recipe_name: rec.name,
      method: rec.method,
      dose_g: rec.dose_g,
      water_g: rec.water_g,
      ratio: rec.ratio,
      temp_c: rec.temp_c,
      grind: rec.grind,
      duration_s: elapsedSeconds,
      rating: 4,
      sensory: { acidity: 6, sweetness: 6, bitterness: 4, body: 6, clarity: 7, balance: 7 },
      tags: ['Balanced'],
      what_worked: '',
      what_did_not_work: '',
      next_experiment: ''
    };

    setSessions((prev) => [newSession, ...prev]);

    if (rec.bean_id) {
      setBeans((prev) =>
        prev.map((b) =>
          b.id === rec.bean_id
            ? { ...b, remaining_g: Math.max(0, Number((Number(b.remaining_g || 0) - rec.dose_g).toFixed(1))) }
            : b
        )
      );
    }

    setTimerSession(null);
    setTastingModalSession(newSession);
    showToast('Seduhan selesai! Silakan catat hasil rasanya.');
  };

  // Journal & Comparison States
  const [journalFilterBean, setJournalFilterBean] = useState('all');
  const [compareIds, setCompareIds] = useState(['sess-1', 'sess-2']);

  const toggleCompareSelection = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  // Brew Logic AI States (Powered by OpenRouter)
  const [aiBeanId, setAiBeanId] = useState('bean-1');
  const [aiMethod, setAiMethod] = useState('v60');
  const [aiQuestion, setAiQuestion] = useState('Saya ingin rasa floral yang bersih dan manis, tanpa pahit berlebih.');
  const [useWebResearch, setUseWebResearch] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [aiError, setAiError] = useState('');

  const buildContextPromptText = () => {
    const selectedBean = beans.find((b) => b.id === aiBeanId);
    const beanContext = selectedBean
      ? 'Biji Kopi: ' + selectedBean.name + ' (' + selectedBean.roaster + ') | Origin: ' + (selectedBean.origin_country || '-') + ' | Proses: ' + (selectedBean.process || '-') + ' | Roast: ' + selectedBean.roast_level + ' | Notes Roaster: ' + (selectedBean.roaster_tasting_notes || '-')
      : 'Biji Kopi: Belum dipilih.';
    const gearContext = gear.length > 0
      ? 'Peralatan: ' + gear.map((g) => g.name + ' (' + g.category + ')').join(', ')
      : 'Peralatan: Standar manual brew.';
    const methodLabel = BREW_METHODS.find((m) => m.value === aiMethod)?.label || aiMethod;
    return [
      'Halo Brew Logic! Tolong buatkan rekomendasi resep kopi terstruktur (dose, water/yield, ratio, suhu, gilingan, dan tahapan waktu tuang) berdasarkan konteks saya:',
      '- ' + beanContext,
      '- ' + gearContext,
      '- Metode Seduh: ' + methodLabel,
      '- Target / Pertanyaan: ' + aiQuestion
    ].join('\n');
  };

  const handleCopyPromptForGemini = () => {
    const promptText = buildContextPromptText();
    try {
      navigator.clipboard.writeText(promptText);
      showToast('Konteks biji & alat tersalin! Tinggal paste ke chat AI.');
    } catch {
      showToast('Gagal menyalin otomatis, coba salin manual.');
    }
  };

  const handleAskBrewLogicAI = async (e) => {
    e.preventDefault();
    const cleanedKey = activeApiKey;
    if (!cleanedKey) {
      setAiError('API Key OpenRouter belum diisi. Silakan tempel key (sk-or-v1-...) di kotak di atas atau di menu Settings.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    const userPrompt = buildContextPromptText();
    const systemPrompt = 'Kamu adalah Brew Logic, asisten ahli kopi spesialti. Jawab HANYA dengan JSON valid tanpa markdown dengan struktur: {"summary":"...","method":"' + aiMethod + '","intended_profile":["..."],"reasoning":["..."],"recipe":{"name":"...","coffee_dose_g":15,"water_g":225,"ratio":15,"temperature_c":93,"grind_guidance":"...","stages":[{"name":"Bloom","duration_s":45,"target_water_g":45,"instruction":"..."}]},"adjustments":[{"symptom":"Terlalu asam","try":"...","reason":"..."}],"assumptions":["..."]}';

    const callOpenRouterModel = async (modelId, enableSearch) => {
      const targetModel = enableSearch ? modelId + ':online' : modelId;
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + cleanedKey,
          'Content-Type': 'application/json',
          'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'https://brewlogic.app',
          'X-Title': 'Brew Logic'
        },
        body: JSON.stringify({
          model: targetModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.5
        })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const apiMsg = json?.error?.message || ('HTTP ' + res.status);
        throw new Error(apiMsg);
      }
      return json;
    };

    // Daftar model gratis OpenRouter dengan fallback otomatis anti high-demand
    const modelCandidates = [
      'openrouter/free',
      'meta-llama/llama-3.3-70b-instruct:free',
      'google/gemma-3-27b-it:free'
    ];

    try {
      let data = null;
      let usedSearch = useWebResearch;
      let lastError = null;

      for (const modelId of modelCandidates) {
        try {
          data = await callOpenRouterModel(modelId, useWebResearch);
          usedSearch = useWebResearch;
          lastError = null;
          break;
        } catch (err) {
          lastError = err;
          const msg = String(err?.message || '').toLowerCase();
          if (msg.includes('no auth') || msg.includes('invalid') || msg.includes('401')) {
            throw err;
          }
          if (useWebResearch) {
            try {
              data = await callOpenRouterModel(modelId, false);
              usedSearch = false;
              lastError = null;
              break;
            } catch (errNoSearch) {
              lastError = errNoSearch;
            }
          }
        }
      }

      if (!data) {
        throw lastError || new Error('Semua model OpenRouter gagal merespons.');
      }

      const choice = data?.choices?.[0];
      const rawText = choice?.message?.content || '';
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Respons AI tidak berbentuk JSON valid.');
      const parsed = JSON.parse(jsonMatch[0]);

      const annotations = choice?.message?.annotations || [];
      const webSources = annotations
        .filter((a) => a.type === 'url_citation' && a.url_citation?.url)
        .map((a) => ({ title: a.url_citation.title || 'Sumber Referensi Kopi', url: a.url_citation.url }));

      setAiResult({ ...parsed, sources: webSources, webSearched: usedSearch });
    } catch (err) {
      const errMsg = err?.message || 'Unknown error';
      setAiError('Error dari OpenRouter: ' + errMsg + '. Pastikan API Key (sk-or-v1-...) valid atau pakai tombol "Copy Konteks ke Chat" (100% gratis tanpa API key).');
    } finally {
      setAiLoading(false);
    }
  };

  // Filtered Beans & Sessions
  const filteredBeans = useMemo(() => {
    return beans.filter((b) => {
      const matchStatus = beanStatusFilter === 'all' || b.status === beanStatusFilter;
      const matchRoast = beanRoastFilter === 'all' || b.roast_level === beanRoastFilter;
      const q = beanSearch.trim().toLowerCase();
      const matchQ = !q || b.name.toLowerCase().includes(q) || b.roaster.toLowerCase().includes(q);
      return matchStatus && matchRoast && matchQ;
    });
  }, [beans, beanStatusFilter, beanRoastFilter, beanSearch]);

  const activeBeans = useMemo(() => beans.filter((b) => b.status === 'active'), [beans]);
  const filteredGear = useMemo(() => gearCategoryFilter === 'all' ? gear : gear.filter((g) => g.category === gearCategoryFilter), [gear, gearCategoryFilter]);
  const filteredSessions = useMemo(() => journalFilterBean === 'all' ? sessions : sessions.filter((s) => s.bean_id === journalFilterBean), [sessions, journalFilterBean]);

  // Active Stage Timeline Calculation
  const stageTimeline = useMemo(() => {
    const activeStages = timerSession?.recipe?.stages || stages;
    let cursor = 0;
    return activeStages.map((st, idx) => {
      const start = cursor;
      const end = cursor + Number(st.duration_s || 30);
      cursor = end;
      return { ...st, index: idx, startSec: start, endSec: end };
    });
  }, [timerSession, stages]);

  const currentStage = stageTimeline.find((s) => elapsedSeconds >= s.startSec && elapsedSeconds < s.endSec) || stageTimeline[stageTimeline.length - 1];
  const nextStage = currentStage ? stageTimeline[currentStage.index + 1] : null;
  const totalRecipeSec = stageTimeline.length > 0 ? stageTimeline[stageTimeline.length - 1].endSec : 150;

  return (
    <div className="min-h-screen bg-[#E8E0D0] text-[#122118] font-sans pb-24 md:pb-8">
      <style>{"@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;600;700&display=swap'); .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; } .font-sans { font-family: 'DM Sans', system-ui, -apple-system, sans-serif; }"}</style>

      {showSplash && <V60SplashOverlay onComplete={() => setShowSplash(false)} />}

      {toastMessage && (
        <div role="status" className="fixed top-4 right-4 z-50 bg-[#122118] text-white px-4 py-3 rounded-[12px] shadow-xl border border-[#C69B62] flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#C69B62] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TASTING NOTE MODAL */}
      {tastingModalSession && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C8BFA8] rounded-[20px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DCD3C0] pb-3">
              <div>
                <p className="text-xs font-bold uppercase text-[#3D2B21]">Post-Brew Learning Loop</p>
                <h3 className="font-serif text-2xl font-bold">{tastingModalSession.recipe_name}</h3>
              </div>
              <button onClick={() => setTastingModalSession(null)} className="w-8 h-8 rounded-full bg-[#F4EFE4] flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[#3D2B21] block mb-1.5">Overall Rating (1–5)</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setTastingModalSession({ ...tastingModalSession, rating: star })}
                    className={'flex-1 py-2 rounded-[10px] border font-bold text-sm ' + (tastingModalSession.rating >= star ? 'bg-[#F3E2C7] border-[#C69B62] text-[#122118]' : 'bg-[#F4EFE4] border-[#C8BFA8] text-[#4A463F]')}
                  >
                    {star} ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[#3D2B21] block mb-1.5">Quick Sensory Tags</label>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TAGS.map((tag) => {
                  const active = (tastingModalSession.tags || []).includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        const prev = tastingModalSession.tags || [];
                        const next = active ? prev.filter((t) => t !== tag) : [...prev, tag];
                        setTastingModalSession({ ...tastingModalSession, tags: next });
                      }}
                      className={'px-2.5 py-1 rounded-full text-xs font-semibold border ' + (active ? 'bg-[#122118] text-white border-[#122118]' : 'bg-[#F4EFE4] text-[#3D2B21] border-[#C8BFA8]')}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <div>
                <label className="text-xs font-bold uppercase text-[#3D2B21]">Apa yang berhasil?</label>
                <input
                  type="text"
                  value={tastingModalSession.what_worked}
                  onChange={(e) => setTastingModalSession({ ...tastingModalSession, what_worked: e.target.value })}
                  placeholder="Contoh: Aroma floral wangi, sweetness seimbang..."
                  className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-[#3D2B21]">Apa yang kurang pas?</label>
                <input
                  type="text"
                  value={tastingModalSession.what_did_not_work}
                  onChange={(e) => setTastingModalSession({ ...tastingModalSession, what_did_not_work: e.target.value })}
                  placeholder="Contoh: Sedikit sepat di akhir tegukan..."
                  className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-[#3D2B21]">Eksperimen berikutnya</label>
                <input
                  type="text"
                  value={tastingModalSession.next_experiment}
                  onChange={(e) => setTastingModalSession({ ...tastingModalSession, next_experiment: e.target.value })}
                  placeholder="Contoh: Kasarkan gilingan 2 klik..."
                  className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setTastingModalSession(null)}>Tutup</Button>
              <Button
                variant="primary"
                onClick={() => {
                  setSessions((prev) => prev.map((s) => (s.id === tastingModalSession.id ? tastingModalSession : s)));
                  setTastingModalSession(null);
                  setActiveRoute('journal');
                  showToast('Tasting note berhasil disimpan ke Journal!');
                }}
              >
                Simpan ke Journal
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* BEAN FORM MODAL */}
      {beanModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C8BFA8] rounded-[20px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-[#DCD3C0] pb-3">
              <h3 className="font-serif text-2xl font-bold">{editingBean ? 'Edit Biji Kopi' : 'Tambah Biji Kopi Baru'}</h3>
              <button onClick={() => setBeanModalOpen(false)} className="w-8 h-8 rounded-full bg-[#F4EFE4] flex items-center justify-center"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!beanForm.name.trim() || !beanForm.roaster.trim()) return;
                if (editingBean) {
                  setBeans((prev) => prev.map((b) => (b.id === editingBean.id ? { ...b, ...beanForm } : b)));
                  showToast('Data biji kopi diperbarui.');
                } else {
                  setBeans((prev) => [{ id: 'bean-' + Date.now(), ...beanForm }, ...prev]);
                  showToast('Biji kopi ditambahkan ke rak!');
                }
                setBeanModalOpen(false);
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Nama Biji Kopi *</label>
                  <input required type="text" value={beanForm.name} onChange={(e) => setBeanForm({ ...beanForm, name: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Roaster *</label>
                  <input required type="text" value={beanForm.roaster} onChange={(e) => setBeanForm({ ...beanForm, roaster: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Origin / Negara</label>
                  <input type="text" value={beanForm.origin_country} onChange={(e) => setBeanForm({ ...beanForm, origin_country: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Proses</label>
                  <input type="text" value={beanForm.process} onChange={(e) => setBeanForm({ ...beanForm, process: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Roast Level</label>
                  <select value={beanForm.roast_level} onChange={(e) => setBeanForm({ ...beanForm, roast_level: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm">
                    {ROAST_LEVELS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Sisa Berat (g)</label>
                  <input type="number" value={beanForm.remaining_g} onChange={(e) => setBeanForm({ ...beanForm, remaining_g: Number(e.target.value) })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-[#3D2B21]">Tasting Notes Roaster</label>
                <input type="text" value={beanForm.roaster_tasting_notes} onChange={(e) => setBeanForm({ ...beanForm, roaster_tasting_notes: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="secondary" onClick={() => setBeanModalOpen(false)}>Batal</Button>
                <Button type="submit" variant="primary">Simpan</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GEAR FORM MODAL */}
      {gearModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C8BFA8] rounded-[20px] max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-[#DCD3C0] pb-3">
              <h3 className="font-serif text-2xl font-bold">{editingGear ? 'Edit Peralatan' : 'Tambah Peralatan Seduh'}</h3>
              <button onClick={() => setGearModalOpen(false)} className="w-8 h-8 rounded-full bg-[#F4EFE4] flex items-center justify-center"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!gearForm.name.trim()) return;
                if (editingGear) {
                  setGear((prev) => prev.map((g) => (g.id === editingGear.id ? { ...g, ...gearForm } : g)));
                  showToast('Peralatan diperbarui.');
                } else {
                  setGear((prev) => [{ id: 'gear-' + Date.now(), ...gearForm }, ...prev]);
                  showToast('Peralatan ditambahkan!');
                }
                setGearModalOpen(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-xs font-bold uppercase text-[#3D2B21]">Nama Alat *</label>
                <input required type="text" value={gearForm.name} onChange={(e) => setGearForm({ ...gearForm, name: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Kategori</label>
                  <select value={gearForm.category} onChange={(e) => setGearForm({ ...gearForm, category: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm">
                    {GEAR_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-[#3D2B21]">Merek</label>
                  <input type="text" value={gearForm.brand} onChange={(e) => setGearForm({ ...gearForm, brand: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-[#3D2B21]">Catatan / Klik Grinder</label>
                <input type="text" value={gearForm.notes} onChange={(e) => setGearForm({ ...gearForm, notes: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="secondary" onClick={() => setGearModalOpen(false)}>Batal</Button>
                <Button type="submit" variant="primary">Simpan Alat</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MAIN LAYOUT */}
      <div className="max-w-6xl mx-auto md:flex md:min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[#122118] text-white border-r border-[#243B2E] p-5 justify-between">
          <div className="space-y-7">
            <div className="flex items-center gap-3 px-1">
              <BrandLogo size={40} />
              <div>
                <span className="font-serif text-xl font-bold tracking-tight block leading-none">Brew Logic</span>
                <span className="text-[11px] font-medium text-[#C69B62] tracking-wider uppercase">Personal Coffee Lab</span>
              </div>
            </div>

            <nav className="space-y-1.5">
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'beans', label: 'Bean Inventory', icon: Package, count: activeBeans.length },
                { id: 'gear', label: 'Equipment Gear', icon: Wrench, count: gear.length },
                { id: 'brew', label: 'Brew & Timer', icon: Coffee, highlight: true },
                { id: 'journal', label: 'Tasting Journal', icon: BookOpen, count: sessions.length },
                { id: 'ai', label: 'Brew Logic AI', icon: Sparkles },
                { id: 'settings', label: 'Settings & API', icon: Settings }
              ].map((item) => {
                const Icon = item.icon;
                const active = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveRoute(item.id)}
                    className={'w-full flex items-center justify-between px-3.5 py-2.5 rounded-[12px] text-sm font-semibold transition-all ' + (active ? 'bg-[#C69B62] text-[#122118] font-bold shadow-sm' : item.highlight ? 'bg-[#1D3527] text-white hover:bg-[#254432]' : 'text-[#D6DFD1] hover:bg-white/10')}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </span>
                    {typeof item.count === 'number' && (
                      <span className={'text-xs px-2 py-0.5 rounded-full ' + (active ? 'bg-[#122118]/15 text-[#122118]' : 'bg-white/15 text-[#F6F2E9]')}>
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#243B2E]">
            <div className="flex items-center justify-between px-2 text-xs text-[#C8D4C2]">
              <span className="flex items-center gap-1.5">
                {isOnline ? <Wifi className="w-3.5 h-3.5 text-[#7DC498]" /> : <WifiOff className="w-3.5 h-3.5 text-[#E07A73]" />}
                {isOnline ? 'Online & Synced' : 'Offline Mode'}
              </span>
              <button onClick={() => setShowSplash(true)} className="text-[#C69B62] hover:underline font-semibold">Splash</button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 md:pl-64">
          {/* Mobile Header */}
          <header className="md:hidden bg-white border-b border-[#C8BFA8] px-4 py-3.5 sticky top-0 z-30 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5" onClick={() => setActiveRoute('home')}>
              <BrandLogo size={34} />
              <div>
                <p className="font-serif text-lg font-bold leading-none">Brew Logic</p>
                <p className="text-[11px] font-medium text-[#4A463F]">Personal Coffee Lab</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {timerSession && (
                <button onClick={() => setActiveRoute('brew')} className="px-2.5 py-1 rounded-full bg-[#122118] text-[#C69B62] text-xs font-bold tabular-nums animate-pulse">
                  {formatSeconds(elapsedSeconds)}
                </button>
              )}
              <button onClick={() => setActiveRoute('settings')} aria-label="Settings" className="w-9 h-9 rounded-full bg-[#F4EFE4] border border-[#C8BFA8] flex items-center justify-center">
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </header>

          <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
            {/* ROUTE: HOME */}
            {activeRoute === 'home' && (
              <div className="space-y-6">
                <Card variant="forest" className="p-6 sm:p-7 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#C69B62]">Know Your Beans • Brew With Intention</p>
                    <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">What are we brewing today?</h1>
                    <p className="text-sm text-[#D6DFD1] max-w-xl">
                      Hubungkan koleksi biji kopi, peralatan seduh, kalkulator rasio, dan jurnal rasa Anda dalam satu meja kerja.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Button variant="caramel" size="md" icon={Flame} onClick={() => setActiveRoute('brew')}>Brew Now</Button>
                    <Button variant="secondary" size="md" icon={Sparkles} onClick={() => setActiveRoute('ai')} className="bg-white/10 text-white border-white/25 hover:bg-white/20">Ask Brew Logic AI</Button>
                  </div>
                </Card>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <Card className="p-4 flex flex-col justify-between" onClick={() => setActiveRoute('beans')}>
                    <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE4] border border-[#C8BFA8] flex items-center justify-center text-[#3D2B21] mb-3"><Package className="w-4 h-4" /></div>
                    <div>
                      <p className="font-bold text-sm">Explore Beans</p>
                      <p className="text-xs font-medium text-[#4A463F]">{activeBeans.length} biji aktif</p>
                    </div>
                  </Card>
                  <Card className="p-4 flex flex-col justify-between" onClick={() => setActiveRoute('gear')}>
                    <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE4] border border-[#C8BFA8] flex items-center justify-center text-[#3D2B21] mb-3"><Wrench className="w-4 h-4" /></div>
                    <div>
                      <p className="font-bold text-sm">Check My Gear</p>
                      <p className="text-xs font-medium text-[#4A463F]">{gear.length} peralatan</p>
                    </div>
                  </Card>
                  <Card className="p-4 flex flex-col justify-between" onClick={() => setActiveRoute('journal')}>
                    <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE4] border border-[#C8BFA8] flex items-center justify-center text-[#3D2B21] mb-3"><BookOpen className="w-4 h-4" /></div>
                    <div>
                      <p className="font-bold text-sm">Review Brews</p>
                      <p className="text-xs font-medium text-[#4A463F]">{sessions.length} catatan</p>
                    </div>
                  </Card>
                  <Card className="p-4 flex flex-col justify-between" onClick={() => setActiveRoute('ai')}>
                    <div className="w-9 h-9 rounded-[10px] bg-[#F4EFE4] border border-[#C8BFA8] flex items-center justify-center text-[#3D2B21] mb-3"><Sparkles className="w-4 h-4" /></div>
                    <div>
                      <p className="font-bold text-sm">Find a Recipe</p>
                      <p className="text-xs font-medium text-[#4A463F]">OpenRouter Free AI</p>
                    </div>
                  </Card>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-bold">Your Coffee Shelf</h2>
                    <button onClick={() => setActiveRoute('beans')} className="text-xs font-bold text-[#3D2B21] hover:underline flex items-center">Semua biji <ChevronRight className="w-4 h-4" /></button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeBeans.slice(0, 4).map((b) => (
                      <Card key={b.id} className="p-4 flex flex-col justify-between gap-3" onClick={() => { setSelectedBeanId(b.id); setActiveRoute('brew'); }}>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-[#3D2B21]">{b.roaster}</p>
                            <h3 className="font-serif text-xl font-bold leading-snug">{b.name}</h3>
                          </div>
                          <Badge tone={b.remaining_g <= 40 ? 'error' : 'sage'}>{b.remaining_g}g sisa</Badge>
                        </div>
                        <div className="flex flex-wrap gap-1.5 text-xs">
                          <Badge tone="neutral">{b.origin_country || 'Origin -'}</Badge>
                          <Badge tone="caramel">{b.process || 'Process -'}</Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {sessions.length > 0 && (
                  <Card variant="stone" className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">Eksperimen Terakhir</p>
                      <p className="font-serif text-lg font-bold">{sessions[0].recipe_name} — {sessions[0].bean_name}</p>
                      <p className="text-xs font-medium text-[#4A463F]">
                        {sessions[0].dose_g}g → {sessions[0].water_g}g (1:{sessions[0].ratio}) • {formatSeconds(sessions[0].duration_s)} • Rating {sessions[0].rating}/5 ★
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setActiveRoute('journal')}>Buka Journal</Button>
                  </Card>
                )}
              </div>
            )}

            {/* ROUTE: BEAN INVENTORY */}
            {activeRoute === 'beans' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h1 className="font-serif text-3xl font-bold">Bean Inventory</h1>
                    <p className="text-sm font-medium text-[#4A463F]">Kelola stok, profil roast, dan catatan rasa setiap biji kopi Anda.</p>
                  </div>
                  <Button variant="primary" icon={Plus} onClick={() => {
                    setEditingBean(null);
                    setBeanForm({ name: '', roaster: '', origin_country: '', region: '', variety: '', process: 'Washed', roast_level: 'medium-light', roast_date: '', bag_size_g: 250, remaining_g: 250, roaster_tasting_notes: '', user_tasting_notes: '', status: 'active' });
                    setBeanModalOpen(true);
                  }}>Tambah Biji</Button>
                </div>

                <Card className="p-4 space-y-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#4A463F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input type="text" value={beanSearch} onChange={(e) => setBeanSearch(e.target.value)} placeholder="Cari nama biji kopi atau roaster..." className="w-full pl-10 pr-4 py-2.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {['active', 'finished', 'all'].map((st) => (
                      <button key={st} onClick={() => setBeanStatusFilter(st)} className={'px-3 py-1 rounded-full text-xs font-bold border ' + (beanStatusFilter === st ? 'bg-[#122118] text-white border-[#122118]' : 'bg-[#F4EFE4] text-[#3D2B21] border-[#B5AB92]')}>
                        {st === 'active' ? 'Aktif' : st === 'finished' ? 'Habis' : 'Semua'}
                      </button>
                    ))}
                    <select value={beanRoastFilter} onChange={(e) => setBeanRoastFilter(e.target.value)} className="ml-auto px-3 py-1.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-xs font-bold">
                      <option value="all">Semua Roast</option>
                      {ROAST_LEVELS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                  </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredBeans.map((bean) => (
                    <Card key={bean.id} className="flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-[#3D2B21]">{bean.roaster}</p>
                            <h3 className="font-serif text-xl font-bold">{bean.name}</h3>
                          </div>
                          <Badge tone={bean.remaining_g <= 40 ? 'error' : 'sage'}>{bean.remaining_g}g sisa</Badge>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <Badge tone="neutral">{bean.origin_country || 'Origin -'}</Badge>
                          <Badge tone="caramel">{bean.process || 'Process -'}</Badge>
                          <Badge tone="neutral">{ROAST_LEVELS.find((r) => r.value === bean.roast_level)?.label}</Badge>
                        </div>
                        {bean.roaster_tasting_notes && (
                          <p className="text-xs bg-[#F4EFE4] p-2.5 rounded-[10px] border border-[#DCD3C0]">
                            <strong>Notes:</strong> {bean.roaster_tasting_notes}
                          </p>
                        )}
                      </div>
                      <div className="pt-3 border-t border-[#DCD3C0] flex items-center justify-between gap-2">
                        <Button variant="caramel" size="sm" icon={Flame} onClick={() => { setSelectedBeanId(bean.id); setActiveRoute('brew'); }}>Seduh</Button>
                        <div className="flex items-center gap-1">
                          <button onClick={() => { setEditingBean(bean); setBeanForm(bean); setBeanModalOpen(true); }} className="p-2 rounded-lg text-[#3D2B21] hover:bg-[#F4EFE4]"><Edit3 className="w-4 h-4" /></button>
                          <button onClick={() => setBeans((prev) => prev.filter((b) => b.id !== bean.id))} className="p-2 rounded-lg text-[#8F2D27] hover:bg-[#F9E1DF]"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* ROUTE: EQUIPMENT GEAR */}
            {activeRoute === 'gear' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h1 className="font-serif text-3xl font-bold">Equipment Inventory</h1>
                    <p className="text-sm font-medium text-[#4A463F]">Alat yang tersimpan digunakan sebagai konteks otomatis oleh Kalkulator & Brew Logic AI.</p>
                  </div>
                  <Button variant="primary" icon={Plus} onClick={() => {
                    setEditingGear(null);
                    setGearForm({ name: '', category: 'brewer', brand: '', model: '', compatible_methods: ['v60'], notes: '', is_favorite: false });
                    setGearModalOpen(true);
                  }}>Tambah Alat</Button>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                  {[{ value: 'all', label: 'Semua Alat' }, ...GEAR_CATEGORIES].map((cat) => (
                    <button key={cat.value} onClick={() => setGearCategoryFilter(cat.value)} className={'px-3.5 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap ' + (gearCategoryFilter === cat.value ? 'bg-[#122118] text-white border-[#122118]' : 'bg-white text-[#3D2B21] border-[#B5AB92]')}>
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredGear.map((item) => (
                    <Card key={item.id} className="flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <Badge tone="neutral" className="mb-1.5">{GEAR_CATEGORIES.find((c) => c.value === item.category)?.label}</Badge>
                            <h3 className="font-serif text-xl font-bold">{item.name}</h3>
                          </div>
                          <button onClick={() => setGear((prev) => prev.map((g) => g.id === item.id ? { ...g, is_favorite: !g.is_favorite } : g))} className={'p-2 rounded-full border ' + (item.is_favorite ? 'bg-[#F3E2C7] border-[#C69B62] text-[#122118]' : 'bg-[#F4EFE4] border-[#C8BFA8] text-[#4A463F]')}>
                            <Star className={'w-4 h-4 ' + (item.is_favorite ? 'fill-[#C69B62]' : '')} />
                          </button>
                        </div>
                        {item.notes && <p className="text-xs bg-[#F4EFE4] p-2.5 rounded-[10px] border border-[#DCD3C0]">{item.notes}</p>}
                      </div>
                      <div className="pt-2 border-t border-[#DCD3C0] flex justify-end gap-1">
                        <button onClick={() => { setEditingGear(item); setGearForm(item); setGearModalOpen(true); }} className="p-2 rounded-lg text-[#3D2B21] hover:bg-[#F4EFE4]"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={() => setGear((prev) => prev.filter((g) => g.id !== item.id))} className="p-2 rounded-lg text-[#8F2D27] hover:bg-[#F9E1DF]"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* ROUTE: BREWING CALCULATOR & GUIDED TIMER */}
            {activeRoute === 'brew' && (
              <div className="space-y-6">
                {timerSession ? (
                  <Card variant="forest" className="p-6 sm:p-8 space-y-6">
                    <div className="flex items-center justify-between border-b border-[#243B2E] pb-4">
                      <div>
                        <Badge tone="caramel" className="mb-1">{timerSession.recipe.method.toUpperCase()} • {timerSession.status === 'running' ? 'Sedang Menyeduh' : 'Dijeda'}</Badge>
                        <h2 className="font-serif text-2xl font-bold text-white">{timerSession.recipe.name}</h2>
                        <p className="text-xs text-[#C8D4C2]">{timerSession.recipe.bean_name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-[#C69B62] font-bold">Target Total</p>
                        <p className="text-lg font-bold text-white tabular-nums">{timerSession.recipe.dose_g}g → {timerSession.recipe.water_g}g</p>
                      </div>
                    </div>

                    <div className="text-center py-4 bg-[#0B150F] rounded-[18px] border border-[#243B2E]">
                      <p className="text-xs uppercase tracking-[0.2em] text-[#9EAE96] font-bold mb-1">Elapsed Extraction Time</p>
                      <p className="text-6xl sm:text-7xl font-bold text-white tabular-nums tracking-tight">{formatSeconds(elapsedSeconds)}</p>
                      <p className="text-xs text-[#C8D4C2] mt-2 tabular-nums">Target durasi: {formatSeconds(totalRecipeSec)} • Suhu {timerSession.recipe.temp_c}°C</p>
                    </div>

                    {currentStage && (
                      <div className="bg-[#1B3023] border-2 border-[#C69B62] rounded-[16px] p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#C69B62]">Tahap {currentStage.index + 1} dari {stageTimeline.length}</span>
                          <span className="text-sm font-bold bg-[#C69B62] text-[#122118] px-3 py-0.5 rounded-full tabular-nums">Target Air: {currentStage.target_water_g}g</span>
                        </div>
                        <h3 className="font-serif text-2xl font-bold text-white">{currentStage.name}</h3>
                        <p className="text-sm text-[#E8E0D0]">{currentStage.instruction}</p>
                        {nextStage && (
                          <div className="pt-2 mt-2 border-t border-white/15 flex items-center justify-between text-xs text-[#9EAE96]">
                            <span>Berikutnya: <strong>{nextStage.name}</strong></span>
                            <span className="tabular-nums">Mulai {formatSeconds(nextStage.startSec)} → {nextStage.target_water_g}g</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {timerSession.status === 'running' ? (
                        <Button variant="caramel" size="lg" icon={Pause} onClick={() => setTimerSession({ ...timerSession, status: 'paused', pausedAt: Date.now() })}>Pause</Button>
                      ) : (
                        <Button variant="caramel" size="lg" icon={Play} onClick={() => setTimerSession({ ...timerSession, status: 'running', pausedAt: null, totalPausedMs: timerSession.totalPausedMs + (Date.now() - timerSession.pausedAt) })}>Resume</Button>
                      )}
                      <Button variant="secondary" size="lg" icon={SkipForward} disabled={!nextStage} onClick={() => {
                        if (!nextStage) return;
                        const jump = Math.max(0, nextStage.startSec - elapsedSeconds);
                        setTimerSession({ ...timerSession, stageSkipOffsetSec: (timerSession.stageSkipOffsetSec || 0) + jump });
                      }} className="bg-white/10 text-white border-white/25 hover:bg-white/20">Skip Tahap</Button>
                      <Button variant="secondary" size="lg" icon={RotateCcw} onClick={() => setConfirmReset(true)} className="bg-white/10 text-white border-white/25 hover:bg-white/20">Reset</Button>
                      <Button variant="primary" size="lg" icon={Check} onClick={finishBrewTimer} className="bg-[#4E8063] hover:bg-[#3F6B52]">Selesai</Button>
                    </div>

                    {confirmReset && (
                      <div className="p-4 rounded-[12px] bg-[#A63A33]/25 border border-[#E07A73] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs font-semibold text-white">Batalkan sesi seduh ini? Progres waktu tidak akan disimpan.</p>
                        <div className="flex gap-2">
                          <Button variant="secondary" size="sm" onClick={() => setConfirmReset(false)}>Lanjut Seduh</Button>
                          <Button variant="danger" size="sm" onClick={() => setTimerSession(null)}>Ya, Reset</Button>
                        </div>
                      </div>
                    )}
                  </Card>
                ) : (
                  <>
                    <div>
                      <h1 className="font-serif text-3xl font-bold">Brewing Calculator & Setup</h1>
                      <p className="text-sm font-medium text-[#4A463F]">Hitung rasio presisi sesuai metode seduh dan langsung jalankan timer terpandu.</p>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {BREW_METHODS.map((m) => (
                        <button key={m.value} onClick={() => handleMethodChange(m.value)} className={'px-4 py-2.5 rounded-[12px] text-sm font-bold border whitespace-nowrap ' + (selectedMethod === m.value ? 'bg-[#122118] text-white border-[#122118] shadow-sm' : 'bg-white text-[#122118] border-[#C8BFA8]')}>
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-5">
                        <Card className="space-y-4">
                          <h2 className="font-serif text-xl font-bold border-b border-[#DCD3C0] pb-2">1. Biji Kopi & Peralatan</h2>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-xs font-bold uppercase text-[#3D2B21]">Pilih Biji Kopi</label>
                              <select value={selectedBeanId} onChange={(e) => setSelectedBeanId(e.target.value)} className="w-full mt-1 px-3 py-2.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium">
                                <option value="">-- Seduh Bebas (Tanpa Stok) --</option>
                                {activeBeans.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.remaining_g}g)</option>)}
                              </select>
                            </div>
                            <div>
                              <label className="text-xs font-bold uppercase text-[#3D2B21]">Nama Resep</label>
                              <input type="text" value={recipeName} onChange={(e) => setRecipeName(e.target.value)} className="w-full mt-1 px-3 py-2.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium" />
                            </div>
                          </div>
                        </Card>

                        <Card className="space-y-5">
                          <div className="flex items-center justify-between border-b border-[#DCD3C0] pb-2">
                            <h2 className="font-serif text-xl font-bold">2. Parameter & Rasio ({BREW_METHODS.find((m) => m.value === selectedMethod)?.short})</h2>
                            <Badge tone="caramel">1 : {ratio}</Badge>
                          </div>

                          {selectedMethod === 'cold_brew' && (
                            <div className="p-3.5 rounded-[12px] bg-[#F4EFE4] border border-[#B5AB92] space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold uppercase text-[#3D2B21]">Mode Cold Brew:</span>
                                <div className="flex gap-2">
                                  <button type="button" onClick={() => { setColdBrewMode('ready_to_drink'); handleRatioChange(12); }} className={'px-3 py-1 rounded-lg text-xs font-bold border ' + (coldBrewMode === 'ready_to_drink' ? 'bg-[#122118] text-white border-[#122118]' : 'bg-white border-[#B5AB92]')}>Ready-to-Drink (1:12)</button>
                                  <button type="button" onClick={() => { setColdBrewMode('concentrate'); handleRatioChange(6); }} className={'px-3 py-1 rounded-lg text-xs font-bold border ' + (coldBrewMode === 'concentrate' ? 'bg-[#122118] text-white border-[#122118]' : 'bg-white border-[#B5AB92]')}>Concentrate (1:6)</button>
                                </div>
                              </div>
                              {coldBrewMode === 'concentrate' && (
                                <div className="pt-2 border-t border-[#C8BFA8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                                  <span>Air pengencer saat saji (+ml):</span>
                                  <div className="flex items-center gap-2">
                                    <input type="number" value={dilutionWaterG} onChange={(e) => setDilutionWaterG(Number(e.target.value))} className="w-24 px-2.5 py-1 rounded bg-white border border-[#B5AB92] font-bold text-right tabular-nums" />
                                    <span className="font-bold text-[#122118]">Total Saji: {Math.round(waterG * 0.8 + dilutionWaterG)} ml</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <NumberStepper label={selectedMethod === 'espresso' ? 'Dry Coffee Dose' : 'Coffee Dose'} value={doseG} onChange={handleDoseChange} unit="g" step={0.5} min={1} max={500} />
                            <NumberStepper label="Target Ratio (1:X)" value={ratio} onChange={handleRatioChange} unit="x" step={0.5} min={1} max={30} />
                            <NumberStepper label={selectedMethod === 'espresso' ? 'Beverage Yield' : 'Total Water'} value={waterG} onChange={handleWaterChange} unit="g" step={5} min={10} max={5000} />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            <NumberStepper label="Water Temperature" value={tempC} onChange={setTempC} unit="°C" step={1} min={4} max={100} />
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">Ukuran Gilingan</label>
                              <input type="text" value={grindNote} onChange={(e) => setGrindNote(e.target.value)} className="w-full h-[50px] px-3.5 rounded-[12px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium" />
                            </div>
                          </div>
                        </Card>

                        <Card className="space-y-4">
                          <h2 className="font-serif text-xl font-bold border-b border-[#DCD3C0] pb-2">3. Jadwal Tahapan Seduh ({stages.length} Tahap)</h2>
                          <div className="space-y-2.5">
                            {stages.map((st, idx) => (
                              <div key={st.id} className="p-3.5 rounded-[12px] bg-[#F4EFE4] border border-[#C8BFA8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="w-5 h-5 rounded-full bg-[#122118] text-white text-xs font-bold flex items-center justify-center">{idx + 1}</span>
                                    <input
                                      type="text"
                                      value={st.name}
                                      onChange={(e) => setStages((prev) => prev.map((x) => x.id === st.id ? { ...x, name: e.target.value } : x))}
                                      className="font-bold text-sm bg-transparent border-b border-transparent focus:border-[#122118] focus:outline-none"
                                    />
                                  </div>
                                  <p className="text-xs text-[#4A463F] mt-1 pl-7">{st.instruction}</p>
                                </div>
                                <div className="flex items-center gap-2 pl-7 sm:pl-0">
                                  <div className="text-right">
                                    <span className="text-[10px] font-bold uppercase text-[#4A463F] block">Target (g)</span>
                                    <input type="number" value={st.target_water_g} onChange={(e) => setStages((prev) => prev.map((x) => x.id === st.id ? { ...x, target_water_g: Number(e.target.value) } : x))} className="w-16 px-2 py-1 rounded bg-white border border-[#B5AB92] text-xs font-bold text-right tabular-nums" />
                                  </div>
                                  <div className="text-right">
                                    <span className="text-[10px] font-bold uppercase text-[#4A463F] block">Durasi (s)</span>
                                    <input type="number" value={st.duration_s} onChange={(e) => setStages((prev) => prev.map((x) => x.id === st.id ? { ...x, duration_s: Number(e.target.value) } : x))} className="w-16 px-2 py-1 rounded bg-white border border-[#B5AB92] text-xs font-bold text-right tabular-nums" />
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </Card>
                      </div>

                      <div className="space-y-4">
                        <Card variant="forest" className="space-y-5 sticky top-20">
                          <div>
                            <Badge tone="caramel" className="mb-2">Ready to Brew</Badge>
                            <h3 className="font-serif text-2xl font-bold text-white">{recipeName}</h3>
                          </div>
                          <div className="grid grid-cols-2 gap-3 bg-[#0B150F] p-4 rounded-[14px] border border-[#243B2E]">
                            <div>
                              <p className="text-[11px] uppercase text-[#9EAE96]">Dose</p>
                              <p className="text-2xl font-bold text-white tabular-nums">{doseG}g</p>
                            </div>
                            <div>
                              <p className="text-[11px] uppercase text-[#C69B62]">{selectedMethod === 'espresso' ? 'Yield' : 'Water'}</p>
                              <p className="text-2xl font-bold text-white tabular-nums">{waterG}g</p>
                            </div>
                          </div>
                          <div className="space-y-2.5 pt-2">
                            <Button variant="caramel" size="lg" icon={Play} onClick={startBrewTimer} className="w-full">Mulai Guided Timer</Button>
                            <Button variant="secondary" size="md" icon={Bookmark} onClick={() => {
                              setRecipes((prev) => [{ id: 'rec-' + Date.now(), bean_id: selectedBeanId || null, name: recipeName, method: selectedMethod, provenance: 'user-created', dose_g: doseG, water_g: waterG, ratio, temp_c: tempC, grind: grindNote, stages }, ...prev]);
                              showToast('Resep disimpan!');
                            }} className="w-full bg-white/10 text-white border-white/25 hover:bg-white/20">Simpan Resep</Button>
                          </div>
                        </Card>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* ROUTE: TASTING JOURNAL & COMPARISON */}
            {activeRoute === 'journal' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h1 className="font-serif text-3xl font-bold">Tasting Journal & Comparison</h1>
                    <p className="text-sm font-medium text-[#4A463F]">Bandingkan eksperimen untuk menemukan variabel seduhan terbaik.</p>
                  </div>
                  <select value={journalFilterBean} onChange={(e) => setJournalFilterBean(e.target.value)} className="px-3.5 py-2.5 rounded-[12px] bg-white border border-[#B5AB92] text-xs font-bold">
                    <option value="all">Semua Biji Kopi</option>
                    {beans.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </div>

                {sessions.length >= 2 && (
                  <Card className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#DCD3C0] pb-2">
                      <h2 className="font-serif text-xl font-bold flex items-center gap-2"><GitCompare className="w-5 h-5 text-[#3D2B21]" /> Perbandingan Eksperimen</h2>
                      <span className="text-xs font-medium text-[#4A463F]">Pilih 2 kartu di bawah untuk membandingkan</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {compareIds.map((cid) => {
                        const s = sessions.find((x) => x.id === cid);
                        if (!s) return null;
                        return (
                          <div key={s.id} className="p-4 rounded-[14px] bg-[#F4EFE4] border border-[#B5AB92] space-y-2.5">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-xs font-bold text-[#3D2B21]">{s.date} • {s.method.toUpperCase()}</p>
                                <h3 className="font-serif text-lg font-bold">{s.recipe_name}</h3>
                              </div>
                              <Badge tone="caramel">{s.rating}/5 ★</Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs bg-white p-2.5 rounded-[10px] border border-[#C8BFA8]">
                              <div><span className="text-[#4A463F] block">Rasio</span><strong>{s.dose_g}g : {s.water_g}g</strong></div>
                              <div><span className="text-[#4A463F] block">Suhu</span><strong>{s.temp_c}°C</strong></div>
                              <div><span className="text-[#4A463F] block">Waktu</span><strong>{formatSeconds(s.duration_s)}</strong></div>
                            </div>
                            <p className="text-xs"><strong>Gilingan:</strong> {s.grind}</p>
                            {s.what_worked && <p className="text-xs text-[#1F5436]"><strong>✓ Berhasil:</strong> {s.what_worked}</p>}
                            {s.what_did_not_work && <p className="text-xs text-[#8F2D27]"><strong>! Kurang:</strong> {s.what_did_not_work}</p>}
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                )}

                <div className="space-y-3.5">
                  {filteredSessions.map((s) => {
                    const isCompared = compareIds.includes(s.id);
                    return (
                      <Card key={s.id} className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge tone="forest">{s.method.toUpperCase()}</Badge>
                              <span className="text-xs font-bold text-[#3D2B21]">{s.bean_name}</span>
                              <span className="text-xs text-[#4A463F]">• {s.date}</span>
                            </div>
                            <h3 className="font-serif text-xl font-bold">{s.recipe_name}</h3>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge tone="caramel">{s.rating}/5 ★</Badge>
                            <button onClick={() => toggleCompareSelection(s.id)} className={'px-2.5 py-1 rounded-lg text-xs font-bold border ' + (isCompared ? 'bg-[#122118] text-white border-[#122118]' : 'bg-[#F4EFE4] text-[#3D2B21] border-[#B5AB92]')}>
                              {isCompared ? 'Sedang Dibandingkan' : 'Bandingkan'}
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#3D2B21] bg-[#F4EFE4] px-3.5 py-2 rounded-[10px] border border-[#DCD3C0]">
                          <span>Dose: {s.dose_g}g</span>
                          <span>• Water: {s.water_g}g (1:{s.ratio})</span>
                          <span>• Suhu: {s.temp_c}°C</span>
                          <span>• Durasi: {formatSeconds(s.duration_s)}</span>
                        </div>

                        <div className="pt-2 border-t border-[#DCD3C0] flex flex-wrap gap-2">
                          <Button variant="secondary" size="sm" icon={Edit3} onClick={() => setTastingModalSession(s)}>Edit Catatan Rasa</Button>
                          <Button variant="primary" size="sm" icon={Copy} onClick={() => {
                            handleMethodChange(s.method);
                            setDoseG(s.dose_g);
                            setRatio(s.ratio);
                            setWaterG(s.water_g);
                            setTempC(s.temp_c);
                            setGrindNote(s.grind);
                            setRecipeName(s.recipe_name + ' (Variasi)');
                            setActiveRoute('brew');
                            showToast('Resep diduplikasi ke kalkulator!');
                          }}>Duplicate & Tweak Resep</Button>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ROUTE: BREW LOGIC AI ASSISTANT (OPENROUTER) */}
            {activeRoute === 'ai' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge tone="caramel">OpenRouter Free AI (openrouter/free) + Live Web Research</Badge>
                  </div>
                  <h1 className="font-serif text-3xl font-bold">Brew Logic — AI Coffee Assistant</h1>
                  <p className="text-sm font-medium text-[#4A463F]">Tempel API Key OpenRouter (sk-or-v1-...) untuk meracik resep otomatis tanpa kena limit high-demand.</p>
                </div>

                {/* Inline OpenRouter API Key Activation Box */}
                <Card className="p-4 bg-[#FFFBEB] border-2 border-[#C69B62] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">OpenRouter API Key</span>
                    <Badge tone={activeApiKey ? 'success' : 'caramel'}>{activeApiKey ? 'Aktif' : 'Belum Diisi'}</Badge>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Tempel API Key OpenRouter (sk-or-v1-...)"
                      className="flex-1 px-3 py-2 rounded-[10px] bg-white border border-[#B5AB92] text-sm font-mono"
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      icon={Check}
                      onClick={() => {
                        try {
                          localStorage.setItem('brewlogic_openrouter_key', apiKey.trim());
                          showToast('OpenRouter API Key tersimpan!');
                        } catch {}
                      }}
                    >
                      Simpan
                    </Button>
                  </div>
                </Card>

                <Card>
                  <form onSubmit={handleAskBrewLogicAI} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold uppercase text-[#3D2B21]">Biji Kopi Konteks</label>
                        <select value={aiBeanId} onChange={(e) => setAiBeanId(e.target.value)} className="w-full mt-1 px-3 py-2.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium">
                          <option value="">-- Tanpa Biji Spesifik --</option>
                          {beans.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.roaster})</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase text-[#3D2B21]">Target Metode Seduh</label>
                        <select value={aiMethod} onChange={(e) => setAiMethod(e.target.value)} className="w-full mt-1 px-3 py-2.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium">
                          {BREW_METHODS.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase text-[#3D2B21]">Pertanyaan atau Target Profil Rasa</label>
                      <textarea rows={3} value={aiQuestion} onChange={(e) => setAiQuestion(e.target.value)} className="w-full mt-1 px-3.5 py-2.5 rounded-[12px] bg-[#F4EFE4] border border-[#B5AB92] text-sm" />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <label className="flex items-center gap-2 text-xs font-bold text-[#122118] cursor-pointer">
                        <input type="checkbox" checked={useWebResearch} onChange={(e) => setUseWebResearch(e.target.checked)} className="w-4 h-4 accent-[#122118]" />
                        <Globe className="w-4 h-4 text-[#3D2B21]" />
                        Aktifkan Live Web Research & Sitasi Sumber
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <Button type="button" variant="secondary" icon={Copy} onClick={handleCopyPromptForGemini}>
                          Copy Konteks ke Chat
                        </Button>
                        <Button type="submit" variant="caramel" icon={Sparkles} disabled={aiLoading}>
                          {aiLoading ? 'Meracik...' : 'Generate Resep AI'}
                        </Button>
                      </div>
                    </div>
                  </form>
                </Card>

                {aiError && (
                  <Card className="bg-[#F9E1DF] border-[#D47A73] text-[#8F2D27] space-y-3">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-sm">Info Koneksi OpenRouter</p>
                        <p className="text-xs mt-0.5">{aiError}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="primary" size="sm" icon={Copy} onClick={handleCopyPromptForGemini}>Copy Konteks untuk Chat AI</Button>
                      <Button variant="secondary" size="sm" onClick={() => setActiveRoute('brew')}>Kalkulator Manual</Button>
                    </div>
                  </Card>
                )}

                {aiResult && (
                  <Card variant="forest" className="space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#243B2E] pb-4">
                      <div>
                        <Badge tone="caramel" className="mb-1.5">AI Structured Recipe</Badge>
                        <h2 className="font-serif text-2xl font-bold text-white">{aiResult.recipe?.name || 'Rekomendasi Seduhan'}</h2>
                        <p className="text-xs text-[#D6DFD1] mt-1">{aiResult.summary}</p>
                      </div>
                      <Button
                        variant="caramel"
                        size="sm"
                        icon={Play}
                        onClick={() => {
                          if (!aiResult.recipe) return;
                          handleMethodChange(aiResult.method || aiMethod);
                          setRecipeName(aiResult.recipe.name || 'Resep AI');
                          setDoseG(aiResult.recipe.coffee_dose_g || 15);
                          setRatio(aiResult.recipe.ratio || 15);
                          setWaterG(aiResult.recipe.water_g || 225);
                          setTempC(aiResult.recipe.temperature_c || 93);
                          setGrindNote(aiResult.recipe.grind_guidance || 'Medium-fine');
                          if (aiResult.recipe.stages?.length) {
                            setStages(aiResult.recipe.stages.map((st, idx) => ({ ...st, id: 'ai-' + idx })));
                          }
                          setActiveRoute('brew');
                          showToast('Resep AI dimuat ke kalkulator!');
                        }}
                      >
                        Muat ke Kalkulator & Timer
                      </Button>
                    </div>

                    {aiResult.recipe && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0B150F] p-4 rounded-[14px] border border-[#243B2E]">
                        <div><span className="text-[11px] text-[#9EAE96] block">Coffee Dose</span><strong className="text-xl text-white tabular-nums">{aiResult.recipe.coffee_dose_g}g</strong></div>
                        <div><span className="text-[11px] text-[#C69B62] block">Water / Yield</span><strong className="text-xl text-white tabular-nums">{aiResult.recipe.water_g}g</strong></div>
                        <div><span className="text-[11px] text-[#9EAE96] block">Ratio</span><strong className="text-xl text-white tabular-nums">1:{aiResult.recipe.ratio}</strong></div>
                        <div><span className="text-[11px] text-[#9EAE96] block">Temp</span><strong className="text-xl text-white tabular-nums">{aiResult.recipe.temperature_c}°C</strong></div>
                      </div>
                    )}

                    {aiResult.sources?.length > 0 && (
                      <div className="pt-3 border-t border-[#243B2E] space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#9EAE96]">Sumber Web Terverifikasi</p>
                        <div className="flex flex-wrap gap-2">
                          {aiResult.sources.map((src, i) => (
                            <a key={i} href={src.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B150F] border border-[#243B2E] text-xs text-[#C69B62] hover:border-[#C69B62]">
                              <span>{src.title}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </Card>
                )}
              </div>
            )}

            {/* ROUTE: SETTINGS & API KEY */}
            {activeRoute === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h1 className="font-serif text-3xl font-bold">Settings, API Key & Export</h1>
                  <p className="text-sm font-medium text-[#4A463F]">Aktifkan kunci OpenRouter gratis, salin logo SVG, atau unduh backup data.</p>
                </div>

                <Card className="space-y-4 border-2 border-[#C69B62]">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-serif text-xl font-bold">Aktivasi OpenRouter API Key</h2>
                      <p className="text-xs text-[#4A463F] mt-0.5">Menggunakan router model gratis openrouter/free (anti high demand) & tersimpan aman di browser Anda.</p>
                    </div>
                    <Badge tone={activeApiKey ? 'success' : 'caramel'}>{activeApiKey ? 'Key Aktif' : 'Belum Diisi'}</Badge>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Tempel API Key OpenRouter (sk-or-v1-...)"
                      className="flex-1 px-3.5 py-2.5 rounded-[12px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-mono"
                    />
                    <Button
                      variant="primary"
                      icon={Check}
                      onClick={() => {
                        try {
                          localStorage.setItem('brewlogic_openrouter_key', apiKey.trim());
                          showToast('OpenRouter API Key berhasil disimpan!');
                        } catch {}
                      }}
                    >
                      Simpan Key
                    </Button>
                  </div>
                </Card>

                <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <BrandLogo size={56} />
                    <div>
                      <h2 className="font-serif text-xl font-bold">Official Brand Logo (SVG)</h2>
                      <p className="text-xs font-medium text-[#4A463F]">Salin markup vektor untuk favicon atau ikon PWA.</p>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" icon={Copy} onClick={() => { navigator.clipboard.writeText(BRAND_LOGO_SVG_STRING); showToast('Kode SVG logo disalin!'); }}>Copy SVG</Button>
                </Card>

                <Card className="space-y-3">
                  <h2 className="font-serif text-xl font-bold">Backup & Data</h2>
                  <div className="flex flex-wrap gap-2.5">
                    <Button variant="secondary" icon={Download} onClick={() => {
                      const blob = new Blob([JSON.stringify({ beans, gear, recipes, sessions }, null, 2)], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'brew-logic-backup.json';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}>Export JSON Backup</Button>
                    <Button variant="secondary" icon={RefreshCw} onClick={() => {
                      setBeans(SEED_BEANS);
                      setGear(SEED_GEAR);
                      setRecipes(SEED_RECIPES);
                      setSessions(SEED_SESSIONS);
                      setConfirmClearData(false);
                      showToast('Data contoh dipulihkan.');
                    }}>Muat Ulang Data Contoh</Button>
                    <Button variant="danger" icon={Trash2} onClick={() => setConfirmClearData(true)}>
                      Hapus Semua Data
                    </Button>
                  </div>
                  {confirmClearData && (
                    <div className="p-3.5 rounded-[12px] bg-[#F9E1DF] border border-[#D47A73] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs font-bold text-[#8F2D27]">Yakin hapus semua biji, alat, resep & jurnal contoh?</p>
                      <div className="flex gap-2">
                        <Button variant="secondary" size="sm" onClick={() => setConfirmClearData(false)}>Batal</Button>
                        <Button variant="danger" size="sm" onClick={() => {
                          setBeans([]);
                          setGear([]);
                          setRecipes([]);
                          setSessions([]);
                          setConfirmClearData(false);
                          showToast('Semua data berhasil dikosongkan!');
                        }}>Ya, Hapus Semua</Button>
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav aria-label="Navigasi Mobile" className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-[#C8BFA8] px-2 py-2 flex items-center justify-around z-30 shadow-[0_-4px_16px_rgba(18,33,24,0.08)]">
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'beans', label: 'Beans', icon: Package },
          { id: 'brew', label: 'Brew', icon: Coffee, center: true },
          { id: 'journal', label: 'Journal', icon: BookOpen },
          { id: 'ai', label: 'Brew Logic', icon: Sparkles }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;
          if (item.center) {
            return (
              <button key={item.id} onClick={() => setActiveRoute(item.id)} className="flex flex-col items-center -mt-5">
                <div className="w-13 h-13 p-3.5 rounded-full bg-[#122118] text-[#C69B62] shadow-lg border-4 border-[#E8E0D0] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold text-[#122118] mt-1">{item.label}</span>
              </button>
            );
          }
          return (
            <button key={item.id} onClick={() => setActiveRoute(item.id)} className={'flex flex-col items-center py-1 px-2.5 rounded-lg ' + (isActive ? 'text-[#122118] font-bold' : 'text-[#4A463F] font-medium')}>
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[11px]">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
