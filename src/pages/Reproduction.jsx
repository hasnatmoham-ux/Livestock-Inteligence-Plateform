import { CalendarDays, Plus } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import PageHeader from '../components/common/PageHeader.jsx';
import KpiCard from '../components/common/KpiCard.jsx';
import Badge from '../components/common/Badge.jsx';
import { activityTrend } from '../data/mockData.js';

const stats = [['Animals In Heat','18','AI confidence avg 84%'],['Ready for Breeding','26','12 high priority'],['Pregnant','214','31 due this month'],['Pregnancy Rate','68%','+4.2% QoQ'],['Average Days Open','94','-8 days trend'],['Missed Cycle Alerts','7','Requires review']];
const buckets = [{s:'In Heat',c:18,d:'Sensor and staff-observed heat signs'},{s:'Ready for Breeding',c:26,d:'Eligible for insemination'},{s:'Inseminated',c:44,d:'Awaiting pregnancy check'},{s:'Pregnant',c:214,d:'Confirmed pregnant'},{s:'Due Soon',c:31,d:'Expected calving within 30 days'},{s:'Open',c:128,d:'Not pregnant and eligible'}];
export default function Reproduction(){return <section className="page"><PageHeader eyebrow="Breeding operations" title="Reproduction Dashboard" description="Track heat events, insemination activity, pregnancy checks, calving due dates, and breeding performance." actions={<><button className="btn primary"><Plus size={17}/>Record Event</button><button className="btn"><CalendarDays size={17}/>Calving Calendar</button></>} />
<div className="grid kpis">{stats.map(([l,v,d])=><KpiCard key={l} label={l} value={v} delta={d}/>)}</div>
<div className="grid two-col" style={{marginTop:18}}><div className="card"><div className="card-title"><h3>Heat Events by Day</h3></div><ResponsiveContainer width="100%" height={270}><BarChart data={activityTrend}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/><XAxis dataKey="day"/><YAxis/><Tooltip/><Bar dataKey="heat" fill="#7c3aed" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div><div className="card"><div className="card-title"><h3>Reproduction Pipeline</h3></div><div className="stat-list">{buckets.map(b=><div className="stat-row" key={b.s}><span><Badge>{b.s}</Badge><br/><small style={{color:'#64748b'}}>{b.d}</small></span><strong>{b.c}</strong></div>)}</div></div></div></section>}
