// Shared atomic components for WEB2 prototype
// Icons are simple line/filled SVGs — kept inline for control.

const I = ({ size = 24, color = 'currentColor', stroke = 2, children, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color}
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

const Icon = {
  Home: (p) => <I {...p}><path d="M3 11l9-8 9 8v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2v-9z"/></I>,
  HomeFill: (p) => <I {...p} fill="currentColor" stroke="none"><path d="M3 11l9-8 9 8v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2v-9z"/></I>,
  Game: (p) => <I {...p}><rect x="2" y="6" width="20" height="12" rx="4"/><circle cx="8" cy="12" r="0.5" fill="currentColor"/><path d="M6 10v4M8 12h-4"/><circle cx="16" cy="11" r="1.5" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/></I>,
  GameFill: (p) => <I {...p} fill="currentColor" stroke="currentColor"><rect x="2" y="6" width="20" height="12" rx="4"/></I>,
  Search: (p) => <I {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></I>,
  SearchFill: (p) => <I {...p} stroke="currentColor"><circle cx="11" cy="11" r="7" fill="currentColor" stroke="currentColor"/><path d="m21 21-4.3-4.3" stroke="currentColor"/></I>,
  Chat: (p) => <I {...p}><path d="M21 12a8 8 0 01-12 7l-5 2 1.5-5A8 8 0 1121 12z"/></I>,
  ChatFill: (p) => <I {...p} fill="currentColor" stroke="none"><path d="M21 12a8 8 0 01-12 7l-5 2 1.5-5A8 8 0 1121 12z"/></I>,
  User: (p) => <I {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0114 0v1"/></I>,
  UserFill: (p) => <I {...p} fill="currentColor" stroke="none"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0114 0v1z"/></I>,
  Bell: (p) => <I {...p}><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8z"/><path d="M10 21a2 2 0 004 0"/></I>,
  Coin: (p) => <I {...p} fill="currentColor" stroke="none"><circle cx="12" cy="12" r="10"/></I>,
  Back: (p) => <I {...p}><path d="M15 18l-6-6 6-6"/></I>,
  Plus: (p) => <I {...p}><path d="M12 5v14M5 12h14"/></I>,
  Close: (p) => <I {...p}><path d="M18 6L6 18M6 6l12 12"/></I>,
  Heart: (p) => <I {...p}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></I>,
  HeartFill: (p) => <I {...p} fill="currentColor" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></I>,
  Star: (p) => <I {...p} fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></I>,
  Play: (p) => <I {...p} fill="currentColor" stroke="none"><path d="M5 3l14 9-14 9V3z"/></I>,
  Share: (p) => <I {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></I>,
  Send: (p) => <I {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></I>,
  Trophy: (p) => <I {...p}><path d="M6 9a4 4 0 008 0V3H6v6zM4 3h2v6a4 4 0 01-4-4V3h2zM18 3h2v2a4 4 0 01-4 4V3zM10 17h4M9 21h6M12 14v3"/></I>,
  TrophyFill: (p) => <I {...p} fill="currentColor" stroke="currentColor"><path d="M6 3h12v6a6 6 0 01-12 0V3zM10 17h4v4h-4z"/></I>,
  Filter: (p) => <I {...p}><path d="M3 6h18M6 12h12M10 18h4"/></I>,
  Settings: (p) => <I {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 008 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H2a2 2 0 010-4h.09A1.65 1.65 0 004.6 8a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V2a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H22a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></I>,
  Logout: (p) => <I {...p}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></I>,
  Chevron: (p) => <I {...p}><path d="M9 18l6-6-6-6"/></I>,
  Edit: (p) => <I {...p}><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></I>,
  Image: (p) => <I {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="1.5" fill="currentColor"/><path d="M21 15l-5-5L5 21"/></I>,
  Lock: (p) => <I {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></I>,
  Mail: (p) => <I {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6 10-6"/></I>,
  Eye: (p) => <I {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></I>,
  Check: (p) => <I {...p}><path d="M20 6L9 17l-5-5"/></I>,
  Mic: (p) => <I {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0014 0M12 18v4M8 22h8"/></I>,
  Smile: (p) => <I {...p}><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></I>,
  Trash: (p) => <I {...p}><path d="M3 6h18M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></I>,
  Globe: (p) => <I {...p}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/></I>,
  Gift: (p) => <I {...p}><rect x="3" y="8" width="18" height="14" rx="2"/><path d="M12 8v14M3 12h18M16 8a4 4 0 00-4-4 4 4 0 00-4 4"/></I>,
  Sparkle: (p) => <I {...p} fill="currentColor" stroke="none"><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z"/></I>,
  More: (p) => <I {...p}><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/></I>,
  Camera: (p) => <I {...p}><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></I>,
  Refresh: (p) => <I {...p}><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></I>,
  Group: (p) => <I {...p}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></I>,
  Diamond: (p) => <I {...p} fill="currentColor" stroke="none"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/></I>,
};

// ───────────────────────────────────────────
// Avatar — stylized 2D character (rounded square + emoji face + gradient bg)
const AVATAR_PRESETS = [
  { bg: 'linear-gradient(135deg, #FF6FA0, #FFA070)', emoji: '🦊' },
  { bg: 'linear-gradient(135deg, #7A5BFF, #B14BFF)', emoji: '🐱' },
  { bg: 'linear-gradient(135deg, #2DB8FF, #5BE0B5)', emoji: '🐸' },
  { bg: 'linear-gradient(135deg, #FFC83F, #FF8A4D)', emoji: '🐼' },
  { bg: 'linear-gradient(135deg, #1FC79B, #2DB8FF)', emoji: '🦄' },
  { bg: 'linear-gradient(135deg, #FF4F8A, #7A5BFF)', emoji: '👾' },
  { bg: 'linear-gradient(135deg, #FFA53D, #FF4F8A)', emoji: '🐯' },
  { bg: 'linear-gradient(135deg, #B14BFF, #2DB8FF)', emoji: '🤖' },
  { bg: 'linear-gradient(135deg, #5BE0B5, #FFC83F)', emoji: '🐧' },
  { bg: 'linear-gradient(135deg, #FF8A4D, #FFC83F)', emoji: '🦁' },
];

function Avatar({ seed = 0, size = 48, radius, ring, online }) {
  const p = AVATAR_PRESETS[seed % AVATAR_PRESETS.length];
  const r = radius ?? size * 0.32;
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: r,
        background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.56, lineHeight: 1,
        boxShadow: ring ? `0 0 0 3px ${ring}, 0 0 0 5px var(--bg)` : 'inset 0 -3px 8px rgba(0,0,0,0.10)',
      }}>
        <span style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.15))' }}>{p.emoji}</span>
      </div>
      {online && (
        <div style={{
          position: 'absolute', bottom: -1, right: -1,
          width: size * 0.28, height: size * 0.28, borderRadius: 999,
          background: 'var(--mint)', boxShadow: '0 0 0 3px var(--card)',
        }} />
      )}
    </div>
  );
}

// ───────────────────────────────────────────
// Game cover — colorful placeholder with name
const GAME_COVERS = [
  { bg: 'linear-gradient(135deg, #FF4F8A, #B14BFF)', emoji: '🏎️' },
  { bg: 'linear-gradient(135deg, #2DB8FF, #1FC79B)', emoji: '🎯' },
  { bg: 'linear-gradient(135deg, #FFC83F, #FF8A4D)', emoji: '⚔️' },
  { bg: 'linear-gradient(135deg, #7A5BFF, #FF4F8A)', emoji: '🐉' },
  { bg: 'linear-gradient(135deg, #1FC79B, #FFC83F)', emoji: '🧩' },
  { bg: 'linear-gradient(135deg, #FF8A4D, #FF4F8A)', emoji: '🏀' },
  { bg: 'linear-gradient(135deg, #B14BFF, #2DB8FF)', emoji: '👾' },
  { bg: 'linear-gradient(135deg, #FF4F4F, #FFC83F)', emoji: '🔥' },
  { bg: 'linear-gradient(135deg, #5BE0B5, #7A5BFF)', emoji: '🌟' },
  { bg: 'linear-gradient(135deg, #2DB8FF, #FF4F8A)', emoji: '🚀' },
];

function GameCover({ seed = 0, size = 80, radius = 18, style }) {
  const c = GAME_COVERS[seed % GAME_COVERS.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: radius,
      background: c.bg, position: 'relative', overflow: 'hidden', flexShrink: 0,
      boxShadow: 'inset 0 -8px 16px rgba(0,0,0,0.18), inset 0 2px 6px rgba(255,255,255,0.30)',
      ...style,
    }}>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.5, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
      }}>{c.emoji}</div>
      {/* sparkle */}
      <div style={{
        position: 'absolute', top: size*0.12, right: size*0.14,
        width: size*0.16, height: size*0.16, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 60%)',
      }} />
    </div>
  );
}

// ───────────────────────────────────────────
// Primary button — pink-orange gradient
function PrimaryButton({ children, onClick, full, icon, size = 'md', tone = 'primary', disabled, style }) {
  const tones = {
    primary: { bg: 'var(--primary-grad)', shadow: 'var(--shadow-pink)', color: '#fff' },
    purple: { bg: 'var(--purple-grad)', shadow: 'var(--shadow-purple)', color: '#fff' },
    light: { bg: '#fff', shadow: 'var(--shadow-md)', color: 'var(--ink)' },
    ghost: { bg: 'rgba(26,18,48,0.06)', shadow: 'none', color: 'var(--ink)' },
  };
  const sizes = {
    sm: { h: 38, px: 16, fs: 14 },
    md: { h: 52, px: 22, fs: 16 },
    lg: { h: 58, px: 28, fs: 17 },
  };
  const t = tones[tone];
  const s = sizes[size];
  return (
    <button onClick={onClick} disabled={disabled} className="btn-press" style={{
      height: s.h, padding: `0 ${s.px}px`, borderRadius: 999,
      background: t.bg, color: t.color,
      boxShadow: t.shadow,
      fontWeight: 700, fontSize: s.fs, letterSpacing: -0.2,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      width: full ? '100%' : undefined,
      opacity: disabled ? 0.5 : 1,
      ...style,
    }}>
      {icon}{children}
    </button>
  );
}

// ───────────────────────────────────────────
// Header — back button + title
function ScreenHeader({ title, onBack, right, subtitle, sticky = true }) {
  return (
    <div style={{
      position: sticky ? 'sticky' : 'relative', top: 0,
      paddingTop: 60, paddingBottom: 12, paddingLeft: 20, paddingRight: 20,
      background: 'var(--bg)', zIndex: 10,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      {onBack !== undefined && (
        <button onClick={onBack} className="btn-press" style={{
          width: 40, height: 40, borderRadius: 999,
          background: 'var(--card)', boxShadow: 'var(--shadow-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--ink)', flexShrink: 0,
        }}>
          <Icon.Back size={20} stroke={2.5} />
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, color: 'var(--ink)' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

// ───────────────────────────────────────────
// Section header
function SectionHeader({ title, action, onAction }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '6px 20px 12px',
    }}>
      <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.3, color: 'var(--ink)' }}>{title}</div>
      {action && (
        <button onClick={onAction} style={{
          fontSize: 13, fontWeight: 700, color: 'var(--primary)',
        }}>{action}</button>
      )}
    </div>
  );
}

// ───────────────────────────────────────────
// Tab pill — for in-screen tabs
function TabPills({ tabs, value, onChange, style }) {
  return (
    <div style={{
      display: 'flex', gap: 8, padding: 5,
      background: 'rgba(26,18,48,0.05)', borderRadius: 999,
      ...style,
    }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} className="btn-press" style={{
          flex: 1, height: 36, borderRadius: 999,
          background: value === t.id ? '#fff' : 'transparent',
          boxShadow: value === t.id ? 'var(--shadow-sm)' : 'none',
          fontWeight: 700, fontSize: 13, color: value === t.id ? 'var(--ink)' : 'var(--ink-3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          {t.label}
          {t.badge !== undefined && t.badge !== 0 && (
            <span style={{
              background: 'var(--primary)', color: '#fff', borderRadius: 999,
              padding: '1px 6px', fontSize: 10, fontWeight: 800, minWidth: 16, textAlign: 'center',
            }}>{t.badge}</span>
          )}
        </button>
      ))}
    </div>
  );
}

// ───────────────────────────────────────────
// Currency chip — coins / diamonds
function CurrencyChip({ type = 'coin', value, onClick }) {
  const map = {
    coin: { bg: 'linear-gradient(135deg, #FFD56F, #FF9D3D)', icon: '🪙', color: '#7A4A00' },
    diamond: { bg: 'linear-gradient(135deg, #92E5FF, #5BB5FF)', icon: '💎', color: '#003B66' },
  };
  const c = map[type];
  return (
    <button onClick={onClick} className="btn-press" style={{
      height: 32, padding: '0 6px 0 4px', borderRadius: 999,
      background: 'var(--card)', boxShadow: 'var(--shadow-sm)',
      display: 'inline-flex', alignItems: 'center', gap: 6,
    }}>
      <div style={{
        width: 24, height: 24, borderRadius: 999, background: c.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
      }}>{c.icon}</div>
      <span style={{ fontWeight: 800, fontSize: 13, color: 'var(--ink)', paddingRight: 4 }}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </span>
    </button>
  );
}

// ───────────────────────────────────────────
// Empty state
function EmptyState({ emoji = '✨', title, body, action, onAction, compact }) {
  return (
    <div style={{
      padding: compact ? '24px 20px' : '40px 20px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8,
    }}>
      <div style={{
        width: compact ? 56 : 76, height: compact ? 56 : 76, borderRadius: '50%',
        background: 'var(--primary-grad-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: compact ? 28 : 38, marginBottom: 4,
      }}>{emoji}</div>
      <div style={{ fontSize: compact ? 15 : 17, fontWeight: 800, color: 'var(--ink)' }}>{title}</div>
      {body && <div style={{ fontSize: 13, color: 'var(--ink-3)', maxWidth: 260, lineHeight: 1.5 }}>{body}</div>}
      {action && (
        <div style={{ marginTop: 8 }}>
          <PrimaryButton size="sm" onClick={onAction}>{action}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

// ───────────────────────────────────────────
// Card
function Card({ children, style, onClick, padding = 16 }) {
  return (
    <div onClick={onClick} className={onClick ? 'tap-row' : ''} style={{
      background: 'var(--card)', borderRadius: 'var(--r-lg)',
      boxShadow: 'var(--shadow-sm)', padding,
      ...style,
    }}>{children}</div>
  );
}

// ───────────────────────────────────────────
// Bottom Tab Bar
function BottomTab({ current, onTab, notifBadge }) {
  const items = [
    { id: 'home', label: 'Home', icon: Icon.Home, iconFill: Icon.HomeFill },
    { id: 'game', label: 'Game', icon: Icon.Game, iconFill: Icon.GameFill },
    { id: 'search', label: 'Search', icon: Icon.Search, iconFill: Icon.SearchFill },
    { id: 'chat', label: 'Chat', icon: Icon.Chat, iconFill: Icon.ChatFill, badge: 3 },
    { id: 'account', label: 'Account', icon: Icon.User, iconFill: Icon.UserFill },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      paddingBottom: 28, paddingTop: 8, paddingLeft: 8, paddingRight: 8,
      zIndex: 40,
      background: 'linear-gradient(to top, var(--bg) 60%, rgba(255,246,240,0))',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
    }}>
      <div style={{
        flex: 1, display: 'flex', justifyContent: 'space-around', alignItems: 'center',
        background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)',
        borderRadius: 999, padding: '8px 6px',
        boxShadow: '0 6px 20px rgba(80,40,80,0.10), 0 0 0 1px rgba(26,18,48,0.04)',
      }}>
        {items.map(it => {
          const active = current === it.id;
          const IconC = active ? it.iconFill : it.icon;
          return (
            <button key={it.id} onClick={() => onTab(it.id)} className="btn-press" style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              padding: '6px 10px', borderRadius: 999, minWidth: 56, position: 'relative',
              background: active ? 'var(--primary-grad)' : 'transparent',
              color: active ? '#fff' : 'var(--ink-3)',
              boxShadow: active ? 'var(--shadow-pink)' : 'none',
              transition: 'all 200ms',
            }}>
              <div style={{ position: 'relative' }}>
                <IconC size={22} stroke={2.2} />
                {it.badge && !active && (
                  <div style={{
                    position: 'absolute', top: -2, right: -4,
                    background: 'var(--primary)', color: '#fff', fontSize: 9, fontWeight: 800,
                    minWidth: 14, height: 14, borderRadius: 999,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '2px solid #fff', boxSizing: 'content-box', padding: '0 2px',
                  }}>{it.badge}</div>
                )}
              </div>
              {active && (
                <div style={{ fontSize: 11, fontWeight: 800, lineHeight: 1 }}>{it.label}</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
// Background shapes — playful gradient blobs in corners
function BgShapes() {
  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
    }}>
      <div className="float-slow" style={{
        position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,138,77,0.22) 0%, transparent 70%)',
        filter: 'blur(20px)',
      }} />
      <div className="float-slow" style={{
        position: 'absolute', bottom: 100, left: -60, width: 220, height: 220, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(122,91,255,0.18) 0%, transparent 70%)',
        filter: 'blur(20px)', animationDelay: '-2s',
      }} />
    </div>
  );
}

// Export everything to window for cross-file React access
Object.assign(window, {
  Icon, Avatar, GameCover, PrimaryButton, ScreenHeader, SectionHeader,
  TabPills, CurrencyChip, EmptyState, Card, BottomTab, BgShapes,
  AVATAR_PRESETS, GAME_COVERS,
});
