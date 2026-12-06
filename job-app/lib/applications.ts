import fs from 'fs';
import path from 'path';
import { Application, ApplicationStatus } from '@/types/application';

const DATA_FILE = path.join(process.cwd(), 'data', 'applications.json');

function readData(): Application[] {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw) as Application[];
  } catch {
    return [];
  }
}

function writeData(applications: Application[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(applications, null, 2), 'utf-8');
}

export function getApplications(): Application[] {
  return readData().sort(
    (a, b) =>
      new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime()
  );
}

export function getApplicationById(id: string): Application | null {
  const applications = readData();
  return applications.find((app) => app.id === id) ?? null;
}

export function createApplication(
  data: Omit<Application, 'id'>
): Application {
  const applications = readData();
  const newApp: Application = {
    ...data,
    id: `job-${Date.now()}`,
  };
  applications.push(newApp);
  writeData(applications);
  return newApp;
}

export function updateApplication(
  id: string,
  data: Partial<Omit<Application, 'id'>>
): Application | null {
  const applications = readData();
  const index = applications.findIndex((app) => app.id === id);
  if (index === -1) return null;

  applications[index] = { ...applications[index], ...data };
  writeData(applications);
  return applications[index];
}

export function deleteApplication(id: string): boolean {
  const applications = readData();
  const index = applications.findIndex((app) => app.id === id);
  if (index === -1) return false;

  applications.splice(index, 1);
  writeData(applications);
  return true;
}

export function updateApplicationStatus(
  id: string,
  status: ApplicationStatus
): Application | null {
  return updateApplication(id, { status });
}
