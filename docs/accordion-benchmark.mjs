// Adapted from shadcn/ui, MIT, at c666d3cf934de461faf5ebfb24717cf06ab3bbd5:
// apps/v4/examples/radix/accordion-demo.tsx (see styles/shadcn-upstream-LICENSE.md).
export const accordionBenchmark = {
  openInitially: 'shipping',
  items: [
    {
      id: 'shipping',
      title: 'What are your shipping options?',
      description: 'We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.',
    },
    {
      id: 'returns',
      title: 'What is your return policy?',
      description: 'Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.',
    },
    {
      id: 'support',
      title: 'How can I contact customer support?',
      description: 'Reach us via email, live chat, or phone. We respond within 24 hours during business days.',
    },
  ],
};

export const accordionBenchmarkExample = [
  'import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@tverderesi/tessellate/shadcn/accordion";',
  '',
  '<Accordion type="single" collapsible defaultValue="' + accordionBenchmark.openInitially + '" className="max-w-lg">',
  ...accordionBenchmark.items.flatMap(({ id, title, description }) => [
    '  <AccordionItem value="' + id + '">',
    '    <AccordionTrigger>' + title + '</AccordionTrigger>',
    '    <AccordionContent>' + description + '</AccordionContent>',
    '  </AccordionItem>',
  ]),
  '</Accordion>',
].join('\n');
