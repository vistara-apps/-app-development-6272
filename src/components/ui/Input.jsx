import React from 'react'

export default function Input({ 
  type = 'text', 
  className = '', 
  ...props 
}) {
  return (
    <input
      type={type}
      className={`
        w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 
        text-dark-text placeholder-dark-text-secondary
        focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    />
  )
}