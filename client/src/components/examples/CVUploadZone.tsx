import { useState } from 'react';
import CVUploadZone from '../CVUploadZone';

export default function CVUploadZoneExample() {
  const [files, setFiles] = useState<File[]>([]);

  const handleFilesAdd = (newFiles: File[]) => {
    setFiles([...files, ...newFiles]);
  };

  const handleFileRemove = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <div className="p-8">
      <CVUploadZone 
        selectedFiles={files} 
        onFilesAdd={handleFilesAdd}
        onFileRemove={handleFileRemove}
      />
    </div>
  );
}
