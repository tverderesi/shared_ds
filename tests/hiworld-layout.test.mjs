import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Card, Container, Grid, GridColumn, Image, Loader, Message } from '@tverderesi/tessellate/hiworld/layout';

test('keeps the HiWorld Semantic UI layout class contract and caller attributes', () => {
  const html = renderToStaticMarkup(
    h(Container, { className: 'app-container' },
      h(Grid, { columns: 2, stackable: true, centered: true, relaxed: true },
        h(Grid.Row, null,
          h(GridColumn, { width: 8, mobile: 16, tablet: 10, computer: 5 },
            h(Card, { fluid: true, centered: true, raised: true, 'data-app': 'hiworld' },
              h(Card.Content, { extra: true, textAlign: 'right' },
                h(Card.Header, null, 'Title'),
                h(Card.Meta, null, 'Meta'),
                h(Card.Description, null, 'Body')))))),
      h(Image, { avatar: true, rounded: true, size: 'mini', alt: 'Sample profile' }),
      h(Loader),
      h(Message, { positive: true, role: 'alert' }, h(Message.Header, null, 'Saved'))));
  assert.equal(html,
    '<div class="ui container app-container"><div class="ui two column stackable centered relaxed grid"><div class="row"><div class="eight wide five wide computer ten wide tablet sixteen wide mobile column"><div class="ui fluid centered raised card" data-app="hiworld"><div class="extra right aligned content"><div class="header">Title</div><div class="meta">Meta</div><div class="description">Body</div></div></div></div></div></div><img alt="Sample profile" class="ui mini avatar rounded image"/><div class="ui active loader" role="status"></div><div class="ui positive message" role="alert"><div class="header">Saved</div></div></div>');
  assert.equal(Grid.Column, GridColumn);
  assert.equal(renderToStaticMarkup(h(Image)), '<img alt="" class="ui image"/>');
  assert.match(renderToStaticMarkup(h(Message)), /role="status"/);
});
