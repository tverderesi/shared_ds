import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type CSSProperties } from 'react';
import {
  MgmtCollection, MgmtCollectionCard, MgmtDashboardPage, MgmtMasthead,
  MgmtProjectOverview, MgmtProjectPage, MgmtTaskList, MgmtWorkspaceState,
} from '../src/mgmt';
import '../styles/mgmt.css';

const previewStyle = {
  '--background': 'Canvas', '--foreground': 'CanvasText',
  '--card': 'Canvas', '--card-foreground': 'CanvasText',
  '--muted-foreground': 'CanvasText', '--border': 'ButtonBorder',
  '--input': 'ButtonBorder', '--radius': '.5rem',
  '--action': 'ButtonFace', '--action-hover': 'ButtonFace', '--on-action': 'ButtonText',
  '--status-complete': 'CanvasText', '--status-surface': 'Canvas',
} as CSSProperties;

const meta = {
  title: 'App views/Mgmt',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="mgmt-ui" style={previewStyle}><Story /></div>],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function DashboardExample() {
  const [language, setLanguage] = useState('en');
  const [appearance, setAppearance] = useState('system');
  return <>
    <MgmtMasthead skipLabel="Skip to content" wordmark={{ label: 'Sample workspace', href: '#main', logoSrc: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 26 26%22%3E%3Ccircle cx=%2213%22 cy=%2213%22 r=%2212%22 fill=%22%23555%22/%3E%3C/svg%3E' }}
      language={{ label: 'Language', value: language, onChange: setLanguage, options: [{ value: 'en', label: 'English' }, { value: 'es', label: 'Español' }] }}
      appearance={{ label: 'Appearance', value: appearance, onChange: setAppearance, options: [{ value: 'system', label: 'System' }, { value: 'dark', label: 'Dark' }] }} />
    <MgmtDashboardPage title="Dashboard" description="An example using fictional projects.">
      <MgmtCollection title="Projects" count={1} countLabel="1" empty="No projects">
        <MgmtCollectionCard title="Sample project" subtitle="Sample client"
          action={{ href: '#main', label: 'Open', accessibleLabel: 'Open sample project', tooltip: { title: 'Project details', body: 'Overview and checklist.' } }} />
      </MgmtCollection>
      <MgmtCollection title="Other projects" count={0} countLabel="0" empty="No other projects" />
    </MgmtDashboardPage>
  </>;
}

function WorkspaceExample() {
  const [checked, setChecked] = useState(false);
  const [value, setValue] = useState('');
  return <MgmtProjectPage back={{ href: '#main', label: 'Back to dashboard' }}>
    <MgmtProjectOverview heading="Overview" name="Sample project" client="Sample client" description="An example of project progress."
      progress={{ description: checked ? '1 of 1 complete' : '0 of 1 complete', accessibleLabel: 'Task progress', percent: checked ? 100 : 0 }} />
    <MgmtTaskList heading="Tasks" tasks={[{ id: 'example', title: 'Review the homepage', done: checked, statusLabel: checked ? 'Done' : 'Open' }]}
      pending={false} onTaskToggle={(_id, done) => setChecked(done)}
      form={{ value, onChange: setValue, inputLabel: 'Task title', submitLabel: 'Add task', maxLength: 120, disabled: !value.trim(), onSubmit: (event) => { event.preventDefault(); setValue(''); } }}
      note="This story shows the controls. The app owns persistence." />
  </MgmtProjectPage>;
}

export const Dashboard: Story = { render: () => <DashboardExample /> };
export const ProjectWorkspace: Story = { render: () => <WorkspaceExample /> };
export const Loading: Story = { render: () => <MgmtWorkspaceState state="pending" message="Loading the project…" /> };
export const MissingProject: Story = { render: () => <MgmtWorkspaceState state="not-found" message="Project not found" /> };
