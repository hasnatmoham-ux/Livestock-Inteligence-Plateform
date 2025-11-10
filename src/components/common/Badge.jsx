const map = {
  Healthy: 'green', Online: 'green', Active: 'green', Normal: 'green', Matched: 'green', Pregnant: 'purple',
  Watch: 'amber', Warning: 'amber', Ready: 'blue', 'Due Soon': 'amber', 'Preg Check Due': 'amber', Open: 'blue', Pending: 'amber',
  Alert: 'red', Critical: 'red', 'Low Battery': 'amber', Offline: 'gray', 'In Heat': 'purple', High: 'red', Medium: 'amber',
};
export default function Badge({ children, tone }) {
  return <span className={`badge ${tone || map[children] || 'gray'}`}>{children}</span>;
}
