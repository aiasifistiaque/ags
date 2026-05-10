interface ServiceStep {
  number: number;
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps: ServiceStep[];
}

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {steps.map((step, i) => (
        <div key={step.number} className="relative">
          {/* Connector line */}
          {i < steps.length - 1 && (
            <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-primary/20 z-0" style={{ width: 'calc(100% - 2rem)' }} />
          )}
          <div className="relative bg-white rounded-2xl p-6 border border-border text-center">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <span className="font-heading font-bold text-2xl text-white">{step.number}</span>
            </div>
            <h4 className="font-heading font-bold text-gray-900 mb-2">{step.title}</h4>
            <p className="text-sm text-muted leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
