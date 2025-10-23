
import type React from 'react';

export interface Style {
  id: string;
  name: string;
  prompt: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}
