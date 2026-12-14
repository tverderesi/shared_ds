import { useId, type ComponentProps, type FormEventHandler, type ReactNode } from 'react';
import { Button } from './Button.js';
import { Tooltip } from './Tooltip.js';

type Option = { value: string; label: string; lang?: string };

function LabeledSelect({ label, options, value, onChange }: {
  label: string; options: readonly Option[]; value: string | undefined; onChange: (value: string) => void;
}) {
  return <label>{label} <select value={value} onChange={(event) => onChange(event.currentTarget.value)}>
    {options.map((option) => <option key={option.value} value={option.value} lang={option.lang}>{option.label}</option>)}
  </select></label>;
}

export function MgmtMasthead({ skipLabel, wordmark, language, appearance }: {
  skipLabel: string; wordmark: { label: string; href: string; logoSrc: string };
  language: ComponentProps<typeof LabeledSelect>; appearance: ComponentProps<typeof LabeledSelect>;
}) {
  return <>
    <a className="skip" href="#main">{skipLabel}</a>
    <header className="masthead">
      <a className="wordmark" href={wordmark.href}>
        <img src={wordmark.logoSrc} alt="" width="26" height="26" />{wordmark.label}
      </a>
      <div className="settings"><LabeledSelect {...language} /><LabeledSelect {...appearance} /></div>
    </header>
  </>;
}

export function MgmtWorkspaceBanner({ children }: { children: ReactNode }) {
  return <div className="workspace-banner"><div>{children}</div></div>;
}

export function MgmtDashboardPage({ title, description, children }: {
  title: string; description: string; children: ReactNode;
}) {
  return <main id="main" tabIndex={-1}>
    <MgmtWorkspaceBanner><h1>{title}</h1><p>{description}</p></MgmtWorkspaceBanner>
    {children}
  </main>;
}

export function MgmtProjectPage({ back, children }: { back: { href: string; label: string }; children: ReactNode }) {
  return <main id="main" tabIndex={-1}>
    <a className="back-link" href={back.href}>{back.label}</a>
    {children}
  </main>;
}

export function MgmtWorkspaceState({ state, message, retry }: {
  state: 'pending' | 'error' | 'not-found';
  message: string;
  retry?: { label: string; disabled?: boolean; onClick: () => void };
}) {
  if (state === 'pending') return <p role="status">{message}</p>;
  if (state === 'not-found') return <h1>{message}</h1>;
  return retry
    ? <div role="alert"><p>{message}</p><button type="button" disabled={retry.disabled} onClick={retry.onClick}>{retry.label}</button></div>
    : <p role="alert">{message}</p>;
}

export function MgmtCollection({ title, count, countLabel, empty, children }: {
  title: string; count: number; countLabel: string; empty: string; children: ReactNode;
}) {
  const heading = useId();
  return (
    <section className="collection" aria-labelledby={heading}>
      <header className="collection-header"><h2 id={heading}>{title}</h2><span className="count">{countLabel}</span></header>
      {count ? <ul className="collection-items">{children}</ul> : <p>{empty}</p>}
    </section>
  );
}

export function MgmtCollectionCard({ title, subtitle, action }: {
  title: string;
  subtitle?: string;
  action?: { href: string; label: string; accessibleLabel: string; tooltip: { title: string; body: string } };
}) {
  return <li>
    <h3>{title}</h3>
    {subtitle !== undefined && <p>{subtitle}</p>}
    {action && <Tooltip {...action.tooltip}>
      <a className="rose-action" href={action.href} aria-label={action.accessibleLabel}>{action.label}</a>
    </Tooltip>}
  </li>;
}

export function MgmtProjectOverview({ client, name, heading, description, progress }: {
  client: string; name: string; heading: string; description: string;
  progress: { description: string; accessibleLabel: string; percent: number };
}) {
  const headingId = useId();
  return <>
    <MgmtWorkspaceBanner><p>{client}</p><h1>{name}</h1></MgmtWorkspaceBanner>
    <section className="collection project-overview" aria-labelledby={headingId}>
      <div><h2 id={headingId}>{heading}</h2><p>{description}</p></div>
      <div>
        <p>{progress.description}</p>
        <progress aria-label={progress.accessibleLabel} value={progress.percent} max={100} />
      </div>
    </section>
  </>;
}

export function MgmtStatusBadge({ complete, children }: { complete: boolean; children: ReactNode }) {
  return <span className="status-badge" data-status={complete ? 'complete' : 'open'}>{children}</span>;
}

export function MgmtTaskList({ heading, tasks, pending, onTaskToggle, form, limitMessage, error, note }: {
  heading: string;
  tasks: readonly { id: string; title: string; done: boolean; statusLabel: string }[];
  pending: boolean;
  onTaskToggle: (id: string, done: boolean) => void;
  form: {
    value: string; inputLabel: string; submitLabel: string; maxLength: number; disabled: boolean;
    onChange: (value: string) => void; onSubmit: FormEventHandler<HTMLFormElement>;
  };
  limitMessage?: string; error?: string; note: string;
}) {
  const headingId = useId();
  return <section className="collection" aria-labelledby={headingId}>
    <h2 id={headingId}>{heading}</h2>
    <ul className="task-list">
      {tasks.map((task) => <li key={task.id}>
        <label><input type="checkbox" checked={task.done} disabled={pending}
          onChange={(event) => onTaskToggle(task.id, event.currentTarget.checked)} />
          <span>{task.title}</span>
        </label>
        <MgmtStatusBadge complete={task.done}>{task.statusLabel}</MgmtStatusBadge>
      </li>)}
    </ul>
    <form className="task-form" onSubmit={form.onSubmit}>
      <label>{form.inputLabel}<input value={form.value} required maxLength={form.maxLength} onChange={(event) => form.onChange(event.currentTarget.value)} /></label>
      <Button type="submit" disabled={form.disabled}>{form.submitLabel}</Button>
    </form>
    {limitMessage && <p>{limitMessage}</p>}
    {error && <p role="alert">{error}</p>}
    <p className="local-note">{note}</p>
  </section>;
}
