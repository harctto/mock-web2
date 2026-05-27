// Home, Notifications, Avatar Play screens

function HomeScreen({ nav }) {
  const u = MOCK.user;
  const [bannerIdx, setBannerIdx] = React.useState(0);
  const scrollRef = React.useRef(null);

  // Auto-rotate banner
  React.useEffect(() => {
    const t = setInterval(() => {
      setBannerIdx(i => (i + 1) % MOCK.banners.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 110 }} className="no-scrollbar" ref={scrollRef}>
      {/* HEADER */}
      <div style={{
        paddingTop: 58, paddingLeft: 20, paddingRight: 20, paddingBottom: 14,
        display: 'flex', alignItems: 'center', gap: 12,
        background: 'linear-gradient(180deg, var(--bg-2) 0%, var(--bg) 100%)',
      }}>
        <button onClick={() => nav('account')} className="btn-press" style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
          <Avatar seed={u.avatar} size={42} radius={14} />
          <div style={{ textAlign: 'left', minWidth: 0 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 700 }}>GM, player 👋</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--ink)', letterSpacing: -0.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {u.name}
              <span style={{
                fontSize: 10, fontWeight: 800, color: '#fff', background: 'var(--primary-grad)',
                padding: '2px 6px', borderRadius: 6, marginLeft: 6, verticalAlign: 'middle',
              }}>LV {u.level}</span>
            </div>
          </div>
        </button>
        <CurrencyChip type="coin" value={u.coins} />
        <CurrencyChip type="diamond" value={u.diamonds} />
        <button onClick={() => nav('notifications')} className="btn-press" style={{
          width: 40, height: 40, borderRadius: 999, background: 'var(--card)',
          boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', color: 'var(--ink)',
        }}>
          <Icon.Bell size={20} stroke={2.2} />
          <div style={{
            position: 'absolute', top: 8, right: 9, width: 10, height: 10, borderRadius: 999,
            background: 'var(--primary)', border: '2px solid var(--card)',
          }} />
        </button>
      </div>

      {/* AVATAR MODEL PREVIEW */}
      <div style={{ padding: '8px 20px 0' }}>
        <button onClick={() => nav('avatar-play')} className="btn-press" style={{
          width: '100%', height: 200, borderRadius: 28, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, #FFE7B5 0%, #FFC8DC 50%, #C8B5FF 100%)',
          boxShadow: 'var(--shadow-md)',
          display: 'flex', alignItems: 'center',
        }}>
          {/* stage shadow */}
          <div style={{
            position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)',
            width: 130, height: 18, borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.18) 0%, transparent 70%)',
          }} />
          {/* sparkles */}
          {['✨', '⭐', '💫'].map((s, i) => (
            <div key={i} className="bob" style={{
              position: 'absolute', top: 20 + i * 35, right: 30 + i * 20,
              fontSize: 20, opacity: 0.7, animationDelay: `${i * 0.4}s`,
            }}>{s}</div>
          ))}
          {/* character */}
          <div className="bob" style={{ position: 'absolute', bottom: 22, left: '50%', transform: 'translateX(-50%)' }}>
            <Avatar seed={u.avatar} size={140} radius={42} />
          </div>
          {/* text */}
          <div style={{ position: 'absolute', top: 18, left: 18, textAlign: 'left' }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: 'rgba(26,18,48,0.55)', letterSpacing: 1.5 }}>MY AVATAR</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)', letterSpacing: -0.3, marginTop: 2 }}>
              Tap to play ▸
            </div>
          </div>
          {/* exp bar */}
          <div style={{
            position: 'absolute', bottom: 12, left: 18, right: 18,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--ink)' }}>LV {u.level}</div>
            <div style={{ flex: 1, height: 6, borderRadius: 999, background: 'rgba(26,18,48,0.12)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${(u.exp / u.nextLevel) * 100}%`, background: 'var(--primary-grad)', borderRadius: 999 }} />
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--ink-2)' }}>{u.exp}/{u.nextLevel}</div>
          </div>
        </button>
      </div>

      {/* EVENT BANNER CAROUSEL */}
      <div style={{ marginTop: 20 }}>
        <div style={{ padding: '0 20px', position: 'relative' }}>
          {MOCK.banners.map((b, i) => (
            <div key={b.id} style={{
              display: i === bannerIdx ? 'block' : 'none',
              height: 130, borderRadius: 24, padding: 20, position: 'relative', overflow: 'hidden',
              background: b.bg, color: '#fff',
              boxShadow: '0 10px 24px rgba(0,0,0,0.12)',
            }} className={i === bannerIdx ? 'fade-in' : ''}>
              <div style={{
                position: 'absolute', right: -10, bottom: -10, fontSize: 110, opacity: 0.4,
                transform: 'rotate(-12deg)',
              }}>{b.emoji}</div>
              <div style={{
                display: 'inline-block', padding: '3px 8px', borderRadius: 999,
                background: 'rgba(255,255,255,0.22)', fontSize: 10, fontWeight: 800, letterSpacing: 1.5,
              }}>{b.tag}</div>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, marginTop: 8, lineHeight: 1.15, whiteSpace: 'pre-line' }}>
                {b.title}
              </div>
              <div style={{ fontSize: 12, opacity: 0.9, marginTop: 6, fontWeight: 600 }}>{b.subtitle}</div>
            </div>
          ))}
        </div>
        {/* dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 12 }}>
          {MOCK.banners.map((_, i) => (
            <button key={i} onClick={() => setBannerIdx(i)} style={{
              width: i === bannerIdx ? 18 : 6, height: 6, borderRadius: 999,
              background: i === bannerIdx ? 'var(--primary)' : 'rgba(26,18,48,0.18)',
              transition: 'all 200ms',
            }} />
          ))}
        </div>
      </div>

      {/* COMMUNITIES */}
      <div style={{ marginTop: 24 }}>
        <SectionHeader title="Communities" action="See all" onAction={() => nav('community')} />
        <div style={{ display: 'flex', gap: 12, padding: '0 20px', overflowX: 'auto' }} className="no-scrollbar">
          <button onClick={() => nav('community-create')} className="btn-press" style={{
            width: 84, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: 20,
              background: 'rgba(255, 79, 138, 0.10)',
              border: '2px dashed var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--primary)',
            }}>
              <Icon.Plus size={28} stroke={2.5} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-2)' }}>Create</div>
          </button>
          {MOCK.communities.map(c => (
            <button key={c.id} onClick={() => nav('community-detail', { id: c.id })} className="btn-press" style={{
              width: 84, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            }}>
              <div style={{
                width: 64, height: 64, borderRadius: 20, background: c.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 30, boxShadow: 'inset 0 -4px 8px rgba(0,0,0,0.18), 0 4px 10px rgba(0,0,0,0.10)',
              }}>{c.emoji}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink)', textAlign: 'center', lineHeight: 1.2,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 80,
              }}>{c.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* TOP GAMES */}
      <div style={{ marginTop: 24 }}>
        <SectionHeader title="Top games 🔥" action="See all" onAction={() => nav('game')} />
        <div style={{ display: 'flex', gap: 14, padding: '0 20px', overflowX: 'auto' }} className="no-scrollbar">
          {MOCK.games.slice(0, 6).map((g, i) => (
            <button key={g.id} onClick={() => nav('game-detail', { id: g.id })} className="btn-press" style={{
              width: 140, flexShrink: 0, textAlign: 'left',
            }}>
              <div style={{ position: 'relative' }}>
                <GameCover seed={g.seed} size={140} radius={22} />
                {i < 3 && (
                  <div style={{
                    position: 'absolute', top: 8, left: 8, padding: '3px 8px', borderRadius: 999,
                    background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
                    fontSize: 10, fontWeight: 800, color: 'var(--ink)',
                    display: 'flex', alignItems: 'center', gap: 3,
                  }}>
                    <span>#{i + 1}</span>
                  </div>
                )}
                {g.hot && (
                  <div style={{
                    position: 'absolute', top: 8, right: 8, padding: '3px 7px', borderRadius: 999,
                    background: 'var(--primary-grad)', color: '#fff', fontSize: 10, fontWeight: 800,
                  }}>HOT</div>
                )}
              </div>
              <div style={{ marginTop: 8, fontSize: 14, fontWeight: 800, color: 'var(--ink)' }}>{g.name}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon.Star size={11} color="var(--yellow)" /> {g.rating}
                <span style={{ opacity: 0.5 }}>·</span>
                {g.plays}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div style={{ marginTop: 24 }}>
        <SectionHeader title="Categories" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, padding: '0 20px' }}>
          {MOCK.categories.map(c => (
            <button key={c.id} onClick={() => nav('game', { category: c.id })} className="btn-press" style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '12px 4px',
              borderRadius: 18, background: 'var(--card)', boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14, background: c.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)',
              }}>{c.emoji}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink)' }}>{c.name}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function NotificationsScreen({ nav, back }) {
  const [tab, setTab] = React.useState('all');
  const list = tab === 'unread' ? MOCK.notifications.filter(n => n.unread) : MOCK.notifications;

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Notifications" onBack={back} />
      <div style={{ padding: '0 20px 16px' }}>
        <TabPills
          tabs={[
            { id: 'all', label: 'All' },
            { id: 'unread', label: 'Unread', badge: MOCK.notifications.filter(n => n.unread).length },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>
      {list.length === 0 ? (
        <EmptyState emoji="🔔" title="You're all caught up!" body="No new notifications right now." />
      ) : (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {list.map(n => (
            <Card key={n.id} padding={14} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start',
              background: n.unread ? '#fff' : 'transparent',
              boxShadow: n.unread ? 'var(--shadow-sm)' : 'none',
              border: n.unread ? 'none' : '1px solid var(--line)',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14, background: n.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, flexShrink: 0,
                boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)',
              }}>
                {n.type === 'trophy' ? '🏆' : n.type === 'community' ? '👥' : n.type === 'friend' ? '🤝' : n.type === 'event' ? '🎯' : '🎁'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink)', flex: 1 }}>{n.title}</div>
                  {n.unread && <div style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--primary)' }} />}
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 2, lineHeight: 1.4 }}>{n.body}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6, fontWeight: 700 }}>{n.time} ago</div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ───────────────────────────────────────────
function AvatarPlayScreen({ back }) {
  const u = MOCK.user;
  const [pose, setPose] = React.useState(0);
  const poses = ['🦊', '🦊✨', '🦊🎮', '🦊👋'];
  return (
    <div style={{
      height: '100%', overflow: 'hidden', position: 'relative',
      background: 'radial-gradient(circle at top, #FFD6E6 0%, #FFC8B5 40%, #C8B5FF 100%)',
    }}>
      {/* floating elements */}
      <div className="float-slow" style={{ position: 'absolute', top: 110, left: 50, fontSize: 28, opacity: 0.7 }}>⭐</div>
      <div className="float-slow" style={{ position: 'absolute', top: 180, right: 50, fontSize: 32, opacity: 0.7, animationDelay: '-2s' }}>✨</div>
      <div className="float-slow" style={{ position: 'absolute', top: 540, left: 40, fontSize: 24, opacity: 0.7, animationDelay: '-3s' }}>💫</div>

      {/* top bar */}
      <div style={{ paddingTop: 60, paddingLeft: 20, paddingRight: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={back} className="btn-press" style={{
          width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
        }}><Icon.Back size={20} stroke={2.5} /></button>
        <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--ink)' }}>Avatar Play</div>
        <button className="btn-press" style={{
          width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
        }}><Icon.Camera size={18} stroke={2.2} /></button>
      </div>

      {/* stage */}
      <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <div style={{
          width: 180, height: 30, borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(0,0,0,0.2) 0%, transparent 70%)',
          position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)',
        }} />
        <div className="bob" style={{ fontSize: 180, lineHeight: 1, filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.15))' }}>
          {poses[pose]}
        </div>
      </div>

      {/* name plate */}
      <div style={{
        position: 'absolute', top: '65%', left: '50%', transform: 'translateX(-50%)',
        textAlign: 'center',
      }}>
        <div style={{
          padding: '6px 16px', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)',
          borderRadius: 999, fontSize: 18, fontWeight: 800, color: 'var(--ink)',
        }}>{u.name} · LV {u.level}</div>
      </div>

      {/* bottom action bar */}
      <div style={{
        position: 'absolute', bottom: 60, left: 20, right: 20,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
        borderRadius: 28, padding: 16,
        boxShadow: 'var(--shadow-lg)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', gap: 8 }}>
          {[
            { label: 'Wave', emoji: '👋', i: 3 },
            { label: 'Dance', emoji: '💃', i: 1 },
            { label: 'Magic', emoji: '✨', i: 1 },
            { label: 'Play', emoji: '🎮', i: 2 },
          ].map((a, i) => (
            <button key={i} onClick={() => setPose(a.i)} className="btn-press" style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              padding: '8px 4px', borderRadius: 18,
              background: pose === a.i ? 'var(--primary-grad)' : 'transparent',
              color: pose === a.i ? '#fff' : 'var(--ink)',
            }}>
              <span style={{ fontSize: 24 }}>{a.emoji}</span>
              <span style={{ fontSize: 11, fontWeight: 800 }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HomeScreen, NotificationsScreen, AvatarPlayScreen });
