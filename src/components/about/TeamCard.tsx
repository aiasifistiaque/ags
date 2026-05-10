interface TeamCardProps {
  name: string;
  title: string;
  specializations: string[];
  initials: string;
  color?: string;
}

export function TeamCard({ name, title, specializations, initials, color = '#0A5C36' }: TeamCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-border p-6 text-center hover:shadow-md transition-all">
      {/* Avatar */}
      <div
        className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-heading font-bold text-2xl"
        style={{ backgroundColor: color }}
      >
        {initials}
      </div>
      <h3 className="font-heading font-bold text-gray-900 text-lg mb-1">{name}</h3>
      <p className="text-primary text-sm font-medium mb-3">{title}</p>
      <div className="flex flex-wrap justify-center gap-1.5">
        {specializations.map(spec => (
          <span key={spec} className="text-xs bg-bg border border-border rounded-full px-2.5 py-1 text-gray-600">
            {spec}
          </span>
        ))}
      </div>
    </div>
  );
}
