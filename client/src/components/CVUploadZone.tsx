import { Upload, FileText, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface CVUploadZoneProps {
  onFilesAdd: (files: File[]) => void;
  selectedFiles: File[];
  onFileRemove: (index: number) => void;
}

export default function CVUploadZone({ onFilesAdd, selectedFiles, onFileRemove }: CVUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files).filter(
      file => file.type === "application/pdf" || 
              file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    
    if (files.length > 0) {
      onFilesAdd(files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesAdd(files);
    }
    e.target.value = '';
  };

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`min-h-64 border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 ${
          isDragging 
            ? 'border-primary bg-primary/5 scale-105' 
            : 'border-border bg-card/50'
        }`}
        data-testid="dropzone-cv"
      >
        <input
          type="file"
          id="cv-upload"
          className="hidden"
          accept=".pdf,.docx"
          multiple
          onChange={handleFileInput}
        />
        <label htmlFor="cv-upload" className="cursor-pointer">
          <Upload className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <p className="text-xl font-medium mb-2">Drag & Drop CVs Here</p>
          <p className="text-sm text-muted-foreground">or click to upload</p>
          <p className="text-xs text-muted-foreground mt-2">Supports multiple PDF and DOCX files</p>
        </label>
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            {selectedFiles.length} {selectedFiles.length === 1 ? 'CV' : 'CVs'} ready for analysis
          </p>
          {selectedFiles.map((file, index) => (
            <div 
              key={`${file.name}-${index}`}
              className="flex items-center gap-2 p-4 bg-primary/10 border border-primary/20 rounded-lg"
            >
              <FileText className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-sm font-medium flex-1" data-testid={`text-filename-${index}`}>
                {file.name}
              </span>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onFileRemove(index)}
                data-testid={`button-remove-file-${index}`}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
