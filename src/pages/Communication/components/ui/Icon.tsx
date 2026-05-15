import React from 'react';

interface IconProps {
  name: string; // the filename of your SVG
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className = "", size = 20 }) => (
  <img 
    src={`/assets/icons/${name}.svg`} 
    alt={name} 
    style={{ width: size, height: size }}
    className={className} 
  />
);