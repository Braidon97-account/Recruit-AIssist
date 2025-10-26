import { Card } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface CandidateSummaryCardProps {
  summary: string;
}

export default function CandidateSummaryCard({ summary }: CandidateSummaryCardProps) {
  return (
    <Card className="p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Candidate Summary</h3>
      </div>
      <p className="text-base leading-relaxed text-foreground" data-testid="text-summary">
        {summary}
      </p>
    </Card>
  );
}
