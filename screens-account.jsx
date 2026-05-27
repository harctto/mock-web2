// Account, Shop, Settings, Achievements, Game History

function AccountScreen({ nav, back }) {
  const u = MOCK.user;
  const [tab, setTab] = React.useState('overview');

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 110 }} className="no-scrollbar">
      {/* HERO */}
      <div style={{
        position: 'relative', overflow: 'hidden', paddingTop: 56,
        background: 'linear-gradient(180deg, #FFD6E6 0%, #FFC8B5 100%)',
      }}>
        <div className="float-slow" style={{ position: 'absolute', top: 60, left: 40, fontSize: 26, opacity: 0.7 }}>✨</div>
        <div className="float-slow" style={{ position: 'absolute', top: 80, right: 50, fontSize: 22, opacity: 0.7, animationDelay: '-2s' }}>⭐</div>
        <div className="float-slow" style={{ position: 'absolute', top: 120, left: 100, fontSize: 18, opacity: 0.7, animationDelay: '-3s' }}>💫</div>

        <div style={{ padding: '8px 20px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <button className="btn-press" style={{ position: 'relative' }}>
            <Avatar seed={u.avatar} size={110} radius={34} />
            <div style={{
              position: 'absolute', bottom: -2, right: -2,
              width: 32, height: 32, borderRadius: 999,
              background: 'var(--card)', boxShadow: 'var(--shadow-sm)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon.Edit size={14} stroke={2.4} color="var(--ink-2)" /></div>
          </button>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 12, letterSpacing: -0.3 }}>{u.name}</div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 2 }}>{u.handle}.web2</div>

          {/* level + exp bar */}
          <div style={{ marginTop: 14, width: '100%', maxWidth: 280 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <div style={{
                padding: '2px 10px', borderRadius: 999, background: 'var(--ink)', color: '#fff',
                fontSize: 11, fontWeight: 800,
              }}>LV {u.level}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-2)' }}>
                {u.exp.toLocaleString()} / {u.nextLevel.toLocaleString()} XP
              </div>
            </div>
            <div style={{ height: 10, borderRadius: 999, background: 'rgba(26,18,48,0.12)', overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${(u.exp / u.nextLevel) * 100}%`,
                background: 'var(--primary-grad)', borderRadius: 999,
                boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.1)',
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* CURRENCIES */}
      <div style={{ padding: '16px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Card padding={14} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14, background: 'linear-gradient(135deg, #FFD56F, #FF9D3D)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
            boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)',
          }}>🪙</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-3)', letterSpacing: 1 }}>COINS</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)', letterSpacing: -0.3 }}>{u.coins.toLocaleString()}</div>
          </div>
          <button onClick={() => nav('shop')} className="btn-press" style={{
            width: 32, height: 32, borderRadius: 999, background: 'var(--primary-grad)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-pink)',
          }}><Icon.Plus size={16} stroke={3} /></button>
        </Card>
        <Card padding={14} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14, background: 'linear-gradient(135deg, #92E5FF, #5BB5FF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
            boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)',
          }}>💎</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-3)', letterSpacing: 1 }}>DIAMONDS</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)', letterSpacing: -0.3 }}>{u.diamonds.toLocaleString()}</div>
          </div>
          <button onClick={() => nav('shop')} className="btn-press" style={{
            width: 32, height: 32, borderRadius: 999, background: 'var(--purple-grad)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-purple)',
          }}><Icon.Plus size={16} stroke={3} /></button>
        </Card>
      </div>

      {/* QUICK LINKS */}
      <div style={{ padding: '20px 20px 0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {[
          { label: 'Achievements', emoji: '🏅', go: 'achievements' },
          { label: 'History', emoji: '⏱️', go: 'history' },
          { label: 'Shop', emoji: '🛍️', go: 'shop' },
          { label: 'Settings', emoji: '⚙️', go: 'settings' },
        ].map(q => (
          <button key={q.label} onClick={() => nav(q.go)} className="btn-press" style={{
            padding: '14px 4px', borderRadius: 18, background: 'var(--card)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          }}>
            <div style={{ fontSize: 24 }}>{q.emoji}</div>
            <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink)' }}>{q.label}</div>
          </button>
        ))}
      </div>

      {/* TABS */}
      <div style={{ padding: '20px 20px 8px' }}>
        <TabPills
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'stats', label: 'Stats' },
            { id: 'collection', label: 'Collection' },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      <div style={{ padding: '0 20px' }}>
        {tab === 'overview' && (
          <>
            {/* Recent achievements preview */}
            <SectionHeader title="🏅 Recent achievements" action="See all" onAction={() => nav('achievements')} />
            <div style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -20px', padding: '0 20px' }} className="no-scrollbar">
              {MOCK.achievements.filter(a => a.done).map(a => (
                <div key={a.id} style={{
                  flexShrink: 0, width: 100, padding: 12, borderRadius: 18,
                  background: 'var(--card)', boxShadow: 'var(--shadow-sm)',
                  textAlign: 'center',
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 18, margin: '0 auto 8px',
                    background: 'var(--yellow-grad)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
                    boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)',
                  }}>{a.emoji}</div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.2 }}>{a.name}</div>
                </div>
              ))}
            </div>

            {/* Recent games */}
            <div style={{ marginTop: 16 }}>
              <SectionHeader title="⏱️ Recent games" action="See all" onAction={() => nav('history')} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {MOCK.gameHistory.slice(0, 3).map(h => (
                  <Card key={h.id} padding={10} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <GameCover seed={h.seed} size={44} radius={12} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 800 }}>{h.game}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{h.time}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 14, fontWeight: 800 }}>{h.score.toLocaleString()}</div>
                      <div style={{ fontSize: 10, fontWeight: 800, color: h.win ? 'var(--mint)' : 'var(--red)' }}>
                        {h.win ? 'WON' : 'LOST'}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'stats' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {[
              { label: 'Games played', value: '482', icon: '🎮', color: 'var(--primary-grad-soft)' },
              { label: 'Wins', value: '316', icon: '🏆', color: 'linear-gradient(135deg, #FFE7B5, #FFD56F)' },
              { label: 'Win rate', value: '65.5%', icon: '📊', color: 'linear-gradient(135deg, #C8E8FF, #92E5FF)' },
              { label: 'Total play time', value: '142h', icon: '⏱️', color: 'linear-gradient(135deg, #E0D5FF, #C8B5FF)' },
              { label: 'Highest score', value: '184,320', icon: '⚡', color: 'linear-gradient(135deg, #C8FFE5, #92FFCC)' },
              { label: 'Coins earned', value: '52,840', icon: '🪙', color: 'linear-gradient(135deg, #FFE0B5, #FFC892)' },
            ].map(s => (
              <Card key={s.label} padding={14} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 16, background: s.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                }}>{s.icon}</div>
                <div style={{ flex: 1, fontSize: 14, fontWeight: 700, color: 'var(--ink-2)' }}>{s.label}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)' }}>{s.value}</div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'collection' && (
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-3)', marginBottom: 12 }}>
              4 avatars · 12 skins · 3 emote packs
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {AVATAR_PRESETS.slice(0, 6).map((_, i) => (
                <Card key={i} padding={10} style={{ textAlign: 'center' }}>
                  <Avatar seed={i} size={64} radius={18} style={{ margin: '0 auto' }} />
                  <div style={{ fontSize: 12, fontWeight: 800, marginTop: 8 }}>Avatar {i + 1}</div>
                  {i === u.avatar && <div style={{ fontSize: 10, color: 'var(--primary)', fontWeight: 800 }}>EQUIPPED</div>}
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function AchievementsScreen({ back }) {
  const [tab, setTab] = React.useState('all');
  const list = tab === 'unlocked' ? MOCK.achievements.filter(a => a.done)
              : tab === 'locked' ? MOCK.achievements.filter(a => !a.done)
              : MOCK.achievements;
  const total = MOCK.achievements.length;
  const done = MOCK.achievements.filter(a => a.done).length;

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Achievements" onBack={back} />

      <div style={{ padding: '0 20px' }}>
        <Card padding={16} style={{
          background: 'var(--yellow-grad)', boxShadow: '0 10px 24px rgba(255,158,77,0.28)',
          color: '#fff', display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16,
        }}>
          <div style={{ fontSize: 56 }}>🏆</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.95, letterSpacing: 1.5 }}>PROGRESS</div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, lineHeight: 1.1, marginTop: 2 }}>
              {done}<span style={{ opacity: 0.7, fontSize: 18 }}>/{total}</span>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.4)', overflow: 'hidden', marginTop: 8 }}>
              <div style={{ height: '100%', width: `${(done / total) * 100}%`, background: '#fff', borderRadius: 999 }} />
            </div>
          </div>
        </Card>

        <TabPills
          tabs={[
            { id: 'all', label: `All ${total}` },
            { id: 'unlocked', label: `🏅 ${done}` },
            { id: 'locked', label: `🔒 ${total - done}` },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {list.map(a => (
          <Card key={a.id} padding={14} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            opacity: a.done ? 1 : 0.7,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 18, flexShrink: 0,
              background: a.done ? 'var(--yellow-grad)' : 'rgba(0,0,0,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
              filter: a.done ? 'none' : 'grayscale(0.8)',
              boxShadow: a.done ? 'inset 0 -3px 6px rgba(0,0,0,0.18)' : 'none',
            }}>{a.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ fontSize: 14, fontWeight: 800 }}>{a.name}</div>
                {a.done && <Icon.Check size={14} stroke={3} color="var(--mint)" />}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{a.desc}</div>
              {a.progress !== undefined && (
                <div style={{ height: 4, borderRadius: 999, background: 'rgba(0,0,0,0.06)', overflow: 'hidden', marginTop: 6 }}>
                  <div style={{ height: '100%', width: `${a.progress * 100}%`, background: 'var(--primary-grad)' }} />
                </div>
              )}
              {a.date && (
                <div style={{ fontSize: 10, color: 'var(--mint)', fontWeight: 800, marginTop: 4 }}>
                  Earned {a.date}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function GameHistoryScreen({ back, nav }) {
  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Game history" onBack={back} subtitle={`${MOCK.gameHistory.length} games`} />

      {/* summary */}
      <div style={{ padding: '0 20px 16px' }}>
        <div style={{
          padding: 16, borderRadius: 20, background: 'var(--purple-grad)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'space-around',
          boxShadow: 'var(--shadow-purple)',
        }}>
          {[
            { label: 'Played', value: MOCK.gameHistory.length },
            { label: 'Wins', value: MOCK.gameHistory.filter(g => g.win).length },
            { label: 'Win %', value: `${Math.round(MOCK.gameHistory.filter(g => g.win).length / MOCK.gameHistory.length * 100)}%` },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.85, letterSpacing: 1.5, marginTop: 4 }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {MOCK.gameHistory.map(h => (
          <button key={h.id} onClick={() => nav('game-detail', { id: h.id })} className="btn-press" style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: 12,
            background: 'var(--card)', borderRadius: 18, boxShadow: 'var(--shadow-sm)', textAlign: 'left',
          }}>
            <GameCover seed={h.seed} size={50} radius={14} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{h.game}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{h.time}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{h.score.toLocaleString()}</div>
              <div style={{
                display: 'inline-block', marginTop: 3, padding: '1px 7px', borderRadius: 6,
                fontSize: 9, fontWeight: 800,
                background: h.win ? 'rgba(31,199,155,0.15)' : 'rgba(255,79,79,0.12)',
                color: h.win ? 'var(--mint)' : 'var(--red)',
              }}>{h.win ? 'WON' : 'LOST'}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function ShopScreen({ back, nav }) {
  const [tab, setTab] = React.useState('avatars');
  const u = MOCK.user;

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Shop 🛍️" onBack={back} right={
        <div style={{ display: 'flex', gap: 6 }}>
          <CurrencyChip type="coin" value={u.coins} />
          <CurrencyChip type="diamond" value={u.diamonds} />
        </div>
      } />

      <div style={{ padding: '0 20px 16px' }}>
        <TabPills
          tabs={[
            { id: 'avatars', label: 'Avatars' },
            { id: 'topup', label: '💎 Top up' },
            { id: 'bundles', label: 'Bundles' },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      {tab === 'avatars' && (
        <div style={{ padding: '0 20px' }}>
          {/* Featured */}
          <Card padding={16} style={{
            background: 'linear-gradient(135deg, #B14BFF 0%, #FF4F8A 100%)', color: '#fff',
            display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16,
            boxShadow: 'var(--shadow-purple)',
          }}>
            <Avatar seed={4} size={64} radius={18} ring="rgba(255,255,255,0.3)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.9, letterSpacing: 1.5 }}>LIMITED</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>Glow Unicorn</div>
              <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>💎 80 · 3 days left</div>
            </div>
            <button className="btn-press" style={{
              height: 36, padding: '0 14px', borderRadius: 999, background: '#fff', color: '#1A1230',
              fontSize: 13, fontWeight: 800,
            }}>Buy</button>
          </Card>

          <SectionHeader title="Avatars" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {MOCK.shopAvatars.map(a => (
              <Card key={a.id} padding={14} style={{ textAlign: 'center', position: 'relative' }}>
                {a.tag && (
                  <div style={{
                    position: 'absolute', top: 8, right: 8,
                    padding: '2px 8px', borderRadius: 999,
                    background: a.tag === 'Hot' ? 'var(--primary-grad)' : a.tag === 'Rare' ? 'var(--cyan-grad)' : 'var(--purple-grad)',
                    color: '#fff', fontSize: 9, fontWeight: 800, letterSpacing: 0.5,
                  }}>{a.tag.toUpperCase()}</div>
                )}
                <Avatar seed={a.seed} size={76} radius={22} style={{ margin: '4px auto 8px' }} />
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--ink)' }}>{a.name}</div>
                <button className="btn-press" style={{
                  marginTop: 10, width: '100%', height: 34, borderRadius: 999,
                  background: 'var(--primary-grad)', color: '#fff', fontSize: 12, fontWeight: 800,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                  boxShadow: 'var(--shadow-pink)',
                }}>
                  {a.currency === 'coin' ? '🪙' : '💎'} {a.price.toLocaleString()}
                </button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'topup' && (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{
            padding: '12px 16px', borderRadius: 16, background: 'var(--primary-grad-soft)',
            fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5,
          }}>
            💡 Diamonds never expire. Get more value with bigger packs.
          </div>
          {MOCK.topUps.map(t => (
            <Card key={t.id} padding={16} style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative' }}>
              {t.tag && (
                <div style={{
                  position: 'absolute', top: -8, left: 14, padding: '2px 10px', borderRadius: 999,
                  background: 'var(--primary-grad)', color: '#fff', fontSize: 10, fontWeight: 800,
                  boxShadow: 'var(--shadow-pink)',
                }}>{t.tag.toUpperCase()}</div>
              )}
              <div style={{
                width: 56, height: 56, borderRadius: 16,
                background: 'linear-gradient(135deg, #FFD56F, #FF9D3D)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32,
                boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)',
              }}>🪙</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{t.coins.toLocaleString()} coins</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>One-time purchase</div>
              </div>
              <button className="btn-press" style={{
                height: 38, padding: '0 16px', borderRadius: 999,
                background: 'var(--ink)', color: '#fff', fontSize: 13, fontWeight: 800,
              }}>{t.price}</button>
            </Card>
          ))}
        </div>
      )}

      {tab === 'bundles' && (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { name: 'Starter Pack', price: '$2.99', items: ['500 coins', '20 diamonds', '1 avatar'], color: 'var(--mint-grad)' },
            { name: 'Pro Gamer', price: '$9.99', items: ['3,000 coins', '100 diamonds', '3 avatars'], color: 'var(--purple-grad)', tag: 'Popular' },
            { name: 'Whale Bundle', price: '$49.99', items: ['20,000 coins', '500 diamonds', 'All avatars'], color: 'var(--primary-grad)', tag: 'Best Value' },
          ].map(b => (
            <Card key={b.name} padding={0} style={{ overflow: 'hidden' }}>
              <div style={{ padding: 16, background: b.color, color: '#fff', position: 'relative' }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{b.name}</div>
                {b.tag && (
                  <div style={{
                    position: 'absolute', top: 12, right: 12, padding: '2px 8px', borderRadius: 999,
                    background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(4px)',
                    fontSize: 10, fontWeight: 800,
                  }}>{b.tag}</div>
                )}
              </div>
              <div style={{ padding: 14 }}>
                {b.items.map(i => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--ink-2)', marginBottom: 6 }}>
                    <Icon.Check size={14} stroke={3} color="var(--mint)" /> {i}
                  </div>
                ))}
                <button className="btn-press" style={{
                  marginTop: 8, width: '100%', height: 42, borderRadius: 999,
                  background: 'var(--ink)', color: '#fff', fontSize: 14, fontWeight: 800,
                }}>{b.price}</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ───────────────────────────────────────────
function SettingsScreen({ back, nav }) {
  const [notif, setNotif] = React.useState(true);
  const [sound, setSound] = React.useState(true);
  const [haptic, setHaptic] = React.useState(true);
  const [lang, setLang] = React.useState('English');

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Settings ⚙️" onBack={back} />
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>

        <SettingsSection title="Account">
          <SettingRow icon="👤" label="Edit profile" chevron />
          <SettingRow icon="🔒" label="Privacy" chevron />
          <SettingRow icon="🛡️" label="Security" chevron />
          <SettingRow icon="🔗" label="Linked accounts" chevron value="3 linked" last />
        </SettingsSection>

        <SettingsSection title="Preferences">
          <SettingRow icon="🌐" label="Language" value={lang} chevron />
          <SettingRow icon="🔔" label="Notifications" toggle={notif} onToggle={setNotif} />
          <SettingRow icon="🔊" label="Sound effects" toggle={sound} onToggle={setSound} />
          <SettingRow icon="📳" label="Haptic feedback" toggle={haptic} onToggle={setHaptic} last />
        </SettingsSection>

        <SettingsSection title="Support">
          <SettingRow icon="❓" label="Help center" chevron />
          <SettingRow icon="📧" label="Contact support" chevron />
          <SettingRow icon="⭐" label="Rate WEB2" chevron />
          <SettingRow icon="📜" label="Terms & Privacy" chevron last />
        </SettingsSection>

        <SettingsSection title="About">
          <SettingRow icon="ℹ️" label="App version" value="2.4.1" />
          <SettingRow icon="📅" label="Last update" value="2 days ago" last />
        </SettingsSection>

        <button onClick={() => nav('signin')} className="btn-press" style={{
          marginTop: 8, width: '100%', height: 52, borderRadius: 20,
          background: 'var(--card)', color: 'var(--red)', fontWeight: 800, fontSize: 15,
          boxShadow: 'var(--shadow-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <Icon.Logout size={20} stroke={2.2} /> Log out
        </button>

        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--ink-4)', padding: '12px 0 40px' }}>
          WEB2 · made with 💖 in 2026
        </div>
      </div>
    </div>
  );
}

function SettingsSection({ title, children }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-3)', letterSpacing: 1.5, padding: '0 16px 6px' }}>
        {title.toUpperCase()}
      </div>
      <div style={{ background: 'var(--card)', borderRadius: 20, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

function SettingRow({ icon, label, value, chevron, toggle, onToggle, last }) {
  return (
    <div className={onToggle ? '' : 'tap-row'} style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px',
      borderBottom: last ? 'none' : '1px solid var(--line)',
    }}>
      <div style={{ fontSize: 20 }}>{icon}</div>
      <div style={{ flex: 1, fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{label}</div>
      {value && <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>{value}</div>}
      {chevron && <Icon.Chevron size={16} color="var(--ink-3)" />}
      {toggle !== undefined && (
        <button onClick={() => onToggle(!toggle)} style={{
          width: 46, height: 28, borderRadius: 999,
          background: toggle ? 'var(--primary-grad)' : 'rgba(0,0,0,0.15)',
          position: 'relative', transition: 'background 200ms',
        }}>
          <div style={{
            position: 'absolute', top: 2, left: toggle ? 20 : 2,
            width: 24, height: 24, borderRadius: 999, background: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            transition: 'left 200ms',
          }} />
        </button>
      )}
    </div>
  );
}

Object.assign(window, { AccountScreen, AchievementsScreen, GameHistoryScreen, ShopScreen, SettingsScreen });
