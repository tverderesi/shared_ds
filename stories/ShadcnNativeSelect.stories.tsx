import type { Meta, StoryObj } from '@storybook/react-vite';
import { NativeSelect, NativeSelectOption } from '../src/shadcn/native-select.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Native Select', id: 'components-native-select', component: NativeSelect, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof NativeSelect>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<div><label htmlFor="sort-native">Sort by</label><NativeSelect id="sort-native" defaultValue="title"><NativeSelectOption value="title">Title</NativeSelectOption><NativeSelectOption value="date">Date added</NativeSelectOption></NativeSelect></div>) };
