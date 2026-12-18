import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Calendar } from '@tverderesi/tessellate/calendar';
import { componentDocumentation } from '../docs/component-documentation.mjs';
import { calendarExample } from '../docs/calendar-example.mjs';

test('Calendar exposes the DayPicker grid and a voice-operable date label', () => {
  const selected = new Date(2026, 11, 15);
  const html = renderToStaticMarkup(h(Calendar, {
    mode: 'single', selected, today: selected, defaultMonth: selected, disabled: new Date(2026, 11, 19),
  }));
  assert.match(html, /class="[^"]*ds-calendar[^"]*react-day-picker/);
  assert.match(html, /role="grid"/);
  assert.match(html, /aria-label="15, Today, Tuesday, December 15th, 2026, selected"/);
  assert.match(html, /<button[^>]+disabled[^>]+aria-label="19, Saturday, December 19th, 2026"/);
  assert.equal(componentDocumentation['shadcn/calendar'].example, calendarExample);
});
