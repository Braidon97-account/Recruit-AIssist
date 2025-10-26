import { Card } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export interface SkillRow {
  skill: string;
  background: string;
  question: string;
  modelAnswer: string;
}

interface SkillsMatrixProps {
  skills: SkillRow[];
}

export default function SkillsMatrix({ skills }: SkillsMatrixProps) {
  return (
    <Card className="p-6 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen className="h-5 w-5 text-primary" />
        <h3 className="text-2xl font-semibold">Key Skills and Interview Prep Matrix</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full" data-testid="table-skills-matrix">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground w-[20%]">
                Skill/Competency
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground w-[30%]">
                Background on the Skill
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground w-[25%]">
                Potential Question
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground w-[25%]">
                Model Answer
              </th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill, index) => (
              <tr 
                key={index} 
                className={`border-b border-border last:border-0 ${index % 2 === 0 ? 'bg-muted/30' : ''}`}
                data-testid={`row-skill-${index}`}
              >
                <td className="px-4 py-3 text-sm font-medium">{skill.skill}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground leading-normal">{skill.background}</td>
                <td className="px-4 py-3 text-sm text-foreground leading-normal">{skill.question}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground leading-normal">{skill.modelAnswer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
