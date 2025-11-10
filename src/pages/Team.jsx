import PageHeader from '../components/common/PageHeader.jsx';
import DataTable from '../components/common/DataTable.jsx';
import Badge from '../components/common/Badge.jsx';
import { team } from '../data/mockData.js';
export default function Team(){return <section className="page"><PageHeader eyebrow="Access control" title="Farm Team" description="Manage owners, managers, workers, veterinarians, breeding specialists, and auditors with farm-scoped access." actions={<button className="btn primary">Invite User</button>} />
<div className="card"><DataTable columns={[{key:'name',label:'Name'},{key:'role',label:'Role'},{key:'access',label:'Farm Access'},{key:'active',label:'Last Active'},{key:'status',label:'Status'}]} rows={team} renderCell={(r,k)=> k==='status'?<Badge>{r[k]}</Badge>:r[k]} /></div></section>}
