export const typographyContent = {
  title: 'Field notes',
  intro: 'Record what changed and which checks ran.',
  section: 'Before you publish',
  items: ['Read the diff.', 'Keep a rollback path.'],
  quote: 'A passing check only covers what it exercised.',
  code: 'npm test',
  link: 'Back to the notes',
};

const c = typographyContent;
export const typographyExample = `import "@tverderesi/tessellate/styles/typography.css";
import { Typography } from "@tverderesi/tessellate/typography";

<Typography aria-labelledby="notes">
  <h1 id="notes">${c.title}</h1>
  <p>${c.intro}</p>
  <h2>${c.section}</h2>
  <ul>
    <li>${c.items[0]}</li>
    <li>${c.items[1]}</li>
  </ul>
  <blockquote><p>${c.quote}</p></blockquote>
  <p><code>${c.code}</code></p>
  <p><a href="#notes">${c.link}</a></p>
</Typography>`;
