import type { Meta, StoryObj } from '@storybook/react-vite';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '../src/shadcn/carousel.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Carousel', id: 'components-carousel', component: Carousel, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Carousel>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Carousel className="mx-auto w-60" aria-label="Sample covers"><CarouselContent>{["Gallery", "Archive", "Workshop"].map((title) => <CarouselItem key={title}><div className="rounded-md border p-6">{title}</div></CarouselItem>)}</CarouselContent><CarouselPrevious className="left-2" /><CarouselNext className="right-2" /></Carousel>) };
