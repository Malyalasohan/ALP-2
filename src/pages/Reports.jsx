import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Code, Printer, Brain } from 'lucide-react';
import Sidebar from '../components/shared/Sidebar';
import Card from '../components/shared/Card';
import Button from '../components/shared/Button';
import { getReport } from '../services/api';

const Reports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReport = async () => {
      try {
        const data = await getReport();
        setReport(data);
      } catch (error) {
        console.error('Failed to load report:', error);
      } finally {
        setLoading(false);
      }
    };
    loadReport();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Generating report...</p>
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
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Brain className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold text-white">Brain Tumor Analysis Report</h1>
                <p className="text-gray-400">Report ID: {report?.reportId || 'BT-2024-001'}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Date</p>
              <p className="text-white">{new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Case Information */}
          <Card title="Case Information" className="mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Case ID</p>
                <p className="text-white font-semibold">{report?.caseId || 'BT-2024-001'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Scan Date</p>
                <p className="text-white font-semibold">{report?.scanDate || '2024-01-15'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Model Used</p>
                <p className="text-white font-semibold">{report?.modelUsed || 'U-Net Architecture'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Analysis Status</p>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded text-sm font-medium">
                  {report?.status || 'Complete'}
                </span>
              </div>
            </div>
          </Card>

          {/* Images Section */}
          <Card title="Image Comparison" className="mb-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-400 mb-2 text-center">Original MRI</p>
                <div className="bg-dark-200 rounded-lg h-64 flex items-center justify-center border border-gray-700">
                  <div className="w-48 h-48 rounded-full border-4 border-gray-600 bg-dark-100" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-2 text-center">Segmented MRI</p>
                <div className="bg-dark-200 rounded-lg h-64 flex items-center justify-center border border-gray-700 relative">
                  <div className="w-48 h-48 rounded-full border-4 border-gray-600 bg-dark-100 relative">
                    <div className="absolute top-1/3 left-1/3 w-16 h-16 rounded-full bg-red-500/70" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Metrics Table */}
          <Card title="Detailed Metrics" className="mb-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-sm text-gray-400">Tumor Volume</td>
                    <td className="py-3 px-4 text-sm font-semibold text-white">
                      {report?.metrics?.tumorVolume || 24.5} cm³
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-sm text-gray-400">Affected Slices</td>
                    <td className="py-3 px-4 text-sm font-semibold text-white">
                      {report?.metrics?.affectedSlices || '18/50'}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-sm text-gray-400">Max Tumor Size</td>
                    <td className="py-3 px-4 text-sm font-semibold text-white">
                      {report?.metrics?.maxTumorSize || 31.8} cm³ (slice #{report?.metrics?.maxTumorSlice || 12})
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-sm text-gray-400">Average Confidence</td>
                    <td className="py-3 px-4 text-sm font-semibold text-white">
                      {report?.metrics?.averageConfidence || 94}%
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-sm text-gray-400">Brain Coverage</td>
                    <td className="py-3 px-4 text-sm font-semibold text-white">
                      {report?.metrics?.brainCoverage || 3.2}%
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-sm text-gray-400">Tumor Location</td>
                    <td className="py-3 px-4 text-sm font-semibold text-white">
                      {report?.metrics?.tumorLocation || 'Left Frontal Lobe'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          {/* Analysis Summary */}
          <Card title="Detailed Analysis" className="mb-6">
            <p className="text-gray-300 leading-relaxed mb-4">
              {report?.analysis || 'The AI analysis detected tumor regions with high confidence. The segmentation results show clear tumor boundaries with minimal false positives.'}
            </p>
            <div className="mt-4">
              <label className="block text-sm text-gray-400 mb-2">Clinical Notes</label>
              <textarea
                className="w-full h-24 bg-dark-200 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                placeholder="Add clinical notes or observations here..."
              />
            </div>
          </Card>

          {/* Export Buttons */}
          <div className="grid grid-cols-4 gap-4">
            <Button variant="primary" className="w-full">
              <FileText className="h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="teal" className="w-full">
              <Download className="h-4 w-4" />
              Download Masks
            </Button>
            <Button variant="outline" className="w-full">
              <Code className="h-4 w-4" />
              Export JSON
            </Button>
            <Button variant="outline" className="w-full">
              <Printer className="h-4 w-4" />
              Print Report
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Reports;
