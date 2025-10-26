import { useState } from 'react';
import JobSpecUploadZone from '../JobSpecUploadZone';

export default function JobSpecUploadZoneExample() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="p-8">
      <JobSpecUploadZone selectedFile={file} onFileSelect={setFile} />
    </div>
  );
}
