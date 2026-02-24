import { Minus, Plus, RotateCcw } from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';

const SliceNavigator = ({
  currentSlice,
  totalSlices,
  onSliceChange,
  onZoomIn,
  onZoomOut,
  onReset,
  zoomLevel
}) => {
  return (
    <div className="space-y-6">
      <Card title="Navigate Slices">
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">Slice {currentSlice + 1} / {totalSlices}</p>
          </div>
          
          <input
            type="range"
            min="0"
            max={totalSlices - 1}
            value={currentSlice}
            onChange={(e) => onSliceChange(parseInt(e.target.value))}
            className="w-full h-2 bg-dark-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => onSliceChange(Math.max(0, currentSlice - 1))}
              disabled={currentSlice === 0}
              className="text-sm py-2"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              onClick={() => onSliceChange(Math.min(totalSlices - 1, currentSlice + 1))}
              disabled={currentSlice === totalSlices - 1}
              className="text-sm py-2"
            >
              Next
            </Button>
          </div>
        </div>
      </Card>

      <Card title="Controls">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Zoom: {Math.round(zoomLevel * 100)}%</span>
            <div className="flex gap-2">
              <button
                onClick={onZoomOut}
                disabled={zoomLevel <= 0.5}
                className="p-2 bg-dark-200 hover:bg-dark-100 rounded-lg disabled:opacity-50 transition-colors"
              >
                <Minus className="h-4 w-4 text-white" />
              </button>
              <button
                onClick={onZoomIn}
                disabled={zoomLevel >= 3}
                className="p-2 bg-dark-200 hover:bg-dark-100 rounded-lg disabled:opacity-50 transition-colors"
              >
                <Plus className="h-4 w-4 text-white" />
              </button>
            </div>
          </div>

          <Button variant="outline" onClick={onReset} className="w-full">
            <RotateCcw className="h-4 w-4" />
            Reset View
          </Button>

          <div className="space-y-2">
            <label className="text-sm text-gray-400">Brightness</label>
            <input
              type="range"
              min="0"
              max="200"
              defaultValue="100"
              className="w-full h-2 bg-dark-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-400">Contrast</label>
            <input
              type="range"
              min="0"
              max="200"
              defaultValue="100"
              className="w-full h-2 bg-dark-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SliceNavigator;
