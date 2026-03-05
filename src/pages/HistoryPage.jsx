import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Navbar, Sidebar } from '../components/Layout/Layout';
import { Search, Filter, ArrowRight, Trash2 } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './HistoryPage.css';

const HistoryPage = () => {
  const { stats } = useApp();
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState({ modality: '', verdict: '', search: '' });

  const fetchFullHistory = async () => {
    try {
      const res = await axios.get(`/api/history?page=${page}&limit=10`);
      setItems(res.data.items);
      setTotalPages(res.data.pages);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFullHistory();
  }, [page]);

  const deleteItem = async (id) => {
    if (!confirm('Are you sure?')) return;
    await axios.delete(`/api/history/${id}`);
    fetchFullHistory();
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.filename?.toLowerCase().includes(filter.search.toLowerCase()) || 
                          item.id.includes(filter.search);
    const matchesModality = !filter.modality || item.modality === filter.modality;
    const matchesVerdict = !filter.verdict || item.verdict.includes(filter.verdict);
    return matchesSearch && matchesModality && matchesVerdict;
  });

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-layout">
        <Sidebar stats={stats} />
        <main className="content-area">
          <div className="page-header">
            <h1>ANALYSIS HISTORY</h1>
            <div className="filters">
              <div className="search-box">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="Search by filename or ID..." 
                  value={filter.search}
                  onChange={(e) => setFilter({...filter, search: e.target.value})}
                />
              </div>
              <select onChange={(e) => setFilter({...filter, modality: e.target.value})}>
                <option value="">ALL MODALITIES</option>
                <option value="text">TEXT</option>
                <option value="image">IMAGE</option>
                <option value="video">VIDEO</option>
              </select>
            </div>
          </div>

          <div className="history-table">
            <div className="table-header">
              <span>DATE</span>
              <span>TYPE</span>
              <span>FILENAME</span>
              <span>VERDICT</span>
              <span>SCORE</span>
              <span>ACTIONS</span>
            </div>
            {filteredItems.map(item => (
              <div key={item.id} className="table-row">
                <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                <span className="modality-tag">{item.modality.toUpperCase()}</span>
                <span className="filename">{item.filename || 'Text Content'}</span>
                <span className={`verdict-tag ${item.verdict.includes('AI') ? 'danger' : 'safe'}`}>
                  {item.verdict}
                </span>
                <span className="score">{Math.round(item.final_score * 100)}%</span>
                <div className="actions">
                  <Link to={`/detail/${item.id}`} className="view-btn"><ArrowRight size={16} /></Link>
                  <button onClick={() => deleteItem(item.id)} className="delete-btn"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>PREV</button>
            <span>PAGE {page} OF {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>NEXT</button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HistoryPage;
