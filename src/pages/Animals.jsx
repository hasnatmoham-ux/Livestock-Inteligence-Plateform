import { Link } from 'react-router-dom';
import { Plus, Radio } from 'lucide-react';
import PageHeader from '../components/common/PageHeader.jsx';
import DataTable from '../components/common/DataTable.jsx';
import Badge from '../components/common/Badge.jsx';
import { animals } from '../data/mockData.js';

export default function Animals() {
  const columns = [
    { key: 'name', label: 'Animal' }, { key: 'rfid', label: 'RFID Tag' }, { key: 'breed', label: 'Breed' }, { key: 'group', label: 'Group' }, { key: 'age', label: 'Age' }, { key: 'repro', label: 'Reproduction' }, { key: 'health', label: 'Health' }, { key: 'lastSync', label: 'Last Sensor Sync' }, { key: 'actions', label: 'Actions' }
  ];
  return <section className="page">
    <PageHeader eyebrow="Animal registry" title="Animals Directory" description="Search and manage the complete herd registry with RFID mapping, breeding status, health state, and live sensor sync." actions={<><button className="btn primary"><Plus size={17}/>Add Animal</button><button className="btn"><Radio size={17}/>Assign RFID</button></>} />
    <div className="toolbar"><input className="input" placeholder="Search by animal or RFID"/><select className="input"><option>All Groups</option><option>Dairy A</option><option>Dairy B</option></select><select className="input"><option>All Reproduction Statuses</option><option>In Heat</option><option>Pregnant</option></select><select className="input"><option>All Health Statuses</option><option>Healthy</option><option>Watch</option><option>Alert</option></select></div>
    <div className="card"><DataTable columns={columns} rows={animals} renderCell={(r,k)=> {
      if(k==='name') return <Link to={`/animals/${r.id}`}><strong>{r.name}</strong><br/><span style={{color:'#64748b'}}>{r.barn} · {r.weight}</span></Link>;
      if(k==='repro'||k==='health') return <Badge>{r[k]}</Badge>;
      if(k==='actions') return <Link className="btn" to={`/animals/${r.id}`}>Open Profile</Link>;
      return r[k];
    }}/></div>
  </section>;
}
