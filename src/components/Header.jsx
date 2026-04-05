import React from 'react';
import { Moon, Sun, Download, FileJson } from 'lucide-react';

const Header = ({ theme, toggleTheme, role, setRole, exportCSV, exportJSON }) => {
  return (
    <header className="app-header fade-in">
      <h1>Finance Dashboard UI</h1>
      <div className="header-controls">
        <button onClick={exportCSV} className="export-btn" title="Export to CSV">
          <Download size={16} /> CSV
        </button>
        <button onClick={exportJSON} className="export-btn" style={{background: 'var(--glow-1)'}} title="Export to JSON">
          <FileJson size={16} /> JSON
        </button>
        <button onClick={toggleTheme} className="icon-btn">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <div className="role-selector">
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="viewer">Viewer Mode</option>
            <option value="admin">Admin Mode</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;