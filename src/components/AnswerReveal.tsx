import React from 'react';
import { CheckCircle } from 'lucide-react';

interface AnswerRevealProps {
  answer: string;
  onContinue: () => void;
  continueText?: string;
}

export const AnswerReveal: React.FC<AnswerRevealProps> = ({ answer, onContinue, continueText }) => {
  return (
    <div className="glass-panel animate-fade-in pulse-glow" style={{
      padding: '40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '24px',
      maxWidth: '600px',
      margin: '0 auto',
      textAlign: 'center',
      border: '1px solid rgba(34, 197, 94, 0.3)'
    }}>
      <div style={{
        background: 'rgba(34, 197, 94, 0.1)',
        padding: '16px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <CheckCircle color="var(--success-color)" size={48} />
      </div>
      
      <div>
        <h3 style={{ margin: '0 0 10px 0', color: 'var(--text-secondary)', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
          Doğru Cevap
        </h3>
        <div style={{
          fontSize: '2.5rem',
          fontWeight: 800,
          color: 'var(--text-primary)',
          textShadow: '0 0 15px rgba(255, 255, 255, 0.2)'
        }}>
          {answer}
        </div>
      </div>

      <button className="btn btn-primary" onClick={onContinue} style={{ marginTop: '10px', fontSize: '1.1rem', padding: '12px 32px' }}>
        {continueText || 'Videoya Devam Et'}
      </button>
    </div>
  );
};
