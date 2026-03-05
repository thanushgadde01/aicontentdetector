import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Navbar, Sidebar } from '../components/Layout/Layout';
import ResultCard from '../components/Results/ResultCard';
import { ArrowLeft, Code, Download, RefreshCw } from 'lucide-react';
import axios from 'axios';
import './DetailPage.css';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { stats } = useApp();
  const [result, setResult] = useState(null);
  const [showRaw, setShowRaw] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await axios.get(`/api/history/${id}`);
        setResult(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDetail();
  }, [id]);

  const downloadReport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `report_${id}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  if (!result) return null;

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-layout">
        <Sidebar stats={stats} />
        <main className="content-area">
          <div className="detail-header">
            <button className="back-btn" onClick={() => navigate(-1)}>
              <ArrowLeft size={18} /> BACK
            </button>
            <div className="actions">
              <button onClick={() => setShowRaw(!showRaw)}>
                <Code size={18} /> {showRaw ? 'VIEW UI' : 'VIEW RAW JSON'}
              </button>
              <button onClick={downloadReport}>
                <Download size={18} /> DOWNLOAD REPORT
              </button>
            </div>
          </div>

          {showRaw ? (
            <div className="raw-json">
              <pre>{JSON.stringify(result, null, 2)}</pre>
            </div>
          ) : (
            <ResultCard result={result} />
          )}
        </main>
      </div>
    </div>
  );
};

export default DetailPage;
