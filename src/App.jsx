```react
import React, { useState, useEffect, useMemo } from 'react';
import {
  Coffee,
  Home,
  Package,
  BookOpen,
  Sparkles,
  Settings,
  Plus,
  Search,
  Edit3,
  Trash2,
  Star,
  Flame,
  Scale,
  X,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  Wrench,
  Timer,
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Check,
  Bookmark,
  Sliders,
  Globe,
  Copy,
  Download,
  ExternalLink,
  GitCompare,
  Wifi,
  WifiOff,
} from 'lucide-react';

/**
 * ============================================================================
 * BREW LOGIC — COMPLETE MVP APPLICATION (PHASES 1 – 5 + BRAND LOGO)
 * ============================================================================
 * - High-Contrast Palette:
 *   Canvas Background: #E8E0D0 (Warm Stone)
 *   Card Surface:      #FFFFFF (Crisp Paper)
 *   Primary Ink:       #122118 (Deep Forest)
 *   Secondary Ink:     #4A463F (Warm Charcoal)
 *   Border:            #C8BFA8 (Defined Stone Border)
 *   Caramel Accent:    #C69B62
 * - Phase 1: Brand Logo SVG, App Shell, V60 Splash, Contextual Home, Beans & Gear CRUD
 * - Phase 2: Multi-Method Calculator & Timestamp-Based Guided Extraction Timer
 * - Phase 3: Tasting Journal, Recipe Duplication & Side-by-Side Brew Comparison
 * - Phase 4: Context-Aware AI Coffee Assistant + Live Google Search Grounding
 * - Phase 5: JSON/CSV Data Export, Offline Status Indicator & SVG Logo Kit
 */

// ----------------------------------------------------------------------------
// 1. BRAND LOGO SVG COMPONENT & EXPORTABLE MARKUP
// ----------------------------------------------------------------------------
const BRAND_LOGO_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#122118"/>
  <path d="M16 18H48L37.5 38H26.5L16 18Z" stroke="#C69B62" stroke-width="3" stroke-linejoin="round"/>
  <path d="M23 24H41" stroke="#F6F2E9" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
  <path d="M26 30H38" stroke="#F6F2E9" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  <rect x="22" y="38" width="20" height="3.5" rx="1.75" fill="#C69B62"/>
  <path d="M32 45C32 45 27 50.2 27 53C27 55.76 29.24 58 32 58C34.76 58 37 55.76 37 53C37 50.2 32 45 32 45Z" fill="#C69B62"/>
</svg>`;

function BrewLogicLogo({ size = 38, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Brew Logic Logo"
    >
      <rect width="64" height="64" rx="16" fill="#122118" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#C69B62" strokeOpacity="0.45" strokeWidth="1.5" />
      {/* V60 Geometric Cone */}
      <path
        d="M16 18H48L37.5 38H26.5L16 18Z"
        stroke="#C69B62"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Extraction Flow Lines */}
      <path d="M23 24H41" stroke="#F6F2E9" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.55" />
      <path d="M26 30H38" stroke="#F6F2E9" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />
      {/* Dripper Base */}
      <rect x="22" y="38" width="20" height="3.5" rx="1.75" fill="#C69B62" />
      {/* Golden Extraction Droplet */}
      <path
        d="M32 45C32 45 27 50.2 27 53C27 55.76 29.24 58 32 58C34.76 58 37 55.76 37 53C37 50.2 32 45 32 45Z"
        fill="#C69B62"
      />
    </svg>
  );
}

// ----------------------------------------------------------------------------
// 2. CONSTANTS, SEED DATA & METHOD PRESETS
// ----------------------------------------------------------------------------
const ROAST_LEVELS = [
  { value: 'light', label: 'Light' },
  { value: 'medium-light', label: 'Medium-Light' },
  { value: 'medium', label: 'Medium' },
  { value: 'medium-dark', label: 'Medium-Dark' },
  { value: 'dark', label: 'Dark' },
];

const EQUIPMENT_CATEGORIES = [
  { value: 'brewer', label: 'Brewer (Dripper / Machine)' },
  { value: 'grinder', label: 'Grinder' },
  { value: 'kettle', label: 'Kettle' },
  { value: 'scale', label: 'Scale & Timer' },
  { value: 'filter', label: 'Filter Paper / Mesh' },
  { value: 'server', label: 'Server & Carafe' },
  { value: 'water', label: 'Water & Mineral' },
];

const BREW_METHODS = [
  { value: 'v60', label: 'V60 / Pour-Over' },
  { value: 'espresso', label: 'Espresso' },
  { value: 'cold_brew', label: 'Cold Brew' },
  { value: 'french_press', label: 'French Press' },
  { value: 'aeropress', label: 'AeroPress' },
];

const SENSORY_QUICK_TAGS = [
  'Balanced',
  'Sweet',
  'Floral',
  'Fruity',
  'Clean',
  'Chocolatey',
  'Nutty',
  'Heavy Body',
  'Sour',
  'Bitter',
  'Thin / Watery',
  'Astringent / Drying',
];

const DEFAULT_RECIPES_BY_METHOD = {
  v60: {
    method: 'v60',
    name: 'V60 Clarity 4-Pour',
    dose_g: 15,
    ratio: 15,
    water_g: 225,
    temperature_c: 93,
    grind_note: 'Medium-fine (seperti garam meja halus)',
    target_time_seconds: 165,
    stages: [
      {
        id: 's1',
        name: 'Bloom',
        duration_s: 45,
        target_water_g: 45,
        instruction: 'Tuang memutar hingga seluruh bubuk basah merata, swirl lembut.',
      },
      {
        id: 's2',
        name: 'Pour 2 (Sweetness)',
        duration_s: 30,
        target_water_g: 120,
        instruction: 'Tuang perlahan di tengah lalu memutar keluar.',
      },
      {
        id: 's3',
        name: 'Pour 3 (Body)',
        duration_s: 30,
        target_water_g: 180,
        instruction: 'Jaga ketinggian air tetap stabil.',
      },
      {
        id: 's4',
        name: 'Final Pour & Drawdown',
        duration_s: 60,
        target_water_g: 225,
        instruction: 'Tuang sisa air hingga target, tunggu hingga tiris.',
      },
    ],
  },
  espresso: {
    method: 'espresso',
    name: 'Modern Balanced Double Shot',
    dose_g: 18,
    ratio: 2,
    water_g: 36,
    temperature_c: 93,
    grind_note: 'Fine (Espresso range)',
    target_time_seconds: 28,
    stages: [
      {
        id: 'e1',
        name: 'Pre-Infusion',
        duration_s: 6,
        target_water_g: 4,
        instruction: 'Tekanan rendah untuk membasahi puck secara merata.',
      },
      {
        id: 'e2',
        name: 'Full Extraction',
        duration_s: 22,
        target_water_g: 36,
        instruction: 'Aliran stabil hingga mencapai target beverage yield.',
      },
    ],
  },
  cold_brew: {
    method: 'cold_brew',
    name: 'Smooth Overnight Cold Brew',
    dose_g: 60,
    ratio: 12,
    water_g: 720,
    temperature_c: 22,
    grind_note: 'Coarse (seperti garam laut kasar)',
    target_time_seconds: 43200,
    cold_brew_mode: 'ready_to_drink',
    dilution_ratio_water: 1,
    stages: [
      {
        id: 'cb1',
        name: 'Wet & Stir',
        duration_s: 120,
        target_water_g: 720,
        instruction: 'Campur bubuk kopi dengan air dingin/suhu ruang, aduk perlahan.',
      },
      {
        id: 'cb2',
        name: 'Steep in Fridge',
        duration_s: 43080,
        target_water_g: 720,
        instruction: 'Tutup rapat wadah dan simpan di kulkas selama 12–16 jam.',
      },
    ],
  },
  french_press: {
    method: 'french_press',
    name: 'Clean Full-Immersion Press',
    dose_g: 20,
    ratio: 15,
    water_g: 300,
    temperature_c: 94,
    grind_note: 'Medium-coarse',
    target_time_seconds: 240,
    stages: [
      {
        id: 'fp1',
        name: 'Pour All Water',
        duration_s: 30,
        target_water_g: 300,
        instruction: 'Tuang seluruh air panas merata ke atas bubuk kopi.',
      },
      {
        id: 'fp2',
        name: 'Steep & Break Crust',
        duration_s: 210,
        target_water_g: 300,
        instruction: 'Diamkan hingga menit ke-4, aduk crust lalu tekan plunger perlahan.',
      },
    ],
  },
  aeropress: {
    method: 'aeropress',
    name: 'Standard Daily AeroPress',
    dose_g: 15,
    ratio: 14,
    water_g: 210,
    temperature_c: 90,
    grind_note: 'Medium-fine',
    target_time_seconds: 120,
    stages: [
      {
        id: 'ap1',
        name: 'Pour & Stir',
        duration_s: 30,
        target_water_g: 210,
        instruction: 'Tuang air hingga 210g, aduk 3 kali, pasang plunger.',
      },
      {
        id: 'ap2',
        name: 'Steep & Plunge',
        duration_s: 90,
        target_water_g: 210,
        instruction: 'Tunggu hingga 01:30 lalu tekan perlahan selama 30 detik.',
      },
    ],
  },
};

const SEED_BEANS = [
  {
    id: 'bean-1',
    name: 'Ethiopia Yirgacheffe Worka',
    roaster: 'Fuglen Roasters',
    origin_country: 'Ethiopia',
    region: 'Gedeb, Yirgacheffe',
    variety: 'Heirloom',
    process: 'Washed',
    roast_level: 'light',
    roast_date: '2026-11-28',
    bag_size_g: 250,
    remaining_g: 165,
    roaster_tasting_notes: ['Jasmine', 'Bergamot', 'White Peach'],
    user_tasting_notes: 'Sangat floral di suhu 92°C, hindari gilingan terlalu halus.',
    status: 'active',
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
    roaster_tasting_notes: ['Red Apple', 'Brown Sugar', 'Cacao Nib'],
    user_tasting_notes: 'Manis tebal, cocok rasio 1:15 dengan 3 kali tuangan.',
    status: 'active',
  },
];

const SEED_EQUIPMENT = [
  {
    id: 'eq-1',
    name: 'Hario V60 Ceramic 02',
    category: 'brewer',
    brand: 'Hario',
    model: 'VDC-02W',
    compatible_methods: ['v60'],
    notes: 'Gunakan kertas filter Hario Japan 02 unbleached.',
    is_favorite: true,
    status: 'active',
  },
  {
    id: 'eq-2',
    name: '1Zpresso ZP6 Special',
    category: 'grinder',
    brand: '1Zpresso',
    model: 'ZP6',
    compatible_methods: ['v60', 'aeropress', 'french_press', 'cold_brew'],
    notes: 'Burr 48mm heptagonal; setting V60 biasa di angka 4.2 - 4.8.',
    is_favorite: true,
    status: 'active',
  },
  {
    id: 'eq-3',
    name: 'Timemore Black Mirror Basic+',
    category: 'scale',
    brand: 'Timemore',
    model: 'Basic Plus',
    compatible_methods: ['v60', 'espresso', 'cold_brew', 'french_press', 'aeropress'],
    notes: 'Akurasi 0.1g dengan auto-timer.',
    is_favorite: true,
    status: 'active',
  },
];

const SEED_SESSIONS = [
  {
    id: 'sess-seed-1',
    actual_duration_s: 162,
    finished_at: '2026-12-09T08:15:00.000Z',
    recipe: {
      id: 'rec-seed-1',
      bean_id: 'bean-1',
      bean_name: 'Ethiopia Yirgacheffe Worka',
      name: 'V60 Clarity 4-Pour (Fine Test)',
      method: 'v60',
      provenance: 'app-calculated',
      dose_g: 15,
      ratio: 15,
      water_g: 225,
      temperature_c: 94,
      grind_note: '1Zpresso ZP6 klik 4.0',
      stages: DEFAULT_RECIPES_BY_METHOD.v60.stages,
    },
    tasting_note: {
      overall_rating: 3,
      acidity_score: 6,
      sweetness_score: 6,
      bitterness_score: 7,
      body_score: 6,
      clarity_score: 6,
      balance_score: 5,
      tags: ['Floral', 'Astringent / Drying'],
      what_worked: 'Aroma melati langsung keluar saat bloom.',
      what_did_not_work: 'Aftertaste agak kering/sepat di akhir tegukan.',
      next_experiment: 'Naikkan ukuran gilingan ke klik 4.5 dan turunkan suhu ke 92°C.',
    },
  },
  {
    id: 'sess-seed-2',
    actual_duration_s: 150,
    finished_at: '2026-12-10T08:30:00.000Z',
    recipe: {
      id: 'rec-seed-2',
      bean_id: 'bean-1',
      bean_name: 'Ethiopia Yirgacheffe Worka',
      name: 'V60 Clarity 4-Pour (Coarser 4.5)',
      method: 'v60',
      provenance: 'user-created',
      dose_g: 15,
      ratio: 15,
      water_g: 225,
      temperature_c: 92,
      grind_note: '1Zpresso ZP6 klik 4.5',
      stages: DEFAULT_RECIPES_BY_METHOD.v60.stages,
    },
    tasting_note: {
      overall_rating: 5,
      acidity_score: 8,
      sweetness_score: 9,
      bitterness_score: 2,
      body_score: 6,
      clarity_score: 9,
      balance_score: 9,
      tags: ['Floral', 'Sweet', 'Clean', 'Balanced'],
      what_worked: 'Rasa sepat hilang total, manis white peach dan bergamot sangat bersih.',
      what_did_not_work: 'Hampir tidak ada kekurangan untuk profil light roast.',
      next_experiment: 'Coba rasio 1:16 dengan resep yang sama untuk eksplorasi teh-like clarity.',
    },
  },
];

// ----------------------------------------------------------------------------
// 3. CORE UI PRIMITIVES & HELPERS
// ----------------------------------------------------------------------------
function Card({ children, className = '', variant = 'paper', onClick }) {
  const variants = {
    paper: 'bg-[#FFFFFF] border border-[#C8BFA8] text-[#122118] shadow-[0_2px_10px_rgba(18,33,24,0.06)]',
    forest: 'bg-[#122118] border border-[#243B2E] text-[#FFFFFF] shadow-[0_6px_22px_rgba(16,32,24,0.18)]',
    cream: 'bg-[#F4EFE4] border border-[#C8BFA8] text-[#122118]',
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-[16px] p-5 transition-all duration-150 ${variants[variant]} ${
        onClick ? 'cursor-pointer hover:border-[#122118] hover:shadow-md' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  onClick,
  disabled = false,
  className = '',
  type = 'button',
}) {
  const variants = {
    primary: 'bg-[#122118] text-[#FFFFFF] hover:bg-[#1E3527] active:scale-[0.99] shadow-sm',
    caramel: 'bg-[#C69B62] text-[#102018] font-bold hover:bg-[#B88C52] active:scale-[0.99] shadow-sm',
    secondary: 'bg-[#FFFFFF] text-[#122118] border border-[#B5AB92] hover:border-[#122118] hover:bg-[#F4EFE4]',
    ghost: 'bg-transparent text-[#3D2B21] hover:bg-[#DCD3C0]/60',
    danger: 'bg-[#9E2A2B] text-white hover:bg-[#822021]',
  };

  const sizes = {
    sm: 'min-h-[38px] px-3.5 text-xs font-semibold rounded-[10px]',
    md: 'min-h-[44px] px-5 text-sm font-semibold rounded-[12px]',
    lg: 'min-h-[52px] px-6 text-base font-semibold rounded-[14px]',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#C69B62] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
    </button>
  );
}

function Badge({ children, tone = 'neutral', className = '' }) {
  const tones = {
    neutral: 'bg-[#EFE9DC] text-[#3D2B21] border-[#C8BFA8]',
    sage: 'bg-[#DDE6D8] text-[#122118] border-[#9EAE96]',
    caramel: 'bg-[#F3E2C7] text-[#3D2B21] border-[#C69B62]',
    forest: 'bg-[#122118] text-[#FFFFFF] border-[#122118]',
    success: 'bg-[#DCECE3] text-[#1E4D33] border-[#4E8063]',
    error: 'bg-[#F9E1DF] text-[#8F2D27] border-[#B94A43]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full border ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

function EmptyState({ icon: Icon = Coffee, title, description, actionLabel, onAction }) {
  return (
    <div className="rounded-[18px] border-2 border-dashed border-[#B5AB92] bg-[#FFFFFF] p-8 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-full bg-[#EFE9DC] border border-[#C8BFA8] flex items-center justify-center text-[#3D2B21] mb-3">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-serif text-xl font-bold text-[#122118] mb-1">{title}</h3>
      <p className="text-sm text-[#4A463F] max-w-md mb-5 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="md" icon={Plus} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

function NumberStepper({ label, value, onChange, unit, step = 1, min = 0, max = 5000, helper }) {
  const adjust = (delta) => {
    const next = Math.max(min, Math.min(max, Number((Number(value || 0) + delta).toFixed(1))));
    onChange(next);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">{label}</label>
        {helper && <span className="text-[11px] font-medium text-[#4A463F]">{helper}</span>}
      </div>
      <div className="flex items-center bg-[#F4EFE4] border border-[#B5AB92] rounded-[12px] p-1 focus-within:bg-[#FFFFFF] focus-within:border-[#122118]">
        <button
          type="button"
          onClick={() => adjust(-step)}
          aria-label={`Kurangi ${label}`}
          className="w-10 h-10 rounded-[8px] flex items-center justify-center text-lg font-bold text-[#122118] hover:bg-[#E8E0D0] active:scale-95"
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
            onChange={(e) =>
              onChange(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))
            }
            className="w-full text-center text-xl sm:text-2xl font-bold text-[#122118] bg-transparent focus:outline-none tabular-nums"
          />
          {unit && <span className="text-xs font-bold text-[#4A463F] select-none">{unit}</span>}
        </div>
        <button
          type="button"
          onClick={() => adjust(step)}
          aria-label={`Tambah ${label}`}
          className="w-10 h-10 rounded-[8px] flex items-center justify-center text-lg font-bold text-[#122118] hover:bg-[#E8E0D0] active:scale-95"
        >
          +
        </button>
      </div>
    </div>
  );
}

function formatSeconds(totalSec) {
  const safe = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// ----------------------------------------------------------------------------
// 4. V60 LOADING EXPERIENCE (SPEC.md §7.1)
// ----------------------------------------------------------------------------
function V60SplashOverlay({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 200);
          return 100;
        }
        return prev + 8;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      role="dialog"
      aria-label="Mempersiapkan ruang seduh"
      className="fixed inset-0 z-50 bg-[#E8E0D0] flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="mb-4">
        <BrewLogicLogo size={54} className="mx-auto shadow-lg" />
      </div>
      <div className="relative w-36 h-36 mb-4 flex items-center justify-center">
        <svg viewBox="0 0 160 160" className="w-full h-full">
          <path
            d="M80 28 C80 42, 78 52, 80 62"
            fill="none"
            stroke="#C69B62"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <polygon
            points="42,52 118,52 92,98 68,98"
            fill="#FFFFFF"
            stroke="#122118"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="56" y1="58" x2="73" y2="92" stroke="#C8BFA8" strokeWidth="2" />
          <line x1="80" y1="58" x2="80" y2="92" stroke="#C8BFA8" strokeWidth="2" />
          <line x1="104" y1="58" x2="87" y2="92" stroke="#C8BFA8" strokeWidth="2" />
          <path d="M63,82 Q80,75 97,82 L92,98 L68,98 Z" fill="#3D2B21" />
          <rect x="60" y="98" width="40" height="5" rx="2.5" fill="#122118" />
          <path
            d="M58,103 L102,103 L110,136 C111,141 107,145 102,145 L58,145 C53,145 49,141 50,136 Z"
            fill="#FFFFFF"
            stroke="#122118"
            strokeWidth="2.5"
          />
          <path
            d="M105,110 C120,110 120,132 108,132"
            fill="none"
            stroke="#122118"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M52,130 Q80,127 108,130 L110,136 C111,141 107,145 102,145 L58,145 C53,145 49,141 50,136 Z"
            fill="#3D2B21"
          />
          <circle cx="80" cy="114" r="2.5" fill="#3D2B21" className="animate-bounce" />
        </svg>
      </div>

      <p className="text-xs uppercase tracking-[0.2em] text-[#3D2B21] font-bold mb-1">
        Brew Logic
      </p>
      <h2 className="font-serif text-2xl font-bold text-[#122118] mb-2">
        Preparing your brew space
      </h2>
      <p className="text-sm text-[#4A463F] mb-5">
        Menyiapkan meja seduh, timbangan, dan catatan kopi Anda...
      </p>

      <div className="w-56 h-2 bg-[#C8BFA8] rounded-full overflow-hidden mb-5">
        <div
          className="h-full bg-[#122118] transition-all duration-100 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="text-xs font-bold text-[#122118] underline underline-offset-4 hover:text-[#3D2B21]"
      >
        Lewati animasi →
      </button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 5. BEAN & EQUIPMENT MODALS
// ----------------------------------------------------------------------------
function BeanFormModal({ initialBean, onSave, onClose }) {
  const [form, setForm] = useState({
    name: initialBean?.name || '',
    roaster: initialBean?.roaster || '',
    origin_country: initialBean?.origin_country || '',
    region: initialBean?.region || '',
    variety: initialBean?.variety || '',
    process: initialBean?.process || '',
    roast_level: initialBean?.roast_level || 'medium-light',
    roast_date: initialBean?.roast_date || '',
    bag_size_g: initialBean?.bag_size_g ?? 250,
    remaining_g: initialBean?.remaining_g ?? 250,
    roaster_tasting_notes: initialBean?.roaster_tasting_notes?.join(', ') || '',
    user_tasting_notes: initialBean?.user_tasting_notes || '',
    status: initialBean?.status || 'active',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.roaster.trim()) {
      setError('Nama biji kopi dan nama roaster wajib diisi.');
      return;
    }
    const parsedNotes = form.roaster_tasting_notes
      .split(',')
      .map((n) => n.trim())
      .filter(Boolean);

    onSave({
      ...initialBean,
      id: initialBean?.id || `bean-${Date.now()}`,
      name: form.name.trim(),
      roaster: form.roaster.trim(),
      origin_country: form.origin_country.trim(),
      region: form.region.trim(),
      variety: form.variety.trim(),
      process: form.process.trim(),
      roast_level: form.roast_level,
      roast_date: form.roast_date,
      bag_size_g: form.bag_size_g === '' ? null : Number(form.bag_size_g),
      remaining_g: form.remaining_g === '' ? null : Number(form.remaining_g),
      roaster_tasting_notes: parsedNotes,
      user_tasting_notes: form.user_tasting_notes.trim(),
      status: form.status,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#102018]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFFFF] border border-[#C8BFA8] rounded-[20px] w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[#FFFFFF] px-6 py-4 border-b border-[#DCD3C0] flex items-center justify-between z-10">
          <h3 className="font-serif text-2xl font-bold text-[#122118]">
            {initialBean ? 'Edit Biji Kopi' : 'Tambah Biji Kopi Baru'}
          </h3>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="w-9 h-9 rounded-full bg-[#EFE9DC] flex items-center justify-center text-[#122118] hover:bg-[#DCD3C0]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-[10px] bg-[#F9E1DF] border border-[#B94A43] text-xs font-semibold text-[#8F2D27] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Nama Biji Kopi *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Misal: Ethiopia Guji Hambela"
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Roaster *
              </label>
              <input
                type="text"
                value={form.roaster}
                onChange={(e) => setForm({ ...form, roaster: e.target.value })}
                placeholder="Misal: Two Hands Full"
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Roast Level
              </label>
              <select
                value={form.roast_level}
                onChange={(e) => setForm({ ...form, roast_level: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              >
                {ROAST_LEVELS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Origin / Negara
              </label>
              <input
                type="text"
                value={form.origin_country}
                onChange={(e) => setForm({ ...form, origin_country: e.target.value })}
                placeholder="Indonesia / Kenya"
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Proses
              </label>
              <input
                type="text"
                value={form.process}
                onChange={(e) => setForm({ ...form, process: e.target.value })}
                placeholder="Washed / Natural / Honey"
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Tanggal Sangrai
              </label>
              <input
                type="date"
                value={form.roast_date}
                onChange={(e) => setForm({ ...form, roast_date: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Ukuran Kemasan (g)
              </label>
              <input
                type="number"
                min="0"
                value={form.bag_size_g}
                onChange={(e) => setForm({ ...form, bag_size_g: e.target.value })}
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] tabular-nums focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Sisa Stok (g)
              </label>
              <input
                type="number"
                min="0"
                value={form.remaining_g}
                onChange={(e) => setForm({ ...form, remaining_g: e.target.value })}
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] tabular-nums focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
              Roaster Tasting Notes (pisahkan dengan koma)
            </label>
            <input
              type="text"
              value={form.roaster_tasting_notes}
              onChange={(e) => setForm({ ...form, roaster_tasting_notes: e.target.value })}
              placeholder="Misal: Jasmine, Mandarin Orange, Honey"
              className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
              Catatan Pribadi Brewer
            </label>
            <textarea
              rows={2}
              value={form.user_tasting_notes}
              onChange={(e) => setForm({ ...form, user_tasting_notes: e.target.value })}
              placeholder="Observasi rasa atau parameter yang cocok..."
              className="w-full p-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#DCD3C0]">
            <Button variant="ghost" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" variant="primary" icon={CheckCircle2}>
              Simpan Biji Kopi
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EquipmentFormModal({ initialGear, onSave, onClose }) {
  const [form, setForm] = useState({
    name: initialGear?.name || '',
    category: initialGear?.category || 'brewer',
    brand: initialGear?.brand || '',
    model: initialGear?.model || '',
    compatible_methods: initialGear?.compatible_methods || ['v60'],
    notes: initialGear?.notes || '',
    is_favorite: initialGear?.is_favorite ?? false,
    status: initialGear?.status || 'active',
  });
  const [error, setError] = useState('');

  const toggleMethod = (methodValue) => {
    setForm((prev) => {
      const exists = prev.compatible_methods.includes(methodValue);
      return {
        ...prev,
        compatible_methods: exists
          ? prev.compatible_methods.filter((m) => m !== methodValue)
          : [...prev.compatible_methods, methodValue],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Nama peralatan wajib diisi.');
      return;
    }
    onSave({
      ...initialGear,
      id: initialGear?.id || `eq-${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      brand: form.brand.trim(),
      model: form.model.trim(),
      compatible_methods: form.compatible_methods,
      notes: form.notes.trim(),
      is_favorite: form.is_favorite,
      status: form.status,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#102018]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFFFF] border border-[#C8BFA8] rounded-[20px] w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[#FFFFFF] px-6 py-4 border-b border-[#DCD3C0] flex items-center justify-between">
          <h3 className="font-serif text-2xl font-bold text-[#122118]">
            {initialGear ? 'Edit Peralatan' : 'Tambah Peralatan Seduh'}
          </h3>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="w-9 h-9 rounded-full bg-[#EFE9DC] flex items-center justify-center text-[#122118] hover:bg-[#DCD3C0]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-[10px] bg-[#F9E1DF] border border-[#B94A43] text-xs font-semibold text-[#8F2D27]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
              Nama Peralatan *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Misal: Comandante C40 MK4 / Origami Dripper"
              className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Kategori
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              >
                {EQUIPMENT_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                Brand / Merek
              </label>
              <input
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                placeholder="Hario, Fellow, Timemore..."
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-2">
              Kompatibel untuk Metode Seduh
            </label>
            <div className="flex flex-wrap gap-2">
              {BREW_METHODS.map((m) => {
                const active = form.compatible_methods.includes(m.value);
                return (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => toggleMethod(m.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-[#122118] text-[#FFFFFF] border-[#122118]'
                        : 'bg-[#F4EFE4] text-[#3D2B21] border-[#B5AB92] hover:border-[#122118]'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
              Catatan / Setting Klik Grinder
            </label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Misal: 22 klik untuk V60, 12 klik untuk Espresso..."
              className="w-full p-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
            />
          </div>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.is_favorite}
              onChange={(e) => setForm({ ...form, is_favorite: e.target.checked })}
              className="w-4 h-4 rounded accent-[#122118]"
            />
            <span className="text-sm font-medium text-[#122118]">
              Tandai sebagai alat utama / favorit
            </span>
          </label>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#DCD3C0]">
            <Button variant="ghost" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" variant="primary" icon={CheckCircle2}>
              Simpan Peralatan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 6. PHASE 3: TASTING NOTE MODAL & JOURNAL WORKSPACE + COMPARISON
// ----------------------------------------------------------------------------
function TastingNoteModal({ session, onSaveNote, onClose }) {
  const existing = session?.tasting_note;
  const [rating, setRating] = useState(existing?.overall_rating || 4);
  const [acidity, setAcidity] = useState(existing?.acidity_score || 6);
  const [sweetness, setSweetness] = useState(existing?.sweetness_score || 7);
  const [bitterness, setBitterness] = useState(existing?.bitterness_score || 4);
  const [body, setBody] = useState(existing?.body_score || 6);
  const [clarity, setClarity] = useState(existing?.clarity_score || 7);
  const [balance, setBalance] = useState(existing?.balance_score || 7);
  const [tags, setTags] = useState(existing?.tags || ['Balanced']);
  const [whatWorked, setWhatWorked] = useState(existing?.what_worked || '');
  const [whatDidNotWork, setWhatDidNotWork] = useState(existing?.what_did_not_work || '');
  const [nextExperiment, setNextExperiment] = useState(existing?.next_experiment || '');

  const toggleTag = (t) => {
    setTags((prev) => (prev.includes(t) ? prev.filter((item) => item !== t) : [...prev, t]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveNote(session.id, {
      overall_rating: rating,
      acidity_score: acidity,
      sweetness_score: sweetness,
      bitterness_score: bitterness,
      body_score: body,
      clarity_score: clarity,
      balance_score: balance,
      tags,
      what_worked: whatWorked.trim(),
      what_did_not_work: whatDidNotWork.trim(),
      next_experiment: nextExperiment.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#102018]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFFFF] border border-[#C8BFA8] rounded-[20px] w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[#FFFFFF] px-6 py-4 border-b border-[#DCD3C0] flex items-center justify-between z-10">
          <div>
            <Badge tone="caramel" className="mb-1">
              Post-Brew Sensory Log
            </Badge>
            <h3 className="font-serif text-2xl font-bold text-[#122118]">
              {session.recipe.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="w-9 h-9 rounded-full bg-[#EFE9DC] flex items-center justify-center text-[#122118] hover:bg-[#DCD3C0]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Overall Rating */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-2">
              Penilaian Keseluruhan (1 – 5 Bintang)
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`flex-1 py-2.5 rounded-[12px] border font-bold text-sm flex items-center justify-center gap-1 transition-all ${
                    rating >= star
                      ? 'bg-[#F3E2C7] border-[#C69B62] text-[#122118]'
                      : 'bg-[#F4EFE4] border-[#C8BFA8] text-[#4A463F]'
                  }`}
                >
                  <Star
                    className={`w-4 h-4 ${
                      rating >= star ? 'fill-[#C69B62] text-[#C69B62]' : 'text-[#6E6A61]'
                    }`}
                  />
                  {star}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Sensory Tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-2">
              Quick Sensory Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {SENSORY_QUICK_TAGS.map((tag) => {
                const active = tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-[#122118] text-[#FFFFFF] border-[#122118]'
                        : 'bg-[#F4EFE4] text-[#3D2B21] border-[#B5AB92] hover:border-[#122118]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Sensory Scales */}
          <div className="p-4 rounded-[14px] bg-[#F4EFE4] border border-[#C8BFA8] space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">
              Profil Sensori (Skala 1–10)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {[
                { label: 'Acidity (Keasaman)', val: acidity, set: setAcidity },
                { label: 'Sweetness (Manis)', val: sweetness, set: setSweetness },
                { label: 'Bitterness (Pahit)', val: bitterness, set: setBitterness },
                { label: 'Body (Kekentalan)', val: body, set: setBody },
                { label: 'Clarity (Kebersihan Rasa)', val: clarity, set: setClarity },
                { label: 'Balance (Keseimbangan)', val: balance, set: setBalance },
              ].map((s) => (
                <div key={s.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-[#122118]">
                    <span>{s.label}</span>
                    <span className="tabular-nums font-bold">{s.val}/10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={s.val}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="w-full accent-[#122118] cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Structured Iteration Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                What Worked (Yang Berhasil)
              </label>
              <textarea
                rows={2}
                value={whatWorked}
                onChange={(e) => setWhatWorked(e.target.value)}
                placeholder="Misal: Aroma floral kuat, body pas..."
                className="w-full p-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                What Didn't Work (Perlu Diperbaiki)
              </label>
              <textarea
                rows={2}
                value={whatDidNotWork}
                onChange={(e) => setWhatDidNotWork(e.target.value)}
                placeholder="Misal: Sedikit sepat di akhir..."
                className="w-full p-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
              Next Experiment (1 Variabel Terkontrol Berikutnya)
            </label>
            <input
              type="text"
              value={nextExperiment}
              onChange={(e) => setNextExperiment(e.target.value)}
              placeholder="Misal: Ubah gilingan 2 klik lebih kasar, pertahankan suhu & rasio."
              className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-[#DCD3C0]">
            <Button variant="ghost" onClick={onClose}>
              Tutup
            </Button>
            <Button type="submit" variant="primary" icon={CheckCircle2}>
              Simpan Tasting Note
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function JournalWorkspace({
  sessions,
  beans,
  onSaveTastingNote,
  onDuplicateRecipeToBrew,
  onGoBrew,
}) {
  const [journalTab, setJournalTab] = useState('history'); // 'history' | 'compare'
  const [filterBeanId, setFilterBeanId] = useState('all');
  const [filterMethod, setFilterMethod] = useState('all');
  const [editingNoteSession, setEditingNoteSession] = useState(null);

  // Comparison state
  const [compareLeftId, setCompareLeftId] = useState(sessions[0]?.id || '');
  const [compareRightId, setCompareRightId] = useState(sessions[1]?.id || sessions[0]?.id || '');

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchBean = filterBeanId === 'all' || s.recipe.bean_id === filterBeanId;
      const matchMethod = filterMethod === 'all' || s.recipe.method === filterMethod;
      return matchBean && matchMethod;
    });
  }, [sessions, filterBeanId, filterMethod]);

  const leftSession = sessions.find((s) => s.id === compareLeftId) || sessions[0];
  const rightSession = sessions.find((s) => s.id === compareRightId) || sessions[1];

  return (
    <div className="space-y-6">
      {editingNoteSession && (
        <TastingNoteModal
          session={editingNoteSession}
          onSaveNote={(sessionId, note) => {
            onSaveTastingNote(sessionId, note);
            setEditingNoteSession(null);
          }}
          onClose={() => setEditingNoteSession(null)}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#3D2B21] font-bold mb-1">
            Phase 3 • Learning Loop
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#122118]">
            Tasting Journal & Experiments
          </h1>
          <p className="text-sm font-medium text-[#4A463F]">
            Catat rasa, duplikasi variasi resep, dan bandingkan hasil antar-seduhan.
          </p>
        </div>

        <div className="flex bg-[#FFFFFF] p-1 rounded-[12px] border border-[#C8BFA8] self-start">
          <button
            onClick={() => setJournalTab('history')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] text-xs font-bold transition-colors ${
              journalTab === 'history'
                ? 'bg-[#122118] text-[#FFFFFF]'
                : 'text-[#3D2B21] hover:bg-[#F4EFE4]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Riwayat ({sessions.length})
          </button>
          <button
            onClick={() => setJournalTab('compare')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] text-xs font-bold transition-colors ${
              journalTab === 'compare'
                ? 'bg-[#122118] text-[#FFFFFF]'
                : 'text-[#3D2B21] hover:bg-[#F4EFE4]'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            Bandingkan Seduhan
          </button>
        </div>
      </div>

      {/* TAB 1: HISTORY & TASTING NOTES */}
      {journalTab === 'history' && (
        <>
          <Card className="p-4 flex flex-col sm:flex-row gap-3">
            <select
              value={filterBeanId}
              onChange={(e) => setFilterBeanId(e.target.value)}
              className="min-h-[42px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118]"
            >
              <option value="all">Semua Biji Kopi</option>
              {beans.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <select
              value={filterMethod}
              onChange={(e) => setFilterMethod(e.target.value)}
              className="min-h-[42px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118]"
            >
              <option value="all">Semua Metode Seduh</option>
              {BREW_METHODS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </Card>

          {filteredSessions.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="Belum ada riwayat seduhan"
              description="Selesaikan sesi seduh di Guided Timer untuk mulai mencatat hasil rasa dan membangun log eksperimen kopi Anda."
              actionLabel="Mulai Menyeduh"
              onAction={onGoBrew}
            />
          ) : (
            <div className="space-y-4">
              {filteredSessions.map((sess) => {
                const note = sess.tasting_note;
                return (
                  <Card key={sess.id} className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <Badge tone="forest">{sess.recipe.method.toUpperCase()}</Badge>
                          <Badge tone="neutral">{sess.recipe.bean_name}</Badge>
                          <span className="text-xs font-medium text-[#4A463F] tabular-nums">
                            {new Date(sess.finished_at).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl font-bold text-[#122118]">
                          {sess.recipe.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#3D2B21] tabular-nums mt-0.5">
                          Dose {sess.recipe.dose_g}g • Yield/Air {sess.recipe.water_g}g (1:
                          {sess.recipe.ratio}) • Suhu {sess.recipe.temperature_c}°C • Waktu{' '}
                          {formatSeconds(sess.actual_duration_s)}
                        </p>
                      </div>

                      {note ? (
                        <div className="flex items-center gap-1 bg-[#F3E2C7] border border-[#C69B62] px-3 py-1.5 rounded-full self-start">
                          <Star className="w-4 h-4 fill-[#C69B62] text-[#C69B62]" />
                          <span className="text-xs font-bold text-[#122118] tabular-nums">
                            {note.overall_rating}/5
                          </span>
                        </div>
                      ) : (
                        <Badge tone="caramel">Belum ada Tasting Note</Badge>
                      )}
                    </div>

                    {note && (
                      <div className="p-4 rounded-[12px] bg-[#F4EFE4] border border-[#C8BFA8] space-y-3">
                        {note.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {note.tags.map((t, i) => (
                              <Badge key={i} tone="sage">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          {note.what_worked && (
                            <div>
                              <span className="font-bold text-[#1E4D33] block">What worked:</span>
                              <p className="text-[#122118] mt-0.5">{note.what_worked}</p>
                            </div>
                          )}
                          {note.what_did_not_work && (
                            <div>
                              <span className="font-bold text-[#8F2D27] block">
                                Perlu diperbaiki:
                              </span>
                              <p className="text-[#122118] mt-0.5">{note.what_did_not_work}</p>
                            </div>
                          )}
                        </div>
                        {note.next_experiment && (
                          <div className="pt-2 border-t border-[#DCD3C0] text-xs">
                            <span className="font-bold text-[#3D2B21]">Next experiment: </span>
                            <span className="text-[#122118]">{note.next_experiment}</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="pt-2 border-t border-[#DCD3C0] flex flex-wrap gap-2">
                      <Button
                        variant={note ? 'secondary' : 'caramel'}
                        size="sm"
                        icon={Edit3}
                        onClick={() => setEditingNoteSession(sess)}
                      >
                        {note ? 'Edit Tasting Note' : 'Tambah Tasting Note'}
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        icon={Copy}
                        onClick={() => onDuplicateRecipeToBrew(sess.recipe)}
                      >
                        Duplicate & Tweak Recipe
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* TAB 2: SIDE-BY-SIDE BREW COMPARISON */}
      {journalTab === 'compare' && (
        <div className="space-y-5">
          {sessions.length < 2 ? (
            <EmptyState
              icon={GitCompare}
              title="Butuh minimal 2 catatan seduhan"
              description="Selesaikan minimal dua sesi seduh agar Anda dapat membandingkan perubahan variabel resep dan dampaknya pada rasa."
              actionLabel="Mulai Seduh Baru"
              onAction={onGoBrew}
            />
          ) : (
            <>
              <Card className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                    Eksperimen A (Baseline)
                  </label>
                  <select
                    value={leftSession?.id || ''}
                    onChange={(e) => setCompareLeftId(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118]"
                  >
                    {sessions.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.recipe.name} ({s.recipe.bean_name})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                    Eksperimen B (Pembanding)
                  </label>
                  <select
                    value={rightSession?.id || ''}
                    onChange={(e) => setCompareRightId(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118]"
                  >
                    {sessions.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.recipe.name} ({s.recipe.bean_name})
                      </option>
                    ))}
                  </select>
                </div>
              </Card>

              {leftSession && rightSession && (
                <Card className="overflow-x-auto p-0">
                  <div className="p-4 bg-[#122118] text-[#FFFFFF]">
                    <p className="text-xs text-[#C69B62] font-bold uppercase tracking-wider">
                      Controlled Variable Analysis
                    </p>
                    <p className="text-xs text-[#D6DFD1] mt-0.5">
                      Prinsip Brew Logic: Ubah 1–2 variabel saja (misal ukuran gilingan atau suhu)
                      agar pengaruhnya terhadap rasa mudah diidentifikasi.
                    </p>
                  </div>

                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F4EFE4] border-b border-[#C8BFA8]">
                        <th className="p-3.5 text-xs font-bold uppercase text-[#3D2B21]">
                          Parameter
                        </th>
                        <th className="p-3.5 font-bold text-[#122118]">{leftSession.recipe.name}</th>
                        <th className="p-3.5 font-bold text-[#122118]">
                          {rightSession.recipe.name}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCD3C0]">
                      {[
                        {
                          label: 'Biji Kopi',
                          a: leftSession.recipe.bean_name,
                          b: rightSession.recipe.bean_name,
                        },
                        {
                          label: 'Dose & Air/Yield',
                          a: `${leftSession.recipe.dose_g}g → ${leftSession.recipe.water_g}g (1:${leftSession.recipe.ratio})`,
                          b: `${rightSession.recipe.dose_g}g → ${rightSession.recipe.water_g}g (1:${rightSession.recipe.ratio})`,
                        },
                        {
                          label: 'Suhu Air',
                          a: `${leftSession.recipe.temperature_c}°C`,
                          b: `${rightSession.recipe.temperature_c}°C`,
                        },
                        {
                          label: 'Catatan Gilingan',
                          a: leftSession.recipe.grind_note || '—',
                          b: rightSession.recipe.grind_note || '—',
                        },
                        {
                          label: 'Durasi Aktual',
                          a: formatSeconds(leftSession.actual_duration_s),
                          b: formatSeconds(rightSession.actual_duration_s),
                        },
                        {
                          label: 'Rating Rasa',
                          a: leftSession.tasting_note
                            ? `${leftSession.tasting_note.overall_rating}/5 ★`
                            : 'Belum dinilai',
                          b: rightSession.tasting_note
                            ? `${rightSession.tasting_note.overall_rating}/5 ★`
                            : 'Belum dinilai',
                        },
                        {
                          label: 'Karakter & Hasil',
                          a: leftSession.tasting_note?.tags?.join(', ') || '—',
                          b: rightSession.tasting_note?.tags?.join(', ') || '—',
                        },
                      ].map((row) => {
                        const changed = row.a !== row.b;
                        return (
                          <tr key={row.label} className={changed ? 'bg-[#F3E2C7]/25' : ''}>
                            <td className="p-3.5 font-bold text-xs text-[#3D2B21]">
                              {row.label}
                              {changed && (
                                <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-[#C69B62]/30 text-[#122118]">
                                  Berubah
                                </span>
                              )}
                            </td>
                            <td className="p-3.5 text-[#122118] font-medium">{row.a}</td>
                            <td className="p-3.5 text-[#122118] font-semibold">{row.b}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </Card>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// 7. PHASE 4: BREW LOGIC AI COFFEE ASSISTANT & WEB RESEARCH
// ----------------------------------------------------------------------------
function BrewLogicAIWorkspace({
  beans,
  equipment,
  sessions,
  onApplyAIRecipeToBrew,
  onGoManualCalc,
}) {
  const [selectedBeanId, setSelectedBeanId] = useState(beans[0]?.id || '');
  const [targetMethod, setTargetMethod] = useState('v60');
  const [useWebResearch, setUseWebResearch] = useState(true);
  const [question, setQuestion] = useState(
    'Buatkan resep V60 yang menonjolkan karakter manis dan floral untuk biji kopi ini sesuai alat yang saya punya.'
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [aiResult, setAiResult] = useState(null);

  const selectedBean = beans.find((b) => b.id === selectedBeanId) || null;
  const relevantSessions = useMemo(
    () => sessions.filter((s) => s.recipe.bean_id === selectedBeanId).slice(0, 3),
    [sessions, selectedBeanId]
  );

  const handleAskBrewLogic = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setErrorMsg('');

    const beanContext = selectedBean
      ? `Bean: ${selectedBean.name}, Roaster: ${selectedBean.roaster}, Origin: ${
          selectedBean.origin_country || 'Unknown'
        }, Process: ${selectedBean.process || 'Unknown'}, Roast Level: ${
          selectedBean.roast_level
        }, Roast Date: ${selectedBean.roast_date || 'Unknown'}, Roaster Notes: ${
          selectedBean.roaster_tasting_notes?.join(', ') || 'None'
        }, Brewer Notes: ${selectedBean.user_tasting_notes || 'None'}.`
      : 'Bean: Tidak dipilih (user ingin menyeduh tanpa inventaris spesifik).';

    const gearContext =
      equipment.length > 0
        ? equipment
            .filter((g) => g.status === 'active')
            .map((g) => `${g.name} (${g.category}${g.notes ? ` - ${g.notes}` : ''})`)
            .join('; ')
        : 'Tidak ada data peralatan tersimpan.';

    const historyContext =
      relevantSessions.length > 0
        ? relevantSessions
            .map(
              (s) =>
                `Past brew (${s.recipe.method}): ${s.recipe.dose_g}g/${s.recipe.water_g}g, Temp ${
                  s.recipe.temperature_c
                }°C, Grind: ${s.recipe.grind_note}. Result: ${
                  s.tasting_note
                    ? `Rating ${s.tasting_note.overall_rating}/5, Tags: ${s.tasting_note.tags.join(
                        ', '
                      )}, Note: ${s.tasting_note.what_did_not_work || s.tasting_note.what_worked}`
                    : 'No tasting note'
                }`
            )
            .join(' | ')
        : 'Belum ada riwayat seduhan untuk biji ini.';

    const systemInstruction = `Kamu adalah Brew Logic, asisten spesialis kopi rumahan (specialty coffee companion).
ATURAN KETAT (SPEC.md §8.6):
1. Gunakan konteks biji kopi, peralatan, dan riwayat seduh pengguna di bawah ini. Jangan pernah mengarang roast date, origin, atau model alat yang tidak ada di konteks.
2. Jangan pernah mengklaim persentase extraction yield (EY) atau TDS tanpa alat ukur refraktometer.
3. Jangan menyamakan klik antar-merek grinder.
4. Sajikan resep sebagai titik awal yang dapat diuji (starting point), dalam bahasa Indonesia yang hangat dan teknis.
5. Output WAJIB berupa JSON valid murni (tanpa markdown backticks) dengan struktur tepat seperti ini:
{
  "summary": "Ringkasan rekomendasi singkat",
  "method": "v60 | espresso | cold_brew | french_press | aeropress",
  "intended_profile": ["tag1", "tag2"],
  "reasoning": ["Alasan teknis 1", "Alasan teknis 2"],
  "recipe": {
    "name": "Nama Resep Rekomendasi",
    "coffee_dose_g": 15,
    "water_g": 225,
    "ratio": 15,
    "temperature_c": 93,
    "grind_guidance": "Panduan gilingan sesuai grinder user",
    "stages": [
      {
        "name": "Bloom",
        "duration_s": 45,
        "target_water_g": 45,
        "instruction": "Instruksi singkat"
      }
    ]
  },
  "adjustments": [
    {
      "symptom": "Jika terasa terlalu asam / tipis",
      "try": "Langkah penyesuaian",
      "reason": "Alasan singkat"
    },
    {
      "symptom": "Jika terasa terlalu pahit / sepat",
      "try": "Langkah penyesuaian",
      "reason": "Alasan singkat"
    }
  ],
  "assumptions": ["Asumsi atas data yang belum diisi"]
}`;

    const userPrompt = `KONTEKS PENGGUNA:
- ${beanContext}
- Peralatan Dimiliki: ${gearContext}
- Riwayat Eksperimen: ${historyContext}
- Metode Target: ${targetMethod}

PERTANYAAN USER:
${question}`;

    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemInstruction }] },
      ...(useWebResearch ? { tools: [{ google_search: {} }] } : {}),
    };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const candidate = data?.candidates?.[0];
      const rawText = candidate?.content?.parts?.[0]?.text || '';

      // Extract grounded web sources if available
      const attributions = candidate?.groundingMetadata?.groundingAttributions || [];
      const webSources = attributions
        .map((a) => ({
          title: a.web?.title || 'Sumber Referensi Kopi',
          url: a.web?.uri,
        }))
        .filter((s) => s.url);

      // Clean potential markdown fences and parse JSON
      const cleanedJson = rawText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```\s*$/i, '')
        .trim();

      const parsed = JSON.parse(cleanedJson);
      setAiResult({
        ...parsed,
        webSources,
        searchedWeb: useWebResearch,
      });
    } catch {
      setErrorMsg(
        'Layanan AI sedang tidak dapat dihubungi atau respons tidak valid. Anda tetap dapat menggunakan Kalkulator Manual secara penuh.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUseInCalculator = () => {
    if (!aiResult?.recipe) return;
    const validMethods = ['v60', 'espresso', 'cold_brew', 'french_press', 'aeropress'];
    const chosenMethod = validMethods.includes(aiResult.method) ? aiResult.method : targetMethod;

    const mappedStages = (aiResult.recipe.stages || []).map((st, idx) => ({
      id: `ai-st-${Date.now()}-${idx}`,
      name: st.name || `Stage ${idx + 1}`,
      duration_s: Number(st.duration_s) || 30,
      target_water_g: Number(st.target_water_g) || Number(aiResult.recipe.water_g) || 225,
      instruction: st.instruction || 'Tuang merata.',
    }));

    onApplyAIRecipeToBrew({
      id: `rec-ai-${Date.now()}`,
      bean_id: selectedBean?.id || null,
      bean_name: selectedBean?.name || 'Rekomendasi AI',
      name: aiResult.recipe.name || 'Brew Logic AI Recipe',
      method: chosenMethod,
      provenance: 'ai-generated',
      dose_g: Number(aiResult.recipe.coffee_dose_g) || 15,
      ratio: Number(aiResult.recipe.ratio) || 15,
      water_g: Number(aiResult.recipe.water_g) || 225,
      temperature_c: Number(aiResult.recipe.temperature_c) || 93,
      grind_note: aiResult.recipe.grind_guidance || 'Medium-fine',
      stages:
        mappedStages.length > 0 ? mappedStages : DEFAULT_RECIPES_BY_METHOD[chosenMethod].stages,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-[#3D2B21] font-bold mb-1">
          Phase 4 • Context-Aware AI & Web Research
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#122118]">
          Brew Logic — AI Coffee Assistant
        </h1>
        <p className="text-sm font-medium text-[#4A463F]">
          Rekomendasi resep terukur berdasarkan biji kopi, alat seduh, dan riwayat eksperimen Anda.
        </p>
      </div>

      {/* Context & Prompt Form */}
      <Card className="space-y-4">
        <form onSubmit={handleAskBrewLogic} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1.5">
                Konteks Biji Kopi
              </label>
              <select
                value={selectedBeanId}
                onChange={(e) => setSelectedBeanId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118]"
              >
                <option value="">-- Tanpa Biji Spesifik --</option>
                {beans.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.roaster} • {b.roast_level})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1.5">
                Target Metode Seduh
              </label>
              <select
                value={targetMethod}
                onChange={(e) => setTargetMethod(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118]"
              >
                {BREW_METHODS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Context Summary Pills */}
          <div className="flex flex-wrap items-center gap-2 p-3 rounded-[10px] bg-[#F4EFE4] border border-[#DCD3C0] text-xs">
            <span className="font-bold text-[#3D2B21]">Konteks Aktif:</span>
            <Badge tone="sage">
              {selectedBean ? selectedBean.name : 'Tanpa Biji'}
            </Badge>
            <Badge tone="neutral">{equipment.filter((e) => e.status === 'active').length} Alat</Badge>
            <Badge tone="neutral">{relevantSessions.length} Riwayat Terkait</Badge>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1.5">
              Pertanyaan atau Tujuan Seduhan Anda
            </label>
            <textarea
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Contoh: Biji Ethiopia saya terasa agak sepat di gilingan halus, bagaimana penyesuaian rasio dan suhunya?"
              className="w-full p-3.5 rounded-[12px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] focus:bg-[#FFFFFF] focus:border-[#122118]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={useWebResearch}
                onChange={(e) => setUseWebResearch(e.target.checked)}
                className="w-4 h-4 rounded accent-[#122118]"
              />
              <span className="text-xs font-bold text-[#122118] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#3D2B21]" />
                Aktifkan Live Web Research (Google Search Grounding)
              </span>
            </label>

            <Button type="submit" variant="caramel" size="md" icon={Sparkles} disabled={loading}>
              {loading ? 'Menganalisis & Meriset...' : 'Tanya Brew Logic'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Error State with Manual Fallback (SPEC.md §14) */}
      {errorMsg && (
        <Card className="border-[#B94A43] bg-[#F9E1DF]/50 space-y-3">
          <div className="flex items-start gap-2.5 text-[#8F2D27]">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Gagal Memuat Rekomendasi AI</p>
              <p className="text-xs mt-1">{errorMsg}</p>
            </div>
          </div>
          <Button variant="primary" size="sm" onClick={onGoManualCalc}>
            Buka Kalkulator Manual →
          </Button>
        </Card>
      )}

      {/* Structured AI Recommendation Result */}
      {aiResult && (
        <div className="space-y-5">
          <Card variant="forest" className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge tone="caramel">AI Recommendation</Badge>
                {aiResult.searchedWeb && (
                  <Badge tone="sage">
                    <Globe className="w-3 h-3" /> Web-Grounded
                  </Badge>
                )}
              </div>
              <Button variant="caramel" size="sm" icon={Play} onClick={handleUseInCalculator}>
                Muat ke Kalkulator & Timer
              </Button>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
              {aiResult.recipe?.name || 'Rekomendasi Seduhan'}
            </h2>
            <p className="text-sm text-[#E8E0D0] leading-relaxed">{aiResult.summary}</p>

            {aiResult.intended_profile?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {aiResult.intended_profile.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-[#C69B62] border border-[#C69B62]/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Recipe Metrics Strip */}
            {aiResult.recipe && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-[14px] bg-[#0B150F] border border-[#243B2E]">
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">Dose</p>
                  <p className="text-xl font-bold text-[#FFFFFF] tabular-nums">
                    {aiResult.recipe.coffee_dose_g}g
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">Water / Yield</p>
                  <p className="text-xl font-bold text-[#C69B62] tabular-nums">
                    {aiResult.recipe.water_g}g
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">Ratio & Temp</p>
                  <p className="text-base font-bold text-[#FFFFFF] tabular-nums">
                    1:{aiResult.recipe.ratio} • {aiResult.recipe.temperature_c}°C
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">Grind Guidance</p>
                  <p className="text-xs font-semibold text-[#E8E0D0] mt-0.5">
                    {aiResult.recipe.grind_guidance}
                  </p>
                </div>
              </div>
            )}
          </Card>

          {/* Reasoning & Stages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card className="space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#122118]">
                Mengapa Pendekatan Ini Cocok
              </h3>
              <ul className="space-y-2 text-sm text-[#122118] list-disc pl-5">
                {(aiResult.reasoning || []).map((r, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {r}
                  </li>
                ))}
              </ul>

              {aiResult.assumptions?.length > 0 && (
                <div className="pt-3 border-t border-[#DCD3C0]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                    Asumsi & Data yang Belum Diketahui
                  </p>
                  <ul className="space-y-1 text-xs text-[#4A463F] list-disc pl-4">
                    {aiResult.assumptions.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>

            <Card className="space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#122118]">
                Rencana Tahapan Seduh
              </h3>
              <div className="space-y-2">
                {(aiResult.recipe?.stages || []).map((st, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-[10px] bg-[#F4EFE4] border border-[#C8BFA8] flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#122118]">
                        {idx + 1}. {st.name}
                      </p>
                      <p className="text-xs text-[#4A463F]">{st.instruction}</p>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <p className="text-xs font-bold text-[#122118]">{st.target_water_g}g</p>
                      <p className="text-[11px] text-[#4A463F]">{st.duration_s}s</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Adjustment Guide */}
          {aiResult.adjustments?.length > 0 && (
            <Card className="space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#122118]">
                Panduan Kalibrasi Rasa (Adjustment Guide)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {aiResult.adjustments.map((adj, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-[12px] bg-[#F4EFE4] border border-[#C8BFA8] space-y-1"
                  >
                    <p className="text-xs font-bold text-[#8F2D27]">{adj.symptom}</p>
                    <p className="text-sm font-bold text-[#122118]">Coba: {adj.try}</p>
                    <p className="text-xs text-[#4A463F]">{adj.reason}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Web Citations (SPEC.md §8.6) */}
          {aiResult.searchedWeb && (
            <Card className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#3D2B21] flex items-center gap-1.5">
                <Globe className="w-4 h-4" /> Sumber Referensi Web
              </h3>
              {aiResult.webSources?.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {aiResult.webSources.map((src, idx) => (
                    <a
                      key={idx}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-xs font-semibold text-[#122118] hover:border-[#122118]"
                    >
                      <span>{src.title}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#4A463F]">
                  Rekomendasi disusun berdasarkan prinsip ekstraksi kopi dan konteks inventaris
                  Anda (tidak ada tautan eksternal tambahan yang dikembalikan).
                </p>
              )}
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// 8. BREWING CALCULATOR & GUIDED TIMER WORKSPACE (PHASE 2)
// ----------------------------------------------------------------------------
function BrewWorkspace({
  beans,
  equipment,
  selectedBeanId,
  setSelectedBeanId,
  incomingRecipe,
  clearIncomingRecipe,
  savedRecipes,
  onSaveRecipe,
  onCompleteBrewSession,
  showToast,
}) {
  const [brewTab, setBrewTab] = useState('calculator');
  const [method, setMethod] = useState('v60');
  const [recipeName, setRecipeName] = useState(DEFAULT_RECIPES_BY_METHOD.v60.name);
  const [doseG, setDoseG] = useState(15);
  const [ratio, setRatio] = useState(15);
  const [waterG, setWaterG] = useState(225);
  const [tempC, setTempC] = useState(93);
  const [grindNote, setGrindNote] = useState(DEFAULT_RECIPES_BY_METHOD.v60.grind_note);
  const [coldBrewMode, setColdBrewMode] = useState('ready_to_drink');
  const [dilutionWaterRatio, setDilutionWaterRatio] = useState(1);
  const [selectedGearIds, setSelectedGearIds] = useState(() =>
    equipment.filter((e) => e.is_favorite && e.status === 'active').map((e) => e.id)
  );
  const [stages, setStages] = useState(DEFAULT_RECIPES_BY_METHOD.v60.stages);

  // Load duplicated recipe or AI recipe if sent from Journal / Brew Logic
  useEffect(() => {
    if (!incomingRecipe) return;
    setMethod(incomingRecipe.method || 'v60');
    setRecipeName(incomingRecipe.name || 'Custom Recipe');
    setDoseG(incomingRecipe.dose_g || 15);
    setRatio(incomingRecipe.ratio || 15);
    setWaterG(incomingRecipe.water_g || 225);
    setTempC(incomingRecipe.temperature_c || 93);
    setGrindNote(incomingRecipe.grind_note || '');
    setStages(incomingRecipe.stages || DEFAULT_RECIPES_BY_METHOD.v60.stages);
    if (incomingRecipe.bean_id) setSelectedBeanId(incomingRecipe.bean_id);
    setBrewTab('calculator');
    clearIncomingRecipe();
  }, [incomingRecipe, clearIncomingRecipe, setSelectedBeanId]);

  // Timestamp-based Timer State
  const [timerSession, setTimerSession] = useState(() => {
    try {
      const saved = localStorage.getItem('brew_logic_active_timer_v1');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [timerModeDisplay, setTimerModeDisplay] = useState('elapsed');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  useEffect(() => {
    try {
      if (timerSession) {
        localStorage.setItem('brew_logic_active_timer_v1', JSON.stringify(timerSession));
      } else {
        localStorage.removeItem('brew_logic_active_timer_v1');
      }
    } catch {
      // Ignore storage error
    }
  }, [timerSession]);

  useEffect(() => {
    if (!timerSession || timerSession.status !== 'running') return;
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 200);
    return () => clearInterval(id);
  }, [timerSession]);

  useEffect(() => {
    let wakeLock = null;
    const requestWakeLock = async () => {
      try {
        if (timerSession?.status === 'running' && 'wakeLock' in navigator) {
          wakeLock = await navigator.wakeLock.request('screen');
        }
      } catch {
        // Best effort
      }
    };
    requestWakeLock();
    return () => {
      if (wakeLock) wakeLock.release().catch(() => {});
    };
  }, [timerSession?.status]);

  const handleSelectMethod = (nextMethod) => {
    const preset = DEFAULT_RECIPES_BY_METHOD[nextMethod];
    setMethod(nextMethod);
    setRecipeName(preset.name);
    setDoseG(preset.dose_g);
    setRatio(preset.ratio);
    setWaterG(preset.water_g);
    setTempC(preset.temperature_c);
    setGrindNote(preset.grind_note);
    setStages(preset.stages);
    if (preset.cold_brew_mode) setColdBrewMode(preset.cold_brew_mode);
  };

  const scaleStagesToWater = (currentStages, oldTotal, newTotal) => {
    if (!oldTotal || oldTotal <= 0) return currentStages;
    const factor = newTotal / oldTotal;
    return currentStages.map((st, idx) => ({
      ...st,
      target_water_g:
        idx === currentStages.length - 1
          ? Math.round(newTotal)
          : Math.round(st.target_water_g * factor),
    }));
  };

  const handleDoseChange = (nextDose) => {
    const safeDose = Math.max(0.5, nextDose);
    const nextWater = Number((safeDose * ratio).toFixed(1));
    setStages((prev) => scaleStagesToWater(prev, waterG, nextWater));
    setDoseG(safeDose);
    setWaterG(nextWater);
  };

  const handleRatioChange = (nextRatio) => {
    const safeRatio = Math.max(0.5, nextRatio);
    const nextWater = Number((doseG * safeRatio).toFixed(1));
    setStages((prev) => scaleStagesToWater(prev, waterG, nextWater));
    setRatio(safeRatio);
    setWaterG(nextWater);
  };

  const handleWaterChange = (nextWater) => {
    const safeWater = Math.max(1, nextWater);
    const nextRatio = doseG > 0 ? Number((safeWater / doseG).toFixed(1)) : ratio;
    setStages((prev) => scaleStagesToWater(prev, waterG, safeWater));
    setWaterG(safeWater);
    setRatio(nextRatio);
  };

  const handleStageUpdate = (stageId, field, value) => {
    setStages((prev) => prev.map((s) => (s.id === stageId ? { ...s, [field]: value } : s)));
  };

  const handleAddStage = () => {
    const lastStage = stages[stages.length - 1];
    setStages((prev) => [
      ...prev,
      {
        id: `st-${Date.now()}`,
        name: `Pour ${prev.length + 1}`,
        duration_s: 30,
        target_water_g: lastStage ? lastStage.target_water_g : Math.round(waterG),
        instruction: 'Tuang perlahan dan merata.',
      },
    ]);
  };

  const handleRemoveStage = (stageId) => {
    if (stages.length <= 1) return;
    setStages((prev) => prev.filter((s) => s.id !== stageId));
  };

  const toggleGearSelection = (id) => {
    setSelectedGearIds((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const selectedBean = beans.find((b) => b.id === selectedBeanId) || null;
  const compatibleGear = equipment.filter(
    (g) => g.status === 'active' && g.compatible_methods.includes(method)
  );
  const totalRecipeSeconds = stages.reduce((acc, s) => acc + Number(s.duration_s || 0), 0);

  const buildCurrentRecipe = (provenance = 'app-calculated') => ({
    id: `rec-${Date.now()}`,
    bean_id: selectedBean?.id || null,
    bean_name: selectedBean?.name || 'Tanpa Inventaris',
    name: recipeName.trim() || `${method.toUpperCase()} Recipe`,
    method,
    provenance,
    dose_g: doseG,
    ratio,
    water_g: waterG,
    temperature_c: tempC,
    grind_note: grindNote,
    cold_brew_mode: method === 'cold_brew' ? coldBrewMode : null,
    stages,
    equipment_ids: selectedGearIds,
    created_at: new Date().toISOString(),
  });

  const handleSaveCurrentRecipe = () => {
    const rec = buildCurrentRecipe('user-created');
    onSaveRecipe(rec);
    showToast(`Resep "${rec.name}" disimpan!`);
  };

  const handleLoadRecipe = (rec) => {
    setMethod(rec.method);
    setRecipeName(rec.name);
    setDoseG(rec.dose_g);
    setRatio(rec.ratio);
    setWaterG(rec.water_g);
    setTempC(rec.temperature_c);
    setGrindNote(rec.grind_note || '');
    setStages(rec.stages || DEFAULT_RECIPES_BY_METHOD[rec.method].stages);
    if (rec.bean_id) setSelectedBeanId(rec.bean_id);
    if (rec.equipment_ids) setSelectedGearIds(rec.equipment_ids);
    setBrewTab('calculator');
    showToast(`Resep "${rec.name}" dimuat ke kalkulator.`);
  };

  const handleStartGuidedBrew = () => {
    const snapshot = buildCurrentRecipe('app-calculated');
    const now = Date.now();
    setTimerSession({
      sessionId: `sess-${now}`,
      recipe: snapshot,
      status: 'running',
      startedAt: now,
      pausedAt: null,
      totalPausedMs: 0,
      manualStageOffsetSeconds: 0,
    });
    setNowMs(now);
    setBrewTab('timer');
  };

  const elapsedSeconds = useMemo(() => {
    if (!timerSession) return 0;
    const referenceEnd =
      timerSession.status === 'paused' && timerSession.pausedAt
        ? timerSession.pausedAt
        : nowMs;
    const rawElapsedMs = Math.max(
      0,
      referenceEnd - timerSession.startedAt - timerSession.totalPausedMs
    );
    return Math.floor(rawElapsedMs / 1000) + (timerSession.manualStageOffsetSeconds || 0);
  }, [timerSession, nowMs]);

  const activeTimerStages = timerSession?.recipe?.stages || stages;
  const activeTotalSeconds = activeTimerStages.reduce(
    (acc, s) => acc + Number(s.duration_s || 0),
    0
  );

  const stageTimeline = useMemo(() => {
    let cursor = 0;
    return activeTimerStages.map((st, idx) => {
      const start = cursor;
      const end = cursor + Number(st.duration_s || 0);
      cursor = end;
      return { ...st, index: idx, startSec: start, endSec: end };
    });
  }, [activeTimerStages]);

  const currentStageObj =
    stageTimeline.find((s) => elapsedSeconds >= s.startSec && elapsedSeconds < s.endSec) ||
    stageTimeline[stageTimeline.length - 1];
  const nextStageObj = currentStageObj ? stageTimeline[currentStageObj.index + 1] : null;

  const handlePauseTimer = () => {
    setTimerSession((prev) =>
      prev ? { ...prev, status: 'paused', pausedAt: Date.now() } : null
    );
  };

  const handleResumeTimer = () => {
    const now = Date.now();
    setTimerSession((prev) => {
      if (!prev) return null;
      const pausedDelta = prev.pausedAt ? now - prev.pausedAt : 0;
      return {
        ...prev,
        status: 'running',
        pausedAt: null,
        totalPausedMs: prev.totalPausedMs + pausedDelta,
      };
    });
    setNowMs(now);
  };

  const handleSkipToNextStage = () => {
    if (!timerSession || !nextStageObj) return;
    const deltaNeeded = Math.max(0, nextStageObj.startSec - elapsedSeconds);
    setTimerSession((prev) =>
      prev
        ? {
            ...prev,
            manualStageOffsetSeconds: (prev.manualStageOffsetSeconds || 0) + deltaNeeded,
          }
        : null
    );
    if (soundEnabled && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(120);
    }
  };

  const handleConfirmResetTimer = () => {
    setTimerSession(null);
    setConfirmResetOpen(false);
    setBrewTab('calculator');
    showToast('Sesi timer direset.');
  };

  const handleFinishTimer = () => {
    if (!timerSession) return;
    const completedSession = {
      id: timerSession.sessionId,
      recipe: timerSession.recipe,
      actual_duration_s: elapsedSeconds,
      finished_at: new Date().toISOString(),
      tasting_note: null,
    };
    onCompleteBrewSession(completedSession);
    setTimerSession(null);
    setBrewTab('calculator');
  };

  return (
    <div className="space-y-6">
      {timerSession && brewTab !== 'timer' && (
        <Card
          variant="forest"
          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#C69B62] text-[#102018] flex items-center justify-center shrink-0 animate-pulse">
              <Timer className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C69B62]">
                Sesi Seduh Aktif ({timerSession.status === 'paused' ? 'Dijeda' : 'Berjalan'})
              </p>
              <p className="text-sm font-semibold text-[#FFFFFF]">
                {timerSession.recipe.name} • {formatSeconds(elapsedSeconds)}
              </p>
            </div>
          </div>
          <Button variant="caramel" size="sm" onClick={() => setBrewTab('timer')}>
            Buka Timer Aktif →
          </Button>
        </Card>
      )}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#3D2B21] font-bold mb-1">
            Phase 2 • Brewing Core
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#122118]">
            Brewing Calculator & Timer
          </h2>
          <p className="text-sm font-medium text-[#4A463F]">
            Hitung rasio presisi sesuai metode seduh dan jalankan timer terpandu.
          </p>
        </div>

        <div className="flex bg-[#FFFFFF] p-1 rounded-[12px] border border-[#C8BFA8] self-start">
          {[
            { id: 'calculator', label: 'Kalkulator', icon: Sliders },
            { id: 'timer', label: 'Guided Timer', icon: Timer },
            { id: 'saved', label: `Resep (${savedRecipes.length})`, icon: Bookmark },
          ].map((t) => {
            const Icon = t.icon;
            const active = brewTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setBrewTab(t.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#122118] text-[#FFFFFF]'
                    : 'text-[#3D2B21] hover:bg-[#F4EFE4]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-TAB 1: CALCULATOR & RECIPE EDITOR */}
      {brewTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <Card className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21]">
                1. Pilih Metode Seduh
              </label>
              <div className="flex flex-wrap gap-2">
                {BREW_METHODS.map((m) => {
                  const selected = method === m.value;
                  return (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => handleSelectMethod(m.value)}
                      className={`px-4 py-2.5 rounded-[12px] text-xs sm:text-sm font-bold border transition-all ${
                        selected
                          ? 'bg-[#122118] text-[#FFFFFF] border-[#122118] shadow-sm'
                          : 'bg-[#F4EFE4] text-[#122118] border-[#B5AB92] hover:border-[#122118]'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1.5">
                    2. Pilih Biji Kopi (Opsional)
                  </label>
                  <select
                    value={selectedBeanId}
                    onChange={(e) => setSelectedBeanId(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118] focus:bg-[#FFFFFF] focus:border-[#122118]"
                  >
                    <option value="">-- Seduh Bebas (Tanpa Inventaris) --</option>
                    {beans
                      .filter((b) => b.status === 'active')
                      .map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} ({b.roaster}) {b.remaining_g !== null ? `- ${b.remaining_g}g` : ''}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1.5">
                    Nama Resep
                  </label>
                  <input
                    type="text"
                    value={recipeName}
                    onChange={(e) => setRecipeName(e.target.value)}
                    placeholder="Beri nama resep ini..."
                    className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-semibold text-[#122118] focus:bg-[#FFFFFF] focus:border-[#122118]"
                  />
                </div>
              </div>

              {compatibleGear.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-2">
                    Peralatan Kompatibel dari Rak Anda
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {compatibleGear.map((g) => {
                      const active = selectedGearIds.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => toggleGearSelection(g.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                            active
                              ? 'bg-[#DDE6D8] text-[#122118] border-[#4E8063]'
                              : 'bg-[#F4EFE4] text-[#4A463F] border-[#C8BFA8]'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {g.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </Card>

            <Card className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#122118]">
                    3. Parameter & Rasio Seduh
                  </h3>
                  <p className="text-xs text-[#4A463F]">
                    {method === 'espresso'
                      ? 'Espresso membandingkan Dry Coffee Dose dengan target Beverage Yield (bukan air input).'
                      : method === 'cold_brew'
                      ? 'Cold brew memisahkan rasio perendaman (steeping) dan pengenceran konsentrat.'
                      : 'Ubah dosis kopi, rasio, atau total air—nilai lainnya otomatis menyesuaikan.'}
                  </p>
                </div>
                <Badge tone="caramel">1 : {ratio}</Badge>
              </div>

              {method === 'cold_brew' && (
                <div className="p-3 rounded-[12px] bg-[#F4EFE4] border border-[#C8BFA8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#122118]">Tipe Cold Brew:</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setColdBrewMode('ready_to_drink');
                        handleRatioChange(12);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                        coldBrewMode === 'ready_to_drink'
                          ? 'bg-[#122118] text-white border-[#122118]'
                          : 'bg-white text-[#122118] border-[#B5AB92]'
                      }`}
                    >
                      Ready-to-Drink (1:12)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setColdBrewMode('concentrate');
                        handleRatioChange(6);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                        coldBrewMode === 'concentrate'
                          ? 'bg-[#122118] text-white border-[#122118]'
                          : 'bg-white text-[#122118] border-[#B5AB92]'
                      }`}
                    >
                      Concentrate (1:6)
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <NumberStepper
                  label={method === 'espresso' ? 'Dry Coffee Dose' : 'Coffee Dose'}
                  value={doseG}
                  onChange={handleDoseChange}
                  unit="g"
                  step={0.5}
                  min={1}
                  max={500}
                />
                <NumberStepper
                  label={method === 'espresso' ? 'Output Ratio (1:X)' : 'Brew Ratio (1:X)'}
                  value={ratio}
                  onChange={handleRatioChange}
                  unit="x"
                  step={0.5}
                  min={1}
                  max={25}
                />
                <NumberStepper
                  label={method === 'espresso' ? 'Target Beverage Yield' : 'Total Water'}
                  value={waterG}
                  onChange={handleWaterChange}
                  unit="g"
                  step={method === 'espresso' ? 1 : 5}
                  min={5}
                  max={5000}
                />
              </div>

              {method === 'cold_brew' && coldBrewMode === 'concentrate' && (
                <div className="p-4 rounded-[12px] bg-[#F3E2C7]/60 border border-[#C69B62] space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">
                      Kalkulator Pengenceran Konsentrat (Saat Penyajian)
                    </p>
                    <Badge tone="caramel">1 : {dilutionWaterRatio} air/susu</Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                    <NumberStepper
                      label="Rasio Air Pengencer"
                      value={dilutionWaterRatio}
                      onChange={setDilutionWaterRatio}
                      unit="bagian"
                      step={0.5}
                      min={0.5}
                      max={5}
                    />
                    <div className="bg-[#FFFFFF] p-3 rounded-[10px] border border-[#C8BFA8]">
                      <p className="text-xs text-[#4A463F]">Contoh per 100ml konsentrat:</p>
                      <p className="text-sm font-bold text-[#122118] tabular-nums mt-0.5">
                        100ml konsentrat + {Math.round(100 * dilutionWaterRatio)}ml air ={' '}
                        {Math.round(100 * (1 + dilutionWaterRatio))}ml siap minum
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#DCD3C0]">
                <NumberStepper
                  label="Suhu Air"
                  value={tempC}
                  onChange={setTempC}
                  unit="°C"
                  step={1}
                  min={4}
                  max={100}
                />
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D2B21]">
                    Catatan Ukuran Gilingan
                  </label>
                  <input
                    type="text"
                    value={grindNote}
                    onChange={(e) => setGrindNote(e.target.value)}
                    placeholder="Misal: 1Zpresso ZP6 klik 4.5 / Medium-fine"
                    className="w-full min-h-[50px] px-3.5 rounded-[12px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium text-[#122118] focus:bg-[#FFFFFF] focus:border-[#122118]"
                  />
                </div>
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#122118]">
                    4. Tahapan Ekstraksi & Tuangan
                  </h3>
                  <p className="text-xs text-[#4A463F]">
                    Total estimasi waktu:{' '}
                    <strong className="tabular-nums">{formatSeconds(totalRecipeSeconds)}</strong>
                  </p>
                </div>
                <Button variant="secondary" size="sm" icon={Plus} onClick={handleAddStage}>
                  Tambah Tahap
                </Button>
              </div>

              <div className="space-y-3">
                {stages.map((st, idx) => (
                  <div
                    key={st.id}
                    className="p-3.5 rounded-[12px] bg-[#F4EFE4] border border-[#C8BFA8] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1">
                        <span className="w-6 h-6 rounded-full bg-[#122118] text-[#FFFFFF] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={st.name}
                          onChange={(e) => handleStageUpdate(st.id, 'name', e.target.value)}
                          className="font-bold text-sm text-[#122118] bg-transparent border-b border-transparent focus:border-[#122118] focus:outline-none w-full"
                        />
                      </div>
                      {stages.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveStage(st.id)}
                          aria-label="Hapus tahap"
                          className="text-[#8F2D27] hover:bg-[#F9E1DF] p-1 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#4A463F] mb-0.5">
                          Durasi Tahap (detik)
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={st.duration_s}
                          onChange={(e) =>
                            handleStageUpdate(
                              st.id,
                              'duration_s',
                              Math.max(1, Number(e.target.value))
                            )
                          }
                          className="w-full min-h-[38px] px-3 rounded-[8px] bg-[#FFFFFF] border border-[#B5AB92] text-sm font-bold text-[#122118] tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4A463F] mb-0.5">
                          Target Kumulatif ({method === 'espresso' ? 'yield g' : 'air g'})
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={st.target_water_g}
                          onChange={(e) =>
                            handleStageUpdate(
                              st.id,
                              'target_water_g',
                              Math.max(0, Number(e.target.value))
                            )
                          }
                          className="w-full min-h-[38px] px-3 rounded-[8px] bg-[#FFFFFF] border border-[#B5AB92] text-sm font-bold text-[#122118] tabular-nums"
                        />
                      </div>
                    </div>

                    <input
                      type="text"
                      value={st.instruction}
                      onChange={(e) => handleStageUpdate(st.id, 'instruction', e.target.value)}
                      placeholder="Instruksi singkat untuk tahap ini..."
                      className="w-full min-h-[36px] px-3 rounded-[8px] bg-[#FFFFFF] border border-[#C8BFA8] text-xs text-[#3D2B21]"
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card variant="forest" className="sticky top-6 space-y-5">
              <div>
                <Badge tone="caramel" className="mb-2">
                  Recipe Summary
                </Badge>
                <h3 className="font-serif text-2xl font-bold text-[#FFFFFF]">{recipeName}</h3>
                <p className="text-xs text-[#C8D4C2] mt-0.5">
                  {selectedBean
                    ? `${selectedBean.name} (${selectedBean.roaster})`
                    : 'Mode Seduh Bebas'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-[12px] bg-[#0B150F] border border-[#243B2E]">
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">
                    {method === 'espresso' ? 'Dry Dose' : 'Dose'}
                  </p>
                  <p className="text-xl font-bold text-[#FFFFFF] tabular-nums">{doseG}g</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">
                    {method === 'espresso' ? 'Target Yield' : 'Total Water'}
                  </p>
                  <p className="text-xl font-bold text-[#C69B62] tabular-nums">{waterG}g</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">Ratio</p>
                  <p className="text-base font-bold text-[#FFFFFF] tabular-nums">1 : {ratio}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#9EAE96] uppercase">Target Time</p>
                  <p className="text-base font-bold text-[#FFFFFF] tabular-nums">
                    {formatSeconds(totalRecipeSeconds)}
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-[#C8D4C2] leading-relaxed">
                Catatan: Resep ini adalah titik awal terukur (*starting point*). Hasil ekstraksi
                aktual dipengaruhi gilingan, kesegaran sangrai, dan komposisi air.
              </p>

              <div className="space-y-2.5 pt-1">
                <Button
                  variant="caramel"
                  size="lg"
                  icon={Play}
                  className="w-full"
                  onClick={handleStartGuidedBrew}
                >
                  Mulai Guided Timer
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  icon={Bookmark}
                  className="w-full bg-transparent text-[#FFFFFF] border-[#C8D4C2]/50 hover:bg-white/10"
                  onClick={handleSaveCurrentRecipe}
                >
                  Simpan Resep
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: GUIDED EXTRACTION TIMER */}
      {brewTab === 'timer' && (
        <div className="max-w-2xl mx-auto space-y-5">
          {confirmResetOpen && (
            <div className="fixed inset-0 z-50 bg-[#102018]/75 flex items-center justify-center p-4">
              <Card className="max-w-sm w-full space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#122118]">
                  Reset sesi seduh yang berjalan?
                </h3>
                <p className="text-sm text-[#4A463F]">
                  Waktu yang sudah berjalan akan dihapus dan tidak dicatat ke riwayat seduh.
                </p>
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setConfirmResetOpen(false)}>
                    Lanjutkan Seduh
                  </Button>
                  <Button variant="danger" size="sm" onClick={handleConfirmResetTimer}>
                    Ya, Reset Timer
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {!timerSession ? (
            <EmptyState
              icon={Timer}
              title="Belum ada sesi seduh aktif"
              description="Siapkan parameter dosis dan rasio pada kalkulator terlebih dahulu, lalu tekan Mulai Guided Timer."
              actionLabel="Buka Kalkulator"
              onAction={() => setBrewTab('calculator')}
            />
          ) : (
            <>
              <Card variant="forest" className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <Badge tone="caramel" className="mb-1.5">
                      {timerSession.recipe.method.toUpperCase()} •{' '}
                      {timerSession.status === 'paused' ? 'PAUSED' : 'BREWING'}
                    </Badge>
                    <h3 className="font-serif text-2xl font-bold text-[#FFFFFF]">
                      {timerSession.recipe.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setTimerModeDisplay((m) => (m === 'elapsed' ? 'countdown' : 'elapsed'))
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#0B150F] border border-[#243B2E] text-xs font-semibold text-[#C8D4C2] hover:text-white"
                    >
                      {timerModeDisplay === 'elapsed' ? 'Mode: Elapsed' : 'Mode: Countdown'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSoundEnabled((s) => !s)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                        soundEnabled
                          ? 'bg-[#C69B62] text-[#102018] border-[#C69B62]'
                          : 'bg-[#0B150F] text-[#C8D4C2] border-[#243B2E]'
                      }`}
                    >
                      Getar: {soundEnabled ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                <div className="bg-[#0B150F] border border-[#243B2E] rounded-[20px] p-6 text-center space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#9EAE96] font-bold">
                      {timerModeDisplay === 'elapsed' ? 'Elapsed Time' : 'Remaining Target'}
                    </p>
                    <p className="text-6xl sm:text-7xl font-bold text-[#FFFFFF] tabular-nums tracking-tight my-2">
                      {timerModeDisplay === 'elapsed'
                        ? formatSeconds(elapsedSeconds)
                        : formatSeconds(Math.max(0, activeTotalSeconds - elapsedSeconds))}
                    </p>
                    <p className="text-xs text-[#C8D4C2] tabular-nums">
                      Target Total: {formatSeconds(activeTotalSeconds)} • Dose:{' '}
                      {timerSession.recipe.dose_g}g
                    </p>
                  </div>

                  <div className="w-full h-2.5 bg-[#1E3527] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#C69B62] transition-all duration-300 rounded-full"
                      style={{
                        width: `${Math.min(
                          100,
                          (elapsedSeconds / Math.max(1, activeTotalSeconds)) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                {currentStageObj && (
                  <div className="bg-[#1B3023] border border-[#C69B62]/60 rounded-[16px] p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C69B62]">
                        Tahap {currentStageObj.index + 1} dari {stageTimeline.length}
                      </span>
                      <span className="text-sm font-bold text-[#FFFFFF] tabular-nums">
                        Target Kumulatif: {currentStageObj.target_water_g}g
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl font-bold text-[#FFFFFF]">
                      {currentStageObj.name}
                    </h4>
                    <p className="text-sm text-[#E8E0D0] leading-relaxed">
                      {currentStageObj.instruction}
                    </p>
                    {nextStageObj && (
                      <div className="pt-2 mt-2 border-t border-[#2D4A38] flex items-center justify-between text-xs text-[#9EAE96]">
                        <span>Berikutnya: {nextStageObj.name}</span>
                        <span className="tabular-nums">
                          Mulai {formatSeconds(nextStageObj.startSec)} →{' '}
                          {nextStageObj.target_water_g}g
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {timerSession.status === 'running' ? (
                    <Button variant="caramel" size="lg" icon={Pause} onClick={handlePauseTimer}>
                      Pause
                    </Button>
                  ) : (
                    <Button variant="caramel" size="lg" icon={Play} onClick={handleResumeTimer}>
                      Resume
                    </Button>
                  )}

                  <Button
                    variant="secondary"
                    size="lg"
                    icon={SkipForward}
                    disabled={!nextStageObj}
                    onClick={handleSkipToNextStage}
                  >
                    Skip Tahap
                  </Button>

                  <Button
                    variant="secondary"
                    size="lg"
                    icon={RotateCcw}
                    onClick={() => setConfirmResetOpen(true)}
                  >
                    Reset
                  </Button>

                  <Button
                    variant="primary"
                    size="lg"
                    icon={Check}
                    className="bg-[#4E8063] hover:bg-[#3F6B51] text-white"
                    onClick={handleFinishTimer}
                  >
                    Selesai
                  </Button>
                </div>
              </Card>

              <Card className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">
                  Jadwal Tahapan Resep
                </h4>
                <div className="space-y-2">
                  {stageTimeline.map((st) => {
                    const isDone = elapsedSeconds >= st.endSec;
                    const isCurrent = currentStageObj?.id === st.id;
                    return (
                      <div
                        key={st.id}
                        className={`p-3 rounded-[12px] border flex items-center justify-between ${
                          isCurrent
                            ? 'bg-[#F3E2C7]/60 border-[#C69B62] font-semibold'
                            : isDone
                            ? 'bg-[#DDE6D8]/50 border-[#9EAE96] text-[#4A463F]'
                            : 'bg-[#F4EFE4] border-[#DCD3C0]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-bold text-[#122118]">
                            {isDone ? '✓ ' : ''}
                            {st.name}
                          </p>
                          <p className="text-xs text-[#4A463F]">{st.instruction}</p>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <p className="text-xs font-bold text-[#122118] tabular-nums">
                            {st.target_water_g}g
                          </p>
                          <p className="text-[11px] text-[#4A463F] tabular-nums">
                            {formatSeconds(st.startSec)}–{formatSeconds(st.endSec)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </>
          )}
        </div>
      )}

      {/* SUB-TAB 3: SAVED RECIPES */}
      {brewTab === 'saved' && (
        <div className="space-y-4">
          {savedRecipes.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="Belum ada resep tersimpan"
              description="Simpan racikan rasio dan tahapan tuangan favorit Anda dari tab Kalkulator."
              actionLabel="Buat Resep Pertama"
              onAction={() => setBrewTab('calculator')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedRecipes.map((rec) => (
                <Card key={rec.id} className="flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge tone="forest">{rec.method.toUpperCase()}</Badge>
                      <Badge tone="neutral">{rec.provenance}</Badge>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#122118]">{rec.name}</h3>
                    <p className="text-xs font-semibold text-[#3D2B21]">
                      Biji: {rec.bean_name} • Rasio 1:{rec.ratio} ({rec.dose_g}g → {rec.water_g}g)
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#DCD3C0] flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleLoadRecipe(rec)}
                    >
                      Muat ke Kalkulator
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// 9. MAIN COMPLETE APPLICATION SHELL (PHASES 1 – 5)
// ----------------------------------------------------------------------------
export default function App() {
  const [showSplash, setShowSplash] = useState(false);
  const [route, setRoute] = useState('home'); // 'home' | 'beans' | 'equipment' | 'brew' | 'journal' | 'ai' | 'settings'
  const [selectedBeanIdForBrew, setSelectedBeanIdForBrew] = useState('bean-1');
  const [incomingRecipeForBrew, setIncomingRecipeForBrew] = useState(null);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const [beans, setBeans] = useState(() => {
    try {
      const saved = localStorage.getItem('brew_logic_beans_v1');
      return saved ? JSON.parse(saved) : SEED_BEANS;
    } catch {
      return SEED_BEANS;
    }
  });

  const [equipment, setEquipment] = useState(() => {
    try {
      const saved = localStorage.getItem('brew_logic_equipment_v1');
      return saved ? JSON.parse(saved) : SEED_EQUIPMENT;
    } catch {
      return SEED_EQUIPMENT;
    }
  });

  const [savedRecipes, setSavedRecipes] = useState(() => {
    try {
      const saved = localStorage.getItem('brew_logic_recipes_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [brewSessions, setBrewSessions] = useState(() => {
    try {
      const saved = localStorage.getItem('brew_logic_sessions_v1');
      return saved ? JSON.parse(saved) : SEED_SESSIONS;
    } catch {
      return SEED_SESSIONS;
    }
  });

  // Post-timer quick prompt for tasting note
  const [justFinishedSession, setJustFinishedSession] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('brew_logic_beans_v1', JSON.stringify(beans));
    } catch {
      // Ignore storage error
    }
  }, [beans]);

  useEffect(() => {
    try {
      localStorage.setItem('brew_logic_equipment_v1', JSON.stringify(equipment));
    } catch {
      // Ignore storage error
    }
  }, [equipment]);

  useEffect(() => {
    try {
      localStorage.setItem('brew_logic_recipes_v1', JSON.stringify(savedRecipes));
    } catch {
      // Ignore storage error
    }
  }, [savedRecipes]);

  useEffect(() => {
    try {
      localStorage.setItem('brew_logic_sessions_v1', JSON.stringify(brewSessions));
    } catch {
      // Ignore storage error
    }
  }, [brewSessions]);

  // Beans Filter & Modal States
  const [beanSearch, setBeanSearch] = useState('');
  const [beanRoastFilter, setBeanRoastFilter] = useState('all');
  const [beanStatusFilter, setBeanStatusFilter] = useState('active');
  const [beanModalOpen, setBeanModalOpen] = useState(false);
  const [editingBean, setEditingBean] = useState(null);
  const [selectedBeanDetail, setSelectedBeanDetail] = useState(null);

  // Equipment Filter & Modal States
  const [gearCategoryFilter, setGearCategoryFilter] = useState('all');
  const [gearModalOpen, setGearModalOpen] = useState(false);
  const [editingGear, setEditingGear] = useState(null);

  // Confirmation & Toast States
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const activeBeans = useMemo(() => beans.filter((b) => b.status === 'active'), [beans]);
  const activeGear = useMemo(() => equipment.filter((e) => e.status === 'active'), [equipment]);
  const isNewUser = beans.length === 0 && equipment.length === 0;

  const filteredBeans = useMemo(() => {
    return beans.filter((b) => {
      const matchStatus = beanStatusFilter === 'all' || b.status === beanStatusFilter;
      const matchRoast = beanRoastFilter === 'all' || b.roast_level === beanRoastFilter;
      const q = beanSearch.toLowerCase();
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.roaster.toLowerCase().includes(q) ||
        (b.origin_country && b.origin_country.toLowerCase().includes(q));
      return matchStatus && matchRoast && matchQuery;
    });
  }, [beans, beanStatusFilter, beanRoastFilter, beanSearch]);

  const filteredGear = useMemo(() => {
    return equipment.filter(
      (g) => gearCategoryFilter === 'all' || g.category === gearCategoryFilter
    );
  }, [equipment, gearCategoryFilter]);

  const handleSaveBean = (beanData) => {
    setBeans((prev) => {
      const exists = prev.some((b) => b.id === beanData.id);
      return exists ? prev.map((b) => (b.id === beanData.id ? beanData : b)) : [beanData, ...prev];
    });
    setBeanModalOpen(false);
    setEditingBean(null);
    showToast(`Biji kopi "${beanData.name}" tersimpan.`);
  };

  const handleAdjustBeanStock = (beanId, deltaG) => {
    setBeans((prev) =>
      prev.map((b) => {
        if (b.id !== beanId || b.remaining_g === null) return b;
        const nextRemaining = Math.max(0, Number((b.remaining_g + deltaG).toFixed(1)));
        return {
          ...b,
          remaining_g: nextRemaining,
          status: nextRemaining === 0 ? 'finished' : b.status,
        };
      })
    );
    if (selectedBeanDetail?.id === beanId) {
      setSelectedBeanDetail((prev) =>
        prev
          ? {
              ...prev,
              remaining_g: Math.max(0, Number(((prev.remaining_g || 0) + deltaG).toFixed(1))),
            }
          : null
      );
    }
    showToast(`Stok biji diperbarui (${deltaG > 0 ? `+${deltaG}g` : `${deltaG}g`}).`);
  };

  const handleDeleteBean = (bean) => {
    setConfirmDialog({
      title: `Hapus "${bean.name}"?`,
      description: 'Data biji kopi ini akan dihapus permanen dari inventaris Anda.',
      onConfirm: () => {
        setBeans((prev) => prev.filter((b) => b.id !== bean.id));
        if (selectedBeanDetail?.id === bean.id) setSelectedBeanDetail(null);
        setConfirmDialog(null);
        showToast('Biji kopi dihapus.');
      },
    });
  };

  const handleSaveGear = (gearData) => {
    setEquipment((prev) => {
      const exists = prev.some((g) => g.id === gearData.id);
      return exists ? prev.map((g) => (g.id === gearData.id ? gearData : g)) : [gearData, ...prev];
    });
    setGearModalOpen(false);
    setEditingGear(null);
    showToast(`Peralatan "${gearData.name}" tersimpan.`);
  };

  const handleToggleFavoriteGear = (gearId) => {
    setEquipment((prev) =>
      prev.map((g) => (g.id === gearId ? { ...g, is_favorite: !g.is_favorite } : g))
    );
  };

  const handleDeleteGear = (gear) => {
    setConfirmDialog({
      title: `Hapus "${gear.name}"?`,
      description: 'Alat ini akan dihapus dari daftar perlengkapan seduh Anda.',
      onConfirm: () => {
        setEquipment((prev) => prev.filter((g) => g.id !== gear.id));
        setConfirmDialog(null);
        showToast('Peralatan dihapus.');
      },
    });
  };

  const handleSaveRecipe = (rec) => {
    setSavedRecipes((prev) => [rec, ...prev]);
  };

  const handleCompleteBrewSession = (session) => {
    setBrewSessions((prev) => [session, ...prev]);
    if (session.recipe.bean_id && session.recipe.dose_g > 0) {
      handleAdjustBeanStock(session.recipe.bean_id, -session.recipe.dose_g);
    }
    setJustFinishedSession(session);
  };

  const handleSaveTastingNote = (sessionId, note) => {
    setBrewSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, tasting_note: note } : s))
    );
    showToast('Tasting note berhasil disimpan ke Journal!');
  };

  const handleDuplicateRecipeToBrew = (recipe) => {
    setIncomingRecipeForBrew({
      ...recipe,
      name: `${recipe.name} (Variasi)`,
    });
    setRoute('brew');
    showToast('Variasi resep dimuat ke kalkulator.');
  };

  // Phase 5: Export Data Backup (JSON)
  const handleExportJSON = () => {
    const exportPayload = {
      exported_at: new Date().toISOString(),
      app: 'Brew Logic MVP',
      beans,
      equipment,
      savedRecipes,
      brewSessions,
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brew-logic-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh.');
  };

  const handleCopyLogoSvg = () => {
    try {
      navigator.clipboard.writeText(BRAND_LOGO_SVG_STRING);
      showToast('Kode SVG Logo Brew Logic disalin!');
    } catch {
      showToast('Gagal menyalin SVG.');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'beans', label: 'Beans', icon: Package },
    { id: 'brew', label: 'Brew', icon: Coffee, prominent: true },
    { id: 'equipment', label: 'Gear', icon: Wrench },
    { id: 'journal', label: 'Journal', icon: BookOpen },
    { id: 'ai', label: 'Brew Logic', icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-[#E8E0D0] text-[#122118] font-sans flex flex-col md:flex-row pb-24 md:pb-0">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;600;700&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-sans { font-family: 'DM Sans', system-ui, -apple-system, sans-serif; }
      `}</style>

      {showSplash && <V60SplashOverlay onComplete={() => setShowSplash(false)} />}

      {/* Post-Timer Tasting Note Prompt Modal */}
      {justFinishedSession && (
        <TastingNoteModal
          session={justFinishedSession}
          onSaveNote={(sessionId, note) => {
            handleSaveTastingNote(sessionId, note);
            setJustFinishedSession(null);
            setRoute('journal');
          }}
          onClose={() => {
            setJustFinishedSession(null);
            showToast('Sesi seduh tersimpan di Journal.');
          }}
        />
      )}

      {toastMsg && (
        <div className="fixed top-4 right-4 z-50 bg-[#122118] text-[#FFFFFF] px-4 py-3 rounded-[12px] shadow-xl border border-[#C69B62] flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#C69B62] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {confirmDialog && (
        <div className="fixed inset-0 z-50 bg-[#102018]/70 flex items-center justify-center p-4">
          <Card className="max-w-sm w-full space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#122118]">{confirmDialog.title}</h3>
            <p className="text-sm text-[#4A463F]">{confirmDialog.description}</p>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setConfirmDialog(null)}>
                Batal
              </Button>
              <Button variant="danger" size="sm" onClick={confirmDialog.onConfirm}>
                Ya, Hapus
              </Button>
            </div>
          </Card>
        </div>
      )}

      {beanModalOpen && (
        <BeanFormModal
          initialBean={editingBean}
          onSave={handleSaveBean}
          onClose={() => {
            setBeanModalOpen(false);
            setEditingBean(null);
          }}
        />
      )}

      {gearModalOpen && (
        <EquipmentFormModal
          initialGear={editingGear}
          onSave={handleSaveGear}
          onClose={() => {
            setGearModalOpen(false);
            setEditingGear(null);
          }}
        />
      )}

      {selectedBeanDetail && (
        <div className="fixed inset-0 z-40 bg-[#102018]/65 flex justify-end">
          <div className="bg-[#FFFFFF] border-l border-[#C8BFA8] w-full max-w-md h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge tone="caramel" className="mb-2">
                    {ROAST_LEVELS.find((r) => r.value === selectedBeanDetail.roast_level)?.label} Roast
                  </Badge>
                  <h3 className="font-serif text-3xl font-bold text-[#122118]">
                    {selectedBeanDetail.name}
                  </h3>
                  <p className="text-sm text-[#3D2B21] font-semibold">
                    {selectedBeanDetail.roaster}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedBeanDetail(null)}
                  aria-label="Tutup detail"
                  className="w-9 h-9 rounded-full bg-[#EFE9DC] flex items-center justify-center text-[#122118] hover:bg-[#DCD3C0]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#F4EFE4] border border-[#C8BFA8] rounded-[14px] p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#3D2B21] font-bold">
                    Sisa Biji Kopi
                  </p>
                  <p className="text-2xl font-bold text-[#122118] tabular-nums mt-0.5">
                    {selectedBeanDetail.remaining_g !== null
                      ? `${selectedBeanDetail.remaining_g}g`
                      : 'Tidak dicatat'}
                    {selectedBeanDetail.bag_size_g && (
                      <span className="text-xs font-medium text-[#4A463F]">
                        {' '}
                        / {selectedBeanDetail.bag_size_g}g
                      </span>
                    )}
                  </p>
                </div>
                {selectedBeanDetail.remaining_g !== null && (
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleAdjustBeanStock(selectedBeanDetail.id, -15)}
                    >
                      -15g
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleAdjustBeanStock(selectedBeanDetail.id, 15)}
                    >
                      +15g
                    </Button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-[#F4EFE4] p-3 rounded-[12px] border border-[#DCD3C0]">
                  <span className="text-xs text-[#4A463F] block font-medium">Origin</span>
                  <span className="font-bold text-[#122118]">
                    {selectedBeanDetail.origin_country || '—'}
                  </span>
                </div>
                <div className="bg-[#F4EFE4] p-3 rounded-[12px] border border-[#DCD3C0]">
                  <span className="text-xs text-[#4A463F] block font-medium">Proses</span>
                  <span className="font-bold text-[#122118]">
                    {selectedBeanDetail.process || '—'}
                  </span>
                </div>
                <div className="bg-[#F4EFE4] p-3 rounded-[12px] border border-[#DCD3C0]">
                  <span className="text-xs text-[#4A463F] block font-medium">Varietas</span>
                  <span className="font-bold text-[#122118]">
                    {selectedBeanDetail.variety || '—'}
                  </span>
                </div>
                <div className="bg-[#F4EFE4] p-3 rounded-[12px] border border-[#DCD3C0]">
                  <span className="text-xs text-[#4A463F] block font-medium">Roast Date</span>
                  <span className="font-bold text-[#122118] tabular-nums">
                    {selectedBeanDetail.roast_date || '—'}
                  </span>
                </div>
              </div>

              {selectedBeanDetail.roaster_tasting_notes?.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-2">
                    Roaster Tasting Notes
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedBeanDetail.roaster_tasting_notes.map((note, idx) => (
                      <Badge key={idx} tone="sage">
                        {note}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedBeanDetail.user_tasting_notes && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3D2B21] mb-1">
                    Catatan Brewer
                  </p>
                  <p className="text-sm text-[#122118] bg-[#F4EFE4] p-3.5 rounded-[12px] border border-[#DCD3C0] leading-relaxed">
                    {selectedBeanDetail.user_tasting_notes}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-5 mt-6 border-t border-[#C8BFA8] flex flex-col gap-2">
              <Button
                variant="caramel"
                icon={Flame}
                onClick={() => {
                  setSelectedBeanIdForBrew(selectedBeanDetail.id);
                  setSelectedBeanDetail(null);
                  setRoute('brew');
                }}
              >
                Seduh Biji Kopi Ini
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Edit3}
                  className="flex-1"
                  onClick={() => {
                    setEditingBean(selectedBeanDetail);
                    setSelectedBeanDetail(null);
                    setBeanModalOpen(true);
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  className="text-[#8F2D27]"
                  onClick={() => handleDeleteBean(selectedBeanDetail)}
                >
                  Hapus
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP COMPACT SIDEBAR WITH CUSTOM BRAND LOGO */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[#122118] text-[#F6F2E9] border-r border-[#243B2E] z-30">
        <div className="p-6 flex items-center justify-between border-b border-[#243B2E]">
          <div className="flex items-center gap-3">
            <BrewLogicLogo size={38} />
            <div>
              <span className="font-serif text-xl font-bold text-[#FFFFFF] block leading-none">
                Brew Logic
              </span>
              <span className="text-[11px] text-[#C8D4C2]">Personal Coffee Lab</span>
            </div>
          </div>
        </div>

        <nav aria-label="Sidebar Navigation" className="flex-1 px-3 py-5 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setRoute(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-[12px] text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#C69B62] text-[#102018] font-bold shadow-sm'
                    : 'text-[#D6DFD1] hover:bg-white/10 hover:text-[#FFFFFF]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#243B2E] space-y-2">
          <div className="px-3.5 py-1.5 flex items-center gap-2 text-[11px] text-[#C8D4C2]">
            {isOnline ? (
              <>
                <Wifi className="w-3.5 h-3.5 text-[#9EAE96]" />
                <span>Online • Local-First Synced</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5 text-[#C69B62]" />
                <span>Offline Mode (Core Ready)</span>
              </>
            )}
          </div>
          <button
            onClick={() => setRoute('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-xs font-semibold transition-colors ${
              route === 'settings'
                ? 'bg-white/15 text-[#FFFFFF]'
                : 'text-[#C8D4C2] hover:text-[#FFFFFF]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Settings, Logo & Export</span>
          </button>
          <button
            onClick={() => setShowSplash(true)}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-[10px] text-xs text-[#C69B62] hover:bg-white/5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Putar V60 Splash</span>
          </button>
        </div>
      </aside>

      {/* MOBILE TOP BAR WITH CUSTOM BRAND LOGO */}
      <header className="md:hidden bg-[#FFFFFF] border-b border-[#C8BFA8] px-4 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-2.5">
          <BrewLogicLogo size={34} />
          <span className="font-serif text-xl font-bold text-[#122118]">Brew Logic</span>
        </div>
        <div className="flex items-center gap-2">
          {!isOnline && <Badge tone="caramel">Offline</Badge>}
          <button
            onClick={() => setRoute('settings')}
            aria-label="Pengaturan"
            className="w-10 h-10 rounded-full bg-[#EFE9DC] border border-[#C8BFA8] flex items-center justify-center text-[#122118]"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MAIN CONTENT VIEWPORT */}
      <main className="flex-1 md:pl-64">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {/* ROUTE 1: HOME */}
          {route === 'home' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#3D2B21] font-bold mb-1">
                    Know your beans • Brew with intention
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#122118]">
                    {isNewUser ? 'Welcome, Brewer.' : 'Welcome back, Brewer.'}
                  </h1>
                  <p className="text-sm font-medium text-[#4A463F] mt-1">
                    Your next good cup starts here.
                  </p>
                </div>

                <Button variant="caramel" size="md" icon={Flame} onClick={() => setRoute('brew')}>
                  Brew Now
                </Button>
              </div>

              {isNewUser ? (
                <Card variant="forest" className="p-6 sm:p-8 space-y-6">
                  <div className="max-w-xl">
                    <Badge tone="caramel" className="mb-3">
                      Guided Setup
                    </Badge>
                    <h2 className="font-serif text-3xl font-bold text-[#FFFFFF]">
                      Siapkan Ruang Seduh Digital Anda
                    </h2>
                    <p className="text-sm text-[#D6DFD1] mt-2 leading-relaxed">
                      Catat biji kopi dan peralatan yang Anda miliki agar kalkulator dan Brew Logic AI
                      dapat menyesuaikan resep dengan alat nyata di rumah Anda.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      onClick={() => {
                        setEditingBean(null);
                        setBeanModalOpen(true);
                      }}
                      className="p-4 rounded-[14px] bg-white/10 hover:bg-white/15 border border-white/20 text-left transition-colors"
                    >
                      <Package className="w-5 h-5 text-[#C69B62] mb-2" />
                      <p className="font-bold text-sm text-[#FFFFFF]">1. Tambah Biji Kopi</p>
                      <p className="text-xs text-[#C8D4C2] mt-1">Catat roaster, origin & roast</p>
                    </button>

                    <button
                      onClick={() => {
                        setEditingGear(null);
                        setGearModalOpen(true);
                      }}
                      className="p-4 rounded-[14px] bg-white/10 hover:bg-white/15 border border-white/20 text-left transition-colors"
                    >
                      <Wrench className="w-5 h-5 text-[#C69B62] mb-2" />
                      <p className="font-bold text-sm text-[#FFFFFF]">2. Tambah Peralatan</p>
                      <p className="text-xs text-[#C8D4C2] mt-1">Dripper, grinder, timbangan</p>
                    </button>

                    <button
                      onClick={() => setRoute('brew')}
                      className="p-4 rounded-[14px] bg-[#C69B62] text-[#102018] text-left transition-transform hover:scale-[1.01]"
                    >
                      <Flame className="w-5 h-5 text-[#102018] mb-2" />
                      <p className="font-bold text-sm">3. Langsung Menyeduh</p>
                      <p className="text-xs text-[#102018]/80 mt-1">Mulai tanpa simpan inventaris</p>
                    </button>
                  </div>
                </Card>
              ) : (
                <>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                    <Card
                      onClick={() => setRoute('brew')}
                      className="bg-[#122118] text-[#FFFFFF] border-[#122118]"
                    >
                      <div className="w-9 h-9 rounded-[10px] bg-[#C69B62] text-[#102018] flex items-center justify-center mb-3">
                        <Flame className="w-5 h-5" />
                      </div>
                      <p className="font-bold text-sm">Brew Now</p>
                      <p className="text-xs text-[#C8D4C2] mt-0.5">Kalkulator & Timer</p>
                    </Card>

                    <Card onClick={() => setRoute('beans')}>
                      <div className="w-9 h-9 rounded-[10px] bg-[#EFE9DC] border border-[#C8BFA8] text-[#3D2B21] flex items-center justify-center mb-3">
                        <Package className="w-5 h-5" />
                      </div>
                      <p className="font-bold text-sm text-[#122118]">Explore Beans</p>
                      <p className="text-xs font-medium text-[#4A463F] mt-0.5">
                        {activeBeans.length} biji aktif
                      </p>
                    </Card>

                    <Card onClick={() => setRoute('journal')}>
                      <div className="w-9 h-9 rounded-[10px] bg-[#EFE9DC] border border-[#C8BFA8] text-[#3D2B21] flex items-center justify-center mb-3">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <p className="font-bold text-sm text-[#122118]">Tasting Journal</p>
                      <p className="text-xs font-medium text-[#4A463F] mt-0.5">
                        {brewSessions.length} catatan seduh
                      </p>
                    </Card>

                    <Card onClick={() => setRoute('ai')}>
                      <div className="w-9 h-9 rounded-[10px] bg-[#F3E2C7] border border-[#C69B62] text-[#3D2B21] flex items-center justify-center mb-3">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <p className="font-bold text-sm text-[#122118]">Ask Brew Logic</p>
                      <p className="text-xs font-medium text-[#4A463F] mt-0.5">
                        AI + Web Research
                      </p>
                    </Card>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="font-serif text-2xl font-bold text-[#122118]">
                        Your Coffee Shelf
                      </h2>
                      <button
                        onClick={() => setRoute('beans')}
                        className="text-xs font-bold text-[#3D2B21] hover:text-[#122118] flex items-center gap-1"
                      >
                        Lihat semua ({beans.length}) <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeBeans.slice(0, 4).map((bean) => {
                        const isLow = bean.remaining_g !== null && bean.remaining_g <= 40;
                        return (
                          <Card
                            key={bean.id}
                            onClick={() => setSelectedBeanDetail(bean)}
                            className="flex flex-col justify-between gap-3"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-xs font-bold text-[#3D2B21]">{bean.roaster}</p>
                                <h3 className="font-serif text-xl font-bold text-[#122118]">
                                  {bean.name}
                                </h3>
                              </div>
                              <Badge tone={isLow ? 'error' : 'sage'}>
                                {bean.remaining_g !== null ? `${bean.remaining_g}g sisa` : 'Aktif'}
                              </Badge>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4A463F]">
                              <span>{bean.origin_country || 'Origin tidak dicatat'}</span>
                              {bean.process && <span>• {bean.process}</span>}
                              <span>• {bean.roast_level}</span>
                            </div>
                          </Card>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="font-serif text-2xl font-bold text-[#122118]">
                        Recent Experiments
                      </h2>
                      <button
                        onClick={() => setRoute('journal')}
                        className="text-xs font-bold text-[#3D2B21] hover:text-[#122118] flex items-center gap-1"
                      >
                        Buka Journal <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {brewSessions.slice(0, 2).map((sess) => (
                        <Card
                          key={sess.id}
                          onClick={() => setRoute('journal')}
                          className="space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <Badge tone="forest">{sess.recipe.method.toUpperCase()}</Badge>
                            {sess.tasting_note && (
                              <span className="text-xs font-bold text-[#3D2B21] flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 fill-[#C69B62] text-[#C69B62]" />
                                {sess.tasting_note.overall_rating}/5
                              </span>
                            )}
                          </div>
                          <p className="font-serif text-xl font-bold text-[#122118]">
                            {sess.recipe.name}
                          </p>
                          <p className="text-xs text-[#4A463F]">
                            {sess.recipe.bean_name} • {sess.recipe.dose_g}g / {sess.recipe.water_g}g
                          </p>
                        </Card>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ROUTE 2: BEAN INVENTORY */}
          {route === 'beans' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#3D2B21] font-bold mb-1">
                    Inventory • Coffee Beans
                  </p>
                  <h1 className="font-serif text-3xl font-bold text-[#122118]">Rak Biji Kopi</h1>
                </div>

                <Button
                  variant="primary"
                  icon={Plus}
                  onClick={() => {
                    setEditingBean(null);
                    setBeanModalOpen(true);
                  }}
                >
                  Tambah Biji Kopi
                </Button>
              </div>

              <Card className="p-4 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#4A463F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={beanSearch}
                    onChange={(e) => setBeanSearch(e.target.value)}
                    placeholder="Cari nama kopi, roaster, atau origin..."
                    className="w-full min-h-[42px] pl-10 pr-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm text-[#122118] placeholder-[#5C574F] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#122118]"
                  />
                </div>

                <select
                  value={beanRoastFilter}
                  onChange={(e) => setBeanRoastFilter(e.target.value)}
                  aria-label="Filter Roast Level"
                  className="min-h-[42px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium text-[#122118] focus:bg-[#FFFFFF]"
                >
                  <option value="all">Semua Roast</option>
                  {ROAST_LEVELS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>

                <select
                  value={beanStatusFilter}
                  onChange={(e) => setBeanStatusFilter(e.target.value)}
                  aria-label="Filter Status"
                  className="min-h-[42px] px-3 rounded-[10px] bg-[#F4EFE4] border border-[#B5AB92] text-sm font-medium text-[#122118] focus:bg-[#FFFFFF]"
                >
                  <option value="active">Status: Aktif</option>
                  <option value="finished">Status: Habis</option>
                  <option value="all">Semua Status</option>
                </select>
              </Card>

              {filteredBeans.length === 0 ? (
                <EmptyState
                  icon={Package}
                  title="Tidak ada biji kopi yang cocok"
                  description="Tambahkan biji kopi baru ke inventaris Anda atau ubah filter pencarian."
                  actionLabel="Tambah Biji Kopi"
                  onAction={() => {
                    setEditingBean(null);
                    setBeanModalOpen(true);
                  }}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredBeans.map((bean) => {
                    const isLow =
                      bean.status === 'active' &&
                      bean.remaining_g !== null &&
                      bean.remaining_g <= 40;
                    return (
                      <Card
                        key={bean.id}
                        onClick={() => setSelectedBeanDetail(bean)}
                        className="flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-xs font-bold uppercase tracking-wider text-[#3D2B21]">
                                {bean.roaster}
                              </span>
                              <h3 className="font-serif text-2xl font-bold text-[#122118]">
                                {bean.name}
                              </h3>
                            </div>
                            <Badge
                              tone={
                                bean.status === 'finished'
                                  ? 'neutral'
                                  : isLow
                                  ? 'error'
                                  : 'sage'
                              }
                            >
                              {bean.status === 'finished'
                                ? 'Habis'
                                : bean.remaining_g !== null
                                ? `${bean.remaining_g}g`
                                : 'Aktif'}
                            </Badge>
                          </div>

                          <p className="text-xs font-medium text-[#4A463F]">
                            {bean.origin_country || 'Origin tidak dicatat'}
                            {bean.process ? ` • ${bean.process}` : ''} •{' '}
                            {ROAST_LEVELS.find((r) => r.value === bean.roast_level)?.label}
                          </p>

                          {bean.roaster_tasting_notes?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {bean.roaster_tasting_notes.map((n, idx) => (
                                <span
                                  key={idx}
                                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#EFE9DC] text-[#3D2B21] border border-[#C8BFA8]"
                                >
                                  {n}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#DCD3C0] flex items-center justify-between">
                          <span className="text-xs font-medium text-[#4A463F]">
                            Klik kartu untuk detail & stok
                          </span>
                          <span className="text-xs font-bold text-[#122118] flex items-center gap-1">
                            Detail <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ROUTE 3: EQUIPMENT INVENTORY */}
          {route === 'equipment' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#3D2B21] font-bold mb-1">
                    Inventory • Brewing Gear
                  </p>
                  <h1 className="font-serif text-3xl font-bold text-[#122118]">Peralatan Seduh</h1>
                </div>

                <Button
                  variant="primary"
                  icon={Plus}
                  onClick={() => {
                    setEditingGear(null);
                    setGearModalOpen(true);
                  }}
                >
                  Tambah Peralatan
                </Button>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {[{ value: 'all', label: 'Semua Alat' }, ...EQUIPMENT_CATEGORIES].map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setGearCategoryFilter(cat.value)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${
                      gearCategoryFilter === cat.value
                        ? 'bg-[#122118] text-[#FFFFFF] border-[#122118]'
                        : 'bg-[#FFFFFF] text-[#3D2B21] border-[#B5AB92] hover:border-[#122118]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {filteredGear.length === 0 ? (
                <EmptyState
                  icon={Scale}
                  title="Belum ada peralatan di kategori ini"
                  description="Catat dripper, grinder, ketel, dan timbangan Anda agar rekomendasi resep sesuai dengan perlengkapan nyata."
                  actionLabel="Tambah Peralatan"
                  onAction={() => {
                    setEditingGear(null);
                    setGearModalOpen(true);
                  }}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredGear.map((gear) => (
                    <Card key={gear.id} className="flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Badge tone="neutral" className="mb-1.5">
                              {EQUIPMENT_CATEGORIES.find((c) => c.value === gear.category)?.label ||
                                gear.category}
                            </Badge>
                            <h3 className="font-serif text-2xl font-bold text-[#122118]">
                              {gear.name}
                            </h3>
                            {gear.brand && (
                              <p className="text-xs font-bold text-[#3D2B21]">{gear.brand}</p>
                            )}
                          </div>

                          <button
                            onClick={() => handleToggleFavoriteGear(gear.id)}
                            aria-label="Tandai favorit"
                            className="p-2 rounded-lg hover:bg-[#EFE9DC]"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                gear.is_favorite
                                  ? 'fill-[#C69B62] text-[#C69B62]'
                                  : 'text-[#6E6A61]'
                              }`}
                            />
                          </button>
                        </div>

                        {gear.notes && (
                          <p className="text-xs text-[#122118] bg-[#F4EFE4] p-3 rounded-[10px] border border-[#DCD3C0] leading-relaxed">
                            {gear.notes}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {gear.compatible_methods.map((m) => (
                            <Badge key={m} tone="sage">
                              {BREW_METHODS.find((bm) => bm.value === m)?.label || m}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#DCD3C0] flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={Edit3}
                          onClick={() => {
                            setEditingGear(gear);
                            setGearModalOpen(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={Trash2}
                          className="text-[#8F2D27]"
                          onClick={() => handleDeleteGear(gear)}
                        >
                          Hapus
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ROUTE 4: BREW CALCULATOR & GUIDED TIMER (PHASE 2) */}
          {route === 'brew' && (
            <BrewWorkspace
              beans={beans}
              equipment={equipment}
              selectedBeanId={selectedBeanIdForBrew}
              setSelectedBeanId={setSelectedBeanIdForBrew}
              incomingRecipe={incomingRecipeForBrew}
              clearIncomingRecipe={() => setIncomingRecipeForBrew(null)}
              savedRecipes={savedRecipes}
              onSaveRecipe={handleSaveRecipe}
              onCompleteBrewSession={handleCompleteBrewSession}
              showToast={showToast}
            />
          )}

          {/* ROUTE 5: TASTING JOURNAL & COMPARISON (PHASE 3) */}
          {route === 'journal' && (
            <JournalWorkspace
              sessions={brewSessions}
              beans={beans}
              onSaveTastingNote={handleSaveTastingNote}
              onDuplicateRecipeToBrew={handleDuplicateRecipeToBrew}
              onGoBrew={() => setRoute('brew')}
            />
          )}

          {/* ROUTE 6: BREW LOGIC AI ASSISTANT (PHASE 4) */}
          {route === 'ai' && (
            <BrewLogicAIWorkspace
              beans={beans}
              equipment={equipment}
              sessions={brewSessions}
              onApplyAIRecipeToBrew={(aiRec) => {
                setIncomingRecipeForBrew(aiRec);
                setRoute('brew');
                showToast('Resep AI dimuat ke Kalkulator!');
              }}
              onGoManualCalc={() => setRoute('brew')}
            />
          )}

          {/* ROUTE 7: SETTINGS, BRAND LOGO & EXPORT (PHASE 5) */}
          {route === 'settings' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#3D2B21] font-bold mb-1">
                  Phase 5 • Brand Identity & Data Management
                </p>
                <h1 className="font-serif text-3xl font-bold text-[#122118]">
                  Pengaturan & Aset Brand
                </h1>
              </div>

              {/* Brand Logo Showcase & Export */}
              <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <BrewLogicLogo size={64} className="shadow-md" />
                  <div>
                    <Badge tone="caramel" className="mb-1">
                      Official Mark
                    </Badge>
                    <h3 className="font-serif text-2xl font-bold text-[#122118]">
                      Brew Logic Brand Logo
                    </h3>
                    <p className="text-xs text-[#4A463F] mt-0.5 max-w-md">
                      Simbol geometris V60 dripper dengan garis ekstraksi emas dan tetesan hasil
                      seduh. Siap digunakan untuk ikon aplikasi PWA & favicon.
                    </p>
                  </div>
                </div>
                <Button variant="primary" size="sm" icon={Copy} onClick={handleCopyLogoSvg}>
                  Salin Kode SVG
                </Button>
              </Card>

              {/* Data Backup & Export */}
              <Card className="space-y-3">
                <h3 className="font-serif text-xl font-bold text-[#122118]">
                  Backup & Export Data (JSON)
                </h3>
                <p className="text-sm font-medium text-[#4A463F]">
                  Unduh seluruh koleksi biji kopi, peralatan, resep tersimpan, dan catatan jurnal
                  tasting Anda dalam format JSON.
                </p>
                <div>
                  <Button variant="secondary" size="sm" icon={Download} onClick={handleExportJSON}>
                    Export Seluruh Data (.json)
                  </Button>
                </div>
              </Card>

              {/* Demo & Reset Controls */}
              <Card className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#122118]">
                  Simulasi Onboarding & Reset Data Lokal
                </h3>
                <p className="text-sm font-medium text-[#4A463F]">
                  Gunakan kontrol ini untuk menguji tampilan New User (inventaris kosong) atau
                  mengembalikan data contoh bawaan.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setBeans([]);
                      setEquipment([]);
                      setSavedRecipes([]);
                      setBrewSessions([]);
                      setRoute('home');
                      showToast('Inventaris dikosongkan (Mode New User).');
                    }}
                  >
                    Kosongkan Semua (Test New User)
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setBeans(SEED_BEANS);
                      setEquipment(SEED_EQUIPMENT);
                      setBrewSessions(SEED_SESSIONS);
                      setRoute('home');
                      showToast('Data contoh berhasil dipulihkan.');
                    }}
                  >
                    Pulihkan Data Contoh
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav
        aria-label="Navigasi Mobile"
        className="md:hidden fixed bottom-0 inset-x-0 bg-[#FFFFFF] border-t border-[#C8BFA8] px-2 py-2 flex items-center justify-around z-30 shadow-[0_-4px_12px_rgba(18,33,24,0.06)]"
      >
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'beans', label: 'Beans', icon: Package },
          { id: 'brew', label: 'Brew', icon: Coffee, prominent: true },
          { id: 'journal', label: 'Journal', icon: BookOpen },
          { id: 'ai', label: 'Brew Logic', icon: Sparkles },
        ].map((item) => {
          const Icon = item.icon;
          const active = route === item.id;
          if (item.prominent) {
            return (
              <button
                key={item.id}
                onClick={() => setRoute(item.id)}
                className="flex flex-col items-center -mt-6"
              >
                <div className="w-13 h-13 p-3.5 rounded-full bg-[#122118] text-[#C69B62] shadow-lg border-4 border-[#E8E0D0] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold text-[#122118] mt-1">{item.label}</span>
              </button>
            );
          }
          return (
            <button
              key={item.id}
              onClick={() => setRoute(item.id)}
              className={`flex flex-col items-center py-1 px-2 rounded-lg transition-colors ${
                active ? 'text-[#122118] font-bold' : 'text-[#4A463F]'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[11px]">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
```
