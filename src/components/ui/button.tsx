import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' }>(
  ({ className, variant = 'primary', ...props }, ref) => (
    <button ref={ref} className={cn(variant === 'primary' ? 'btn-primary' : 'btn-outline', className)} {...props} />
  )
);
Button.displayName = 'Button';
export { Button };
