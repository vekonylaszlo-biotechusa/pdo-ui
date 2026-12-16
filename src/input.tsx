import { Input as InputPrimitive } from '@base-ui/react/input';
import type * as React from 'react';

import { cn } from './lib/utils';

type InputProps = Omit<
  InputPrimitive.Props & React.RefAttributes<HTMLInputElement>,
  'size'
> & {
  size?: 'sm' | 'default' | 'lg' | 'touch' | number;
  unstyled?: boolean;
};

function Input({
  className,
  size = 'default',
  unstyled = false,
  ...props
}: InputProps) {
  return (
    <span
      className={
        cn(
          !unstyled &&
            'relative inline-flex w-full rounded-lg border border-input-border bg-input text-base/5 shadow-xs ring-ring/24 transition-[border-color,box-shadow] duration-150 ease-out not-has-disabled:not-has-focus-visible:not-has-aria-invalid:hover:border-input-border-hover before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-input-shadow has-focus-visible:has-aria-invalid:border-destructive-foreground/64 has-focus-visible:has-aria-invalid:ring-destructive-foreground/16 has-aria-invalid:border-destructive-foreground/36 has-focus-visible:border-ring has-disabled:opacity-disabled has-[:disabled,:focus-visible,[aria-invalid]]:shadow-none has-focus-visible:ring-[3px] sm:text-sm dark:has-aria-invalid:ring-destructive-foreground/24 dark:not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-input-shadow',
          className,
        ) || undefined
      }
      data-size={size}
      data-slot="input-control"
    >
      <InputPrimitive
        className={cn(
          'w-full min-w-0 rounded-[inherit] px-[calc(--spacing(3)-1px)] py-[calc(--spacing(2)-1px)] outline-none placeholder:text-muted-foreground/80',
          size === 'sm' &&
            'px-[calc(--spacing(2.5)-1px)] py-[calc(--spacing(1)-1px)]',
          size === 'lg' && 'py-[calc(--spacing(3)-1px)]',
          size === 'touch' &&
            'py-[calc(--spacing(4)-1px)] px-[calc(--spacing(4)-1px)]',
          props.type === 'search' &&
            '[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none',
          props.type === 'file' &&
            'text-muted-foreground file:me-3 file:bg-transparent file:font-medium file:text-foreground file:text-sm',
        )}
        data-slot="input"
        size={typeof size === 'number' ? size : undefined}
        {...props}
      />
    </span>
  );
}

export { Input, type InputProps };
