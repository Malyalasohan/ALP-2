import { useState, useRef } from 'react';
import { Upload as UploadIcon, X } from 'lucide-react';
import { motion } from 'framer-motion';

const DropZone = ({ onFileSelect, selectedFile }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleRemove = () => {
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <motion.div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !selectedFile && fileInputRef.current?.click()}
      className={`
        relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300
        ${isDragging ? 'border-primary bg-primary/10' : 'border-gray-600 bg-dark-100/30'}
        ${selectedFile ? 'border-solid border-gray-600' : 'hover:border-primary hover:bg-primary/5'}
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".nii,.nii.gz,.dcm,.png,.jpg,.jpeg"
        onChange={handleFileChange}
        className="hidden"
      />

      {!selectedFile ? (
        <>
          <UploadIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <p className="text-lg text-white mb-2">Drag & drop your MRI file</p>
          <p className="text-sm text-gray-400">or click to browse</p>
        </>
      ) : (
        <div className="flex items-center justify-between bg-dark-200 rounded-lg p-4">
          <div className="flex items-center space-x-4 flex-1">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <UploadIcon className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left flex-1">
              <p className="text-white font-medium">{selectedFile.name}</p>
              <p className="text-sm text-gray-400">{formatFileSize(selectedFile.size)}</p>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleRemove();
            }}
            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-red-400" />
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default DropZone;
