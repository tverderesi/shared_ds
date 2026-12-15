import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../src/shadcn/input-otp.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Input Otp', id: 'components-input-otp', component: InputOTP, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof InputOTP>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<InputOTP aria-label="Verification code" maxLength={6}><InputOTPGroup>{Array.from({length: 6}, (_, index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup></InputOTP>) };
