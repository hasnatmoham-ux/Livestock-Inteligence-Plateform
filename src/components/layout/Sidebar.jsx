import { NavLink } from 'react-router-dom';
import { Activity, AlertTriangle, BarChart3, BellRing, ClipboardList, Cog, Cpu, HeartPulse, Home, Radio, ScanLine, Stethoscope, Users } from 'lucide-react';

const mainLinks = [
  ['/', Home, 'Dashboard'],
  ['/animals', Radio, 'Animals'],
  ['/rfid-scan', ScanLine, 'RFID Scan'],
  ['/reproduction', Activity, 'Reproduction'],
  ['/tracker', ClipboardList, 'Cycle Tracker'],
  ['/heat-detection', BellRing, 'Heat Detection'],
  ['/health', Stethoscope, 'Health'],
  ['/sensors', Cpu, 'IoT Sensors'],
  ['/devices', HeartPulse, 'Devices'],
  ['/alerts', AlertTriangle, 'Alerts'],
  ['/reports', BarChart3, 'Reports'],
  ['/team', Users, 'Team'],
  ['/settings', Cog, 'Settings'],
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo"><Radio size={22} /></div>
        <div>
          <h1>HerdSense AI</h1>
          <span>Livestock Intelligence</span>
        </div>
      </div>
      <div className="nav-section">Operations</div>
      {mainLinks.map(([to, Icon, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end={to === '/'}>
          <Icon size={18} /> {label}
        </NavLink>
      ))}
      <div className="sidebar-card">
        <strong>RFID Coverage</strong>
        <div className="progress"><span style={{ width: '97%' }} /></div>
        <p style={{ color: '#d4e8db', fontSize: 12, marginBottom: 0 }}>1,248 of 1,284 animals have verified RFID tags.</p>
      </div>
    </aside>
  );
}
