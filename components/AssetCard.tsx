
import React from 'react';
import { RigAsset } from '../types';
import StatusBadge from './StatusBadge';
import { COLORS } from '../constants';

interface AssetCardProps {
  asset: RigAsset;
  onClick: (id: string) => void;
}

const AssetCard: React.FC<AssetCardProps> = ({ asset, onClick }) => {
  return (
    <div 
      onClick={() => onClick(asset.id)}
      className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-green-600 transition-colors">
            {asset.name}
          </h3>
          <p className="text-sm text-slate-500">{asset.location} • {asset.type}</p>
        </div>
        <StatusBadge status={asset.status} />
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Health Score</span>
          <span className="font-semibold" style={{ color: asset.healthScore < 60 ? COLORS.CRITICAL : COLORS.SECONDARY }}>
            {asset.healthScore}%
          </span>
        </div>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div 
            className="h-full transition-all duration-500"
            style={{ 
              width: `${asset.healthScore}%`, 
              backgroundColor: asset.healthScore < 40 ? COLORS.CRITICAL : asset.healthScore < 80 ? COLORS.WARNING : COLORS.SECONDARY 
            }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-50 pt-4 text-xs">
        <div>
          <p className="text-slate-400 uppercase font-medium">Last Service</p>
          <p className="text-slate-700 font-semibold">{asset.lastService}</p>
        </div>
        <div>
          <p className="text-slate-400 uppercase font-medium">Next Due</p>
          <p className="text-slate-700 font-semibold">{asset.nextService}</p>
        </div>
      </div>
    </div>
  );
};

export default AssetCard;
