"use client";

import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import styles from "./StreamingPlayer.module.css";
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, RotateCcw } from "lucide-react";

interface StreamingPlayerProps {
  servers: Array<{
    _id: string;
    url: string;
    name: string;
  }>;
  poster?: string;
  onEnded?: () => void;
}

export default function StreamingPlayer({ servers, poster, onEnded }: StreamingPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hls, setHls] = useState<Hls | null>(null);
  const [currentServerIdx, setCurrentServerIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAd, setShowAd] = useState(false);

  const currentServer = servers[currentServerIdx];

  const initPlayer = (url: string) => {
    const video = videoRef.current;
    if (!video) return;

    setIsLoading(true);
    setError(null);

    if (Hls.isSupported()) {
      if (hls) hls.destroy();

      const newHls = new Hls({
        enableWorker: true,
        manifestLoadingMaxRetry: 3,
        manifestLoadingRetryDelay: 2000,
      });

      newHls.loadSource(url);
      newHls.attachMedia(video);

      newHls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoading(false);
        if (isPlaying) video.play();
      });

      newHls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          console.error("Fatal HLS error:", data.type);
          handleFailover();
        }
      });

      setHls(newHls);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // For Safari native HLS support
      video.src = url;
      video.addEventListener("loadedmetadata", () => {
        setIsLoading(false);
      });
      video.addEventListener("error", () => {
        handleFailover();
      });
    } else {
      setError("Your browser does not support HLS playback.");
    }
  };

  const handleFailover = () => {
    if (currentServerIdx < servers.length - 1) {
      console.log("Failing over to server index:", currentServerIdx + 1);
      setCurrentServerIdx((prev) => prev + 1);
    } else {
      setError("All available streaming sources failed. Please try again later.");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentServer?.url) {
      initPlayer(currentServer.url);
    }
    return () => {
      if (hls) hls.destroy();
    };
  }, [currentServerIdx]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      // Show ad sometimes on play
      if (Math.random() > 0.7) {
        setShowAd(true);
        setTimeout(() => setShowAd(false), 5000); // 5 sec ad
      }
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    if (duration > 0) {
      setProgress((current / duration) * 100);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const val = parseFloat(e.target.value);
    const duration = videoRef.current.duration;
    if (duration > 0) {
      const time = (val / 100) * duration;
      videoRef.current.currentTime = time;
      setProgress(val);
    }
  };

  const toggleFullScreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className={styles.container}>
      <video
        ref={videoRef}
        className={styles.video}
        poster={poster}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={onEnded}
        playsInline
      />

      {showAd && (
        <div className={styles.adOverlay}>
          <div className={styles.adContent}>
            <span className={styles.adLabel}>Advertisement</span>
            <p>Your ad could be here! Monetizing your stream.</p>
            <button className={styles.skipBtn} onClick={() => setShowAd(false)}>Skip Ad</button>
          </div>
        </div>
      )}

      {isLoading && (
        <div className={styles.overlay}>
          <div className={styles.loader} />
          <p>Loading {currentServer?.name}...</p>
        </div>
      )}

      {error && (
        <div className={styles.overlay}>
          <p className={styles.errorText}>{error}</p>
          <button className={styles.retryBtn} onClick={() => setCurrentServerIdx(0)}>
            <RotateCcw size={20} /> Retry from start
          </button>
        </div>
      )}

      <div className={`${styles.controls} ${!isPlaying ? styles.controlsVisible : ''}`}>
        <div className={styles.progressContainer}>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className={styles.progressBar}
          />
        </div>

        <div className={styles.buttonsRow}>
          <div className={styles.leftBtns}>
            <button onClick={togglePlay} className={styles.btn}>
              {isPlaying ? <Pause fill="white" /> : <Play fill="white" />}
            </button>
            <button onClick={toggleMute} className={styles.btn}>
              {isMuted ? <VolumeX /> : <Volume2 />}
            </button>
          </div>

          <div className={styles.centerInfo}>
            <span className={styles.serverLabel}>Source: {currentServer?.name}</span>
          </div>

          <div className={styles.rightBtns}>
            <button className={styles.btn}><Settings /></button>
            <button onClick={toggleFullScreen} className={styles.btn}><Maximize /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
