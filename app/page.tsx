'use client'

import { useEffect, useRef, useState } from "react";

const backgroundImage = "/good-vibes.png"

type Track = {
  title: string;
  artist: string;
  src: string;
};

const tracks: Track[] = [
  {
    title: "Good Vibes Radio",
    artist: "88.4 FM · Local Broadcast",
    src: "/music/zinda.m4a",
  },
  {
    title: "Summer Nights",
    artist: "88.4 FM · Local Broadcast",
    src: "/music/get_ready_to_fight.m4a",
  },
  {
    title: "Morning Radio",
    artist: "88.4 FM · Local Broadcast",
    src: "/music/brothers_anthem.m4a",
  },
];

function PlayIcon({ paused }: { paused: boolean }) {
  return paused ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="player-icon"
    >
      <path d="M8 5v14M16 5v14" />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="player-icon fill-icon"
    >
      <path d="m9 6 10 6-10 6V6Z" />
    </svg>
  );
}

function ShuffleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="player-icon"
    >
      <path d="M3 7h3c4 0 6 10 10 10h5" />
      <path d="m18 14 3 3-3 3" />
      <path d="M3 17h3c1.5 0 2.5-.8 3.5-2" />
      <path d="M15.5 9c1-1.2 1.8-2 3.5-2h2" />
      <path d="m18 4 3 3-3 3" />
    </svg>
  );
}

export default function Page() {
  const [time, setTime] = useState("");
  const [paused, setPaused] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [shuffle, setShuffle] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = tracks[currentTrack];

  /*
   * Live clock
   */
  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat([], {
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date())
      );
    };

    updateTime();

    const timer = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(timer);
  }, []);

  /*
   * Audio events
   */
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);

      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress(
          (audio.currentTime / audio.duration) * 100
        );
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      goToNextTrack();
    };

    const handlePlay = () => {
      setPaused(false);
    };

    const handlePause = () => {
      setPaused(true);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener(
      "loadedmetadata",
      handleLoadedMetadata
    );
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener(
        "timeupdate",
        handleTimeUpdate
      );
      audio.removeEventListener(
        "loadedmetadata",
        handleLoadedMetadata
      );
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  });

  /*
   * Load a new track whenever currentTrack changes.
   */
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.load();

    setProgress(0);
    setCurrentTime(0);
    setDuration(0);

    if (!paused) {
      audio
        .play()
        .catch((error) => {
          console.error("Unable to play audio:", error);
          setPaused(true);
        });
    }
  }, [currentTrack]);

  /*
   * Play / pause
   */
  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setPaused(false);
      } catch (error) {
        console.error("Unable to play audio:", error);
      }
    } else {
      audio.pause();
      setPaused(true);
    }
  };

  /*
   * Next track
   */
  const goToNextTrack = () => {
    if (tracks.length <= 1) return;

    let nextIndex: number;

    if (shuffle) {
      do {
        nextIndex = Math.floor(
          Math.random() * tracks.length
        );
      } while (nextIndex === currentTrack);
    } else {
      nextIndex =
        (currentTrack + 1) % tracks.length;
    }

    setCurrentTrack(nextIndex);
  };

  /*
   * Previous track
   */
  const goToPreviousTrack = () => {
    if (tracks.length <= 1) return;

    const previousIndex =
      currentTrack === 0
        ? tracks.length - 1
        : currentTrack - 1;

    setCurrentTrack(previousIndex);
  };

  /*
   * Seek through the song
   */
  const handleProgressChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = Number(event.target.value);

    setProgress(value);

    const audio = audioRef.current;

    if (!audio || !duration) return;

    const newTime =
      (value / 100) * duration;

    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  /*
   * Format seconds into MM:SS
   */
  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
    <main
      className="vibes-page"
      style={{
        backgroundImage: `url("${backgroundImage}")`,
      }}
    >
      <div
        className="image-wash"
        aria-hidden="true"
      />

      <div
        className="grain"
        aria-hidden="true"
      />

      <header className="topbar">
        <div className="time-mark">
          <span
            className="live-dot"
            aria-hidden="true"
          />
          {time || "12:00 AM"}
        </div>

        <div className="gym-note">
          Bros, let&apos;s goto GYM
        </div>
      </header>

      <section
        className="hero-copy"
        aria-labelledby="page-title"
      >
        <h1 id="page-title">
          Good
          <br />
          Vibes
        </h1>
      </section>

      <section
        className="music-player"
        aria-label="Music player"
      >
        <audio
          ref={audioRef}
          src={track.src}
          preload="metadata"
        />

        <div
          className="album-art"
          aria-hidden="true"
        >
          <span>FM</span>
          <i />
          <i />
          <i />
        </div>

        <div className="track-info">
          <p className="track-title">
            {track.title}
          </p>

          <p className="track-artist">
            {track.artist}
          </p>

          <div className="progress-wrap">
            <input
              aria-label="Track progress"
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress}
              onChange={handleProgressChange}
            />

            <div className="time-row">
              <span>
                {formatTime(currentTime)}
              </span>

              <span>
                {formatTime(duration)}
              </span>
            </div>
          </div>
        </div>

        <div className="player-actions">
          <button
            className="icon-button skip"
            aria-label="Previous track"
            onClick={goToPreviousTrack}
            type="button"
          >
            <span>‹</span>
          </button>

          <button
            className="play-button"
            aria-label={
              paused
                ? "Play track"
                : "Pause track"
            }
            onClick={togglePlay}
            type="button"
          >
            <PlayIcon paused={paused} />
          </button>

          <button
            className="icon-button skip"
            aria-label="Next track"
            onClick={goToNextTrack}
            type="button"
          >
            <span>›</span>
          </button>

          <button
            className={`icon-button shuffle-button ${
              shuffle ? "active" : ""
            }`}
            aria-label={
              shuffle
                ? "Disable shuffle"
                : "Enable shuffle"
            }
            aria-pressed={shuffle}
            onClick={() =>
              setShuffle((value) => !value)
            }
            type="button"
          >
            <ShuffleIcon />
          </button>
        </div>
      </section>
    </main>
  );
}