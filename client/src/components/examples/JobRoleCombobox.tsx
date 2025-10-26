import { useState } from 'react';
import JobRoleCombobox from '../JobRoleCombobox';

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
];

export default function JobRoleComboboxExample() {
  const [value, setValue] = useState("");

  return (
    <div className="p-8">
      <label className="text-sm font-medium mb-2 block">
        Select Target Job Role
      </label>
      <JobRoleCombobox 
        value={value} 
        onValueChange={setValue}
        jobRoles={JOB_ROLES}
      />
      {value && (
        <p className="mt-4 text-sm text-muted-foreground">
          Selected: {value}
        </p>
      )}
    </div>
  );
}
