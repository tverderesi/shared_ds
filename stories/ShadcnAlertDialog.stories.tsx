import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '../src/shadcn/alert-dialog.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Alert Dialog', id: 'components-alert-dialog', component: AlertDialog, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<AlertDialog><AlertDialogTrigger asChild><Button>Clear sample list</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Clear this sample?</AlertDialogTitle><AlertDialogDescription>This only changes the demo state.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Keep list</AlertDialogCancel><AlertDialogAction>Clear</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>) };
