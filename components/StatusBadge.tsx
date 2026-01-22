
import React from 'react';
import { MaintenanceStatus } from '../types';
import { COLORS } from '../constants';

interface StatusBadgeProps {
  status: MaintenanceStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getColors = () => {
    switch (status) {
      case MaintenanceStatus.OPERATIONAL:
        return { bg: `${COLORS.SECONDARY}20`, text: COLORS.SECONDARY, border: COLORS.SECONDARY };
      case MaintenanceStatus.WARNING:
        return { bg: `${COLORS.WARNING}20`, text: COLORS.WARNING, border: COLORS.WARNING };
      case MaintenanceStatus.CRITICAL:
        return { bg: `${COLORS.CRITICAL}20`, text: COLORS.CRITICAL, border: COLORS.CRITICAL };
      default:
        return { bg: '#F1F5F9', text: '#64748B', border: '#E2E8F0' };
    }
  };

  const { bg, text, border } = getColors();

  return (
    <span 
      className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border"
      style={{ backgroundColor: bg, color: text, borderColor: border }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
