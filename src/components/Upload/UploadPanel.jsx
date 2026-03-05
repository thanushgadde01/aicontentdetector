import React, { useState } from 'react';
import './Upload.css';
import { FileText, Image as ImageIcon, Video, Upload as UploadIcon, X } from 'lucide-react';

const UploadPanel = ({ onDetect }) => {
  const [activeTab, setActiveTab] = useState('text');
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null);
      }
    }
  };

  const handleSubmit = () => {
    const formData = new FormData();
    if (activeTab === 'text') {
      formData.append('text', text);
      formData.append('modality', 'text');
    } else {
      if (!file) return;
      formData.append('file', file);
      formData.append('modality', activeTab);
    }
    onDetect(formData);
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="upload-panel">
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'text' ? 'active' : ''}`} 
          onClick={() => setActiveTab('text')}
        >
          <FileText size={18} /> TEXT
        </button>
        <button 
          className={`tab ${activeTab === 'image' ? 'active' : ''}`} 
          onClick={() => setActiveTab('image')}
        >
          <ImageIcon size={18} /> IMAGE
        </button>
        <button 
          className={`tab ${activeTab === 'video' ? 'active' : ''}`} 
          onClick={() => setActiveTab('video')}
        >
          <Video size={18} /> VIDEO
        </button>
      </div>

      <div className="content">
        {activeTab === 'text' ? (
          <textarea 
            placeholder="Paste text to analyze (min 50 words recommended)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <div className="dropzone">
            {!file ? (
              <label className="dropzone-inner">
                <UploadIcon size={48} className="upload-icon" />
                <p>Drag & drop or <span>browse</span></p>
                <p className="hint">Supports {activeTab === 'image' ? 'JPG, PNG, WEBP' : 'MP4, MOV'}</p>
                <input type="file" hidden onChange={handleFileChange} accept={activeTab === 'image' ? 'image/*' : 'video/*'} />
              </label>
            ) : (
              <div className="file-preview">
                {preview ? (
                  <img src={preview} alt="Preview" referrerPolicy="no-referrer" />
                ) : (
                  <div className="file-info">
                    <div className="icon-box">
                      {activeTab === 'image' ? <ImageIcon size={32} /> : <Video size={32} />}
                    </div>
                    <p>{file.name}</p>
                    <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                )}
                <button className="clear-btn" onClick={clearFile}><X size={16} /></button>
              </div>
            )}
          </div>
        )}
      </div>

      <button 
        className="detect-btn" 
        onClick={handleSubmit}
        disabled={activeTab === 'text' ? !text.trim() : !file}
      >
        ANALYZE CONTENT
      </button>
    </div>
  );
};

export default UploadPanel;
