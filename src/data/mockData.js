export const animals = [
  { id: 'A-204', name: 'Bella 204', rfid: 'RFID-839204', breed: 'Holstein', group: 'Dairy A', barn: 'Barn A', age: '4y', gender: 'Female', weight: '612 kg', repro: 'In Heat', health: 'Watch', sensor: 'Online', lastSync: '2 min ago', temp: 39.8, activity: 142, rumination: 28, battery: 72 },
  { id: 'A-118', name: 'Luna 118', rfid: 'RFID-118920', breed: 'Jersey', group: 'Dairy B', barn: 'Barn B', age: '5y', gender: 'Female', weight: '544 kg', repro: 'Pregnant', health: 'Healthy', sensor: 'Online', lastSync: '5 min ago', temp: 38.7, activity: 72, rumination: 44, battery: 86 },
  { id: 'A-441', name: 'Daisy 441', rfid: 'RFID-551002', breed: 'Holstein', group: 'Dairy A', barn: 'Barn A', age: '3y', gender: 'Female', weight: '589 kg', repro: 'Open', health: 'Alert', sensor: 'Online', lastSync: '1 min ago', temp: 40.1, activity: 38, rumination: 18, battery: 48 },
  { id: 'A-782', name: 'Nora 782', rfid: 'RFID-882104', breed: 'Angus', group: 'Breeding C', barn: 'Barn C', age: '6y', gender: 'Female', weight: '654 kg', repro: 'Due Soon', health: 'Healthy', sensor: 'Online', lastSync: '9 min ago', temp: 38.5, activity: 66, rumination: 39, battery: 79 },
  { id: 'A-330', name: 'Cow 330', rfid: 'RFID-330928', breed: 'Holstein', group: 'Dairy C', barn: 'Barn D', age: '4y', gender: 'Female', weight: '601 kg', repro: 'Ready', health: 'Healthy', sensor: 'Warning', lastSync: '18 min ago', temp: 38.9, activity: 121, rumination: 31, battery: 34 },
  { id: 'A-512', name: 'Cow 512', rfid: 'RFID-512770', breed: 'Jersey', group: 'Dairy B', barn: 'Barn B', age: '5y', gender: 'Female', weight: '532 kg', repro: 'Preg Check Due', health: 'Watch', sensor: 'Online', lastSync: '3 min ago', temp: 39.2, activity: 81, rumination: 34, battery: 68 },
];

export const reproductionCycles = [
  { animal: 'Bella 204', rfid: 'RFID-839204', stage: 'In Heat', lastHeat: 'Jun 15, 2026', lastAI: '-', pregCheck: '-', expectedCalving: '-' },
  { animal: 'Luna 118', rfid: 'RFID-118920', stage: 'Pregnant', lastHeat: 'Apr 2, 2026', lastAI: 'Apr 3, 2026', pregCheck: 'Positive', expectedCalving: 'Jan 8, 2027' },
  { animal: 'Nora 782', rfid: 'RFID-882104', stage: 'Due Soon', lastHeat: 'Sep 12, 2025', lastAI: 'Sep 13, 2025', pregCheck: 'Positive', expectedCalving: 'Jun 24, 2026' },
  { animal: 'Cow 512', rfid: 'RFID-512770', stage: 'Preg Check Due', lastHeat: 'May 12, 2026', lastAI: 'May 13, 2026', pregCheck: 'Due', expectedCalving: 'Feb 18, 2027' },
];

export const devices = [
  { name: 'RFID-GATE-01', type: 'RFID Reader', assigned: 'Barn Gate 1', location: 'Barn A', battery: 'Plugged', status: 'Online', lastSync: '1 min ago' },
  { name: 'TEMP-204', type: 'Body Temp Sensor', assigned: 'Bella 204', location: 'Dairy A', battery: '72%', status: 'Online', lastSync: '2 min ago' },
  { name: 'RUM-441', type: 'Rumination Sensor', assigned: 'Daisy 441', location: 'Dairy A', battery: '48%', status: 'Warning', lastSync: '3 min ago' },
  { name: 'GW-BARN-01', type: 'Gateway', assigned: 'Barn A', location: 'Barn A', battery: 'Plugged', status: 'Online', lastSync: '20 sec ago' },
  { name: 'ACT-330', type: 'Activity Sensor', assigned: 'Cow 330', location: 'Dairy C', battery: '34%', status: 'Low Battery', lastSync: '18 min ago' },
];

export const alerts = [
  { title: 'Heat detected', target: 'Bella 204', category: 'Reproduction', severity: 'High', status: 'Open', time: '8 min ago', insight: 'Activity is 42% above baseline with rumination down 18%.' },
  { title: 'High body temperature', target: 'Daisy 441', category: 'Health', severity: 'Critical', status: 'Open', time: '25 min ago', insight: 'Temperature crossed 40°C threshold.' },
  { title: 'Sensor offline', target: 'TEMP-330', category: 'Device', severity: 'Medium', status: 'Open', time: '1 hour ago', insight: 'No events received in the last 55 minutes.' },
  { title: 'Pregnancy check due', target: 'Cow 512', category: 'Reproduction', severity: 'Medium', status: 'Pending', time: 'Today', insight: 'Pregnancy check is due after insemination window.' },
];

export const sensorEvents = [
  { time: '09:14:22', device: 'TEMP-204', animal: 'Bella 204', type: 'Body Temp', reading: '39.8°C', status: 'Warning' },
  { time: '09:14:20', device: 'ACT-118', animal: 'Luna 118', type: 'Activity', reading: '72 steps/hr', status: 'Normal' },
  { time: '09:14:18', device: 'RUM-441', animal: 'Daisy 441', type: 'Rumination', reading: '18 min/hr', status: 'Alert' },
  { time: '09:14:12', device: 'GW-BARN-01', animal: 'Barn A', type: 'Gateway', reading: 'Online', status: 'Healthy' },
  { time: '09:13:58', device: 'GPS-782', animal: 'Nora 782', type: 'Location', reading: 'Zone C3', status: 'Normal' },
];

export const activityTrend = [
  { day: 'Mon', activity: 72, heat: 7, temp: 38.5 },
  { day: 'Tue', activity: 78, heat: 9, temp: 38.7 },
  { day: 'Wed', activity: 83, heat: 12, temp: 38.9 },
  { day: 'Thu', activity: 69, heat: 8, temp: 38.6 },
  { day: 'Fri', activity: 95, heat: 16, temp: 39.1 },
  { day: 'Sat', activity: 91, heat: 14, temp: 39.0 },
  { day: 'Sun', activity: 108, heat: 18, temp: 39.3 },
];

export const reports = [
  { name: 'Herd Summary Report', description: 'Herd counts, breed mix, RFID coverage, and health status', format: 'PDF / CSV' },
  { name: 'Reproduction Performance Report', description: 'Heat events, insemination, pregnancy rate, days open, and calving forecast', format: 'PDF' },
  { name: 'RFID Registry Report', description: 'Assigned, missing, duplicate, and unassigned RFID tags', format: 'CSV / XLSX' },
  { name: 'Sensor Anomaly Report', description: 'Temperature, rumination, activity, and device anomalies', format: 'PDF / CSV' },
  { name: 'Compliance Audit Report', description: 'Animal identity, treatments, breeding records, and event logs', format: 'PDF' },
];

export const team = [
  { name: 'Sarah Miller', role: 'Farm Manager', access: 'All Farms', active: '10 min ago', status: 'Active' },
  { name: 'Omar Khan', role: 'Veterinarian', access: 'Farm A', active: '1 hour ago', status: 'Active' },
  { name: 'James Carter', role: 'Worker', access: 'Barn A', active: 'Today', status: 'Active' },
  { name: 'Ayesha Ali', role: 'Breeding Specialist', access: 'Reproduction', active: 'Today', status: 'Active' },
];
