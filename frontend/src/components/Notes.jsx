import React, { useState, useEffect } from 'react';

const Notes = () => {
  const [noteContent, setNoteContent] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('mindspace_notes');
    if (saved) setNoteContent(saved);
  }, []);

  const handleChange = (e) => {
    setNoteContent(e.target.value);
    localStorage.setItem('mindspace_notes', e.target.value);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: 'calc(100vh - 80px)' }}>
      <header style={{ marginBottom: '24px' }}>
        <h2>Quick Notes 📝</h2>
        <p>Jot down your thoughts. Everything auto-saves instantly.</p>
      </header>
      <div className="glass-panel" style={{ flex: 1, padding: 0, display: 'flex' }}>
        <textarea
          value={noteContent}
          onChange={handleChange}
          placeholder="Start typing your notes here..."
          style={{
            flex: 1,
            width: '100%',
            height: '100%',
            padding: '24px',
            border: 'none',
            background: 'transparent',
            color: 'white',
            fontSize: '1.1rem',
            lineHeight: '1.6',
            resize: 'none',
            outline: 'none',
          }}
        />
      </div>
    </div>
  );
};

export default Notes;
