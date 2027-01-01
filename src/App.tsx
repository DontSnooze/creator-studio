import { useState } from 'react'
import './App.css'

const navigation = [
  { section: 'CREATE', items: [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Image Studio', icon: '▧' },
    { name: 'Video Studio', icon: '▷' },
    { name: 'Voice Studio', icon: '♫' },
  ]},
  { section: 'YOUR WORK', items: [
    { name: 'Minecraft Studio', icon: '▦' },
    { name: 'Story Creator', icon: '✎' },
    { name: 'Characters', icon: '♙' },
    { name: 'My Creations', icon: '▤' },
  ]},
  { section: 'ACCOUNT', items: [
    { name: 'Buy Tokens', icon: '✧' },
    { name: 'Settings', icon: '⚙' },
  ]},
]

const projects = [
  { title: 'Enchanted Forest', type: 'AI Image', date: 'Today', icon: '🌲', color: 'forest' },
  { title: 'Creator Intro Scene', type: 'Video', date: 'Yesterday', icon: '🎬', color: 'video' },
  { title: 'Minecraft Adventure', type: 'Story', date: 'Dec 29', icon: '⛏️', color: 'minecraft' },
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">✦</div>
          <span>CREATOR<span className="brand-light">STUDIO</span></span>
        </div>

        <button className="new-project" onClick={() => setActivePage('Image Studio')}>
          <span>＋</span> New creation
        </button>

        <nav className="side-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.section}>
              <div className="nav-heading">{group.section}</div>
              {group.items.map((item) => (
                <button
                  key={item.name}
                  className={`nav-item ${activePage === item.name ? 'active' : ''}`}
                  onClick={() => setActivePage(item.name)}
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
            <button onClick={() => setActivePage('Buy Tokens')}>Explore plans <span>→</span></button>
          </div>
          <div className="profile">
            <div className="avatar">DS</div>
            <div className="profile-info">
              <strong>Creator account</strong>
              <span>Free plan</span>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> {activePage}</div>
          <div className="topbar-actions">
            <button className="token-balance" onClick={() => setActivePage('Buy Tokens')}>
              <span>✧</span> 250 <small>tokens</small> <span className="token-plus">＋</span>
            </button>
            <button className="notification-button" aria-label="Notifications">♧</button>
            <div className="avatar top-avatar">DS</div>
          </div>
        </header>

        {activePage === 'Dashboard' ? (
          <div className="dashboard-content">
            <section className="welcome-section">
              <div>
                <div className="eyebrow"><span className="status-dot" /> YOUR CREATIVE WORKSPACE</div>
                <h1>Make something<br /><span>extraordinary.</span></h1>
                <p>Bring your ideas to life with AI-powered creative tools.</p>
              </div>
              <div className="welcome-art" aria-hidden="true">
                <div className="art-orbit orbit-one" />
                <div className="art-orbit orbit-two" />
                <div className="art-center">✦</div>
                <div className="art-spark spark-one">✧</div>
                <div className="art-spark spark-two">✦</div>
              </div>
            </section>

            <section className="section-block">
              <div className="section-title">
                <div>
                  <h2>What would you like to create?</h2>
                  <p>Choose a studio and start creating.</p>
                </div>
              </div>

              <div className="creation-grid">
                <button className="creation-card image-card" onClick={() => setActivePage('Image Studio')}>
                  <div className="creation-icon">▧</div>
                  <div><h3>AI Images</h3><p>Generate stunning images from text.</p></div>
                  <span className="card-arrow">↗</span>
                </button>
                <button className="creation-card video-card" onClick={() => setActivePage('Video Studio')}>
                  <div className="creation-icon">▷</div>
                  <div><h3>AI Video</h3><p>Turn ideas and images into motion.</p></div>
                  <span className="card-arrow">↗</span>
                </button>
                <button className="creation-card story-card" onClick={() => setActivePage('Story Creator')}>
                  <div className="creation-icon">✎</div>
                  <div><h3>Story Creator</h3><p>Build stories, scenes, and characters.</p></div>
                  <span className="card-arrow">↗</span>
                </button>
                <button className="creation-card minecraft-card" onClick={() => setActivePage('Minecraft Studio')}>
                  <div className="creation-icon">▦</div>
                  <div><h3>Minecraft Studio</h3><p>Create block-style worlds and videos.</p></div>
                  <span className="card-arrow">↗</span>
                </button>
              </div>
            </section>

            <section className="section-block recent-section">
              <div className="section-title">
                <div>
                  <h2>Recent creations</h2>
                  <p>Pick up where you left off.</p>
                </div>
                <button className="text-button" onClick={() => setActivePage('My Creations')}>View all →</button>
              </div>

              <div className="projects-grid">
                {projects.map((project) => (
                  <button className="project-card" key={project.title} onClick={() => setActivePage('My Creations')}>
                    <div className={`project-preview ${project.color}`}>
                      <span>{project.icon}</span>
                    </div>
                    <div className="project-details">
                      <div><h3>{project.title}</h3><p>{project.type}</p></div>
                      <span className="project-date">{project.date}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <footer className="dashboard-footer">
              <span>YOUR IDEAS. YOUR CREATION.</span>
              <span>More tools. More possibilities. <b>✦</b></span>
            </footer>
          </div>
        ) : (
          <div className="placeholder-page">
            <div className="placeholder-icon">✦</div>
            <div className="eyebrow">YOUR CREATIVE WORKSPACE</div>
            <h1>{activePage}</h1>
            <p>This studio is part of the Creator Studio roadmap. We're building it next.</p>
            <button className="back-button" onClick={() => setActivePage('Dashboard')}>← Back to dashboard</button>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
