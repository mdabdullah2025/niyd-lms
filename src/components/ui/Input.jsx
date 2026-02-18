// src/components/ui/Input.jsx
// কাজ: সব form এ একই Input ব্যবহার হবে
// error prop দিলে লাল রঙে error দেখাবে

import { cn } from '../../lib/utils';

export default function Input({
  label,
  error,
  leftIcon,
  className,
  ...props
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 
                          text-gray-400">
            {leftIcon}
          </div>
        )}
        <input
          className={cn(
            'w-full h-10 rounded-lg border border-gray-200',
            'bg-white px-3 text-sm text-gray-900',
            'focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder:text-gray-400 transition-all',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            leftIcon && 'pl-10',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}