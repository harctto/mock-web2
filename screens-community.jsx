// Community screens: list, details, chat, creation, game list

function CommunityScreen({ nav, back }) {
  const [tab, setTab] = React.useState('feed');

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 110 }} className="no-scrollbar">
      <ScreenHeader title="Community 👥" onBack={back} right={
        <button onClick={() => nav('community-create')} className="btn-press" style={{
          width: 40, height: 40, borderRadius: 999, background: 'var(--primary-grad)',
          boxShadow: 'var(--shadow-pink)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff',
        }}><Icon.Plus size={20} stroke={2.8} /></button>
      } />

      {/* ALL COMMUNITIES SCROLLER */}
      <div style={{ marginBottom: 20 }}>
        <SectionHeader title="Explore" />
        <div style={{ display: 'flex', gap: 12, padding: '0 20px', overflowX: 'auto' }} className="no-scrollbar">
          {MOCK.communities.map(c => (
            <button key={c.id} onClick={() => nav('community-detail', { id: c.id })} className="btn-press" style={{
              width: 130, flexShrink: 0, textAlign: 'left',
              background: 'var(--card)', borderRadius: 20, padding: 12,
              boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{
                width: '100%', height: 90, borderRadius: 14, background: c.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 44, marginBottom: 10,
                boxShadow: 'inset 0 -6px 12px rgba(0,0,0,0.18)',
              }}>{c.emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{c.members.toLocaleString()} members</div>
            </button>
          ))}
        </div>
      </div>

      {/* TABS */}
      <div style={{ padding: '0 20px 16px' }}>
        <TabPills
          tabs={[
            { id: 'feed', label: 'My feed' },
            { id: 'mine', label: 'My communities' },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      {tab === 'feed' ? (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {MOCK.communityPosts.map(p => <PostCard key={p.id} post={p} nav={nav} />)}
        </div>
      ) : (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {MOCK.communities.slice(0, 4).map(c => (
            <button key={c.id} onClick={() => nav('community-detail', { id: c.id })} className="btn-press" style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 14,
              background: 'var(--card)', borderRadius: 20, padding: 14,
              boxShadow: 'var(--shadow-sm)', textAlign: 'left',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 18, background: c.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, flexShrink: 0,
                boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)',
              }}>{c.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>{c.name}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>
                  <span style={{ background: 'rgba(122,91,255,0.10)', color: 'var(--purple)', padding: '1px 6px', borderRadius: 6, fontWeight: 700, marginRight: 6 }}>{c.tag}</span>
                  {c.members.toLocaleString()} members
                </div>
              </div>
              <Icon.Chevron size={18} color="var(--ink-3)" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PostCard({ post, nav }) {
  const c = MOCK.communities.find(x => x.name === post.community);
  return (
    <Card padding={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <Avatar seed={post.seed} size={36} radius={12} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--ink)' }}>{post.author}</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>
            in <span style={{ color: 'var(--purple)', fontWeight: 700 }}>{post.community}</span> · {post.time}
          </div>
        </div>
        <button style={{ color: 'var(--ink-3)' }}><Icon.More size={20} /></button>
      </div>
      <div style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.55, marginBottom: 12 }}>{post.text}</div>

      {post.score && (
        <div style={{
          padding: 14, borderRadius: 18, background: 'var(--primary-grad)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12,
          boxShadow: 'var(--shadow-pink)',
        }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.9, letterSpacing: 1.5 }}>NEW PB</div>
            <div style={{ fontSize: 14, fontWeight: 800, marginTop: 2 }}>🏎️ {post.score.game}</div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5 }}>
            {post.score.value.toLocaleString()}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: 'var(--ink-3)', fontSize: 12, fontWeight: 700 }}>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)' }}>
          <Icon.Heart size={16} stroke={2.2} /> {post.likes}
        </button>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)' }}>
          💬 {post.comments}
        </button>
        <button style={{ marginLeft: 'auto', color: 'var(--ink-3)' }}>
          <Icon.Share size={16} stroke={2.2} />
        </button>
      </div>
    </Card>
  );
}

// ───────────────────────────────────────────
function CommunityDetailScreen({ nav, back, route }) {
  const id = route?.params?.id || 1;
  const c = MOCK.communities.find(x => x.id === id) || MOCK.communities[0];
  const [tab, setTab] = React.useState('posts');
  const [joined, setJoined] = React.useState(true);
  const posts = MOCK.communityPosts.filter(p => p.community === c.name).concat(MOCK.communityPosts.slice(0, 2));

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      {/* BANNER */}
      <div style={{ height: 200, position: 'relative', background: c.color, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'inherit', filter: 'blur(0)' }} />
        <div style={{
          position: 'absolute', right: -20, bottom: -30, fontSize: 240, opacity: 0.5,
          transform: 'rotate(-15deg)', filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.3))',
        }}>{c.emoji}</div>
        <button onClick={back} className="btn-press" style={{
          position: 'absolute', top: 60, left: 16,
          width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
        }}><Icon.Back size={20} stroke={2.5} /></button>
        <button className="btn-press" style={{
          position: 'absolute', top: 60, right: 16,
          width: 40, height: 40, borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)',
        }}><Icon.More size={20} /></button>
      </div>

      <div style={{ padding: '0 20px', marginTop: -36, position: 'relative' }}>
        <div style={{
          width: 76, height: 76, borderRadius: 22, background: c.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 40, border: '4px solid var(--bg)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        }}>{c.emoji}</div>

        <div style={{ marginTop: 12, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.4 }}>{c.name}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ background: 'rgba(122,91,255,0.10)', color: 'var(--purple)', padding: '2px 8px', borderRadius: 6, fontWeight: 800 }}>{c.tag}</span>
              <span>{c.members.toLocaleString()} members</span>
            </div>
          </div>
          <PrimaryButton size="sm" tone={joined ? 'ghost' : 'primary'} onClick={() => setJoined(j => !j)}>
            {joined ? 'Joined ✓' : 'Join'}
          </PrimaryButton>
        </div>

        {/* about */}
        <div style={{ marginTop: 16, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.55 }}>
          The home for {c.tag.toLowerCase()} legends. Compare scores, run weekly tournaments,
          and squad up with players who care about the grind. 🎮
        </div>

        {/* members preview */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex' }}>
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} style={{ marginLeft: i === 0 ? 0 : -10 }}>
                <Avatar seed={i} size={32} radius={10} ring="var(--bg)" />
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 700 }}>
            BlazeFox, NeonNyx, +{c.members - 5} others
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          <QuickAction icon="💬" label="Chat" onClick={() => nav('community-chat', { id: c.id })} />
          <QuickAction icon="🎮" label="Games" onClick={() => nav('community-games', { id: c.id })} />
          <QuickAction icon="🏆" label="Ranking" onClick={() => nav('community-games', { id: c.id })} />
        </div>

        {/* TABS */}
        <div style={{ marginTop: 22 }}>
          <TabPills
            tabs={[
              { id: 'posts', label: 'Posts' },
              { id: 'games', label: '🎮 Games' },
              { id: 'leaderboard', label: '🏆 Top' },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>

        {tab === 'posts' && (
          <>
            {/* Create post */}
            <Card padding={12} style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar seed={MOCK.user.avatar} size={36} radius={12} />
              <button style={{
                flex: 1, textAlign: 'left', height: 40, padding: '0 14px', borderRadius: 999,
                background: 'rgba(0,0,0,0.04)', color: 'var(--ink-3)', fontSize: 13,
              }}>Share with the squad…</button>
              <button className="btn-press" style={{
                width: 40, height: 40, borderRadius: 999, background: 'var(--primary-grad)',
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><Icon.Image size={18} stroke={2.2} /></button>
            </Card>
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {posts.map((p, i) => <PostCard key={`${p.id}-${i}`} post={p} nav={nav} />)}
            </div>
          </>
        )}

        {tab === 'games' && (
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {MOCK.games.slice(0, 4).map(g => (
              <button key={g.id} onClick={() => nav('game-detail', { id: g.id, fromCommunity: c.id })} className="btn-press" style={{ textAlign: 'left' }}>
                <GameCover seed={g.seed} size={160} radius={18} style={{ width: '100%' }} />
                <div style={{ marginTop: 8, fontSize: 14, fontWeight: 800 }}>{g.name}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                  <Icon.Star size={10} color="var(--yellow)" /> {g.rating}
                </div>
              </button>
            ))}
          </div>
        )}

        {tab === 'leaderboard' && <Leaderboard fromCommunity />}
      </div>
    </div>
  );
}

function QuickAction({ icon, label, onClick }) {
  return (
    <button onClick={onClick} className="btn-press" style={{
      padding: '14px 6px', borderRadius: 18, background: 'var(--card)',
      boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
    }}>
      <div style={{ fontSize: 24 }}>{icon}</div>
      <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--ink)' }}>{label}</div>
    </button>
  );
}

// ───────────────────────────────────────────
function CommunityChatScreen({ back, route }) {
  const id = route?.params?.id || 1;
  const c = MOCK.communities.find(x => x.id === id) || MOCK.communities[0];
  const [messages, setMessages] = React.useState([
    { id: 1, author: 'BlazeFox', seed: 0, text: 'yoo who\'s on tonight? squadding for ranked', time: '20:12' },
    { id: 2, author: 'NeonNyx', seed: 5, text: 'down 🙌', time: '20:13' },
    { id: 3, author: 'GlitchKing', seed: 7, text: 'gimme 10', time: '20:15' },
    { id: 4, author: 'Frostbite', seed: 2, text: 'i got 3rd last drift run, lfg', time: '20:18' },
    { id: 5, me: true, text: 'queueing up', time: '20:20' },
    { id: 6, author: 'BlazeFox', seed: 0, text: 'gl pixelpanda 🔥', time: '20:21' },
  ]);
  const [text, setText] = React.useState('');
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages]);

  const send = () => {
    if (!text.trim()) return;
    setMessages(m => [...m, { id: Date.now(), me: true, text: text.trim(), time: 'now' }]);
    setText('');
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{
        paddingTop: 56, padding: '56px 16px 12px', display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--card)', borderBottom: '1px solid var(--line)',
      }}>
        <button onClick={back} style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon.Back size={22} stroke={2.5} />
        </button>
        <div style={{
          width: 40, height: 40, borderRadius: 13, background: c.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
          boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.15)',
        }}>{c.emoji}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 800 }}>{c.name}</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{c.members.toLocaleString()} members · 42 online</div>
        </div>
        <button style={{ color: 'var(--ink-3)' }}><Icon.More size={22} /></button>
      </div>

      {/* Messages */}
      <div ref={ref} style={{ flex: 1, overflow: 'auto', padding: '16px 16px' }} className="no-scrollbar">
        <div style={{
          textAlign: 'center', fontSize: 11, color: 'var(--ink-3)', marginBottom: 16, fontWeight: 700,
        }}>━━ Today ━━</div>
        {messages.map((m, i) => {
          const prev = messages[i - 1];
          const sameAuthor = prev && !m.me && !prev.me && prev.author === m.author;
          if (m.me) {
            return (
              <div key={m.id} style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 6 }}>
                <div style={{
                  maxWidth: '74%', padding: '8px 14px', borderRadius: 20, borderBottomRightRadius: 6,
                  background: 'var(--primary-grad)', color: '#fff', fontSize: 14, fontWeight: 500,
                  boxShadow: 'var(--shadow-pink)',
                }}>{m.text}</div>
              </div>
            );
          }
          return (
            <div key={m.id} style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'flex-end' }}>
              {sameAuthor ? <div style={{ width: 32 }} /> : <Avatar seed={m.seed} size={32} radius={10} />}
              <div style={{ flex: 1, minWidth: 0 }}>
                {!sameAuthor && <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--purple)', marginBottom: 2, marginLeft: 12 }}>{m.author}</div>}
                <div style={{
                  display: 'inline-block', maxWidth: '90%',
                  padding: '8px 14px', borderRadius: 20, borderBottomLeftRadius: 6,
                  background: 'var(--card)', color: 'var(--ink)', fontSize: 14,
                  boxShadow: 'var(--shadow-sm)',
                }}>{m.text}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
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
            placeholder="Message…" style={{ flex: 1, fontSize: 14 }} />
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
function CommunityCreateScreen({ back, nav }) {
  const [name, setName] = React.useState('');
  const [desc, setDesc] = React.useState('');
  const [emoji, setEmoji] = React.useState('👑');
  const [color, setColor] = React.useState(0);

  const colors = [
    'linear-gradient(135deg, #FF4F8A, #FFC83F)',
    'linear-gradient(135deg, #7A5BFF, #2DB8FF)',
    'linear-gradient(135deg, #1FC79B, #5BE0B5)',
    'linear-gradient(135deg, #FF4F4F, #FF8A4D)',
    'linear-gradient(135deg, #B14BFF, #FF4F8A)',
    'linear-gradient(135deg, #FFC83F, #FF4F8A)',
  ];
  const emojis = ['👑', '🦊', '🎮', '⚔️', '🏆', '🚀', '🔥', '🌟', '🎯', '⚡'];

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Create community" onBack={back} />
      <div style={{ padding: '8px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Banner preview */}
        <div style={{
          height: 130, borderRadius: 24, background: colors[color],
          position: 'relative', overflow: 'hidden',
          boxShadow: 'var(--shadow-md)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ fontSize: 72, filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>{emoji}</div>
          <button style={{
            position: 'absolute', bottom: 12, right: 12,
            padding: '6px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
            fontSize: 12, fontWeight: 800, color: 'var(--ink)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}><Icon.Camera size={14} stroke={2.2} /> Change banner</button>
        </div>

        {/* Emoji picker */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 8 }}>Pick an icon</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {emojis.map(e => (
              <button key={e} onClick={() => setEmoji(e)} className="btn-press" style={{
                width: 48, height: 48, borderRadius: 16, background: 'var(--card)',
                boxShadow: emoji === e ? '0 0 0 3px var(--primary)' : 'var(--shadow-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
              }}>{e}</button>
            ))}
          </div>
        </div>

        {/* Color picker */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 8 }}>Theme color</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {colors.map((c, i) => (
              <button key={i} onClick={() => setColor(i)} className="btn-press" style={{
                width: 44, height: 44, borderRadius: 14, background: c,
                boxShadow: color === i ? '0 0 0 3px var(--bg), 0 0 0 6px var(--primary)' : 'inset 0 -3px 6px rgba(0,0,0,0.15)',
              }} />
            ))}
          </div>
        </div>

        <EmailField label="Community name" value={name} onChange={setName} placeholder="e.g. Drift Demons" />

        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6, marginLeft: 4 }}>Description</div>
          <div style={{
            minHeight: 96, borderRadius: 18, background: '#fff', boxShadow: 'var(--shadow-sm)',
            padding: 16, border: '1px solid var(--line)',
          }}>
            <textarea value={desc} onChange={e => setDesc(e.target.value)}
              placeholder="Tell folks what your community is about…"
              style={{ width: '100%', minHeight: 64, resize: 'none', fontSize: 14, lineHeight: 1.5 }} />
          </div>
        </div>

        <div style={{ marginTop: 8 }}>
          <PrimaryButton full size="lg" onClick={() => nav('home')}>Create community 🎉</PrimaryButton>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function CommunityGamesScreen({ back, nav, route }) {
  const id = route?.params?.id || 1;
  const c = MOCK.communities.find(x => x.id === id) || MOCK.communities[0];

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title={c.name} onBack={back} subtitle="Community games" />

      <div style={{ padding: '0 20px' }}>
        <div style={{
          padding: 16, borderRadius: 22, background: c.color, color: '#fff',
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20,
          boxShadow: 'var(--shadow-md)',
        }}>
          <div style={{ fontSize: 40 }}>{c.emoji}</div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.9, letterSpacing: 1.5 }}>COMMUNITY ARENA</div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>Play & climb the local board</div>
          </div>
        </div>

        <SectionHeader title="Featured games" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {MOCK.games.slice(0, 6).map(g => (
            <button key={g.id} onClick={() => nav('game-detail', { id: g.id, fromCommunity: c.id })} className="btn-press" style={{ textAlign: 'left' }}>
              <GameCover seed={g.seed} size={160} radius={18} style={{ width: '100%' }} />
              <div style={{ marginTop: 8, fontSize: 14, fontWeight: 800 }}>{g.name}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                <Icon.Star size={10} color="var(--yellow)" /> {g.rating}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CommunityScreen, CommunityDetailScreen, CommunityChatScreen, CommunityCreateScreen, CommunityGamesScreen });
