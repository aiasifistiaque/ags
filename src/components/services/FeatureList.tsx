import { CheckCircle2 } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface FeatureListProps {
  features: Feature[];
}

export function FeatureList({ features }: FeatureListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {features.map(feature => (
        <div key={feature.title} className="bg-white rounded-xl p-6 border border-border">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>
          <h4 className="font-heading font-bold text-gray-900 mb-2">{feature.title}</h4>
          <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
