import { alerts, animals, devices, reproductionCycles, reports, sensorEvents, team } from '../data/mockData.js';

const wait = (payload) => new Promise((resolve) => setTimeout(() => resolve(payload), 250));

export const animalService = {
  list: () => wait(animals),
  getById: (id) => wait(animals.find((animal) => animal.id === id)),
  findByRfid: (rfid) => wait(animals.find((animal) => animal.rfid === rfid)),
};

export const reproductionService = {
  listCycles: () => wait(reproductionCycles),
  createEvent: (event) => wait({ id: crypto.randomUUID(), ...event, createdAt: new Date().toISOString() }),
};

export const sensorService = {
  listEvents: () => wait(sensorEvents),
  streamLatest: () => wait(sensorEvents[Math.floor(Math.random() * sensorEvents.length)]),
};

export const deviceService = { list: () => wait(devices) };
export const alertService = { list: () => wait(alerts) };
export const reportService = { listTemplates: () => wait(reports) };
export const teamService = { list: () => wait(team) };

export const aiService = {
  dailyBriefing: () => wait({
    title: 'AI Farm Daily Briefing',
    summary: '18 heat alerts, 4 critical health alerts, 31 calving events due this month, and 14 sensor devices need maintenance review.',
  }),
};
