import PageHeader from '../components/common/PageHeader.jsx';
import DataTable from '../components/common/DataTable.jsx';
import Badge from '../components/common/Badge.jsx';
import { devices } from '../data/mockData.js';
export default function DeviceManagement(){return <section className="page"><PageHeader eyebrow="Device operations" title="Device Management" description="Manage RFID readers, animal wearables, gateways, barn sensors, device battery state, sync delays, and maintenance workflows." actions={<><button className="btn primary">Add Device</button><button className="btn">Test Connection</button></>} />
<div className="toolbar"><select className="input"><option>All Device Types</option><option>RFID Reader</option><option>Wearable</option></select><select className="input"><option>All Statuses</option></select><input className="input" placeholder="Location"/></div>
<div className="card"><DataTable columns={[{key:'name',label:'Device'},{key:'type',label:'Type'},{key:'assigned',label:'Assigned To'},{key:'location',label:'Location'},{key:'battery',label:'Battery'},{key:'status',label:'Status'},{key:'lastSync',label:'Last Sync'}]} rows={devices} renderCell={(r,k)=> k==='status'?<Badge>{r[k]}</Badge>:<span className={k==='battery'?'mono':''}>{r[k]}</span>} /></div>
</section>}
