import { Image } from 'lucide-react';

const RecentScansCard = () => {
  const recentScans = [
    { name: 'Scan_001.nii', date: '2024-01-15' },
    { name: 'Scan_002.nii', date: '2024-01-14' },
    { name: 'Scan_003.nii', date: '2024-01-13' },
  ];

  return (
    <div className="glass-card h-44 bg-gradient-to-br from-pink-500 to-red-500 border-none p-5">
      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-3">
        <Image className="h-6 w-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-white mb-3">Recent Scans</h3>
      <div className="space-y-2">
        {recentScans.map((scan, idx) => (
          <div key={idx} className="flex items-center justify-between text-sm text-white">
            <span className="truncate flex-1">{scan.name}</span>
            <span className="text-white/70 ml-2">{scan.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentScansCard;
