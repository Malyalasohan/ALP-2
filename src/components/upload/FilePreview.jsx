import { motion } from 'framer-motion';
import Button from '../shared/Button';

const FilePreview = ({ file, progress, onProcess, isProcessing }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Progress Bar */}
      {progress > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Upload Progress</span>
            <span className="text-white font-medium">{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-2 bg-dark-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            />
          </div>
        </div>
      )}

      {/* Process Button */}
      {progress === 100 && (
        <Button
          onClick={onProcess}
          loading={isProcessing}
          disabled={isProcessing}
          className="w-full"
        >
          Process MRI
        </Button>
      )}
    </motion.div>
  );
};

export default FilePreview;
