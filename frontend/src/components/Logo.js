import React from 'react';

const Logo = ({ size = 'medium', showText = true, className = '', color = '#667eea' }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'w-8 h-8';
      case 'medium':
        return 'w-10 h-10';
      case 'large':
        return 'w-16 h-16';
      case '50x50':
        return '';
      default:
        return 'w-10 h-10';
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'small':
        return 'fs-6';
      case 'medium':
        return 'fs-5';
      case 'large':
        return 'fs-3';
      default:
        return 'fs-5';
    }
  };

  return (
    <div className={`d-flex align-items-center ${className}`}>
      {/* Logo SVG */}
      <div className={`${getSizeClasses()} me-2`} style={size === '50x50' ? { width: '50px', height: '50px' } : {}}>
        <svg viewBox="0 0 100 100" className="w-100 h-100">
          {/* Outer circle with glowing effect */}
          <circle 
            cx="50" 
            cy="50" 
            r="45" 
            fill="none" 
            stroke={color} 
            strokeWidth="3"
            className="shadow-lg"
            style={{
              filter: `drop-shadow(0 0 8px ${color})`,
            }}
          />
          
          {/* Shield shape */}
          <path 
            d="M50 15 L65 25 L65 45 C65 60 50 75 50 75 C50 75 35 60 35 45 L35 25 Z" 
            fill="none" 
            stroke={color} 
            strokeWidth="2.5"
            style={{
              filter: `drop-shadow(0 0 6px ${color})`,
            }}
          />
          
          {/* House inside shield */}
          <path 
            d="M42 35 L58 35 L58 55 L42 55 Z" 
            fill="none" 
            stroke={color} 
            strokeWidth="2"
            style={{
              filter: `drop-shadow(0 0 4px ${color})`,
            }}
          />
          
          {/* Roof */}
          <path 
            d="M40 35 L50 28 L60 35" 
            fill="none" 
            stroke={color} 
            strokeWidth="2"
            style={{
              filter: `drop-shadow(0 0 4px ${color})`,
            }}
          />
          
          {/* Windows */}
          <rect 
            x="44" 
            y="38" 
            width="3" 
            height="3" 
            fill="none" 
            stroke={color} 
            strokeWidth="1.5"
          />
          <rect 
            x="53" 
            y="38" 
            width="3" 
            height="3" 
            fill="none" 
            stroke={color} 
            strokeWidth="1.5"
          />
        </svg>
      </div>
      
             {/* Hostel Name */}
       {showText && (
         <span className={`fw-bold ${getTextSize()}`} style={{ color: color }}>
           CAMPUSHEAVEN
         </span>
       )}
    </div>
  );
};

export default Logo;
