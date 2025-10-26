import InputSetup from '../../pages/InputSetup';

export default function InputSetupExample() {
  return (
    <InputSetup 
      onRunReview={(files, jobRole, jobSpec) => console.log('Review started:', { fileCount: files.length, jobRole, hasJobSpec: !!jobSpec })} 
    />
  );
}
