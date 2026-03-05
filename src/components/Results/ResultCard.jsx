import React from 'react';
import './Results.css';
import { Shield, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const AnimatedScoreDial = ({ score }) => {
  const percentage = Math.round(score * 100);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const getColor = () => {
    if (score >= 0.8) return 'var(--danger)';
    if (score >= 0.6) return 'var(--warning)';
    if (score >= 0.45) return 'var(--text-muted)';
    return 'var(--safe)';
  };

  return (
    <div className="score-dial">
      <svg width="160" height="160">
        <circle
          className="dial-bg"
          cx="80" cy="80" r={radius}
          strokeWidth="12"
        />
        <circle
          className="dial-progress"
          cx="80" cy="80" r={radius}
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          stroke={getColor()}
          strokeLinecap="round"
        />
      </svg>
      <div className="score-text">
        <span className="percent">{percentage}%</span>
        <span className="label">AI PROBABILITY</span>
      </div>
    </div>
  );
};

const VerdictBadge = ({ verdict }) => {
  const getIcon = () => {
    if (verdict.includes('AI')) return <AlertTriangle size={16} />;
    if (verdict.includes('HUMAN')) return <CheckCircle size={16} />;
    return <Info size={16} />;
  };

  const getStatusClass = () => {
    if (verdict.includes('VERY LIKELY AI')) return 'danger';
    if (verdict.includes('LIKELY AI')) return 'warning';
    if (verdict.includes('UNCERTAIN')) return 'neutral';
    return 'safe';
  };

  return (
    <div className={`verdict-badge ${getStatusClass()}`}>
      {getIcon()}
      {verdict}
    </div>
  );
};

const ExpertBreakdownTable = ({ experts }) => {
  return (
    <div className="expert-table">
      <h3>EXPERT ANALYSIS BREAKDOWN</h3>
      <div className="table-header">
        <span>EXPERT</span>
        <span>MODEL</span>
        <span>SCORE</span>
        <span>WEIGHT</span>
      </div>
      {experts.map((expert, idx) => (
        <div key={idx} className="table-row">
          <div className="expert-info">
            <span className="name">{expert.name}</span>
            <span className="status">{expert.status === 'success' ? 'ACTIVE' : 'FAILED'}</span>
          </div>
          <span className="model">{expert.model}</span>
          <div className="score-bar-container">
            <div className="score-bar" style={{ width: `${expert.score * 100}%`, background: expert.score > 0.6 ? 'var(--danger)' : 'var(--safe)' }}></div>
            <span className="score-val">{Math.round(expert.score * 100)}%</span>
          </div>
          <span className="weight">{(expert.weight * 100).toFixed(0)}%</span>
        </div>
      ))}
    </div>
  );
};

const ResultCard = ({ result }) => {
  if (!result) return (
    <div className="results-placeholder">
      <Shield size={64} className="shield-icon" />
      <h2>READY TO SCAN</h2>
      <p>Upload content to begin the forensic analysis.</p>
    </div>
  );

  return (
    <div className="result-card">
      <div className="result-header">
        <AnimatedScoreDial score={result.final_score} />
        <div className="result-summary">
          <VerdictBadge verdict={result.verdict} />
          <p className="interpretation">{result.interpretation}</p>
          <div className="meta">
            <span>ID: {result.id}</span>
            <span>•</span>
            <span>{new Date(result.timestamp).toLocaleString()}</span>
          </div>
        </div>
      </div>
      
      <ExpertBreakdownTable experts={result.expert_results} />
    </div>
  );
};

export default ResultCard;
