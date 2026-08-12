'use client'

import { useEffect, useState } from 'react'

const backgroundImage =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Aug%2011%2C%202026%2C%2011_32_36%20PM-JWhnvwNeXZaa5dAElWB7GLN3FtZtNC.png'

function PlayIcon({ paused }: { paused: boolean }) {
  return paused ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="player-icon"><path d="M8 5v14M16 5v14" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="player-icon fill-icon"><path d="m9 6 10 6-10 6V6Z" /></svg>
  )
}

function SoundIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="small-icon"><path d="M5 10v4h4l5 4V6l-5 4H5Zm12.5-2a6 6 0 0 1 0 8M19.5 5a10 10 0 0 1 0 14" /></svg>
}

export default function Page() {
  const [time, setTime] = useState('')
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(38)

  useEffect(() => {
    const updateTime = () => setTime(new Intl.DateTimeFormat([], { hour: 'numeric', minute: '2-digit' }).format(new Date()))
    updateTime()
    const timer = window.setInterval(updateTime, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <main className="vibes-page" style={{ backgroundImage: `url("${backgroundImage}")` }}>
      <div className="image-wash" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topbar">
        <div className="time-mark"><span className="live-dot" aria-hidden="true" />{time || '12:00 AM'}</div>
        <div className="gym-note">Bros, let&apos;s goto GYM</div>
      </header>

      <section className="hero-copy" aria-labelledby="page-title">
        <h1 id="page-title">Good<br />Vibes</h1>
      </section>

      <section className="music-player" aria-label="Music player">
        <div className="album-art" aria-hidden="true"><span>FM</span><i /><i /><i /></div>
        <div className="track-info">
          <p className="track-title">Good Vibes Radio</p>
          <p className="track-artist">88.4 FM · Local Broadcast</p>
          <div className="progress-wrap">
            <input aria-label="Track progress" type="range" min="0" max="100" value={progress} onChange={(event) => setProgress(Number(event.target.value))} />
            <div className="time-row"><span>02:14</span><span>04:56</span></div>
          </div>
        </div>
        <div className="player-actions">
          <button className="icon-button skip" aria-label="Previous track"><span>‹</span></button>
          <button className="play-button" aria-label={paused ? 'Play track' : 'Pause track'} onClick={() => setPaused((value) => !value)}><PlayIcon paused={paused} /></button>
          <button className="icon-button skip" aria-label="Next track"><span>›</span></button>
        </div>
        <button className="volume-button" aria-label="Volume"><SoundIcon /></button>
      </section>
    </main>
  )
}
