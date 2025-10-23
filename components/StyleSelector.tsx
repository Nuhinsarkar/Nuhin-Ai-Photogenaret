
import React from 'react';
import type { Style } from '../types';
import { CorporateIcon } from './icons/CorporateIcon';
import { TechIcon } from './icons/TechIcon';
import { OutdoorIcon } from './icons/OutdoorIcon';
import { StudioIcon } from './icons/StudioIcon';
import { CasualIcon } from './icons/CasualIcon';
import { ArtisticIcon } from './icons/ArtisticIcon';

const styles: Style[] = [
  {
    id: 'corporate',
    name: 'Corporate',
    prompt: 'A professional corporate headshot with a solid, neutral grey backdrop. The lighting is soft and even.',
    icon: CorporateIcon,
  },
  {
    id: 'tech',
    name: 'Modern Tech',
    prompt: 'A modern headshot set in a bright, contemporary tech office environment with a slightly blurred background.',
    icon: TechIcon,
  },
  {
    id: 'outdoor',
    name: 'Natural Light',
    prompt: 'An outdoor headshot with natural lighting and a soft, blurred background of greenery.',
    icon: OutdoorIcon,
  },
  {
    id: 'studio',
    name: 'Studio Portrait',
    prompt: 'A classic professional studio portrait with controlled, dramatic lighting (like Rembrandt lighting) against a dark, textured backdrop.',
    icon: StudioIcon,
  },
  {
    id: 'casual',
    name: 'Casual Outdoor',
    prompt: 'A relaxed, casual headshot taken outdoors in a vibrant urban setting, like a city street with bokeh in the background, during the golden hour.',
    icon: CasualIcon,
  },
  {
    id: 'artistic',
    name: 'Creative Artistic',
    prompt: 'A creative, artistic headshot with a unique, abstract, or colorful background. The lighting should be unconventional, perhaps with colored gels or strong shadows.',
    icon: ArtisticIcon,
  },
];

interface StyleSelectorProps {
  selectedStyle: Style | null;
  onStyleSelect: (style: Style) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onStyleSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {styles.map((style) => (
        <button
          key={style.id}
          onClick={() => onStyleSelect(style)}
          className={`p-4 border-2 rounded-lg flex flex-col items-center justify-center space-y-2 transition-all duration-200 ${
            selectedStyle?.id === style.id
              ? 'border-cyan-500 bg-cyan-900/50 scale-105'
              : 'border-gray-600 bg-gray-800 hover:border-cyan-600 hover:bg-gray-700'
          }`}
        >
          <style.icon className="w-8 h-8 text-cyan-400" />
          <span className="font-semibold text-sm text-center">{style.name}</span>
        </button>
      ))}
    </div>
  );
};
