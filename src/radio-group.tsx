import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';

import { cn } from './lib/utils';

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      className={cn('flex flex-col gap-3', className)}
      data-slot="radio-group"
      {...props}
    />
  );
}

function Radio({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      className={cn(
        'relative inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-input-border bg-background  shadow-xs outline-none transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-full not-disabled:not-data-checked:not-aria-invalid:before:shadow-depth focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-disabled aria-invalid:border-destructive-foreground/36 focus-visible:aria-invalid:border-destructive-foreground/64 focus-visible:aria-invalid:ring-destructive-foreground/48 dark:aria-invalid:ring-destructive-foreground/24 dark:not-disabled:not-data-checked:not-aria-invalid:before:shadow-depth [:disabled,[data-checked],[aria-invalid]]:shadow-none',
        className,
      )}
      data-slot="radio"
      {...props}
    >
      <RadioPrimitive.Indicator
        className="-inset-px absolute flex size-4 items-center justify-center rounded-full before:size-1.5 before:rounded-full before:bg-primary-foreground data-unchecked:hidden data-checked:bg-[oklch(from_var(--accent)_l_0.08_h)]"
        data-slot="radio-indicator"
      />
    </RadioPrimitive.Root>
  );
}

export { Radio, Radio as RadioGroupItem, RadioGroup };
