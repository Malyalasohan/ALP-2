import { motion } from 'framer-motion';

const ScanGallery = () => {
  const scans = [
    { id: 1, slice: 24, volume: '24.5', hasTumor: true },
    { id: 2, slice: 15, volume: '18.2', hasTumor: true },
    { id: 3, slice: 30, volume: '0.0', hasTumor: false },
    { id: 4, slice: 12, volume: '31.8', hasTumor: true },
    { id: 5, slice: 8, volume: '0.0', hasTumor: false },
    { id: 6, slice: 20, volume: '15.3', hasTumor: true },
  ];

  return (
    <div className="col-span-3">
      <h2 className="text-xl font-bold text-white mb-4">My MRI Scans</h2>
      <div className="grid grid-cols-6 gap-4">
        {scans.map((scan) => (
          <motion.div
            key={scan.id}
            whileHover={{ scale: 1.05 }}
            className="bg-dark-100 border border-gray-700 rounded-xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
          >
            <div className="w-full aspect-square flex items-center justify-center mb-3 relative">
              <div className="w-32 h-32 rounded-full border-2 border-gray-600 bg-dark-200 flex items-center justify-center relative">
                {scan.hasTumor && (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-8 h-8 rounded-full bg-red-500 absolute"
                  />
                )}
              </div>
            </div>
            <p className="text-sm text-white text-center mb-1">Slice #{scan.slice}</p>
            <p className="text-xs text-gray-400 text-center">{scan.volume} cm³</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ScanGallery;
