import { Card } from "@/components/ui/card";
import { Users } from "lucide-react";

interface CharacterFitCardProps {
  assessment: string;
}

export default function CharacterFitCard({ assessment }: CharacterFitCardProps) {
  return (
    <Card className="p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Character and Team Fit Summary</h3>
      </div>
      <p className="text-base leading-relaxed text-foreground" data-testid="text-character-fit">
        {assessment}
      </p>
    </Card>
  );
}
