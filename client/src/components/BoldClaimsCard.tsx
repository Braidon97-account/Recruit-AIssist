import { Card } from "@/components/ui/card";
import { AlertTriangle, ChevronRight } from "lucide-react";

interface BoldClaimsCardProps {
  claims: string[];
}

export default function BoldClaimsCard({ claims }: BoldClaimsCardProps) {
  return (
    <Card className="p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="h-5 w-5 text-destructive" />
        <h3 className="text-lg font-semibold">Areas for Discussion: Bold Claims</h3>
      </div>
      <div className="space-y-3">
        {claims.map((claim, index) => (
          <div 
            key={index} 
            className="flex items-start gap-2"
            data-testid={`claim-${index}`}
          >
            <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground leading-relaxed">{claim}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
