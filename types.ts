
export enum MaintenanceStatus {
  OPERATIONAL = 'Operational',
  WARNING = 'Warning',
  CRITICAL = 'Critical',
  MAINTENANCE = 'Scheduled Maintenance'
}

export interface RigAsset {
  id: string;
  name: string;
  location: string;
  type: 'Offshore' | 'Onshore';
  status: MaintenanceStatus;
  lastService: string;
  nextService: string;
  healthScore: number;
}

export interface MaintenanceLog {
  id: string;
  assetId: string;
  date: string;
  engineer: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High';
}
