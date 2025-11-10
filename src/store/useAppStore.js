import { create } from 'zustand';
import { alerts, animals, devices, sensorEvents } from '../data/mockData.js';

export const useAppStore = create((set) => ({
  selectedFarm: 'Green Valley Farm',
  animals,
  alerts,
  devices,
  sensorEvents,
  setSelectedFarm: (selectedFarm) => set({ selectedFarm }),
  resolveAlert: (title) => set((state) => ({
    alerts: state.alerts.map((alert) => alert.title === title ? { ...alert, status: 'Resolved' } : alert),
  })),
}));
