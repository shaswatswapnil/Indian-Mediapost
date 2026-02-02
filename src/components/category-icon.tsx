import { Briefcase, Cpu, Globe, Landmark, Trophy } from 'lucide-react';

type CategoryIconProps = {
  category: string;
  className?: string;
};

export function CategoryIcon({ category, className }: CategoryIconProps) {
  const props = { className };
  switch (category) {
    case 'World':
      return <Globe {...props} />;
    case 'Business':
      return <Briefcase {...props} />;
    case 'Technology':
      return <Cpu {...props} />;
    case 'Sports':
      return <Trophy {...props} />;
    case 'Politics':
      return <Landmark {...props} />;
    default:
      return null;
  }
}
