import { Navigate, Route, Routes } from 'react-router-dom';
import Dashboard from '../pages/Dashboard.jsx';
import Animals from '../pages/Animals.jsx';
import AnimalProfile from '../pages/AnimalProfile.jsx';
import RFIDScan from '../pages/RFIDScan.jsx';
import Reproduction from '../pages/Reproduction.jsx';
import ReproductionTracker from '../pages/ReproductionTracker.jsx';
import HeatDetection from '../pages/HeatDetection.jsx';
import HealthMonitoring from '../pages/HealthMonitoring.jsx';
import SensorDashboard from '../pages/SensorDashboard.jsx';
import DeviceManagement from '../pages/DeviceManagement.jsx';
import AlertsCenter from '../pages/AlertsCenter.jsx';
import Reports from '../pages/Reports.jsx';
import Team from '../pages/Team.jsx';
import Settings from '../pages/Settings.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/animals" element={<Animals />} />
      <Route path="/animals/:id" element={<AnimalProfile />} />
      <Route path="/rfid-scan" element={<RFIDScan />} />
      <Route path="/reproduction" element={<Reproduction />} />
      <Route path="/tracker" element={<ReproductionTracker />} />
      <Route path="/heat-detection" element={<HeatDetection />} />
      <Route path="/health" element={<HealthMonitoring />} />
      <Route path="/sensors" element={<SensorDashboard />} />
      <Route path="/devices" element={<DeviceManagement />} />
      <Route path="/alerts" element={<AlertsCenter />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/team" element={<Team />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
