import { AuthProvider } from './features/auth/AuthContext'
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom'
import { supabase } from './services/supabase'
import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard'
import StudioPage from './pages/StudioPage'
import AuthPage from './pages/AuthPage'
import ProtectedRoute from './features/auth/ProtectedRoute'
import { useAuth } from './features/auth/AuthContext'
import './App.css'

const navigation = [
  {
    section: 'CREATE',
    items: [
      { name: 'Dashboard', icon: '⌂', path: '/' },
      { name: 'Image Studio', icon: '▧', path: '/images' },
      { name: 'Video Studio', icon: '▷', path: '/video' },
      { name: 'Voice Studio', icon: '♫', path: '/voice' },
    ],
  },
  {
    section: 'YOUR WORK',
    items: [
      { name: 'Minecraft Studio', icon: '▦', path: '/minecraft' },
      { name: 'Story Creator', icon: '✎', path: '/stories' },
      { name: 'Characters', icon: '♙', path: '/characters' },
      { name: 'My Creations', icon: '▤', path: '/creations' },
    ],
  },
  {
    section: 'ACCOUNT',
    items: [
      { name: 'Buy Tokens', icon: '✧', path: '/tokens' },
      { name: 'Settings', icon: '⚙', path: '/settings' },
    ],
  },
]

const pages = [
  { path: '/images', title: 'Image Studio' },
  { path: '/video', title: 'Video Studio' },
  { path: '/voice', title: 'Voice Studio' },
  { path: '/minecraft', title: 'Minecraft Studio' },
  { path: '/stories', title: 'Story Creator' },
  { path: '/characters', title: 'Characters' },
  { path: '/creations', title: 'My Creations' },
  { path: '/tokens', title: 'Buy Tokens' },
  { path: '/settings', title: 'Settings' },
]

function AppLayout() {
  const { user, signOut } = useAuth()
  const [tokenBalance, setTokenBalance] = useState<number | null>(null)

  useEffect(() => {
    if (!user) {
      setTokenBalance(null)
      return
    }

    async function loadWallet() {
      const { data, error } = await supabase
        .from('wallets')
        .select('balance')
        .eq('user_id', user!.id)
        .single()

      if (error) {
        console.error('Could not load wallet:', error)
        return
      }

      setTokenBalance(data.balance)
    }

    loadWallet()
  }, [user])

  async function handleSignOut() {
    const { error } = await signOut()

    if (error) {
      console.error('Sign out failed:', error)
      return
    }

    navigate('/login', { replace: true })
  }

  const navigate = useNavigate()
  const location = useLocation()

  const activePage =
    navigation.flatMap((group) => group.items).find((item) => item.path === location.pathname)?.name
    ?? 'Dashboard'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">✦</div>
          <span>CREATOR<span className="brand-light">STUDIO</span></span>
        </div>

        <button className="new-project" onClick={() => navigate('/images')}>
          <span>＋</span> New creation
        </button>

        <nav className="side-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.section}>
              <div className="nav-heading">{group.section}</div>

              {group.items.map((item) => (
                <button
                  key={item.path}
                  className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => navigate(item.path)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.name}
                  {item.name === 'Buy Tokens' && <span className="nav-arrow">↗</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">✧</div>
            <strong>Unlock your creativity</strong>
            <p>Get more tokens and create without limits.</p>
            <button onClick={() => navigate('/tokens')}>
              Explore plans <span>→</span>
            </button>
          </div>

          <div className="profile">
            <div className="avatar">DS</div>
            <div className="profile-info">
              <strong>
                {user?.user_metadata?.display_name || user?.email || 'Creator account'}
              </strong>
              <span>Free plan</span>
            </div>
            <button
              className="profile-menu"
              onClick={handleSignOut}
              title="Sign out"
              aria-label="Sign out"
            >
              ↪
            </button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {activePage}
          </div>

          <div className="topbar-actions">
            <button className="token-balance" onClick={() => navigate('/tokens')}>
              <span>✧</span> 250 <small>tokens</small>
              <span className="token-plus">＋</span>
            </button>

            <button className="notification-button" aria-label="Notifications">
              ♧
            </button>

            <div className="avatar top-avatar">DS</div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard onNavigate={(page) => {
            const item = navigation.flatMap((group) => group.items).find((entry) => entry.name === page)
            if (item) navigate(item.path)
          }} />} />

          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<StudioPage title={page.title} />}
            />
          ))}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/*" element={<AppLayout />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App