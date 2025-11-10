import { useState } from 'react';
import { ScanLine } from 'lucide-react';
import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';
import DataTable from '../components/common/DataTable.jsx';
import { animals } from '../data/mockData.js';

const history = [
  { time: '9:04 AM', rfid: 'RFID-839204', animal: 'Bella 204', reader: 'Barn Gate 1', status: 'Matched' },
  { time: '9:02 AM', rfid: 'RFID-118920', animal: 'Luna 118', reader: 'Milking Entry', status: 'Matched' },
  { time: '8:58 AM', rfid: 'RFID-000991', animal: 'Unknown', reader: 'Barn Gate 2', status: 'Unassigned' },
];

export default function RFIDScan() {
  const [tag, setTag] = useState('RFID-839204');
  const animal = animals.find(a => a.rfid === tag);
  return <section className="page">
    <PageHeader eyebrow="RFID workflow" title="Live RFID Scan Mode" description="Simulate RFID scans, open matched animal records, or assign unknown tags to existing profiles." />
    <div className="scan-panel"><div><p>RFID Reader: Barn Gate 1</p><input className="scan-input mono" value={tag} onChange={e=>setTag(e.target.value)} placeholder="Scan or type RFID tag" /></div><button className="btn primary"><ScanLine size={18}/>Simulate Scan</button></div>
    <div className="grid two-col" style={{ marginTop: 18 }}>
      <div className="card"><div className="card-title"><h3>Scan Result</h3>{animal ? <Badge>Matched</Badge> : <Badge tone="amber">Unknown RFID</Badge>}</div>{animal ? <><h3>{animal.name}</h3><p>{animal.breed} · {animal.group} · {animal.barn}</p><div className="toolbar"><Badge>{animal.repro}</Badge><Badge>{animal.health}</Badge><Badge>{animal.sensor}</Badge></div><button className="btn primary">Open Profile</button><button className="btn">Record Health Check</button></> : <><h3>Unknown RFID detected</h3><p>This tag is not assigned to an animal profile. Create a new animal or assign it to an existing record.</p><button className="btn primary">Create Animal</button><button className="btn">Assign Existing</button></>}</div>
      <div className="card"><div className="card-title"><h3>RFID Actions</h3></div><div className="stat-list"><div className="stat-row"><span>Reader Device</span><strong>RFID-GATE-01</strong></div><div className="stat-row"><span>Location</span><strong>Barn Gate 1</strong></div><div className="stat-row"><span>Signal Quality</span><strong>Strong</strong></div><div className="stat-row"><span>Workflow</span><strong>Auto-open profile</strong></div></div></div>
    </div>
    <div className="card" style={{ marginTop: 18 }}><div className="card-title"><h3>Scan History</h3></div><DataTable columns={[{key:'time',label:'Time'},{key:'rfid',label:'RFID Tag'},{key:'animal',label:'Animal'},{key:'reader',label:'Reader'},{key:'status',label:'Status'}]} rows={history} renderCell={(r,k)=> k==='status'?<Badge>{r[k]}</Badge>:r[k]} /></div>
  </section>;
}
