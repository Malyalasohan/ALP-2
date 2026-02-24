import { Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuickUploadCard = () => {
  const navigate = useNavigate();

  return (
    <div className="glass-card h-44 bg-gradient-to-br from-cyan-500 to-blue-500 border-none p-5 flex flex-col justify-between cursor-pointer hover:scale-105 transition-transform">
      <div>
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-3">
          <Upload className="h-6 w-6 text-white" />
        </div>
        <h3 className="text-lg font-bold text-white mb-1">Quick MRI Upload</h3>
        <p className="text-sm text-white/80">Upload new scan for analysis</p>
      </div>
      <button
        onClick={() => navigate('/upload')}
        className="mt-4 px-4 py-2 border border-white text-white rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
      >
        Choose File
      </button>
    </div>
  );
};

export default QuickUploadCard;
