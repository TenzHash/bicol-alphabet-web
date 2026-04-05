import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, ArrowLeft, X, LayoutGrid, Layers, LayoutList } from 'lucide-react';
import { bicolAlphabet } from './data/alphabetData';
import './App.css';

const menuOptions = [
  { cols: 3, title: "Malakbáng", desc: "Spacious 3-Column View", icon: LayoutGrid, tip: "Detailed Descriptions" },
  { cols: 4, title: "Tama Sana", desc: "Perfect 4-Column Balance", icon: Layers, tip: "Recommended layout" },
  { cols: 5, title: "Matitipón", desc: "Compact 5-Column Gallery", icon: LayoutList, tip: "See more letters" },
];

function App() {
  const [view, setView] = useState('menu');
  const [columns, setColumns] = useState(4);
  const [selectedWord, setSelectedWord] = useState(null);

  const playAudio = (path) => {
    if (!path) return;
    const audio = new Audio(path);
    audio.play().catch(err => console.error("Audio missing at:", path));
  };

  const handleStart = (cols) => {
    setColumns(cols);
    setView('grid');
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {view === 'menu' ? (
          <motion.div 
            key="menu" className="menu-screen"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}
          >
            <header className="menu-header">
              <h1>An Alpabetong Bicolano</h1>
              <p>Explore the cultural pulse of Bicol. Choose a layout to begin your journey.</p>
            </header>
            
            <div className="menu-options">
              {menuOptions.map((opt) => (
                <motion.div 
                  key={opt.cols} className="layout-card"
                  whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(0,0,0,0.3)' }}
                  onClick={() => handleStart(opt.cols)}
                >
                  <div className="layout-card-icon"><opt.icon size={48} /></div>
                  <h3>{opt.cols} Columns</h3>
                  <h4>{opt.title}</h4>
                  <p>{opt.desc}</p>
                  <span className="layout-tip">{opt.tip}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <header className="grid-header">
              <button className="back-btn" onClick={() => setView('menu')}>
                <ArrowLeft size={18} /> Balik
              </button>
              <h1 className="minimal-title">Alpabetong Bicolano</h1>
              <p className="layout-indicator">{columns} Columns</p>
            </header>

            <main className="grid" style={{ "--desktop-cols": columns }}>
              {bicolAlphabet.map((item) => (
                <motion.div 
                  key={item.id} className="alphabet-card"
                  whileHover={{ scale: 1.05, y: -5 }}
                  onClick={() => setSelectedWord(item)}
                >
                  <div className="card-image-container">
                    <img src={item.img} alt={item.word} loading="lazy" />
                    <span className="letter-badge">{item.id}</span>
                  </div>
                  <div className="card-content">
                    <h3>{item.word}</h3>
                  </div>
                </motion.div>
              ))}
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedWord && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedWord(null)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-modal" onClick={() => setSelectedWord(null)}><X size={24} /></button>
              
              <div className="modal-image-wrapper">
                <img src={selectedWord.img} alt={selectedWord.word} />
                <div className="modal-letter-badge">{selectedWord.id}</div>
              </div>

              <div className="modal-info">
                <div className="modal-header-row">
                  <h2>{selectedWord.word}</h2>
                  <button className="modal-audio-btn" onClick={() => playAudio(selectedWord.audio)}>
                    <Volume2 size={24} /> <span>Pakinggan</span>
                  </button>
                </div>
                <p className="modal-desc">{selectedWord.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;