import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/shared/Sidebar';
import SliceNavigator from '../components/analysis/SliceNavigator';
import MRIViewer from '../components/analysis/MRIViewer';
import MetricsPanel from '../components/analysis/MetricsPanel';
import { processMRI } from '../services/api';

const Analysis = () => {
  const [currentSlice, setCurrentSlice] = useState(23); // Slice 24 (0-indexed)
  const [viewMode, setViewMode] = useState('overlay');
  const [opacity, setOpacity] = useState(50);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const fileId = localStorage.getItem('currentFileId');
      if (fileId) {
        try {
          const data = await processMRI(fileId);
          setMetrics(data.segmentation);
        } catch (error) {
          console.error('Failed to load analysis:', error);
        }
      }
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading analysis...</p>
        </div>
      </div>
    );
  }

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3 }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-60 p-8">
        <motion.div
          initial="initial"
          animate="animate"
          variants={pageVariants}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-12 gap-6">
            {/* Left Panel */}
            <div className="col-span-3">
              <SliceNavigator
                currentSlice={currentSlice}
                totalSlices={metrics?.totalSlices || 50}
                onSliceChange={setCurrentSlice}
                onZoomIn={() => setZoomLevel(prev => Math.min(prev + 0.25, 3))}
                onZoomOut={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.5))}
                onReset={() => {
                  setZoomLevel(1);
                  setCurrentSlice(23);
                  setOpacity(50);
                }}
                zoomLevel={zoomLevel}
              />
            </div>

            {/* Center Panel */}
            <div className="col-span-6">
              <MRIViewer
                currentSlice={currentSlice}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                opacity={opacity}
                onOpacityChange={setOpacity}
              />
            </div>

            {/* Right Panel */}
            <div className="col-span-3">
              <MetricsPanel metrics={metrics} />
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Analysis;
