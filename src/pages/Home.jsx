import React from 'react';
import { useApp } from '../context/AppContext';
import UploadPanel from '../components/Upload/UploadPanel';
import ResultCard from '../components/Results/ResultCard';
import { Navbar, Sidebar } from '../components/Layout/Layout';
import './Home.css';
import { FileText, Image as ImageIcon, Video, Clock } from 'lucide-react';

import { Link } from 'react-router-dom';

const LoadingOrbit = () => (
  <div className="loading-overlay">
    <div className="orbit-container">
      <div className="orbit-main"></div>
      <div className="orbit-sat"></div>
    </div>
    <p>ANALYZING SIGNALS...</p>
  </div>
);

const HistoryCard = ({ item }) => {
  const getIcon = () => {
    if (item.modality === 'text') return <FileText size={16} />;
    if (item.modality === 'image') return <ImageIcon size={16} />;
    return <Video size={16} />;
  };

  return (
    <Link to={`/detail/${item.id}`} className="history-card">
      <div className="icon-box">{getIcon()}</div>
      <div className="info">
        <span className="filename">{item.filename || 'Text Analysis'}</span>
        <span className="time">{new Date(item.timestamp).toLocaleTimeString()}</span>
      </div>
      <div className="score-pill" style={{ color: item.final_score > 0.6 ? 'var(--danger)' : 'var(--safe)' }}>
        {Math.round(item.final_score * 100)}%
      </div>
    </Link>
  );
};

const Home = () => {
  const { loading, detect, currentResult, history, stats } = useApp();

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-layout">
        <Sidebar stats={stats} />
        <main className="content-area">
          {loading && <LoadingOrbit />}
          
          <div className="dashboard-grid">
            <div className="left-panel">
              <UploadPanel onDetect={detect} />
            </div>
            <div className="right-panel">
              <ResultCard result={currentResult} />
            </div>
          </div>

          <section className="recent-history">
            <div className="section-header">
              <Clock size={18} />
              <h3>RECENT ANALYSES</h3>
            </div>
            <div className="history-list">
              {history.map(item => (
                <HistoryCard key={item.id} item={item} />
              ))}
              {history.length === 0 && <p className="empty-msg">No recent history</p>}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Home;
