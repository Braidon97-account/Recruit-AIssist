import CVQualityCard from '../CVQualityCard';

export default function CVQualityCardExample() {
  return (
    <CVQualityCard 
      spellingMistakes={false}
      employmentGaps={true}
      employmentGapDetails="6 months in 2021"
      aiLikelihood="low"
      requiresSponsorship={false}
    />
  );
}
