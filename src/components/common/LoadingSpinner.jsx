// src/components/common/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = ({ 
  size = 'md', 
  color = 'indigo', 
  text = 'Loading...', 
  showText = true,
  fullScreen = false 
}) => {
  // Size variants
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  // Color variants
  const colorClasses = {
    indigo: 'border-indigo-600',
    purple: 'border-purple-600',
    blue: 'border-blue-600',
    green: 'border-green-600',
    red: 'border-red-600',
    gray: 'border-gray-600'
  };

  // Text size based on spinner size
  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  const spinnerClasses = `
    ${sizeClasses[size]} 
    border-4 
    border-gray-200 
    ${colorClasses[color]} 
    border-t-transparent 
    rounded-full 
    animate-spin
  `;

  const containerClasses = fullScreen 
    ? 'fixed inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-50'
    : 'flex flex-col items-center justify-center p-4';

  return (
    <div className={containerClasses}>
      {/* Main Spinner */}
      <div className={spinnerClasses}></div>
      
      {/* Loading Text */}
      {showText && (
        <p className={`mt-3 font-medium text-gray-600 ${textSizeClasses[size]} animate-pulse`}>
          {text}
        </p>
      )}
      
      {/* Optional dots animation */}
      {showText && (
        <div className="flex space-x-1 mt-2">
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      )}
    </div>
  );
};

// Alternative spinner variants for different use cases
export const ButtonSpinner = ({ size = 'sm', color = 'white' }) => (
  <div className={`${sizeClasses[size]} border-2 border-gray-300 border-t-${color} rounded-full animate-spin`}></div>
);

export const InlineSpinner = ({ size = 'sm', color = 'indigo' }) => (
  <div className={`inline-block ${sizeClasses[size]} border-2 border-gray-200 ${colorClasses[color]} border-t-transparent rounded-full animate-spin`}></div>
);

export const PulseLoader = ({ count = 3, size = 'md', color = 'indigo' }) => {
  const dotSize = size === 'sm' ? 'w-2 h-2' : size === 'lg' ? 'w-4 h-4' : 'w-3 h-3';
  const bgColor = `bg-${color}-600`;
  
  return (
    <div className="flex space-x-1 justify-center items-center">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className={`${dotSize} ${bgColor} rounded-full animate-pulse`}
          style={{ animationDelay: `${i * 0.2}s` }}
        ></div>
      ))}
    </div>
  );
};

// Size classes for internal use
const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16'
};

export default LoadingSpinner;