// Main app — router + Tweaks panel + screen jumper

const { useState, useEffect } = React;

const TAB_ROUTES = ['home', 'game', 'search', 'chat', 'account'];

// Map of route -> screen component name (resolved from window at render)
const ROUTES = [
  // Auth
  { id: 'splash', label: '00 Splash', group: 'Auth', comp: 'SplashScreen' },
  { id: 'signin', label: 'Sign in', group: 'Auth', comp: 'SignInScreen' },
  { id: 'signin-email', label: 'Sign in (email)', group: 'Auth', comp: 'SignInEmailScreen' },
  { id: 'signup', label: 'Sign up', group: 'Auth', comp: 'SignUpScreen' },
  { id: 'forgot', label: 'Forgot password', group: 'Auth', comp: 'ForgotScreen' },
  { id: 'create-account', label: 'Create account', group: 'Auth', comp: 'CreateAccountScreen' },

  // Main tabs
  { id: 'home', label: 'Home', group: 'Home', comp: 'HomeScreen', tabs: true },
  { id: 'notifications', label: 'Notifications', group: 'Home', comp: 'NotificationsScreen' },
  { id: 'avatar-play', label: 'Avatar play', group: 'Home', comp: 'AvatarPlayScreen' },

  // Community
  { id: 'community', label: 'Community', group: 'Community', comp: 'CommunityScreen' },
  { id: 'community-detail', label: 'Community details', group: 'Community', comp: 'CommunityDetailScreen' },
  { id: 'community-chat', label: 'Community chat', group: 'Community', comp: 'CommunityChatScreen' },
  { id: 'community-create', label: 'Create community', group: 'Community', comp: 'CommunityCreateScreen' },
  { id: 'community-games', label: 'Community games', group: 'Community', comp: 'CommunityGamesScreen' },

  // Game
  { id: 'game', label: 'Game list', group: 'Game', comp: 'GameScreen', tabs: true },
  { id: 'game-detail', label: 'Game details', group: 'Game', comp: 'GameDetailScreen' },
  { id: 'game-play', label: 'Play game', group: 'Game', comp: 'PlayGameScreen' },
  { id: 'game-summary', label: 'Game summary', group: 'Game', comp: 'GameSummaryScreen' },

  // Search
  { id: 'search', label: 'Search', group: 'Search', comp: 'SearchScreen', tabs: true },

  // Chat
  { id: 'chat', label: 'Chat list', group: 'Chat', comp: 'ChatScreen', tabs: true },
  { id: 'chat-room', label: 'Inside chat', group: 'Chat', comp: 'ChatRoomScreen' },
  { id: 'user-profile', label: 'User profile', group: 'Chat', comp: 'UserProfileScreen' },

  // Account
  { id: 'account', label: 'Account', group: 'Account', comp: 'AccountScreen', tabs: true },
  { id: 'achievements', label: 'Achievements', group: 'Account', comp: 'AchievementsScreen' },
  { id: 'history', label: 'Game history', group: 'Account', comp: 'GameHistoryScreen' },
  { id: 'shop', label: 'Shop', group: 'Account', comp: 'ShopScreen' },
  { id: 'settings', label: 'Settings', group: 'Account', comp: 'SettingsScreen' },
];

const ROUTE_BY_ID = Object.fromEntries(ROUTES.map(r => [r.id, r]));

// ───────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "candy",
  "showFrame": true,
  "showHints": true
}/*EDITMODE-END*/;

const PALETTES = {
  candy: { primary: '#FF4F8A', primary2: '#FF8A4D', purple: '#7A5BFF', bg: '#FFF6F0', bg2: '#FFEBE0', label: 'Candy' },
  mint:  { primary: '#1FC79B', primary2: '#2DB8FF', purple: '#7A5BFF', bg: '#F0FFF8', bg2: '#DCF7EC', label: 'Mint' },
  sunset:{ primary: '#FF6B5C', primary2: '#FFC83F', purple: '#B14BFF', bg: '#FFF5EB', bg2: '#FFE2C8', label: 'Sunset' },
  grape: { primary: '#B14BFF', primary2: '#FF4F8A', purple: '#7A5BFF', bg: '#FAF4FF', bg2: '#F0E0FF', label: 'Grape' },
};

function applyPalette(p) {
  const root = document.documentElement;
  root.style.setProperty('--primary', p.primary);
  root.style.setProperty('--primary-2', p.primary2);
  root.style.setProperty('--primary-grad', `linear-gradient(135deg, ${p.primary} 0%, ${p.primary2} 100%)`);
  root.style.setProperty('--purple', p.purple);
  root.style.setProperty('--bg', p.bg);
  root.style.setProperty('--bg-2', p.bg2);
  root.style.setProperty('--shadow-pink', `0 10px 24px ${p.primary}55`);
}

// ───────────────────────────────────────────
function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = useState({ name: 'splash', params: {} });
  const [history, setHistory] = useState([]);
  const [jumpOpen, setJumpOpen] = useState(false);

  // apply palette on change
  useEffect(() => {
    applyPalette(PALETTES[tweaks.palette] || PALETTES.candy);
  }, [tweaks.palette]);

  const nav = (name, params = {}) => {
    setHistory(h => [...h, route]);
    setRoute({ name, params });
  };
  const back = () => {
    setHistory(h => {
      if (h.length === 0) return h;
      setRoute(h[h.length - 1]);
      return h.slice(0, -1);
    });
  };
  const tabNav = (id) => {
    setHistory([]);
    setRoute({ name: id, params: {} });
  };
  const jumpTo = (id) => {
    setHistory([]);
    setRoute({ name: id, params: {} });
    setJumpOpen(false);
  };

  const r = ROUTE_BY_ID[route.name] || ROUTE_BY_ID.home;
  const Comp = window[r.comp];
  const showTabs = r.tabs;

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column', gap: 24, padding: 24,
      background: 'radial-gradient(circle at top, #FFE7D5 0%, #F0EAE4 60%)',
    }}>
      {/* Header with brand + jump button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'space-between', width: 402, maxWidth: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 12,
            background: 'linear-gradient(135deg, #FF4F8A, #B14BFF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            boxShadow: 'var(--shadow-pink)',
          }}>🕹️</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: -0.3, color: '#1A1230' }}>WEB2 · Prototype</div>
            <div style={{ fontSize: 11, color: '#8B7BA8', fontWeight: 600 }}>{r.group} → {r.label}</div>
          </div>
        </div>
        <button onClick={() => setJumpOpen(true)} className="btn-press" style={{
          height: 36, padding: '0 14px', borderRadius: 999, background: '#1A1230', color: '#fff',
          fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6,
          boxShadow: '0 6px 18px rgba(26,18,48,0.2)',
        }}>
          📲 All screens ({ROUTES.length})
        </button>
      </div>

      {/* iPhone device with screen */}
      <div style={{ position: 'relative' }}>
        <IOSDevice width={402} height={874}>
          <div className="screen-enter" key={route.name} style={{
            height: '100%', position: 'relative', overflow: 'hidden',
          }}>
            {Comp ? <Comp nav={nav} back={back} route={route} /> :
              <div style={{ padding: 80, textAlign: 'center' }}>Missing screen: {r.comp}</div>
            }
            {showTabs && <BottomTab current={route.name} onTab={tabNav} />}
          </div>
        </IOSDevice>
      </div>

      {/* Tip line */}
      {tweaks.showHints && (
        <div style={{ fontSize: 12, color: '#8B7BA8', textAlign: 'center', maxWidth: 402 }}>
          Tap through naturally · use "All screens" to jump anywhere · Tweaks to change theme
        </div>
      )}

      {/* Screen jumper modal */}
      {jumpOpen && <ScreenJumper currentId={route.name} onJump={jumpTo} onClose={() => setJumpOpen(false)} />}
    </div>
  );
}

// ───────────────────────────────────────────
function ScreenJumper({ currentId, onJump, onClose }) {
  const groups = {};
  ROUTES.forEach(r => {
    groups[r.group] = groups[r.group] || [];
    groups[r.group].push(r);
  });

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
      padding: 24,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="pop" style={{
        width: 580, maxWidth: '100%', maxHeight: '80vh', background: '#fff',
        borderRadius: 24, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.3)',
      }}>
        <div style={{
          padding: 20, borderBottom: '1px solid var(--line)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)' }}>All screens</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Jump to any screen in the prototype</div>
          </div>
          <button onClick={onClose} style={{
            width: 36, height: 36, borderRadius: 999, background: 'rgba(0,0,0,0.05)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-2)',
          }}><Icon.Close size={20} stroke={2.5} /></button>
        </div>
        <div style={{ padding: 16, overflow: 'auto', maxHeight: 'calc(80vh - 80px)' }} className="no-scrollbar">
          {Object.entries(groups).map(([group, screens]) => (
            <div key={group} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-3)', letterSpacing: 1.5, marginBottom: 8, padding: '0 4px' }}>
                {group.toUpperCase()} · {screens.length}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                {screens.map(s => (
                  <button key={s.id} onClick={() => onJump(s.id)} className="btn-press" style={{
                    textAlign: 'left', padding: '10px 12px', borderRadius: 12,
                    background: currentId === s.id ? 'var(--primary-grad-soft)' : 'rgba(0,0,0,0.03)',
                    border: currentId === s.id ? '1.5px solid var(--primary)' : '1.5px solid transparent',
                    fontSize: 12, fontWeight: 700, color: 'var(--ink)',
                  }}>{s.label}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function AppTweaks() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  return (
    <TweaksPanel title="WEB2 Tweaks">
      <TweakSection label="Theme">
        <TweakSelect label="Palette" value={tweaks.palette} options={[
          { value: 'candy', label: '🍭 Candy' },
          { value: 'mint', label: '🌿 Mint' },
          { value: 'sunset', label: '🌅 Sunset' },
          { value: 'grape', label: '🍇 Grape' },
        ]} onChange={(v) => setTweak('palette', v)} />
        <div style={{ display: 'flex', gap: 6, padding: '4px 0 8px' }}>
          {Object.entries(PALETTES).map(([id, p]) => (
            <button key={id} onClick={() => setTweak('palette', id)} style={{
              flex: 1, height: 32, borderRadius: 10, cursor: 'pointer',
              background: `linear-gradient(135deg, ${p.primary}, ${p.primary2})`,
              border: tweaks.palette === id ? '2px solid #1A1230' : '2px solid transparent',
            }} />
          ))}
        </div>
      </TweakSection>

      <TweakSection label="Display">
        <TweakToggle label="Show hint line" value={tweaks.showHints}
          onChange={(v) => setTweak('showHints', v)} />
      </TweakSection>
    </TweaksPanel>
  );
}

// ───────────────────────────────────────────
const rootEl = document.getElementById('root');
const root = ReactDOM.createRoot(rootEl);
root.render(
  <React.Fragment>
    <App />
    <AppTweaks />
  </React.Fragment>
);
