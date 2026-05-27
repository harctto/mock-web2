// Auth flow: splash, signin, signup, forgot, create-account

function SplashScreen({ nav }) {
  React.useEffect(() => {
    const t = setTimeout(() => nav('signin'), 2400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg, #FF4F8A 0%, #B14BFF 50%, #2DB8FF 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* floating shapes */}
      {[
        { e: '🎮', t: 80, l: 40, d: 0 },
        { e: '⭐', t: 140, l: 300, d: 0.5 },
        { e: '🏆', t: 700, l: 60, d: 1 },
        { e: '💎', t: 720, l: 320, d: 1.5 },
        { e: '🚀', t: 260, l: 320, d: 0.8 },
        { e: '🎯', t: 580, l: 30, d: 1.2 },
      ].map((s, i) => (
        <div key={i} className="bob" style={{
          position: 'absolute', top: s.t, left: s.l, fontSize: 32,
          animationDelay: `${s.d}s`, opacity: 0.7,
          filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.2))',
        }}>{s.e}</div>
      ))}

      <div className="pop" style={{ textAlign: 'center', color: '#fff', zIndex: 2 }}>
        <div style={{
          width: 120, height: 120, borderRadius: 34,
          background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
        }}>
          <div style={{ fontSize: 64, lineHeight: 1 }}>🕹️</div>
        </div>
        <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1 }}>WEB2</div>
        <div style={{ fontSize: 16, fontWeight: 600, opacity: 0.9, marginTop: 8, letterSpacing: 4 }}>
          PLAY · CHAT · COMPETE
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 60, color: 'rgba(255,255,255,0.7)',
        fontSize: 12, fontWeight: 600, letterSpacing: 2,
      }}>LOADING…</div>
    </div>
  );
}

// ───────────────────────────────────────────
function SignInScreen({ nav }) {
  const social = [
    { id: 'google', label: 'Google', icon: '🇬', bg: '#fff', color: '#1A1230' },
    { id: 'apple', label: 'Apple', icon: '', bg: '#1A1230', color: '#fff' },
    { id: 'discord', label: 'Discord', icon: '🎮', bg: '#5865F2', color: '#fff' },
    { id: 'x', label: 'X', icon: '𝕏', bg: '#000', color: '#fff' },
  ];
  return (
    <div style={{ height: '100%', position: 'relative', overflow: 'auto' }} className="no-scrollbar">
      {/* top gradient hero */}
      <div style={{
        height: 320, background: 'linear-gradient(160deg, #FF4F8A 0%, #B14BFF 100%)',
        position: 'relative', overflow: 'hidden',
        borderBottomLeftRadius: 40, borderBottomRightRadius: 40,
      }}>
        <div className="bob" style={{ position: 'absolute', top: 100, left: 40, fontSize: 38, opacity: 0.85 }}>🎮</div>
        <div className="bob" style={{ position: 'absolute', top: 130, right: 50, fontSize: 30, opacity: 0.85, animationDelay: '0.7s' }}>⭐</div>
        <div className="bob" style={{ position: 'absolute', top: 220, left: 100, fontSize: 26, opacity: 0.85, animationDelay: '1.2s' }}>🏆</div>

        <div style={{
          position: 'absolute', bottom: 30, left: 24, color: '#fff',
        }}>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.1 }}>
            Welcome back,<br/>player! 👋
          </div>
          <div style={{ fontSize: 14, opacity: 0.9, marginTop: 8 }}>Sign in to keep the streak going.</div>
        </div>
      </div>

      <div style={{ padding: '28px 20px 40px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={() => nav('home')} className="btn-press" style={{
            height: 52, borderRadius: 999, background: '#fff', color: 'var(--ink)',
            fontWeight: 700, fontSize: 15, boxShadow: 'var(--shadow-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            border: '1px solid var(--line)',
          }}>
            <span style={{ width: 20, height: 20, borderRadius: '50%',
              background: 'conic-gradient(from 0deg, #EA4335, #FBBC04, #34A853, #4285F4)',
              display: 'inline-block' }}/>
            Continue with Google
          </button>
          <button onClick={() => nav('home')} className="btn-press" style={{
            height: 52, borderRadius: 999, background: '#1A1230', color: '#fff',
            fontWeight: 700, fontSize: 15,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          }}>
             Continue with Apple
          </button>
          <button onClick={() => nav('signin-email')} className="btn-press" style={{
            height: 52, borderRadius: 999, background: 'rgba(26,18,48,0.05)', color: 'var(--ink)',
            fontWeight: 700, fontSize: 15,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          }}>
            <Icon.Mail size={18} stroke={2.2} /> Continue with Email
          </button>

          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <button onClick={() => nav('home')} className="btn-press" style={{
              flex: 1, height: 48, borderRadius: 999, background: '#5865F2', color: '#fff',
              fontWeight: 700, fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>🎮 Discord</button>
            <button onClick={() => nav('home')} className="btn-press" style={{
              flex: 1, height: 48, borderRadius: 999, background: '#000', color: '#fff',
              fontWeight: 700, fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>𝕏 Twitter</button>
          </div>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 10, margin: '24px 0',
          color: 'var(--ink-3)', fontSize: 12, fontWeight: 600,
        }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          OR
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>

        <button onClick={() => nav('home')} className="btn-press" style={{
          width: '100%', height: 48, borderRadius: 999,
          background: 'transparent', border: '1.5px dashed var(--line-strong)',
          color: 'var(--ink-2)', fontWeight: 700, fontSize: 14,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          👻 Play as Guest
        </button>

        <div style={{
          marginTop: 28, textAlign: 'center', fontSize: 14, color: 'var(--ink-3)',
        }}>
          No account?{' '}
          <button onClick={() => nav('signup')} style={{ color: 'var(--primary)', fontWeight: 800 }}>
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
function EmailField({ label, type = 'text', value, onChange, placeholder, icon }) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6, marginLeft: 4 }}>{label}</div>
      <div style={{
        height: 54, borderRadius: 18, background: '#fff', boxShadow: 'var(--shadow-sm)',
        display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10,
        border: '1px solid var(--line)',
      }}>
        {icon && <div style={{ color: 'var(--ink-3)' }}>{icon}</div>}
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={{ flex: 1, fontSize: 15, fontWeight: 600, color: 'var(--ink)' }} />
      </div>
    </label>
  );
}

function SignInEmailScreen({ nav, back }) {
  const [email, setEmail] = React.useState('player@web2.gg');
  const [pwd, setPwd] = React.useState('••••••••');
  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Sign in" onBack={back} />
      <div style={{ padding: '8px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <EmailField label="Email" value={email} onChange={setEmail} icon={<Icon.Mail size={18} stroke={2.2} />} />
        <EmailField label="Password" type="password" value={pwd} onChange={setPwd} icon={<Icon.Lock size={18} stroke={2.2} />} />

        <button onClick={() => nav('forgot')} style={{
          alignSelf: 'flex-end', fontSize: 13, fontWeight: 700, color: 'var(--primary)',
        }}>Forgot password?</button>

        <div style={{ marginTop: 16 }}>
          <PrimaryButton full size="lg" onClick={() => nav('home')}>Sign in</PrimaryButton>
        </div>

        <div style={{ textAlign: 'center', fontSize: 14, color: 'var(--ink-3)', marginTop: 12 }}>
          New here?{' '}
          <button onClick={() => nav('signup')} style={{ color: 'var(--primary)', fontWeight: 800 }}>
            Create account
          </button>
        </div>
      </div>
    </div>
  );
}

function SignUpScreen({ nav, back }) {
  const [email, setEmail] = React.useState('');
  const [pwd, setPwd] = React.useState('');
  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Sign up" onBack={back} subtitle="Create your WEB2 account" />
      <div style={{ padding: '8px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <EmailField label="Email" value={email} onChange={setEmail} placeholder="you@web2.gg" icon={<Icon.Mail size={18} stroke={2.2} />} />
        <EmailField label="Password" type="password" value={pwd} onChange={setPwd} placeholder="At least 8 characters" icon={<Icon.Lock size={18} stroke={2.2} />} />
        <EmailField label="Confirm password" type="password" value="" onChange={() => {}} placeholder="Re-enter password" icon={<Icon.Lock size={18} stroke={2.2} />} />

        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 8, fontSize: 13, color: 'var(--ink-2)' }}>
          <div style={{
            width: 22, height: 22, borderRadius: 8, background: 'var(--primary-grad)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1,
            color: '#fff',
          }}><Icon.Check size={14} stroke={3} /></div>
          <span>I agree to the <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Terms</span> & <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Privacy Policy</span></span>
        </label>

        <div style={{ marginTop: 12 }}>
          <PrimaryButton full size="lg" onClick={() => nav('create-account')}>Create account</PrimaryButton>
        </div>
      </div>
    </div>
  );
}

function ForgotScreen({ nav, back }) {
  const [sent, setSent] = React.useState(false);
  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40 }} className="no-scrollbar">
      <ScreenHeader title="Forgot password" onBack={back} />
      <div style={{ padding: '8px 20px' }}>
        {!sent ? (
          <>
            <div style={{ fontSize: 14, color: 'var(--ink-2)', marginBottom: 20, lineHeight: 1.5 }}>
              Enter the email tied to your account and we'll send a reset link.
            </div>
            <EmailField label="Email" placeholder="you@web2.gg" value="" onChange={() => {}} icon={<Icon.Mail size={18} stroke={2.2} />} />
            <div style={{ marginTop: 20 }}>
              <PrimaryButton full size="lg" onClick={() => setSent(true)}>Send reset link</PrimaryButton>
            </div>
          </>
        ) : (
          <div className="pop" style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{
              width: 90, height: 90, borderRadius: '50%',
              background: 'var(--mint-grad)', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: 44,
            }}>📬</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Check your inbox</div>
            <div style={{ fontSize: 14, color: 'var(--ink-3)', maxWidth: 280, margin: '0 auto 24px', lineHeight: 1.5 }}>
              We sent reset instructions. Tap the link in the email to set a new password.
            </div>
            <PrimaryButton tone="light" onClick={back}>Back to sign in</PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}

function CreateAccountScreen({ nav }) {
  const [step, setStep] = React.useState(0);
  const [username, setUsername] = React.useState('PixelPanda');
  const [avatar, setAvatar] = React.useState(3);

  if (step === 0) {
    return (
      <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40, background: 'var(--bg)' }} className="no-scrollbar">
        <div style={{ paddingTop: 70, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--primary)', letterSpacing: 2 }}>STEP 1 OF 2</div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.6, marginTop: 6, lineHeight: 1.2 }}>
            Pick a username 🎮
          </div>
          <div style={{ fontSize: 14, color: 'var(--ink-3)', marginTop: 8, marginBottom: 32 }}>
            This is how friends will find you in WEB2.
          </div>
          <EmailField label="Username" value={username} onChange={setUsername} icon={<Icon.User size={18} stroke={2.2} />} />
          <div style={{ marginTop: 8, fontSize: 12, color: 'var(--mint)', fontWeight: 700, marginLeft: 4 }}>
            ✓ {username}.web2 is available
          </div>
          <div style={{ marginTop: 28 }}>
            <PrimaryButton full size="lg" onClick={() => setStep(1)}>Next</PrimaryButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 40, background: 'var(--bg)' }} className="no-scrollbar">
      <div style={{ paddingTop: 70, paddingLeft: 20, paddingRight: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--primary)', letterSpacing: 2 }}>STEP 2 OF 2</div>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.6, marginTop: 6, lineHeight: 1.2 }}>
          Choose your avatar 🦊
        </div>
        <div style={{ fontSize: 14, color: 'var(--ink-3)', marginTop: 8, marginBottom: 24 }}>
          Pick one — you can change or buy more later.
        </div>

        <div className="pop" style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
          <Avatar seed={avatar} size={140} radius={42} />
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12,
        }}>
          {AVATAR_PRESETS.map((_, i) => (
            <button key={i} onClick={() => setAvatar(i)} className="btn-press" style={{
              padding: 4, borderRadius: 18, background: 'transparent',
              boxShadow: i === avatar ? '0 0 0 3px var(--primary)' : 'none',
            }}>
              <Avatar seed={i} size={52} radius={14} />
            </button>
          ))}
        </div>

        <div style={{ marginTop: 36 }}>
          <PrimaryButton full size="lg" onClick={() => nav('home')}>Let's go! 🚀</PrimaryButton>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SplashScreen, SignInScreen, SignInEmailScreen, SignUpScreen, ForgotScreen, CreateAccountScreen });
