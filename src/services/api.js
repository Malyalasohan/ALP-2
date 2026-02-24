// Mock API responses with setTimeout to simulate network delay

export const uploadMRI = async (file) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        fileId: 'mri_' + Date.now(),
        fileName: file.name,
        fileSize: file.size,
        uploadTime: new Date().toISOString()
      });
    }, 2000);
  });
};

export const processMRI = async (fileId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        segmentation: {
          totalSlices: 50,
          tumorSlices: 18,
          maxTumorSlice: 24,
          tumorVolume: 24.5,
          confidence: 94,
          processingTime: 2.3
        },
        sliceData: generateMockSliceData(50)
      });
    }, 3000);
  });
};

const generateMockSliceData = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    sliceNumber: i + 1,
    volume: Math.random() > 0.6 ? (Math.random() * 3).toFixed(2) : 0,
    hasTumor: Math.random() > 0.6,
    confidence: (85 + Math.random() * 15).toFixed(1)
  }));
};

export const getResults = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sliceData = generateMockSliceData(50);
      resolve({
        success: true,
        stats: {
          totalVolume: 24.5,
          maxSlice: 24,
          confidence: 94,
          status: 'Complete'
        },
        charts: {
          volumeDistribution: sliceData,
          composition: [
            { name: 'Tumor Tissue', value: 24.5, color: '#ef4444' },
            { name: 'Healthy Tissue', value: 100 - 24.5, color: '#3b82f6' }
          ]
        },
        sliceData
      });
    }, 1000);
  });
};

export const getReport = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        reportId: 'BT-2024-001',
        caseId: 'BT-2024-001',
        scanDate: '2024-01-15',
        modelUsed: 'U-Net Architecture',
        status: 'Complete',
        metrics: {
          tumorVolume: 24.5,
          affectedSlices: '18/50',
          maxTumorSize: 31.8,
          maxTumorSlice: 12,
          averageConfidence: 94,
          brainCoverage: 3.2,
          tumorLocation: 'Left Frontal Lobe'
        },
        analysis: 'The AI analysis detected tumor regions in 18 out of 50 slices. The total tumor volume is estimated at 24.5 cm³ with an average confidence score of 94%. The primary tumor location appears to be in the left frontal lobe, with the maximum tumor size found in slice #12.'
      });
    }, 1000);
  });
};
