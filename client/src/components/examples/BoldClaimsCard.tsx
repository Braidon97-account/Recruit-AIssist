import BoldClaimsCard from '../BoldClaimsCard';

const mockClaims = [
  "Claim: 'Delivered 300% ROI on all projects.' Needs verification on metric calculation methodology and baseline comparisons.",
  "Claim: 'Single-handedly transformed the entire business analysis function.' Requires clarification on team involvement and specific changes implemented.",
  "Claim: 'Reduced processing time by 95% through process optimization.' Ask for specific metrics, timeframes, and validation of the improvement measurement."
];

export default function BoldClaimsCardExample() {
  return <BoldClaimsCard claims={mockClaims} />;
}
