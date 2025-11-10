export function statusTone(status) {
  if (['Healthy', 'Online', 'Active', 'Normal', 'Matched'].includes(status)) return 'green';
  if (['Critical', 'Alert', 'High'].includes(status)) return 'red';
  if (['Warning', 'Watch', 'Medium', 'Pending', 'Due Soon'].includes(status)) return 'amber';
  if (['Pregnant', 'In Heat'].includes(status)) return 'purple';
  return 'gray';
}
