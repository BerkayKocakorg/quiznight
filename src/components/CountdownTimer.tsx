import React, { useEffect, useState } from 'react';
import { Timer, FastForward } from 'lucide-react';

interface CountdownTimerProps {
  initialSeconds?: number;
  onComplete: () => void;
  onSkip: () => void;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ 
  initialSeconds = 60, 
  onComplete,
  onSkip
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    // Reset timer when component mounts or initialSeconds changes
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (seconds <= 0) {
      onComplete();
      return;
    }

    const timerId = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [seconds, onComplete]);

  // Calculate percentage for a circular progress effect (optional, or just use width)
  const percentage = (seconds / initialSeconds) * 100;
  
  // Dynamic color based on time remaining
  const color = seconds > 20 ? 'var(--primary-color)' : seconds > 10 ? '#f59e0b' : 'var(--danger-color)';
  const glowColor = seconds > 20 ? 'var(--primary-glow)' : seconds > 10 ? 'rgba(245, 158, 11, 0.5)' : 'rgba(239, 68, 68, 0.5)';

  return (
    <div className="glass-panel animate-fade-in" style={{
      padding: '30px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px',
      maxWidth: '400px',
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, height: '4px',
        width: `${percentage}%`,
        backgroundColor: color,
        boxShadow: `0 0 10px ${glowColor}`,
        transition: 'width 1s linear, background-color 0.5s ease'
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Timer color={color} size={28} />
        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-primary)' }}>Bekleme Süresi</h2>
      </div>

      <div style={{
        fontSize: '5rem',
        fontWeight: 800,
        lineHeight: 1,
        color: color,
        textShadow: `0 0 20px ${glowColor}`,
        fontVariantNumeric: 'tabular-nums'
      }}>
        {seconds}
      </div>

      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
        Süre dolduğunda doğru cevap ekrana gelecektir.
      </div>

      <button 
        className="btn btn-outline" 
        onClick={onSkip}
        style={{ marginTop: '10px', fontSize: '0.85rem' }}
        title="Test amaçlı süreyi atla"
      >
        <FastForward size={16} />
        Süreyi Atla (Test)
      </button>
    </div>
  );
};
