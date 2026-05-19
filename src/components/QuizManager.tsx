import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, PlayCircle } from 'lucide-react';
import { questions as defaultQuestions } from '../data/questions';
import { VideoPlayer } from './VideoPlayer';
import { CountdownTimer } from './CountdownTimer';
import { AnswerReveal } from './AnswerReveal';

type AppState = 'INITIAL' | 'WAITING_TIMER' | 'SHOWING_ANSWER' | 'RESUMED_VIDEO';

export const QuizManager: React.FC = () => {
  const [questions, setQuestions] = useState([...defaultQuestions]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [appState, setAppState] = useState<AppState>('INITIAL');

  const currentQuestion = questions[currentIndex];

  // Reset state when question changes
  useEffect(() => {
    setAppState('INITIAL');
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleReachedStopTime = () => {
    setAppState('WAITING_TIMER');
  };

  const handleStartTimerManual = () => {
    setAppState('WAITING_TIMER');
  };

  const handleReplay = () => {
    // Sürenin sıfırlanmaması için state'i INITIAL yapmıyoruz.
  };

  const handleTimerComplete = () => {
    setAppState('SHOWING_ANSWER');
  };

  const handleSkipTimer = () => {
    setAppState('SHOWING_ANSWER');
  };

  const handleContinueVideo = () => {
    setAppState('RESUMED_VIDEO');
  };

  const getDifficultyColor = (diff: string) => {
    switch(diff) {
      case 'Kolay': return '#22c55e'; // Green
      case 'Orta': return '#f59e0b'; // Yellow
      case 'Zor': return '#ef4444'; // Red
      default: return 'var(--primary-color)';
    }
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    }}>
      {/* Top Bar: Navigation and Question Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button 
          className="btn btn-outline" 
          onClick={handlePrev} 
          disabled={currentIndex === 0}
        >
          <ChevronLeft size={20} /> Önceki
        </button>

        <div className="glass-panel" style={{ padding: '12px 24px', textAlign: 'center', flex: 1, margin: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
              Soru {currentIndex + 1} / {questions.length}
            </h2>
            <span style={{
              background: getDifficultyColor(currentQuestion.difficulty) + '33',
              color: getDifficultyColor(currentQuestion.difficulty),
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 600,
              border: `1px solid ${getDifficultyColor(currentQuestion.difficulty)}`
            }}>
              {currentQuestion.difficulty}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {currentQuestion.questionText}
          </p>
        </div>

        <button 
          className="btn btn-primary" 
          onClick={handleNext} 
          disabled={currentIndex === questions.length - 1}
        >
          Sonraki <ChevronRight size={20} />
        </button>
      </div>

      {/* Main Content Area */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Media Area */}
        {currentQuestion.type === 'video' && currentQuestion.mediaSrc && (
          <VideoPlayer 
            key={currentQuestion.id}
            src={currentQuestion.mediaSrc}
            stopTime={currentQuestion.stopTime}
            onReachedStopTime={handleReachedStopTime}
            shouldResume={appState === 'RESUMED_VIDEO'}
            onReplay={handleReplay}
          />
        )}

        {currentQuestion.type === 'image' && currentQuestion.mediaSrc && (
          <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden', display: 'flex', justifyContent: 'center', maxHeight: '500px', backgroundColor: '#000' }}>
            <img 
              src={currentQuestion.mediaSrc} 
              alt="Question media" 
              style={{ maxWidth: '100%', maxHeight: '500px', objectFit: 'contain' }} 
            />
          </div>
        )}

        {/* Options Area (If hasOptions) */}
        {currentQuestion.hasOptions && currentQuestion.options && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            {currentQuestion.options.map((opt, idx) => {
              const isCorrect = opt === currentQuestion.answer;
              const reveal = appState === 'SHOWING_ANSWER' || appState === 'RESUMED_VIDEO';
              const isHighlighted = reveal && isCorrect;

              return (
                <div key={idx} className="glass-panel" style={{
                  padding: '20px',
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  textAlign: 'center',
                  transition: 'all 0.4s ease',
                  border: isHighlighted ? '2px solid var(--success-color)' : '1px solid var(--surface-border)',
                  backgroundColor: isHighlighted ? 'rgba(34, 197, 94, 0.15)' : 'var(--surface-color)',
                  boxShadow: isHighlighted ? '0 0 20px rgba(34, 197, 94, 0.4)' : 'none',
                  color: isHighlighted ? 'var(--success-color)' : 'var(--text-primary)'
                }}>
                  {opt}
                </div>
              );
            })}
          </div>
        )}

        {/* Dynamic State Panels */}
        <div style={{ minHeight: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          
          {appState === 'INITIAL' && currentQuestion.type !== 'video' && (
            <button className="btn btn-primary pulse-glow" onClick={handleStartTimerManual} style={{ padding: '16px 32px', fontSize: '1.2rem' }}>
              <PlayCircle size={24} /> Süreyi Başlat
            </button>
          )}

          {appState === 'WAITING_TIMER' && (
            <CountdownTimer 
              initialSeconds={currentQuestion.timerSeconds || 60} 
              onComplete={handleTimerComplete} 
              onSkip={handleSkipTimer} 
            />
          )}

          {appState === 'SHOWING_ANSWER' && !currentQuestion.hasOptions && (
            <AnswerReveal 
              answer={currentQuestion.answer} 
              onContinue={currentQuestion.type === 'video' ? handleContinueVideo : handleNext} 
              continueText={currentQuestion.type === 'video' ? 'Videoya Devam Et' : 'Sonraki Soruya Geç'}
            />
          )}
          
          {appState === 'SHOWING_ANSWER' && currentQuestion.hasOptions && (
            <div className="glass-panel animate-fade-in" style={{ padding: '24px', textAlign: 'center' }}>
              <h3 style={{ color: 'var(--success-color)', margin: '0 0 16px 0' }}>Doğru Cevap: {currentQuestion.answer}</h3>
              <button className="btn btn-primary" onClick={currentQuestion.type === 'video' ? handleContinueVideo : handleNext}>
                {currentQuestion.type === 'video' ? 'Videoya Devam Et' : 'Sonraki Soruya Geç'}
              </button>
            </div>
          )}

          {(appState === 'INITIAL' || appState === 'RESUMED_VIDEO') && currentQuestion.type === 'video' && (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', opacity: 0.5, fontStyle: 'italic' }}>
              Video Oynatılıyor...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
