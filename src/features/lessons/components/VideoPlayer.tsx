'use client';

import { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoPlayerProps {
  url: string;
  onEnded?: () => void;
  poster?: string;
  onTimeChange?: (timeInSeconds: number) => void;
}

export function VideoPlayer({ url, onEnded, poster, onTimeChange }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>(null);

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setProgress((current / total) * 100);
      setCurrentTime(formatTime(current));
      onTimeChange?.(current);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(formatTime(videoRef.current.duration));
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const value = Number(e.target.value);
      const time = (value / 100) * videoRef.current.duration;
      videoRef.current.currentTime = time;
      setProgress(value);
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const value = Number(e.target.value);
      videoRef.current.volume = value;
      setVolume(value);
      if (value === 0) setIsMuted(true);
      else setIsMuted(false);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.parentElement?.requestFullscreen();
      }
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Fallback mock cover if video is not playing and at start */}
      {!isPlaying && progress === 0 && (
         <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 mb-4 relative">
                {/* Custom icon matching the mockup */}
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M2 6C2 3.79 3.79 2 6 2H16V16H2V6Z" fill="#F5C518"/>
                  <path d="M16 2H26C28.21 2 30 3.79 30 6V16H16V2Z" fill="#E91E8C"/>
                  <path d="M16 16H30V24C30 26.21 28.21 28 26 28H20L16 32V16Z" fill="#4A154B"/>
                  <path d="M2 16H16V32L12 28H6C3.79 28 2 26.21 2 24V16Z" fill="#1565C0"/>
                </svg>
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full cursor-pointer hover:bg-black/20 transition-colors"
                  onClick={handlePlayPause}
                >
                  <div className="w-10 h-10 bg-pilsa-blue rounded-full flex items-center justify-center pl-1 shadow-lg">
                    <Play size={20} className="text-white" />
                  </div>
                </div>
              </div>
              <h2 className="text-white font-bold text-2xl tracking-tight">Pilsa</h2>
              <p className="text-gray-400 text-xs tracking-[0.2em] mt-1">MICROLEARNING</p>
            </div>
         </div>
      )}

      <video
        ref={videoRef}
        src={url}
        poster={poster}
        className="w-full h-full object-contain"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={onEnded}
        onClick={handlePlayPause}
      />

      {/* Overlay gradient for controls */}
      <div 
        className={cn(
          "absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-300",
          showControls || !isPlaying ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Controls */}
      <div 
        className={cn(
          "absolute bottom-0 left-0 right-0 p-4 transition-transform duration-300",
          showControls || !isPlaying ? "translate-y-0" : "translate-y-full"
        )}
      >
        {/* Progress Bar */}
        <div className="w-full mb-3 group/progress relative">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-1 bg-gray-600 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:w-4 hover:[&::-webkit-slider-thumb]:h-4"
            style={{
              background: `linear-gradient(to right, white ${progress}%, #4b5563 ${progress}%)`
            }}
          />
        </div>

        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <button onClick={handlePlayPause} className="hover:text-pilsa-blue transition-colors">
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>
            
            <div className="flex items-center gap-2 group/volume">
              <button onClick={handleMuteToggle} className="hover:text-gray-300 transition-colors">
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-0 opacity-0 group-hover/volume:w-16 group-hover/volume:opacity-100 transition-all duration-300 h-1 bg-gray-600 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                style={{
                  background: `linear-gradient(to right, white ${volume * 100}%, #4b5563 ${volume * 100}%)`
                }}
              />
            </div>

            <div className="text-xs font-medium text-gray-200 ml-2">
              {currentTime} / {duration}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold bg-white/20 px-1.5 py-0.5 rounded">1.0x</span>
            <button className="text-xs font-semibold border border-white/40 px-1.5 py-0.5 rounded hover:bg-white/10 transition-colors">CC</button>
            <button className="hover:text-gray-300 transition-colors">
              <Settings size={18} />
            </button>
            <button onClick={handleFullscreen} className="hover:text-gray-300 transition-colors">
              <Maximize size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
