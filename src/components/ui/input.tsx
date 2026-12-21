import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn('w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-radio-red focus:border-transparent outline-none transition', className)} {...props} />
  )
);
Input.displayName = 'Input';
export { Input };
