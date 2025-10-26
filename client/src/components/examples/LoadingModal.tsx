import { useState } from 'react';
import LoadingModal from '../LoadingModal';
import { Button } from '@/components/ui/button';

export default function LoadingModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(!isOpen)} data-testid="button-toggle-modal">
        {isOpen ? 'Close' : 'Open'} Loading Modal
      </Button>
      <LoadingModal isOpen={isOpen} />
    </div>
  );
}
