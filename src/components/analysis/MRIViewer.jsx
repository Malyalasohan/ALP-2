import { useState, useRef, useEffect } from 'react';
import { Eye, Layers, Image as ImageIcon } from 'lucide-react';
import Button from '../shared/Button';

const MRIViewer = ({ currentSlice, viewMode, onViewModeChange, opacity, onOpacityChange }) => {
  const canvasRef = useRef(null);
  const [coordinates, setCoordinates] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const size = 600;
    canvas.width = size;
    canvas.height = size;

    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, size, size);

    // Draw brain circle
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 200;

    if (viewMode === 'original' || viewMode === 'overlay') {
      // Brain outline
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw tumor region
    if (viewMode === 'segmentation' || viewMode === 'overlay') {
      const tumorOpacity = viewMode === 'overlay' ? opacity / 100 : 0.8;
      ctx.fillStyle = `rgba(239, 68, 68, ${tumorOpacity})`;
      ctx.beginPath();
      ctx.arc(centerX * 0.7, centerY * 0.8, radius * 0.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(centerX * 1.2, centerY * 1.1, radius * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw crosshair
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(coordinates.x, 0);
    ctx.lineTo(coordinates.x, size);
    ctx.moveTo(0, coordinates.y);
    ctx.lineTo(size, coordinates.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }, [currentSlice, viewMode, opacity, coordinates]);

  const handleMouseMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      setCoordinates({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Toggle Buttons */}
      <div className="flex gap-2">
        <Button
          variant={viewMode === 'original' ? 'primary' : 'outline'}
          onClick={() => onViewModeChange('original')}
          className="flex-1"
        >
          <Eye className="h-4 w-4" />
          Original MRI
        </Button>
        <Button
          variant={viewMode === 'segmentation' ? 'primary' : 'outline'}
          onClick={() => onViewModeChange('segmentation')}
          className="flex-1"
        >
          <Layers className="h-4 w-4" />
          Segmentation
        </Button>
        <Button
          variant={viewMode === 'overlay' ? 'primary' : 'outline'}
          onClick={() => onViewModeChange('overlay')}
          className="flex-1"
        >
          <ImageIcon className="h-4 w-4" />
          Overlay
        </Button>
      </div>

      {/* Canvas */}
      <div
        className="border border-gray-700 rounded-lg overflow-hidden bg-black"
        style={{ cursor: 'crosshair' }}
        onMouseMove={handleMouseMove}
      >
        <canvas ref={canvasRef} className="w-full max-w-[600px] h-auto" />
      </div>

      {/* Opacity Slider */}
      {viewMode === 'overlay' && (
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Overlay Opacity: {opacity}%</label>
          <input
            type="range"
            min="0"
            max="100"
            value={opacity}
            onChange={(e) => onOpacityChange(parseInt(e.target.value))}
            className="w-full h-2 bg-dark-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>
      )}

      <div className="flex justify-between text-sm text-gray-400">
        <span>Zoom: 100%</span>
        <span>Coordinates: ({Math.round(coordinates.x)}, {Math.round(coordinates.y)})</span>
      </div>
    </div>
  );
};

export default MRIViewer;
