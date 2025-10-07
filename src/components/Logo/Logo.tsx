import React from 'react';
import { Zap } from 'lucide-react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({
  className = '',
  showTagline = true,
  size = 'md'
}) => {
  const sizes = {
    sm: {
      icon: 'h-6 w-6',
      text: 'text-xl',
      tagline: 'text-[9px]',
      container: 'space-x-2'
    },
    md: {
      icon: 'h-7 w-7',
      text: 'text-2xl',
      tagline: 'text-[10px]',
      container: 'space-x-2.5'
    },
    lg: {
      icon: 'h-9 w-9',
      text: 'text-3xl',
      tagline: 'text-xs',
      container: 'space-x-3'
    }
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex items-center ${currentSize.container} ${className}`}>
      <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl p-1.5 shadow-md shadow-emerald-500/30">
        <Zap className={`${currentSize.icon} text-white`} />
      </div>
      <div className="flex flex-col">
        <span className={`${currentSize.text} font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent`}>
          Ziely
        </span>
        {showTagline && (
          <span className={`${currentSize.tagline} text-gray-500 font-medium tracking-wide -mt-1`}>
            by CooWeb
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;
