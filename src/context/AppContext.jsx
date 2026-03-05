import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({ total_analyses: 0, avg_score: 0 });

  const fetchHistory = async () => {
    try {
      const res = await axios.get('/api/history?limit=5');
      setHistory(res.data.items);
    } catch (err) {
      console.error('Failed to fetch history', err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get('/api/stats');
      setStats(res.data);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    }
  };

  useEffect(() => {
    fetchHistory();
    fetchStats();
  }, []);

  const detect = async (formData) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/detect', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setCurrentResult(res.data);
      fetchHistory();
      fetchStats();
      return res.data;
    } catch (err) {
      console.error('Detection failed', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppContext.Provider value={{ 
      loading, 
      currentResult, 
      setCurrentResult,
      history, 
      stats, 
      detect,
      fetchHistory
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
