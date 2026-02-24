import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/shared/Sidebar';
import Card from '../components/shared/Card';
import StatsCard from '../components/dashboard/StatsCard';
import VolumeChart from '../components/results/VolumeChart';
import DistributionChart from '../components/results/DistributionChart';
import { Brain, BarChart3, Activity, CheckCircle } from 'lucide-react';
import { getResults } from '../services/api';

const Results = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResults = async () => {
      try {
        const data = await getResults();
        setResults(data);
      } catch (error) {
        console.error('Failed to load results:', error);
      } finally {
        setLoading(false);
      }
    };
    loadResults();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading results...</p>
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
          {/* Summary Statistics */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <StatsCard
              icon={Brain}
              label="Total Volume"
              value={results?.stats?.totalVolume || '24.5'}
              trend="cm³"
              iconColor="primary"
            />
            <StatsCard
              icon={BarChart3}
              label="Max Slice"
              value={`#${results?.stats?.maxSlice || 24}`}
              trend="Highest tumor volume"
              iconColor="teal"
            />
            <StatsCard
              icon={Activity}
              label="Confidence"
              value={`${results?.stats?.confidence || 100}%`}
              trend="Average confidence"
              iconColor="green"
            />
            <StatsCard
              icon={CheckCircle}
              label="Status"
              value={results?.stats?.status || 'Complete'}
              trend="Analysis complete"
              iconColor="green"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <VolumeChart data={results?.charts?.volumeDistribution || []} />
            <DistributionChart data={results?.charts?.composition || []} />
          </div>

          {/* Slice Analysis Table */}
          <Card title="Slice Analysis">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Slice #</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Tumor Volume</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Confidence</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(results?.sliceData || []).slice(0, 10).map((slice, idx) => (
                    <tr key={idx} className="border-b border-gray-800 hover:bg-dark-100/50 transition-colors">
                      <td className="py-3 px-4 text-sm text-white">{slice.sliceNumber}</td>
                      <td className="py-3 px-4 text-sm text-white">{slice.volume} cm³</td>
                      <td className="py-3 px-4 text-sm text-white">{slice.confidence}%</td>
                      <td className="py-3 px-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs ${
                          slice.hasTumor ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                        }`}>
                          {slice.hasTumor ? 'Tumor Detected' : 'Clear'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <button className="text-primary hover:text-secondary transition-colors">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default Results;
