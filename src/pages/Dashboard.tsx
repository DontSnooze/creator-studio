const projects = [
  { title: 'Enchanted Forest', type: 'AI Image', date: 'Today', icon: '🌲', color: 'forest' },
  { title: 'Creator Intro Scene', type: 'Video', date: 'Yesterday', icon: '🎬', color: 'video' },
  { title: 'Minecraft Adventure', type: 'Story', date: 'Dec 29', icon: '⛏️', color: 'minecraft' },
]

type DashboardProps = {
  onNavigate: (page: string) => void
}

function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="dashboard-content">
      <section className="welcome-section">
        <div>
          <div className="eyebrow">
            <span className="status-dot" /> YOUR CREATIVE WORKSPACE
          </div>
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
          <button className="creation-card image-card" onClick={() => onNavigate('Image Studio')}>
            <div className="creation-icon">▧</div>
            <div><h3>AI Images</h3><p>Generate stunning images from text.</p></div>
            <span className="card-arrow">↗</span>
          </button>
          <button className="creation-card video-card" onClick={() => onNavigate('Video Studio')}>
            <div className="creation-icon">▷</div>
            <div><h3>AI Video</h3><p>Turn ideas and images into motion.</p></div>
            <span className="card-arrow">↗</span>
          </button>
          <button className="creation-card story-card" onClick={() => onNavigate('Story Creator')}>
            <div className="creation-icon">✎</div>
            <div><h3>Story Creator</h3><p>Build stories, scenes, and characters.</p></div>
            <span className="card-arrow">↗</span>
          </button>
          <button className="creation-card minecraft-card" onClick={() => onNavigate('Minecraft Studio')}>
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
          <button className="text-button" onClick={() => onNavigate('My Creations')}>
            View all →
          </button>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <button
              className="project-card"
              key={project.title}
              onClick={() => onNavigate('My Creations')}
            >
              <div className={`project-preview ${project.color}`}>
                <span>{project.icon}</span>
              </div>
              <div className="project-details">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.type}</p>
                </div>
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
  )
}

export default Dashboard