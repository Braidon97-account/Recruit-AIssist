import { Loader2 } from "lucide-react";

interface LoadingModalProps {
  isOpen: boolean;
}

export default function LoadingModal({ isOpen }: LoadingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-card-border rounded-2xl p-8 max-w-md shadow-2xl">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-lg font-medium text-foreground">Review in Progress...</p>
          <p className="text-sm text-muted-foreground text-center">Generating comprehensive candidate analysis</p>
        </div>
      </div>
    </div>
  );
}
