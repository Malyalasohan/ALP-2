import { Cpu, Activity } from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';

const MetricsPanel = ({ metrics }) => {
  return (
    <div className="space-y-6">
      <Card title="AI Model Info" icon={Cpu}>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Model:</span>
            <span className="font-semibold text-white">U-Net</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Status:</span>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-medium">
              Processing Complete
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Processing Time:</span>
            <span className="font-semibold text-white">{metrics?.processingTime || 2.3}s</span>
          </div>
          <div className="pt-4 border-t border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Confidence:</span>
              <span className="text-2xl font-bold text-primary">{metrics?.confidence || 94}%</span>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Tumor Metrics" icon={Activity}>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-400 mb-1">Tumor Volume</p>
            <p className="text-3xl font-bold text-white">{metrics?.tumorVolume || 24.5} cm³</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-400">Affected Area</p>
              <p className="text-lg font-semibold text-white">{metrics?.affectedArea || 3.2}%</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Max Slice</p>
              <p className="text-lg font-semibold text-white">#{metrics?.maxTumorSlice || 24}</p>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-700 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Location:</span>
              <span className="text-white">Left Frontal Lobe</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Total Slices:</span>
              <span className="text-white">{metrics?.totalSlices || 50}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Tumor Slices:</span>
              <span className="text-white">{metrics?.tumorSlices || 18}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Avg Size:</span>
              <span className="text-white">{(metrics?.tumorVolume / metrics?.tumorSlices || 1.36).toFixed(2)} cm³</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-2">
        <Button variant="primary" className="w-full">
          View 3D
        </Button>
        <Button variant="teal" className="w-full">
          Generate Report
        </Button>
        <Button variant="outline" className="w-full">
          Export Data
        </Button>
      </div>
    </div>
  );
};

export default MetricsPanel;
