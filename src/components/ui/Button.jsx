import React from 'react'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary/90 border border-primary',
  secondary: 'bg-dark-border text-dark-text hover:bg-dark-border/80 border border-dark-border',
  outline: 'bg-transparent text-dark-text hover:bg-dark-border border border-dark-border',
  destructive: 'bg-red-600 text-white hover:bg-red-700 border border-red-600'
}

const sizes = {
  xs: 'px-2 py-1 text-xs',
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base'
}

export default function Button({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  disabled,
  ...props 
}) {
  return (
    <button
      className={`
        ${variants[variant]}
        ${sizes[size]}
        rounded-md font-medium transition-all duration-150 
        flex items-center justify-center
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}