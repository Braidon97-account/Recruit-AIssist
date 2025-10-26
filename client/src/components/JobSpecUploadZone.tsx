import { Upload, FileText, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface JobSpecUploadZoneProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

export default function JobSpecUploadZone({ onFileSelect, selectedFile }: JobSpecUploadZoneProps) {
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
    
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document")) {
      onFileSelect(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
    e.target.value = '';
  };

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`min-h-48 border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          isDragging 
            ? 'border-primary bg-primary/5 scale-105' 
            : 'border-border bg-card/50'
        }`}
        data-testid="dropzone-jobspec"
      >
        <input
          type="file"
          id="jobspec-upload"
          className="hidden"
          accept=".pdf,.docx"
          onChange={handleFileInput}
        />
        <label htmlFor="jobspec-upload" className="cursor-pointer">
          <Upload className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
          <p className="text-lg font-medium mb-1">Upload Job Specification (Optional)</p>
          <p className="text-sm text-muted-foreground">Enables detailed job match scoring</p>
          <p className="text-xs text-muted-foreground mt-2">Supports PDF and DOCX files</p>
        </label>
      </div>

      {selectedFile && (
        <div className="mt-3 flex items-center gap-2 p-3 bg-primary/10 border border-primary/20 rounded-lg">
          <FileText className="h-5 w-5 text-primary flex-shrink-0" />
          <span className="text-sm font-medium flex-1" data-testid="text-jobspec-filename">
            Job Spec: {selectedFile.name}
          </span>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onFileSelect(null)}
            data-testid="button-remove-jobspec"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
