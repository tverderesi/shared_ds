import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';
import {
  Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator,
} from '../src/shadcn/breadcrumb.js';
import { ShadcnPreview } from './ShadcnPreview';
import './breadcrumb-preview.css';

type Args = { currentPage: string; separator: 'chevron' | 'slash'; onNavigate: (href: string) => void };

const ancestors = [['Home', '#home'], ['Components', '#components']] as const;

function Trail({ currentPage, separator, onNavigate }: Args) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {ancestors.map(([label, href]) => (
          <Fragment key={href}>
            <BreadcrumbItem>
              <BreadcrumbLink href={href} onClick={(event) => {
                event.preventDefault(); // Keep the interactive example in the Storybook frame.
                onNavigate(href);
              }}>{label}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>{separator === 'slash' ? '/' : undefined}</BreadcrumbSeparator>
          </Fragment>
        ))}
        <BreadcrumbItem><BreadcrumbPage>{currentPage}</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

const meta = {
  title: 'Components/Breadcrumb',
  id: 'components-breadcrumb',
  component: Trail,
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  tags: ['autodocs'],
  args: { currentPage: 'Breadcrumb', separator: 'chevron', onNavigate: fn().mockName('onNavigate') },
  argTypes: {
    currentPage: { control: 'text' },
    separator: { control: 'radio', options: ['chevron', 'slash'] },
    onNavigate: { control: false },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

async function verifyTrail({ args, canvas }: Parameters<NonNullable<Story['play']>>[0]) {
  const link = canvas.getByRole('link', { name: 'Home' });
  const parent = canvas.getByRole('link', { name: 'Components' });
  const current = canvas.getByRole('link', { current: 'page' });
  await expect(current).toHaveTextContent(args.currentPage);
  await expect(current).toHaveAttribute('aria-disabled', 'true');
  await expect(current).not.toHaveAttribute('href');
  link.focus();
  await expect(link).toHaveFocus();
  await userEvent.tab();
  await expect(parent).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  await expect(args.onNavigate).toHaveBeenLastCalledWith('#components');
  await userEvent.tab();
  await expect(current).not.toHaveFocus();
}
export const Default: Story = { play: verifyTrail };
export const CustomSeparator: Story = { args: { separator: 'slash' }, play: verifyTrail };
