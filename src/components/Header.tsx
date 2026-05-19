import React from 'react';
import { Zap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      borderBottom: '1px solid var(--surface-border)',
      background: 'rgba(15, 17, 21, 0.8)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Zap color="var(--primary-color)" size={32} style={{ filter: 'drop-shadow(0 0 8px var(--primary-glow))' }} />
        <h1 style={{ 
          fontSize: '2rem', 
          fontWeight: 800, 
          letterSpacing: '-0.02em',
          margin: 0
        }}>
          <span className="text-gradient">Sanayi ve Teknoloji Topluluğu</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginLeft: '12px', fontWeight: 500 }}>
            Quiz Night
          </span>
        </h1>
      </div>
    </header>
  );
};
