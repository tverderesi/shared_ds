import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';

export type FieldControlProps = {
  id: string;
  'aria-invalid': true | undefined;
  'aria-describedby': string | undefined;
};

export type FieldProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  /** Omit only when the rendered control already has an accessible name. */
  label?: ReactNode;
  labelClassName?: string;
  controlId?: string;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  descriptionClassName?: string;
  errorClassName?: string;
  describedBy?: string;
  renderControl: (props: FieldControlProps) => ReactNode;
};

/** A single-control field. The consumer owns its control and all visual styling. */
export function Field({
  label, labelClassName, controlId, description, error, invalid, descriptionClassName,
  errorClassName, describedBy, renderControl, ...rootProps
}: FieldProps) {
  const uid = useId();
  const id = controlId ?? uid;
  const hasDescription = description != null && typeof description !== 'boolean' && description !== '';
  const hasError = error != null && typeof error !== 'boolean' && error !== '';
  const descriptionId = hasDescription ? `${uid}-description` : undefined;
  const errorId = hasError ? `${uid}-error` : undefined;
  const ids = [describedBy, descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div {...rootProps}>
      {label != null && <label htmlFor={id} className={labelClassName}>{label}</label>}
      {renderControl({ id, 'aria-invalid': invalid || hasError || undefined, 'aria-describedby': ids })}
      {hasDescription && <div id={descriptionId} className={descriptionClassName}>{description}</div>}
      {hasError && <div id={errorId} className={errorClassName}>{error}</div>}
    </div>
  );
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Field as FieldLayout,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from './shadcn/field.js';
