import { Report } from '../types';

const STORAGE_KEY = 'anjos_sem_fronteiras_reports';
const EXPIRATION_HOURS = 96;

export const getReports = (): Report[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    
    const reports: Report[] = JSON.parse(raw);
    const now = Date.now();
    const validReports = reports.filter(r => {
      const hoursDiff = (now - r.timestamp) / (1000 * 60 * 60);
      return hoursDiff < EXPIRATION_HOURS;
    });

    // Update storage if we filtered out expired items
    if (validReports.length !== reports.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(validReports));
    }

    return validReports.sort((a, b) => b.timestamp - a.timestamp); // Newest first
  } catch (e) {
    console.error("Error reading reports", e);
    return [];
  }
};

export const saveReport = (report: Report): void => {
  const reports = getReports();
  reports.unshift(report);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
};

export const generateId = (): string => {
  const date = new Date();
  const dateStr = `${date.getDate().toString().padStart(2, '0')}${ (date.getMonth() + 1).toString().padStart(2, '0')}${date.getFullYear()}`;
  
  // Just a simple random sequence for demo purposes, in production this would be DB driven
  const sequence = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  
  return `${dateStr}-${sequence}`;
};