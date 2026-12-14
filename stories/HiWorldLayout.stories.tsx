import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Container, Grid, Message } from '../src/hiworld/layout';

const meta = {
  title: 'App compatibility/HiWorld layout',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Semantic UI layout markup used by HiWorld. HiWorld supplies its existing Semantic UI and app stylesheets. This story shows the unstyled markup contract; the global style recipes do not restyle this compatibility layer.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CardAndFeedback: Story = {
  render: () => (
    <Container>
      <Grid columns={1} stackable>
        <Grid.Row>
          <Grid.Column>
            <Card fluid>
              <Card.Content>
                <Card.Header>Sample post</Card.Header>
                <Card.Meta>Example author</Card.Meta>
                <Card.Description>Layout only. Product data and actions are supplied by the app.</Card.Description>
              </Card.Content>
            </Card>
            <Message positive><Message.Header>Example feedback</Message.Header></Message>
          </Grid.Column>
        </Grid.Row>
      </Grid>
    </Container>
  ),
};
