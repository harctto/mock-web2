// Search + Chat screens

function SearchScreen({ nav }) {
  const [query, setQuery] = React.useState('');
  const [recent, setRecent] = React.useState(['Neon Drift', 'Dragon Dash', 'BlazeFox']);
  const searching = query.length > 0;

  const results = MOCK.games.filter(g =>
    g.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 110 }} className="no-scrollbar">
      {/* HEADER */}
      <div style={{
        paddingTop: 58, paddingLeft: 16, paddingRight: 16, paddingBottom: 16,
        position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 10,
      }}>
        <div style={{
          height: 48, borderRadius: 999, background: 'var(--card)',
          boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', padding: '0 6px 0 18px',
        }}>
          <Icon.Search size={20} stroke={2.2} color="var(--ink-3)" />
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search games, players, communities…"
            style={{ flex: 1, marginLeft: 10, fontSize: 14, fontWeight: 600, color: 'var(--ink)' }} />
          {query && (
            <button onClick={() => setQuery('')} style={{
              width: 30, height: 30, borderRadius: 999, background: 'rgba(0,0,0,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)',
            }}><Icon.Close size={14} stroke={3} /></button>
          )}
        </div>
      </div>

      {/* Results state */}
      {searching ? (
        <div style={{ padding: '0 20px' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-3)', marginBottom: 12 }}>
            {results.length} results for "{query}"
          </div>
          {results.length === 0 ? (
            <EmptyState emoji="🔍" title="No games found" body="Try a different search term." />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {results.map(g => (
                <button key={g.id} onClick={() => nav('game-detail', { id: g.id })} className="btn-press" style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: 10, background: 'var(--card)', borderRadius: 18,
                  boxShadow: 'var(--shadow-sm)', textAlign: 'left',
                }}>
                  <GameCover seed={g.seed} size={56} radius={14} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink)' }}>{g.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>
                      {g.cat.join(' · ')} · <Icon.Star size={10} color="var(--yellow)" /> {g.rating}
                    </div>
                  </div>
                  <Icon.Chevron size={16} color="var(--ink-3)" />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* POPULAR GAMES TODAY */}
          <SectionHeader title="🔥 Popular today" />
          <div style={{ display: 'flex', gap: 12, padding: '0 20px 4px', overflowX: 'auto' }} className="no-scrollbar">
            {MOCK.games.slice(0, 5).map((g, i) => (
              <button key={g.id} onClick={() => nav('game-detail', { id: g.id })} className="btn-press" style={{ width: 130, flexShrink: 0, textAlign: 'left' }}>
                <div style={{ position: 'relative' }}>
                  <GameCover seed={g.seed} size={130} radius={20} />
                  <div style={{
                    position: 'absolute', top: 8, left: 8, padding: '3px 8px', borderRadius: 999,
                    background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
                    fontSize: 10, fontWeight: 800, color: 'var(--ink)',
                  }}>#{i + 1}</div>
                </div>
                <div style={{ marginTop: 8, fontSize: 13, fontWeight: 800 }}>{g.name}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>
                  {g.cat.slice(0, 2).join(' · ')}
                </div>
              </button>
            ))}
          </div>

          {/* POPULAR SEARCH */}
          <div style={{ marginTop: 28 }}>
            <SectionHeader title="Popular search" />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '0 20px' }}>
              {MOCK.popularSearch.map(s => (
                <button key={s} onClick={() => setQuery(s)} className="btn-press" style={{
                  height: 34, padding: '0 14px', borderRadius: 999, background: 'var(--card)',
                  boxShadow: 'var(--shadow-sm)', fontSize: 13, fontWeight: 700, color: 'var(--ink)',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <span style={{ color: 'var(--primary)' }}>🔥</span> {s}
                </button>
              ))}
            </div>
          </div>

          {/* RECENT SEARCH */}
          <div style={{ marginTop: 28 }}>
            <div style={{
              padding: '0 20px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.3 }}>Recent</div>
              {recent.length > 0 && (
                <button onClick={() => setRecent([])} style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>
                  Clear all
                </button>
              )}
            </div>
            {recent.length === 0 ? (
              <EmptyState compact emoji="🕓" title="No recent searches yet" />
            ) : (
              <div style={{ padding: '0 8px' }}>
                {recent.map(s => (
                  <button key={s} onClick={() => setQuery(s)} className="tap-row" style={{
                    width: '100%', height: 48, padding: '0 14px', borderRadius: 14,
                    display: 'flex', alignItems: 'center', gap: 12, fontSize: 14, fontWeight: 600, color: 'var(--ink)',
                  }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 999, background: 'rgba(0,0,0,0.05)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)',
                    }}><Icon.Search size={16} stroke={2.2} /></div>
                    <span style={{ flex: 1, textAlign: 'left' }}>{s}</span>
                    <button onClick={(e) => { e.stopPropagation(); setRecent(r => r.filter(x => x !== s)); }} style={{ color: 'var(--ink-4)' }}>
                      <Icon.Close size={16} stroke={2.5} />
                    </button>
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ───────────────────────────────────────────
function ChatScreen({ nav }) {
  const [tab, setTab] = React.useState('recent');
  const unreadTotal = MOCK.recentChats.reduce((a, c) => a + c.unread, 0);

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 110 }} className="no-scrollbar">
      <ScreenHeader title="Chat 💬" subtitle={`${MOCK.friends.filter(f => f.online).length} friends online`}
        right={
          <button className="btn-press" style={{
            width: 40, height: 40, borderRadius: 999, background: 'var(--primary-grad)',
            color: '#fff', boxShadow: 'var(--shadow-pink)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Icon.Plus size={20} stroke={2.8} /></button>
        }
      />

      <div style={{ padding: '0 20px 16px' }}>
        <TabPills
          tabs={[
            { id: 'recent', label: 'Chats', badge: unreadTotal || undefined },
            { id: 'friends', label: 'Friends' },
            { id: 'requests', label: 'Requests', badge: MOCK.friendRequests.length },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      {tab === 'recent' && (
        <>
          {/* Online friends */}
          <div style={{ padding: '0 20px', marginBottom: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--ink-3)', letterSpacing: 1.5, marginBottom: 10 }}>ACTIVE NOW</div>
            <div style={{ display: 'flex', gap: 14, overflowX: 'auto', margin: '0 -20px', padding: '0 20px' }} className="no-scrollbar">
              {MOCK.friends.filter(f => f.online).map(f => (
                <button key={f.id} onClick={() => nav('chat-room', { id: f.id })} className="btn-press" style={{
                  flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                }}>
                  <Avatar seed={f.seed} size={56} radius={18} ring="var(--mint)" online />
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink)', maxWidth: 64, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {f.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div style={{ padding: '0 20px 12px' }}>
            <div style={{
              height: 42, borderRadius: 999, background: 'rgba(0,0,0,0.05)',
              display: 'flex', alignItems: 'center', padding: '0 14px', gap: 8,
              color: 'var(--ink-3)', fontSize: 13,
            }}>
              <Icon.Search size={16} stroke={2.2} />
              Search chats…
            </div>
          </div>

          {/* Recent chats */}
          <div style={{ padding: '0 12px' }}>
            {MOCK.recentChats.map(c => (
              <button key={c.id} onClick={() => nav('chat-room', { id: c.id })} className="tap-row" style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 8px', borderRadius: 14, textAlign: 'left',
              }}>
                <Avatar seed={c.seed} size={50} radius={16} online={c.online} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: c.unread ? 'var(--primary)' : 'var(--ink-3)', fontWeight: 700 }}>{c.time}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }}>
                    <div style={{
                      fontSize: 13, color: c.unread ? 'var(--ink)' : 'var(--ink-3)',
                      fontWeight: c.unread ? 700 : 500,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      maxWidth: 220,
                    }}>{c.last}</div>
                    {c.unread > 0 && (
                      <div style={{
                        minWidth: 20, height: 20, borderRadius: 999, padding: '0 6px',
                        background: 'var(--primary-grad)', color: '#fff', fontSize: 11, fontWeight: 800,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>{c.unread}</div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {tab === 'friends' && (
        <>
          <div style={{ padding: '0 20px 12px' }}>
            <button className="btn-press" style={{
              width: '100%', height: 50, borderRadius: 16,
              background: 'var(--primary-grad-soft)', border: '1.5px dashed var(--primary)', color: 'var(--primary)',
              fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <Icon.Plus size={18} stroke={2.5} /> Add friend
            </button>
          </div>
          <div style={{ padding: '8px 12px' }}>
            {MOCK.friends.map(f => (
              <button key={f.id} onClick={() => nav('user-profile', { id: f.id })} className="tap-row" style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 8px', borderRadius: 14, textAlign: 'left',
              }}>
                <Avatar seed={f.seed} size={44} radius={14} online={f.online} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ fontSize: 14, fontWeight: 800 }}>{f.name}</div>
                    <span style={{
                      fontSize: 9, fontWeight: 800, color: '#fff', background: 'var(--purple-grad)',
                      padding: '1px 5px', borderRadius: 6,
                    }}>LV {f.level}</span>
                  </div>
                  <div style={{ fontSize: 12, color: f.online ? 'var(--mint)' : 'var(--ink-3)', marginTop: 2 }}>
                    {f.status}
                  </div>
                </div>
                <button onClick={(e) => { e.stopPropagation(); nav('chat-room', { id: f.id }); }} className="btn-press" style={{
                  width: 36, height: 36, borderRadius: 12, background: 'rgba(122,91,255,0.10)',
                  color: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}><Icon.Chat size={18} stroke={2.2} /></button>
              </button>
            ))}
          </div>
        </>
      )}

      {tab === 'requests' && (
        <div style={{ padding: '0 12px' }}>
          {MOCK.friendRequests.length === 0 ? (
            <EmptyState emoji="📨" title="No new requests" body="When someone sends you a friend request, it'll pop up here." />
          ) : (
            MOCK.friendRequests.map(f => (
              <div key={f.id} className="tap-row" style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 8px', borderRadius: 14,
              }}>
                <Avatar seed={f.seed} size={48} radius={16} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 800 }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>
                    Level {f.level} · {f.mutual} mutual friends
                  </div>
                </div>
                <button className="btn-press" style={{
                  height: 34, padding: '0 14px', borderRadius: 999, background: 'var(--primary-grad)',
                  color: '#fff', fontSize: 13, fontWeight: 800, boxShadow: 'var(--shadow-pink)',
                }}>Accept</button>
                <button className="btn-press" style={{
                  width: 34, height: 34, borderRadius: 999, background: 'rgba(0,0,0,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)',
                }}><Icon.Close size={16} stroke={2.5} /></button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// ───────────────────────────────────────────
function ChatRoomScreen({ back, route, nav }) {
  const id = route?.params?.id || 1;
  const f = MOCK.friends.find(x => x.id === id) || MOCK.friends[0];
  const [messages, setMessages] = React.useState(MOCK.chatMessages);
  const [text, setText] = React.useState('');
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages]);

  const send = () => {
    if (!text.trim()) return;
    setMessages(m => [...m, { id: Date.now(), me: true, text: text.trim(), time: 'now' }]);
    setText('');
    // simulate reply
    setTimeout(() => {
      const replies = ['lol fr', 'bet 🔥', 'gg', 'on it', 'lmaoo', '🫡'];
      setMessages(m => [...m, { id: Date.now() + 1, me: false, text: replies[Math.floor(Math.random() * replies.length)], time: 'now' }]);
    }, 900);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <div style={{
        padding: '56px 16px 12px', display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--card)', borderBottom: '1px solid var(--line)',
      }}>
        <button onClick={back} style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon.Back size={22} stroke={2.5} />
        </button>
        <button onClick={() => nav('user-profile', { id: f.id })} style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
          <Avatar seed={f.seed} size={38} radius={12} online={f.online} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>{f.name}</div>
            <div style={{ fontSize: 11, color: f.online ? 'var(--mint)' : 'var(--ink-3)', fontWeight: 700 }}>{f.status}</div>
          </div>
        </button>
        <button style={{ color: 'var(--ink-3)' }}><Icon.More size={22} /></button>
      </div>

      <div ref={ref} style={{ flex: 1, overflow: 'auto', padding: '16px 16px' }} className="no-scrollbar">
        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink-3)', marginBottom: 16, fontWeight: 700 }}>━━ Today ━━</div>
        {messages.map(m => (
          <div key={m.id} style={{ display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start', marginBottom: 8 }}>
            {!m.me && <div style={{ marginRight: 8 }}><Avatar seed={f.seed} size={28} radius={9} /></div>}
            <div style={{ maxWidth: '74%' }}>
              <div style={{
                padding: '9px 14px', borderRadius: 22,
                borderBottomLeftRadius: m.me ? 22 : 6,
                borderBottomRightRadius: m.me ? 6 : 22,
                background: m.me ? 'var(--primary-grad)' : 'var(--card)',
                color: m.me ? '#fff' : 'var(--ink)',
                fontSize: 14, lineHeight: 1.4,
                boxShadow: m.me ? 'var(--shadow-pink)' : 'var(--shadow-sm)',
              }}>{m.text}</div>
              <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 3, textAlign: m.me ? 'right' : 'left', paddingLeft: 6, paddingRight: 6 }}>
                {m.time}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        padding: '10px 12px 36px', background: 'var(--card)', borderTop: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <button style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)' }}>
          <Icon.Plus size={22} stroke={2.5} />
        </button>
        <div style={{
          flex: 1, height: 42, borderRadius: 999, background: 'rgba(0,0,0,0.05)',
          display: 'flex', alignItems: 'center', padding: '0 16px',
        }}>
          <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
            placeholder={`Message ${f.name}…`} style={{ flex: 1, fontSize: 14 }} />
          <Icon.Smile size={20} stroke={2} color="var(--ink-3)" />
        </div>
        <button onClick={send} className="btn-press" style={{
          width: 42, height: 42, borderRadius: 999, background: 'var(--primary-grad)',
          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-pink)',
        }}><Icon.Send size={18} stroke={2.5} /></button>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function UserProfileScreen({ back, route, nav }) {
  const id = route?.params?.id || 1;
  const f = MOCK.friends.find(x => x.id === id) || MOCK.friends[0];

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <div style={{
        height: 200, position: 'relative', overflow: 'hidden',
        background: AVATAR_PRESETS[f.seed % AVATAR_PRESETS.length].bg,
      }}>
        <button onClick={back} style={{
          position: 'absolute', top: 60, left: 16,
          width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
        }}><Icon.Back size={20} stroke={2.5} /></button>
        <button style={{
          position: 'absolute', top: 60, right: 16,
          width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
        }}><Icon.More size={20} /></button>
        <div className="float-slow" style={{ position: 'absolute', top: 100, left: 50, fontSize: 26, opacity: 0.7 }}>✨</div>
        <div className="float-slow" style={{ position: 'absolute', top: 120, right: 80, fontSize: 22, opacity: 0.7, animationDelay: '-2s' }}>⭐</div>
      </div>

      <div style={{ marginTop: -50, textAlign: 'center', padding: '0 20px' }}>
        <div style={{ display: 'inline-block', boxShadow: '0 8px 24px rgba(0,0,0,0.18)', borderRadius: 30, border: '4px solid var(--bg)' }}>
          <Avatar seed={f.seed} size={100} radius={30} />
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginTop: 12 }}>{f.name}</div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>@{f.name.toLowerCase()}.web2</div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12,
          padding: '4px 12px', borderRadius: 999, background: 'var(--primary-grad)',
          color: '#fff', fontSize: 12, fontWeight: 800,
        }}>
          ⭐ Level {f.level} · Champ
        </div>

        {/* Stats */}
        <div style={{ marginTop: 20, padding: 16, background: 'var(--card)', borderRadius: 22, boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-around' }}>
          {[
            { label: 'Games', value: '482' },
            { label: 'Wins', value: '316' },
            { label: 'Friends', value: '124' },
            { label: 'Trophies', value: '38' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)' }}>{s.value}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--ink-3)', marginTop: 2, letterSpacing: 0.5 }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
          <PrimaryButton full icon={<Icon.Chat size={18} stroke={2.4} />} onClick={() => nav('chat-room', { id: f.id })}>
            Message
          </PrimaryButton>
          <button className="btn-press" style={{
            width: 56, height: 52, borderRadius: 999, background: 'var(--card)',
            boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
          }}><Icon.Gift size={20} stroke={2.2} /></button>
          <button className="btn-press" style={{
            width: 56, height: 52, borderRadius: 999, background: 'var(--card)',
            boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
          }}><Icon.More size={20} /></button>
        </div>

        {/* Recent games */}
        <div style={{ marginTop: 24, textAlign: 'left' }}>
          <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Recently played</div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -20px', padding: '0 20px' }} className="no-scrollbar">
            {MOCK.games.slice(0, 5).map(g => (
              <div key={g.id} style={{ flexShrink: 0 }}>
                <GameCover seed={g.seed} size={70} radius={16} />
              </div>
            ))}
          </div>
        </div>

        {/* danger zone */}
        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'left' }}>
          <button className="tap-row" style={{ padding: '14px 16px', borderRadius: 14, background: 'var(--card)', boxShadow: 'var(--shadow-sm)', color: 'var(--ink)', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Icon.Trash size={18} color="var(--red)" stroke={2.2} />
            <span style={{ color: 'var(--red)' }}>Remove friend</span>
          </button>
          <button className="tap-row" style={{ padding: '14px 16px', borderRadius: 14, background: 'var(--card)', boxShadow: 'var(--shadow-sm)', color: 'var(--ink)', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Icon.Lock size={18} color="var(--red)" stroke={2.2} />
            <span style={{ color: 'var(--red)' }}>Block user</span>
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SearchScreen, ChatScreen, ChatRoomScreen, UserProfileScreen });
