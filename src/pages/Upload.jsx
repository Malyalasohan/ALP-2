import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/shared/Sidebar';
import Card from '../components/shared/Card';
import DropZone from '../components/upload/DropZone';
import FilePreview from '../components/upload/FilePreview';
import { uploadMRI, processMRI } from '../services/api';

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setUploadProgress(0);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      const result = await uploadMRI(selectedFile);
      clearInterval(interval);
      setUploadProgress(100);
      setIsUploading(false);
      localStorage.setItem('currentFileId', result.fileId);
    } catch (error) {
      console.error('Upload failed:', error);
      setIsUploading(false);
    }
  };

  const handleProcess = async () => {
    const fileId = localStorage.getItem('currentFileId');
    if (!fileId) return;

    setIsProcessing(true);
    try {
      await processMRI(fileId);
      navigate('/analysis');
    } catch (error) {
      console.error('Processing failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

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
          className="max-w-4xl mx-auto"
        >
          <Card>
            <h1 className="text-3xl font-bold text-white mb-2">Upload MRI Scan</h1>
            <p className="text-gray-400 mb-8">Supported formats: .nii, .nii.gz, .dcm, .png, .jpg</p>

            <DropZone onFileSelect={handleFileSelect} selectedFile={selectedFile} />

            {selectedFile && (
              <div className="mt-6">
                <FilePreview
                  file={selectedFile}
                  progress={uploadProgress}
                  onProcess={uploadProgress === 100 ? handleProcess : handleUpload}
                  isProcessing={isProcessing || isUploading}
                />
              </div>
            )}
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default Upload;
