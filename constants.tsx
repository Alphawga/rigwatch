
export const COLORS = {
  PRIMARY: '#FFFFFF',
  SECONDARY: '#00FF00', // Bright Green (Healthy)
  DEEP_GREEN: '#155E3E', // Forest Green
  WARNING: '#F57C00',    // Orange
  CRITICAL: '#D32F2F',   // Red
  BG_PAGE: '#F8FAFB',
  TEXT_DARK: '#111827',
  TEXT_MUTED: '#6B7280',
};

export interface Equipment {
  id: string;
  name: string;
  type: string;
  location: string;
  rigAssignment: string;
  criticality: 'P1' | 'P2' | 'P3';
  status: 'Healthy' | 'Warning' | 'Critical';
  last: string;
  next: string;
  description?: string;
}

export type MaintenanceType = 'Inspection' | 'Preventive' | 'Corrective' | 'Emergency';
export type Frequency = 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Annually' | 'Custom';

export interface MaintenanceSchedule {
  id: string;
  equipmentId: string;
  equipmentName: string;
  taskTitle: string;
  type: MaintenanceType;
  frequency: Frequency;
  customIntervalDays?: number;
  assignedTechnician: string;
  nextDate: string;
  priority: 'P1' | 'P2' | 'P3';
  status: 'Active' | 'Paused' | 'Overdue';
}

export interface MaintenanceLog {
  id: string;
  equipmentId: string;
  equipmentName: string;
  technician: string;
  date: string;
  time: string;
  notes: string;
  photos: string[]; // Base64 or URLs
  partsUsed: { partName: string; quantity: number }[];
  checklistItems: { label: string; completed: boolean }[];
  type: MaintenanceType;
}

export type ComplianceType = 'DPR Compliance' | 'NCDMB Local Content' | 'HSE Inspection' | 'Operational Audit';

export interface ComplianceReport {
  id: string;
  title: string;
  type: ComplianceType;
  generatedDate: string;
  dateRange: string;
  status: 'Verified' | 'Pending' | 'Flagged';
  generatedBy: string;
  rig: string;
}

export type UserRole = 'Admin' | 'Site Lead' | 'Maintenance Engineer' | 'Compliance Officer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  avatar: string;
}

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  'Admin': ['All Access', 'User Management', 'Financial Oversight'],
  'Site Lead': ['Asset Management', 'Schedule Approval', 'Personnel Assignment'],
  'Maintenance Engineer': ['Equipment Logging', 'Schedule Viewing', 'Checklist Execution'],
  'Compliance Officer': ['Report Generation', 'Audit Logs', 'Regulatory Tracking']
};

export const USER_DATA: User[] = [
  {
    id: 'USR-001',
    name: 'Engr. Abidemi',
    email: 'abidemi.o@rigwatch.ng',
    role: 'Site Lead',
    status: 'Active',
    lastLogin: '2 hrs ago',
    avatar: 'https://i.pravatar.cc/150?u=abidemi'
  },
  {
    id: 'USR-002',
    name: 'Engr. Okoro',
    email: 'okoro.j@rigwatch.ng',
    role: 'Admin',
    status: 'Active',
    lastLogin: '10 mins ago',
    avatar: 'https://i.pravatar.cc/150?u=okoro'
  },
  {
    id: 'USR-003',
    name: 'Engr. Fatimah',
    email: 'fatimah.a@rigwatch.ng',
    role: 'Maintenance Engineer',
    status: 'Active',
    lastLogin: '1 day ago',
    avatar: 'https://i.pravatar.cc/150?u=fatimah'
  },
  {
    id: 'USR-004',
    name: 'Admin Chidi',
    email: 'chidi.compliance@rigwatch.ng',
    role: 'Compliance Officer',
    status: 'Active',
    lastLogin: '5 mins ago',
    avatar: 'https://i.pravatar.cc/150?u=chidi'
  }
];

export const SPARE_PARTS = [
  'O-Ring Seal 12"',
  'Synthetic Lubricant (5L)',
  'Hydraulic Filter Element',
  'Valve Gasket Set',
  'Brake Pad Assembly',
  'Bearing Kit - Type B',
  'Pressure Gauge 5000psi',
];

export const CHECKLIST_TEMPLATES: Record<string, string[]> = {
  'Inspection': [
    'Visual inspection of exterior casing',
    'Check for leaks or fluid seepage',
    'Verify gauge readings are in range',
    'Test emergency shutdown signal',
  ],
  'Preventive': [
    'Clean unit and debris removal',
    'Lubricate moving joints',
    'Replace standard air/oil filters',
    'Verify electrical ground connection',
    'Torque check on main bolts',
  ],
  'Corrective': [
    'Fault diagnostic verification',
    'Removal of damaged component',
    'Installation of replacement part',
    'System pressure/load test',
    'Calibration reset',
  ],
  'Emergency': [
    'Containment of primary fault',
    'Verification of safety perimeters',
    'Critical bypass verification (if applicable)',
    'Full system integrity validation',
  ]
};

export const TECHNICIANS = USER_DATA.filter(u => u.role === 'Maintenance Engineer' || u.role === 'Site Lead').map(u => u.name);

export const SCHEDULE_DATA: MaintenanceSchedule[] = [
  {
    id: 'SCH-001',
    equipmentId: 'RW-BOP-001',
    equipmentName: 'Cameron 13-5/8" BOP Stack',
    taskTitle: 'Pressure Integrity Test',
    type: 'Inspection',
    frequency: 'Weekly',
    assignedTechnician: 'Engr. Okoro',
    nextDate: '2026-01-22',
    priority: 'P1',
    status: 'Active',
  },
  {
    id: 'SCH-002',
    equipmentId: 'RW-GEN-004',
    equipmentName: 'Caterpillar 3512C Generator',
    taskTitle: '1000-Hour Engine Service',
    type: 'Preventive',
    frequency: 'Monthly',
    assignedTechnician: 'Engr. Tunde',
    nextDate: '2026-01-15',
    priority: 'P2',
    status: 'Overdue',
  },
  {
    id: 'SCH-003',
    equipmentId: 'RW-DRW-112',
    equipmentName: 'NOV Drawworks 3000HP',
    taskTitle: 'Brake Lining Inspection',
    type: 'Inspection',
    frequency: 'Daily',
    assignedTechnician: 'Engr. Fatimah',
    nextDate: '2026-01-20',
    priority: 'P1',
    status: 'Active',
  },
];

export const EQUIPMENT_DATA: Equipment[] = [
  { 
    id: 'RW-BOP-001', 
    name: 'Cameron 13-5/8" BOP Stack', 
    type: 'Pressure Control', 
    location: 'Delta-1 Platform', 
    rigAssignment: 'Rig 42 (Jack-up)',
    criticality: 'P1',
    status: 'Critical', 
    last: '12 Oct 2025', 
    next: '15 Jan 2026',
    description: 'High-pressure blowout preventer stack. Currently reporting seal integrity issues in the upper annular.'
  },
  { 
    id: 'RW-PMP-042', 
    name: 'National Oilwell Mud Pump', 
    type: 'Circulation', 
    location: 'Warri Hub', 
    rigAssignment: 'Rig 18 (Land)',
    criticality: 'P2',
    status: 'Healthy', 
    last: '20 Dec 2025', 
    next: '20 Mar 2026',
    description: 'Triplex mud pump for high-pressure fluid circulation. Standard maintenance performed recently.'
  },
  { 
    id: 'RW-XMT-009', 
    name: 'Vetco Gray Christmas Tree', 
    type: 'Production Control', 
    location: 'Bonny Site B', 
    rigAssignment: 'Subsea Well 09',
    criticality: 'P1',
    status: 'Warning', 
    last: '05 Nov 2025', 
    next: '05 Feb 2026',
    description: 'Surface production tree. Flow meter calibration is drifting outside acceptable parameters.'
  },
  { 
    id: 'RW-DRW-112', 
    name: 'NOV Drawworks 3000HP', 
    type: 'Hoisting', 
    location: 'Escravos Deep', 
    rigAssignment: 'Rig 55 (Semi-Sub)',
    criticality: 'P1',
    status: 'Healthy', 
    last: '15 Dec 2025', 
    next: '15 Jun 2026',
    description: 'Main hoisting machinery. Brake system inspected and certified for 500-ton load.'
  },
  { 
    id: 'RW-STR-882', 
    name: 'VAM SLX Drill String (5000ft)', 
    type: 'Tubulars', 
    location: 'Offshore PH', 
    rigAssignment: 'Rig 12 (Drillship)',
    criticality: 'P3',
    status: 'Warning', 
    last: '10 Jan 2026', 
    next: '10 Feb 2026',
    description: 'Standard drill pipe string. Moderate wear detected on tool joints of Section B.'
  },
  { 
    id: 'RW-CMP-031', 
    name: 'Atlas Copco Air Compressor', 
    type: 'Pneumatics', 
    location: 'Delta-1 Platform', 
    rigAssignment: 'Rig 42 (Jack-up)',
    criticality: 'P2',
    status: 'Healthy', 
    last: '01 Jan 2026', 
    next: '01 Apr 2026',
    description: 'Industrial utility air compressor for pneumatic tools and instruments.'
  },
  { 
    id: 'RW-GEN-004', 
    name: 'Caterpillar 3512C Generator', 
    type: 'Power Plant', 
    location: 'Warri Hub', 
    rigAssignment: 'Warri Site A',
    criticality: 'P2',
    status: 'Critical', 
    last: '15 Sep 2025', 
    next: '15 Dec 2025',
    description: 'Main power generation unit. Overdue for 1000-hour service. High fuel consumption reported.'
  },
];

export const COMPLIANCE_DATA: ComplianceReport[] = [
  {
    id: 'REP-DPR-2026-001',
    title: 'Monthly Operations Integrity Report',
    type: 'DPR Compliance',
    generatedDate: '2026-01-05',
    dateRange: 'Dec 01 - Dec 31, 2025',
    status: 'Verified',
    generatedBy: 'Engr. Abidemi',
    rig: 'Rig 42 (Jack-up)'
  },
  {
    id: 'REP-NCD-2026-042',
    title: 'Q4 Local Content Utilization',
    type: 'NCDMB Local Content',
    generatedDate: '2026-01-08',
    dateRange: 'Oct 01 - Dec 31, 2025',
    status: 'Pending',
    generatedBy: 'Admin Chidi',
    rig: 'All Active Sites'
  },
  {
    id: 'REP-HSE-2026-012',
    title: 'BOP Stack Safety Certification',
    type: 'HSE Inspection',
    generatedDate: '2026-01-10',
    dateRange: 'Jan 01 - Jan 10, 2026',
    status: 'Verified',
    generatedBy: 'Engr. Okoro',
    rig: 'Rig 42 (Jack-up)'
  }
];

export const LOG_DATA: MaintenanceLog[] = [
  {
    id: 'LOG-1029',
    equipmentId: 'RW-BOP-001',
    equipmentName: 'Cameron 13-5/8" BOP Stack',
    technician: 'Engr. Okoro',
    date: '2026-01-10',
    time: '08:45',
    notes: 'Performed routine pressure test. All seals holding within specs. Minor corrosion noted on exterior bolt heads.',
    photos: [],
    partsUsed: [{ partName: 'O-Ring Seal 12"', quantity: 2 }],
    checklistItems: [
      { label: 'Visual inspection of exterior casing', completed: true },
      { label: 'Check for leaks or fluid seepage', completed: true },
      { label: 'Verify gauge readings are in range', completed: true }
    ],
    type: 'Inspection'
  },
  {
    id: 'LOG-1030',
    equipmentId: 'RW-PMP-042',
    equipmentName: 'National Oilwell Mud Pump',
    technician: 'Engr. Tunde',
    date: '2026-01-12',
    time: '14:20',
    notes: 'Standard lubrication cycle completed. Filter replacement done as scheduled.',
    photos: [],
    partsUsed: [{ partName: 'Synthetic Lubricant (5L)', quantity: 1 }],
    checklistItems: [
      { label: 'Clean unit and debris removal', completed: true },
      { label: 'Lubricate moving joints', completed: true }
    ],
    type: 'Preventive'
  }
];

export const RECENT_ACTIVITY = [
  { id: 1, action: 'Critical Alert Resolved', asset: 'BOP Stack #001', time: '2 hrs ago', type: 'Success' },
  { id: 2, action: 'Maintenance Scheduled', asset: 'Drawworks #112', time: '5 hrs ago', type: 'Info' },
  { id: 3, action: 'HSE Inspection Failed', asset: 'Rig 42 Tubulars', time: '1 day ago', type: 'Error' },
  { id: 4, action: 'Sensor Data Sync', asset: 'Warri Power Plant', time: '2 days ago', type: 'Info' },
];
