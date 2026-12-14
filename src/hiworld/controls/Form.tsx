import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { classes } from "../layout/classes.js";

export function FormRoot({ className, ...props }: ComponentPropsWithoutRef<"form">) {
  return <form className={classes("ui form", className)} {...props} />;
}

export function Field({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={classes("field", className)} {...props} />;
}

export function InputField({ label, error, id, renderInput }: {
  label: string;
  error?: boolean;
  id?: string;
  renderInput: (props: { id: string; "aria-invalid": true | undefined }) => ReactNode;
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <Field className={error ? "error" : undefined}>
      <label htmlFor={inputId}>{label}</label>
      <div className="ui input">
        {renderInput({ id: inputId, "aria-invalid": error || undefined })}
      </div>
    </Field>
  );
}

export function TextAreaField({ className, error, renderTextArea }: {
  className?: string;
  error?: boolean;
  renderTextArea: (props: { rows: 3; "aria-invalid": true | undefined }) => ReactNode;
}) {
  return (
    <Field className={classes(!!error && "error", className)}>
      {renderTextArea({ rows: 3, "aria-invalid": error || undefined })}
    </Field>
  );
}
