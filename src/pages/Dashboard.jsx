import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/shared/Sidebar';
import Card from '../components/shared/Card';
import Button from '../components/shared/Button';
import StatsCard from '../components/dashboard/StatsCard';
import QuickUploadCard from '../components/dashboard/QuickUploadCard';
import RecentScansCard from '../components/dashboard/RecentScansCard';
import ScanGallery from '../components/dashboard/ScanGallery';
import { Brain, Activity, CheckCircle, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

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
          {/* Row 1 */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Hero Card */}
            <div className="col-span-2">
              <Card className="h-96 flex flex-col">
                <h1 className="text-3xl font-bold text-white mb-2">Brain Tumor Analysis</h1>
                <p className="text-gray-400 mb-6">AI-Powered MRI Segmentation</p>
                
                <div className="flex-1 flex items-center justify-center relative">
                  {/* Brain Visualization */}
                  <div className="relative w-64 h-64">
                    <div className="w-52 h-52 rounded-full border-4 border-gray-600 bg-dark-200 mx-auto flex items-center justify-center relative">
                      <div className="w-16 h-16 rounded-full bg-red-500/70 absolute" />
                    
                      {/* Stats Overlay */}
                      <div className="absolute -bottom-8 left-0 right-0 glass-card p-4">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-xs text-gray-400">Volume</p>
                            <p className="text-sm font-bold text-white">24.5 cm³</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">Confidence</p>
                            <p className="text-sm font-bold text-white">94%</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">Status</p>
                            <p className="text-sm font-bold text-green-400">Detected</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Button onClick={() => navigate('/analysis')} className="mt-auto">
                  View Details
                </Button>
              </Card>
            </div>

            {/* Right Column - Stacked Cards */}
            <div className="space-y-6">
              <QuickUploadCard />
              <RecentScansCard />
            </div>
          </div>

          {/* Row 2 - Statistics Cards */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <StatsCard
              icon={Brain}
              label="Total Scans"
              value="156"
              trend="+12% from last month"
              iconColor="primary"
            />
            <StatsCard
              icon={Activity}
              label="Active Cases"
              value="24"
              trend="8 pending analysis"
              iconColor="teal"
            />
            <StatsCard
              icon={CheckCircle}
              label="Completed"
              value="132"
              trend="94% success rate"
              iconColor="green"
            />
            <StatsCard
              icon={AlertTriangle}
              label="Flagged"
              value="8"
              trend="Requires review"
              iconColor="orange"
            />
          </div>

          {/* Row 3 - Scan Gallery */}
          <ScanGallery />
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
