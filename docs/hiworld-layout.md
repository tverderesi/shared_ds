# HiWorld compatibility layout

The independent `@tverderesi/tessellate/hiworld/layout` subpath exports Container,
Grid (including Row and Column), Card (including Content, Header, Meta and
Description), Image, Loader, and Message (including Header). It preserves the
Semantic UI class and DOM contract while HiWorld continues to own its stylesheets.
This is not a new global layout recipe or a dependency on Semantic UI React.

```tsx
import { Card, Container } from '@tverderesi/tessellate/hiworld/layout';

<Container>
  <Card fluid><Card.Content>App-supplied content</Card.Content></Card>
</Container>
```

Components render native HTML. Labels, routes, GraphQL, feature state, and
authorization decisions remain app-owned. Non-HiWorld apps should use neutral
Shared UI primitives rather than inherit these Semantic UI compatibility classes.
