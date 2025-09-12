import React from 'react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, className = '', ...props }) => {
  return (
    <button
      className={`bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;