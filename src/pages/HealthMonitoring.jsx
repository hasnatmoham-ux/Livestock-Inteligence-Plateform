import PageHeader from '../components/common/PageHeader.jsx';
import KpiCard from '../components/common/KpiCard.jsx';
import DataTable from '../components/common/DataTable.jsx';
import Badge from '../components/common/Badge.jsx';
import { animals } from '../data/mockData.js';
const rows = animals.map(a=>({animal:a.name,rfid:a.rfid,status:a.health,issue:a.health==='Alert'?'High temperature':a.health==='Watch'?'Low rumination / monitor':'None',treatment:a.health==='Healthy'?'Jun 1':'Jun 14',vet:a.health==='Alert'?'Dr. Omar':'Dr. Sarah'}));
export default function HealthMonitoring(){return <section className="page"><PageHeader eyebrow="Herd health" title="Health Monitoring" description="Track treatments, vet notes, vaccinations, abnormal IoT readings, and health-risk alerts." actions={<><button className="btn primary">Add Treatment</button><button className="btn">Schedule Vet Visit</button></>} />
<div className="grid kpis"><KpiCard label="Healthy Animals" value="1,191" delta="92.7% herd"/><KpiCard label="Watchlist Animals" value="52" delta="Needs review"/><KpiCard label="Critical Alerts" value="9" delta="4 high temp"/><KpiCard label="Vaccinations Due" value="41" delta="Next 14 days"/></div>
<div className="card" style={{marginTop:18}}><DataTable columns={[{key:'animal',label:'Animal'},{key:'rfid',label:'RFID'},{key:'status',label:'Health Status'},{key:'issue',label:'Latest Issue'},{key:'treatment',label:'Last Treatment'},{key:'vet',label:'Assigned Vet'}]} rows={rows} renderCell={(r,k)=> k==='status'?<Badge>{r[k]}</Badge>:r[k]} /></div>
</section>}
