import { Bell, Building2, Menu, Search } from 'lucide-react';
import Sidebar from './Sidebar.jsx';

export default function Shell({ children }) {
  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile-menu"><Menu size={20} /></button>
          <div className="search">
            <Search size={18} color="#64748b" />
            <input placeholder="Search animal, RFID tag, barn, device, or alert..." />
          </div>
          <div className="top-actions">
            <select className="farm-select" aria-label="Farm selector">
              <option>Green Valley Farm</option>
              <option>North Barn Operation</option>
              <option>River Dairy Unit</option>
            </select>
            <button className="icon-btn"><Bell size={19} /></button>
            <div className="avatar"><Building2 size={18} /></div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
