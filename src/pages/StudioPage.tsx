type StudioPageProps = {
  title: string
}

function StudioPage({ title }: StudioPageProps) {
  return (
    <div className="placeholder-page">
      <div className="placeholder-icon">✦</div>
      <div className="eyebrow">YOUR CREATIVE WORKSPACE</div>
      <h1>{title}</h1>
      <p>
        This studio is part of the Creator Studio roadmap.
        We're building it next.
      </p>
    </div>
  )
}

export default StudioPage