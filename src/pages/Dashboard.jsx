import { Activity, AlertTriangle, CalendarDays, Cpu, Radio, Stethoscope, Users, Wifi } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import PageHeader from '../components/common/PageHeader.jsx';
import KpiCard from '../components/common/KpiCard.jsx';
import Badge from '../components/common/Badge.jsx';
import DataTable from '../components/common/DataTable.jsx';
import { activityTrend, alerts, animals } from '../data/mockData.js';

const kpis = [
  ['Total Animals', '1,284', '+32 this month', Users],
  ['RFID Tagged', '1,248', '97% coverage', Radio],
  ['Active Breeding Females', '486', '+18 ready', Activity],
  ['Pregnant Animals', '214', '31 due this month', CalendarDays],
  ['Heat Alerts Today', '18', '+22% vs yesterday', AlertTriangle],
  ['Health Alerts', '11', '4 critical', Stethoscope],
  ['Sensors Online', '342 / 356', '99.2% gateway uptime', Cpu],
  ['Sensor Events Today', '184k', '+12k last hour', Wifi],
];

const pie = [
  { name: 'Pregnant', value: 214 }, { name: 'Open', value: 128 }, { name: 'In Heat', value: 18 }, { name: 'Ready', value: 26 }, { name: 'Due Soon', value: 31 }
];
const colors = ['#7c3aed', '#2563eb', '#f59e0b', '#16a34a', '#06b6d4'];

export default function Dashboard() {
  return (
    <section className="page">
      <PageHeader
        eyebrow="Farm command center"
        title="Livestock Intelligence Dashboard"
        description="Monitor RFID coverage, reproduction pipeline, herd health, and live IoT sensor activity across all barns."
        actions={<><button className="btn primary">Add Animal</button><button className="btn dark">Start RFID Scan</button></>}
      />
      <div className="grid kpis">{kpis.map(([label, value, delta, Icon]) => <KpiCard key={label} label={label} value={value} delta={delta} icon={Icon} />)}</div>
      <div className="grid two-col" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="card-title"><h3>Activity & Heat Trend</h3><Badge tone="green">Live</Badge></div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={activityTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" /><YAxis /><Tooltip />
              <Area type="monotone" dataKey="activity" stroke="#16a34a" fill="#dcfce7" name="Activity Index" />
              <Area type="monotone" dataKey="heat" stroke="#7c3aed" fill="#ede9fe" name="Heat Alerts" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title"><h3>Reproduction Status</h3><Badge tone="purple">486 females</Badge></div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart><Pie data={pie} dataKey="value" outerRadius={96} label>{pie.map((_, i) => <Cell key={i} fill={colors[i]} />)}</Pie><Tooltip /></PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid two-col" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="card-title"><h3>Priority Alerts</h3><button className="btn ghost">View all</button></div>
          <div className="stat-list">{alerts.slice(0,4).map(a => <div className={`card alert-card ${a.severity === 'Critical' ? 'critical' : ''}`} style={{ boxShadow: 'none' }} key={a.title}><div className="card-title"><strong>{a.title}</strong><Badge>{a.severity}</Badge></div><p style={{ margin: 0 }}>{a.target} · {a.insight}</p></div>)}</div>
        </div>
        <div className="card">
          <div className="card-title"><h3>Animals Requiring Attention</h3></div>
          <DataTable columns={[{key:'name',label:'Animal'},{key:'rfid',label:'RFID'},{key:'repro',label:'Repro'},{key:'health',label:'Health'}]} rows={animals.filter(a => a.health !== 'Healthy' || a.repro === 'In Heat')} renderCell={(r,k)=> k==='repro'||k==='health'?<Badge>{r[k]}</Badge>:r[k]} />
        </div>
      </div>
    </section>
  );
}
