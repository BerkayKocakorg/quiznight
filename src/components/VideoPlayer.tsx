import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  stopTime?: number;
  onReachedStopTime: () => void;
  shouldResume: boolean;
  onReplay: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  src, 
  stopTime, 
  onReachedStopTime,
  shouldResume,
  onReplay
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStopped, setHasStopped] = useState(false);

  useEffect(() => {
    setHasStopped(false);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [src]);

  useEffect(() => {
    if (shouldResume && videoRef.current && hasStopped) {
      videoRef.current.play().catch(e => console.error("Play failed:", e));
      setIsPlaying(true);
    }
  }, [shouldResume, hasStopped]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !stopTime) return;

    if (!hasStopped && video.currentTime >= stopTime) {
      video.pause();
      setIsPlaying(false);
      setHasStopped(true);
      onReachedStopTime();
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(e => console.error("Play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    
    video.currentTime = 0;
    setHasStopped(false);
    video.play().catch(e => console.error("Play failed:", e));
    setIsPlaying(true);
    onReplay();
  };

  return (
    <div className="glass-panel" style={{ 
      position: 'relative', 
      overflow: 'hidden',
      borderRadius: '16px',
      aspectRatio: '16/9',
      width: '100%',
      backgroundColor: '#000',
      boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
    }}>
      <video
        ref={videoRef}
        src={src}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      
      {/* Custom Controls Overlay */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '20px',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        opacity: isPlaying && !hasStopped ? 0 : 1,
        transition: 'opacity 0.3s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = (isPlaying && !hasStopped) ? '0' : '1')}
      >
        <button 
          className="btn-icon" 
          onClick={togglePlay}
          style={{
            background: 'var(--primary-color)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 0 15px var(--primary-glow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '48px',
            height: '48px'
          }}
        >
          {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" style={{ marginLeft: '4px' }} />}
        </button>

        {hasStopped && (
          <button 
            className="btn btn-outline" 
            onClick={handleReplay}
            style={{ padding: '8px 16px', fontSize: '0.9rem', backgroundColor: 'rgba(255,255,255,0.1)' }}
          >
            <RotateCcw size={16} /> Baştan İzle
          </button>
        )}

        <div style={{ color: '#fff', fontSize: '0.9rem', flex: 1, textAlign: 'right' }}>
          {hasStopped && !shouldResume 
            ? "Bekleniyor..." 
            : hasStopped && shouldResume 
              ? "Devam Ediyor" 
              : stopTime ? `Durdurulacak Saniye: ${stopTime}s` : ""}
        </div>
      </div>
    </div>
  );
};
