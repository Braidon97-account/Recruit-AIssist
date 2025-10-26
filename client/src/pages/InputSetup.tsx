import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import CVUploadZone from "@/components/CVUploadZone";
import JobSpecUploadZone from "@/components/JobSpecUploadZone";
import JobRoleCombobox from "@/components/JobRoleCombobox";
import { CheckCircle2, Circle } from "lucide-react";

interface InputSetupProps {
  onRunReview: (files: File[], jobRole: string, jobSpec: File | null) => void;
}

const JOB_ROLES = [
  "Senior Business Analyst",
  "Product Owner",
  "Full-Stack Developer",
  "Project Manager",
  "Data Scientist",
  "UX Designer",
  "DevOps Engineer",
  "Frontend Developer",
  "Backend Developer",
  "QA Engineer",
  "Software Architect",
  "Technical Lead",
  "Scrum Master",
  "Product Manager",
  "Marketing Manager",
  "Sales Executive",
  "HR Manager",
  "Finance Manager",
  "Operations Manager",
  "Customer Success Manager",
];

export default function InputSetup({ onRunReview }: InputSetupProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [jobSpec, setJobSpec] = useState<File | null>(null);
  const [jobRole, setJobRole] = useState("");

  const handleFilesAdd = (newFiles: File[]) => {
    setSelectedFiles([...selectedFiles, ...newFiles]);
  };

  const handleFileRemove = (index: number) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (selectedFiles.length > 0 && jobRole) {
      console.log("Running review for:", { fileCount: selectedFiles.length, jobRole, hasJobSpec: !!jobSpec });
      onRunReview(selectedFiles, jobRole, jobSpec);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Workflow Steps */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <span className="font-medium">1. Upload & Setup</span>
        </div>
        <div className="h-px w-16 bg-border" />
        <div className="flex items-center gap-2 opacity-50">
          <Circle className="h-6 w-6" />
          <span className="font-medium">2. Review Results</span>
        </div>
      </div>

      {/* Instructions */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold mb-2">Start Your CV Analysis</h2>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Upload multiple CVs and select job role for comparison
        </p>
      </div>

      {/* Upload Zone */}
      <div className="mb-8">
        <CVUploadZone 
          selectedFiles={selectedFiles} 
          onFilesAdd={handleFilesAdd}
          onFileRemove={handleFileRemove}
        />
      </div>

      {/* Job Spec Upload */}
      <div className="mb-8">
        <JobSpecUploadZone
          selectedFile={jobSpec}
          onFileSelect={setJobSpec}
        />
      </div>

      {/* Job Role Selector */}
      <div className="mb-8">
        <Label htmlFor="job-role" className="text-sm font-medium mb-2 block">
          Select Target Job Role
        </Label>
        <JobRoleCombobox
          value={jobRole}
          onValueChange={setJobRole}
          jobRoles={JOB_ROLES}
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleSubmit}
          disabled={selectedFiles.length === 0 || !jobRole}
          className="h-14 min-w-64 text-lg font-semibold"
          data-testid="button-run-review"
        >
          Run AI Review {selectedFiles.length > 0 && `(${selectedFiles.length} ${selectedFiles.length === 1 ? 'CV' : 'CVs'})`}
        </Button>
      </div>
    </div>
  );
}
