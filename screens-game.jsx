// Game list, details, play, summary

function GameScreen({ nav, route }) {
  const initialCat = route?.params?.category || 'all';
  const [cat, setCat] = React.useState(initialCat);
  const [showFilter, setShowFilter] = React.useState(false);
  const [sort, setSort] = React.useState('hot');

  const filtered = cat === 'all'
    ? MOCK.games
    : MOCK.games.filter(g => g.cat.some(c => c.toLowerCase() === cat));

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 110, position: 'relative' }} className="no-scrollbar">
      <ScreenHeader title="Games 🎮" subtitle={`${filtered.length} games`} />

      {/* TOP GAMES — only on main game screen */}
      <div style={{ marginTop: 4 }}>
        <SectionHeader title="🔥 Top this week" />
        <div style={{ display: 'flex', gap: 12, padding: '0 20px', overflowX: 'auto' }} className="no-scrollbar">
          {MOCK.games.filter(g => g.hot).map((g, i) => (
            <button key={g.id} onClick={() => nav('game-detail', { id: g.id })} className="btn-press" style={{
              width: 200, flexShrink: 0, position: 'relative', textAlign: 'left',
            }}>
              <div style={{
                height: 110, borderRadius: 22, position: 'relative', overflow: 'hidden',
              }}>
                <GameCover seed={g.seed} size={200} radius={22} style={{ width: 200, height: 110 }} />
                <div style={{
                  position: 'absolute', top: 8, left: 8,
                  padding: '4px 10px', borderRadius: 999, background: 'var(--primary-grad)',
                  color: '#fff', fontSize: 10, fontWeight: 800,
                }}>#{i + 1} TOP</div>
              </div>
              <div style={{ marginTop: 8, fontSize: 14, fontWeight: 800 }}>{g.name}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>
                <Icon.Star size={11} color="var(--yellow)" /> {g.rating} · {g.plays} plays
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* CATEGORY PILLS */}
      <div style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', gap: 8, padding: '0 20px', overflowX: 'auto' }} className="no-scrollbar">
          <CatPill label="All" emoji="✨" active={cat === 'all'} onClick={() => setCat('all')} />
          {MOCK.categories.map(c => (
            <CatPill key={c.id} label={c.name} emoji={c.emoji}
              active={cat === c.id}
              onClick={() => setCat(c.id)} />
          ))}
        </div>
      </div>

      {/* GAME GRID */}
      <div style={{
        padding: '20px 20px 0',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14,
      }}>
        {filtered.map(g => (
          <button key={g.id} onClick={() => nav('game-detail', { id: g.id })} className="btn-press" style={{ textAlign: 'left' }}>
            <div style={{ position: 'relative' }}>
              <GameCover seed={g.seed} size={166} radius={20} style={{ width: '100%' }} />
              {g.hot && (
                <div style={{
                  position: 'absolute', top: 8, right: 8, padding: '3px 7px', borderRadius: 999,
                  background: 'var(--primary-grad)', color: '#fff', fontSize: 10, fontWeight: 800,
                }}>HOT</div>
              )}
            </div>
            <div style={{ marginTop: 8, fontSize: 14, fontWeight: 800, color: 'var(--ink)' }}>{g.name}</div>
            <div style={{ display: 'flex', gap: 5, marginTop: 4, flexWrap: 'wrap' }}>
              {g.cat.slice(0, 2).map(c => (
                <span key={c} style={{
                  fontSize: 10, fontWeight: 700, color: 'var(--ink-2)',
                  background: 'rgba(122,91,255,0.10)', padding: '2px 7px', borderRadius: 999,
                }}>{c}</span>
              ))}
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>
              <Icon.Star size={10} color="var(--yellow)" /> {g.rating} · {g.plays}
            </div>
          </button>
        ))}
      </div>

      {/* FLOATING FILTER */}
      <button onClick={() => setShowFilter(true)} className="btn-press" style={{
        position: 'absolute', bottom: 110, right: 20,
        height: 48, padding: '0 18px 0 14px', borderRadius: 999,
        background: 'var(--ink)', color: '#fff', fontWeight: 700, fontSize: 14,
        display: 'flex', alignItems: 'center', gap: 8,
        boxShadow: '0 10px 24px rgba(26,18,48,0.30)',
        zIndex: 20,
      }}>
        <Icon.Filter size={18} stroke={2.5} /> Filter
      </button>

      {showFilter && (
        <FilterSheet
          sort={sort}
          onSort={setSort}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  );
}

function CatPill({ label, emoji, active, onClick }) {
  return (
    <button onClick={onClick} className="btn-press" style={{
      flexShrink: 0, height: 38, padding: '0 14px', borderRadius: 999,
      background: active ? 'var(--primary-grad)' : 'var(--card)',
      color: active ? '#fff' : 'var(--ink)',
      boxShadow: active ? 'var(--shadow-pink)' : 'var(--shadow-sm)',
      fontSize: 13, fontWeight: 700,
      display: 'flex', alignItems: 'center', gap: 6,
    }}>
      <span style={{ fontSize: 16 }}>{emoji}</span> {label}
    </button>
  );
}

function FilterSheet({ sort, onSort, onClose }) {
  const opts = [
    { id: 'hot', label: '🔥 Hot right now' },
    { id: 'top', label: '🏆 Top rated' },
    { id: 'new', label: '✨ Newest' },
    { id: 'plays', label: '👥 Most played' },
  ];
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 60,
      background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end',
    }} onClick={onClose}>
      <div className="screen-enter" onClick={e => e.stopPropagation()} style={{
        width: '100%', background: 'var(--bg)', borderTopLeftRadius: 28, borderTopRightRadius: 28,
        padding: '12px 0 100px',
      }}>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: 'var(--ink-4)', margin: '0 auto 16px' }} />
        <div style={{ padding: '0 20px 8px', fontSize: 20, fontWeight: 800, letterSpacing: -0.4 }}>Sort by</div>
        <div style={{ padding: '0 12px' }}>
          {opts.map(o => (
            <button key={o.id} onClick={() => { onSort(o.id); onClose(); }} className="tap-row" style={{
              width: '100%', textAlign: 'left',
              height: 56, padding: '0 16px', borderRadius: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              fontSize: 16, fontWeight: 700, color: 'var(--ink)',
            }}>
              <span>{o.label}</span>
              {sort === o.id && <Icon.Check size={20} stroke={3} color="var(--primary)" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function GameDetailScreen({ nav, back, route }) {
  const id = route?.params?.id || 1;
  const fromCommunity = route?.params?.fromCommunity;
  const g = MOCK.games.find(x => x.id === id) || MOCK.games[0];
  const [fav, setFav] = React.useState(false);
  const [tab, setTab] = React.useState('about');

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 120 }} className="no-scrollbar">
      {/* HEADER BANNER */}
      <div style={{ height: 280, position: 'relative', overflow: 'hidden' }}>
        <GameCover seed={g.seed} size={420} radius={0} style={{ width: '100%', height: 280 }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, transparent 30%, rgba(255,246,240,0.95) 100%)',
        }} />
        {/* top controls */}
        <div style={{ position: 'absolute', top: 60, left: 20, right: 20, display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={back} className="btn-press" style={{
            width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
          }}><Icon.Back size={20} stroke={2.5} /></button>
          <button className="btn-press" style={{
            width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
          }}><Icon.Share size={18} stroke={2.2} /></button>
        </div>
      </div>

      {/* DETAIL */}
      <div style={{ marginTop: -60, padding: '0 20px', position: 'relative' }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end' }}>
          <GameCover seed={g.seed} size={94} radius={22} style={{ boxShadow: 'var(--shadow-md)', border: '4px solid var(--bg)' }} />
          <div style={{ flex: 1, paddingBottom: 6 }}>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.4, lineHeight: 1.1 }}>{g.name}</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
              {g.cat.map(c => (
                <span key={c} style={{
                  fontSize: 10, fontWeight: 800, color: 'var(--primary)',
                  background: 'rgba(255,79,138,0.10)', padding: '3px 8px', borderRadius: 999,
                }}>{c.toUpperCase()}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Stat row */}
        <div style={{
          marginTop: 18, padding: 14, borderRadius: 20, background: 'var(--card)',
          boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-around',
        }}>
          {[
            { label: 'Rating', value: g.rating, icon: '⭐' },
            { label: 'Plays', value: g.plays, icon: '👥' },
            { label: 'Reviews', value: '12k', icon: '💬' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--ink)' }}>{s.icon} {s.value}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--ink-3)', marginTop: 2, letterSpacing: 0.5 }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>

        {/* TABS */}
        <div style={{ marginTop: 20 }}>
          <TabPills
            tabs={[
              { id: 'about', label: 'About' },
              { id: 'leaderboard', label: '🏆 Leaderboard' },
              { id: 'reviews', label: 'Reviews' },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>

        {tab === 'about' && (
          <>
            {/* SCREENSHOTS */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>Preview</div>
              <div style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -20px', padding: '0 20px' }} className="no-scrollbar">
                {[0, 1, 2].map(i => (
                  <div key={i} style={{
                    width: 200, height: 130, flexShrink: 0, borderRadius: 18,
                    background: GAME_COVERS[(g.seed + i) % GAME_COVERS.length].bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    position: 'relative',
                    boxShadow: 'inset 0 -10px 20px rgba(0,0,0,0.18)',
                  }}>
                    <div style={{ fontSize: 60, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' }}>{GAME_COVERS[(g.seed + i) % GAME_COVERS.length].emoji}</div>
                    <div style={{
                      position: 'absolute', bottom: 8, right: 8,
                      width: 32, height: 32, borderRadius: 999, background: 'rgba(255,255,255,0.95)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
                    }}><Icon.Play size={14} /></div>
                  </div>
                ))}
              </div>
            </div>

            {/* DESCRIPTION */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>About this game</div>
              <div style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                Race neon-soaked highways at hyperspeed. Drift through 30+ tracks, unlock 12 cars,
                and squad up with friends. Climb the leaderboard, win coins, and flex your skins.
                GG, glhf! 🏎️💨
              </div>
            </div>
          </>
        )}

        {tab === 'leaderboard' && (
          <Leaderboard fromCommunity={fromCommunity} />
        )}

        {tab === 'reviews' && (
          <ReviewList />
        )}
      </div>

      {/* PLAY BUTTON BAR */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 30,
        padding: '16px 20px 28px',
        background: 'linear-gradient(to top, var(--bg) 60%, rgba(255,246,240,0))',
        display: 'flex', gap: 12, alignItems: 'center',
      }}>
        <button onClick={() => setFav(f => !f)} className="btn-press" style={{
          width: 56, height: 56, borderRadius: 999, background: 'var(--card)',
          boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: fav ? 'var(--primary)' : 'var(--ink-3)',
        }}>
          {fav ? <Icon.HeartFill size={24} /> : <Icon.Heart size={24} stroke={2.4} />}
        </button>
        <PrimaryButton full size="lg" icon={<Icon.Play size={20} />}
          onClick={() => nav('game-play', { id: g.id, fromCommunity })}>
          Play now
        </PrimaryButton>
      </div>
    </div>
  );
}

function Leaderboard({ fromCommunity }) {
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 800 }}>
          {fromCommunity ? '👥 Community ranking' : '🌍 Global ranking'}
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-3)' }}>This week</span>
      </div>

      {/* Top 3 podium */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 12, marginBottom: 16 }}>
        {[2, 1, 3].map((rank, i) => {
          const p = MOCK.leaderboard[rank - 1];
          const h = rank === 1 ? 110 : rank === 2 ? 88 : 72;
          const c = rank === 1 ? '#FFC83F' : rank === 2 ? '#C0C7D1' : '#D69365';
          return (
            <div key={rank} style={{ flex: 1, textAlign: 'center' }}>
              <Avatar seed={p.seed} size={54} radius={16} ring={c} />
              <div style={{ fontSize: 11, fontWeight: 800, marginTop: 8, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 700 }}>{(p.score / 1000).toFixed(0)}k</div>
              <div style={{
                marginTop: 8, height: h, borderRadius: 16, background: c,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, fontWeight: 800, color: '#fff',
                boxShadow: 'inset 0 -4px 8px rgba(0,0,0,0.18)',
              }}>{rank}</div>
            </div>
          );
        })}
      </div>

      {/* Rest of list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {MOCK.leaderboard.slice(3).map(p => (
          <div key={p.rank} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 14px', borderRadius: 16,
            background: p.you ? 'var(--primary-grad-soft)' : 'var(--card)',
            boxShadow: 'var(--shadow-sm)',
            border: p.you ? '2px solid var(--primary)' : 'none',
          }}>
            <div style={{ width: 28, fontSize: 14, fontWeight: 800, color: p.you ? 'var(--primary)' : 'var(--ink-3)' }}>#{p.rank}</div>
            <Avatar seed={p.seed} size={36} radius={12} />
            <div style={{ flex: 1, fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>
              {p.name} {p.you && <span style={{ fontSize: 10, fontWeight: 800, color: 'var(--primary)' }}>YOU</span>}
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink)' }}>{p.score.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewList() {
  return (
    <div style={{ marginTop: 16 }}>
      {/* summary */}
      <Card padding={16} style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1 }}>4.8</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--yellow)', marginTop: 2 }}>★★★★★</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>12,480</div>
          </div>
          <div style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <div style={{ fontSize: 10, width: 8, color: 'var(--ink-3)' }}>{s}</div>
                <Icon.Star size={10} color="var(--yellow)" />
                <div style={{ flex: 1, height: 6, borderRadius: 999, background: 'rgba(0,0,0,0.06)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${[85,55,25,10,5][5-s]}%`, background: 'var(--yellow-grad)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {MOCK.reviews.map(r => (
        <Card key={r.id} padding={14} style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <Avatar seed={r.seed} size={36} radius={12} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{r.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                {[...Array(5)].map((_, i) => (
                  <Icon.Star key={i} size={11} color={i < r.stars ? 'var(--yellow)' : 'rgba(0,0,0,0.1)'} />
                ))}
                <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 700, marginLeft: 4 }}>· {r.time} ago</span>
              </div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5 }}>{r.text}</div>
        </Card>
      ))}
    </div>
  );
}

// ───────────────────────────────────────────
function PlayGameScreen({ nav, back, route }) {
  const id = route?.params?.id || 1;
  const fromCommunity = route?.params?.fromCommunity;
  const g = MOCK.games.find(x => x.id === id) || MOCK.games[0];
  const [score, setScore] = React.useState(0);
  const [time, setTime] = React.useState(30);
  const [playing, setPlaying] = React.useState(true);

  React.useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setTime(s => Math.max(0, s - 1));
      setScore(s => s + Math.floor(Math.random() * 1500 + 500));
    }, 600);
    return () => clearInterval(t);
  }, [playing]);

  React.useEffect(() => {
    if (time === 0 && playing) {
      setPlaying(false);
      setTimeout(() => nav('game-summary', { id: g.id, score, fromCommunity }), 600);
    }
  }, [time, playing]);

  return (
    <div style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      background: GAME_COVERS[g.seed % GAME_COVERS.length].bg,
    }}>
      {/* fake game scene */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.4 }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bob" style={{
            position: 'absolute', top: 100 + (i % 4) * 130, left: 30 + (i % 3) * 110,
            fontSize: 56, animationDelay: `${i * 0.3}s`,
          }}>{GAME_COVERS[g.seed].emoji}</div>
        ))}
      </div>

      {/* HUD */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '60px 16px 0', zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={back} className="btn-press" style={{
            width: 40, height: 40, borderRadius: 999, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}><Icon.Close size={20} stroke={2.5} /></button>
          <div style={{
            padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
            color: '#fff', fontSize: 14, fontWeight: 800,
          }}>⏱️ {time}s</div>
          <div style={{
            padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
            color: '#fff', fontSize: 14, fontWeight: 800,
          }}>🏆 {score.toLocaleString()}</div>
        </div>
      </div>

      {/* Center play area */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        textAlign: 'center', color: '#fff', zIndex: 5,
      }}>
        <div className="bob" style={{ fontSize: 140, filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.3))' }}>
          {GAME_COVERS[g.seed].emoji}
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginTop: 8, textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
          {g.name}
        </div>
        <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>WebGL placeholder · tap to interact</div>
      </div>

      {/* tap to score */}
      <button onClick={() => setScore(s => s + 5000)} style={{
        position: 'absolute', inset: 0, background: 'transparent', zIndex: 4,
      }} />
    </div>
  );
}

// ───────────────────────────────────────────
function GameSummaryScreen({ nav, route }) {
  const id = route?.params?.id || 1;
  const score = route?.params?.score || 148120;
  const fromCommunity = route?.params?.fromCommunity;
  const g = MOCK.games.find(x => x.id === id) || MOCK.games[0];
  const rewardCoins = Math.floor(score / 1000) * 10;

  return (
    <div style={{
      height: '100%', overflow: 'auto', position: 'relative',
      background: 'linear-gradient(180deg, #FFE7B5 0%, var(--bg) 35%)',
    }} className="no-scrollbar">
      {/* confetti */}
      {['🎉', '✨', '🎊', '⭐', '🏆', '🪙', '💫'].map((s, i) => (
        <div key={i} className="bob" style={{
          position: 'absolute', top: 60 + (i % 3) * 70, left: 20 + (i * 47) % 340,
          fontSize: 24, opacity: 0.8, animationDelay: `${i * 0.2}s`, pointerEvents: 'none',
        }}>{s}</div>
      ))}

      <div style={{ paddingTop: 80, textAlign: 'center', padding: '80px 20px 0', zIndex: 2, position: 'relative' }}>
        <div className="pop" style={{ fontSize: 12, fontWeight: 800, color: 'var(--primary)', letterSpacing: 3 }}>
          GAME OVER · GG! 🎮
        </div>
        <div className="pop" style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.6, marginTop: 6 }}>
          {g.name}
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} · {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
        </div>

        {/* SCORE CARD */}
        <div className="pop" style={{
          marginTop: 24, padding: '28px 24px',
          background: 'var(--primary-grad)', borderRadius: 28,
          color: '#fff', boxShadow: 'var(--shadow-pink)', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, fontSize: 140, opacity: 0.15 }}>🏆</div>
          <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.9, letterSpacing: 2 }}>YOUR SCORE</div>
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2, marginTop: 4 }}>
            {score.toLocaleString()}
          </div>
          <div style={{
            marginTop: 12, padding: '10px 14px', background: 'rgba(255,255,255,0.18)', borderRadius: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 14, fontWeight: 800,
          }}>
            <span style={{ fontSize: 20 }}>🪙</span> + {rewardCoins} coins earned
          </div>
        </div>

        {/* Leaderboard preview */}
        <div style={{ marginTop: 24, textAlign: 'left' }}>
          <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 12, padding: '0 4px' }}>
            {fromCommunity ? '👥 Community leaderboard' : '🌍 Global leaderboard'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {MOCK.leaderboard.slice(2, 6).map(p => (
              <div key={p.rank} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', borderRadius: 14,
                background: p.you ? 'var(--primary-grad-soft)' : 'var(--card)',
                boxShadow: 'var(--shadow-sm)',
                border: p.you ? '2px solid var(--primary)' : 'none',
              }}>
                <div style={{ width: 28, fontSize: 14, fontWeight: 800, color: p.you ? 'var(--primary)' : 'var(--ink-3)' }}>#{p.rank}</div>
                <Avatar seed={p.seed} size={32} radius={10} />
                <div style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>
                  {p.name} {p.you && <span style={{ fontSize: 10, fontWeight: 800, color: 'var(--primary)' }}>YOU</span>}
                </div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>{p.score.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 40 }}>
          <PrimaryButton full size="lg" onClick={() => nav('game-play', { id: g.id, fromCommunity })}>
            Play again 🔁
          </PrimaryButton>
          <PrimaryButton tone="light" full onClick={() => nav('home')}>
            Back to home
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { GameScreen, GameDetailScreen, PlayGameScreen, GameSummaryScreen, Leaderboard });
