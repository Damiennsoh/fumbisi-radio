import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn('w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-radio-red focus:border-transparent outline-none transition resize-none', className)} {...props} />
  )
);
Textarea.displayName = 'Textarea';
export { Textarea };
