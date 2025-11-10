import { useParams } from 'react-router-dom';
import { CalendarDays, Radio, Stethoscope } from 'lucide-react';
import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';
import { animals, reproductionCycles } from '../data/mockData.js';

export default function AnimalProfile() {
  const { id } = useParams();
  const animal = animals.find(a => a.id === id) || animals[0];
  const cycle = reproductionCycles.find(c => c.animal === animal.name) || reproductionCycles[0];
  return <section className="page">
    <PageHeader eyebrow="Animal profile" title={animal.name} description="Complete identity, RFID, reproduction, health, and sensor history for this animal." actions={<><button className="btn primary">Record Event</button><button className="btn">Add Health Note</button></>} />
    <div className="card profile-header">
      <div className="animal-avatar">{animal.name[0]}</div>
      <div><h3 style={{fontSize:26}}>{animal.name}</h3><p>{animal.breed} · {animal.group} · {animal.barn} · {animal.age} · {animal.weight}</p><div className="toolbar"><Badge>{animal.repro}</Badge><Badge>{animal.health}</Badge><Badge>{animal.sensor}</Badge></div></div>
      <div className="stat-list"><div className="stat-row"><span>RFID</span><strong className="mono">{animal.rfid}</strong></div><div className="stat-row"><span>Last Sync</span><strong>{animal.lastSync}</strong></div></div>
    </div>
    <div className="tabs"><span className="tab active">Overview</span><span className="tab">Reproduction</span><span className="tab">Sensor Data</span><span className="tab">Health Records</span><span className="tab">RFID & Devices</span><span className="tab">Reports</span></div>
    <div className="grid two-col">
      <div className="card"><div className="card-title"><h3>Reproduction Timeline</h3><CalendarDays color="#16a34a"/></div><div className="timeline"><div className="timeline-item"><strong>Current stage: {cycle.stage}</strong><p>Last heat: {cycle.lastHeat}</p></div><div className="timeline-item"><strong>Last insemination</strong><p>{cycle.lastAI}</p></div><div className="timeline-item"><strong>Pregnancy check</strong><p>{cycle.pregCheck}</p></div><div className="timeline-item"><strong>Expected calving</strong><p>{cycle.expectedCalving}</p></div></div></div>
      <div className="card"><div className="card-title"><h3>Live Sensor Snapshot</h3><Radio color="#2563eb"/></div><div className="stat-list"><div className="stat-row"><span>Body Temperature</span><strong className="mono">{animal.temp}°C</strong></div><div className="stat-row"><span>Activity Index</span><strong className="mono">{animal.activity}</strong></div><div className="stat-row"><span>Rumination</span><strong className="mono">{animal.rumination} min/hr</strong></div><div className="stat-row"><span>Battery</span><strong className="mono">{animal.battery}%</strong></div></div></div>
    </div>
    <div className="grid three-col" style={{marginTop:18}}><div className="card"><Stethoscope color="#16a34a"/><h3>AI Health Summary</h3><p>{animal.name} has a {animal.health.toLowerCase()} health state. Review rumination, temperature, recent treatments, and sensor anomalies before the next breeding decision.</p></div><div className="card"><CalendarDays color="#7c3aed"/><h3>Breeding Recommendation</h3><p>Use latest heat, activity change, pregnancy check history, and days-open trend to confirm eligibility before insemination.</p></div><div className="card"><Radio color="#2563eb"/><h3>RFID & Device Integrity</h3><p>RFID tag is mapped and the wearable sensor last synced {animal.lastSync}. Battery level should be monitored if below 50%.</p></div></div>
  </section>;
}
