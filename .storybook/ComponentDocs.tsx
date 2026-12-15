import { Canvas, Controls, Description, Primary, Source, Stories, Title, useOf } from '@storybook/addon-docs/blocks';
import { componentDocumentation, componentDisplayName, docsForStory } from '../docs/component-documentation.mjs';

type RecordDoc = {
  name: string;
  summary: string;
  importPath: string;
  cssPath?: string;
  props: { name: string; type: string; default: unknown }[];
  example: string;
  accessibility: string;
  guidance: { do: string[]; dont: string[] };
  patterns?: (RecordDoc & { title: string })[];
};

const records = Object.values(componentDocumentation) as RecordDoc[];
const anchor = (name: string) => 'api-' + name.replaceAll('/', '-');

function UsageDetails({ doc }: { doc: RecordDoc }) {
  return (
    <>
      <p>{doc.summary}</p>
      <p><code>{doc.importPath}</code></p>
      {doc.props.length > 0 && (
        <details>
          <summary>Key props</summary>
          <table>
            <thead><tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Default</th></tr></thead>
            <tbody>{doc.props.map((prop) => (
              <tr key={prop.name}>
                <th scope="row"><code>{prop.name}</code></th>
                <td><code>{prop.type}</code></td>
                <td>{prop.default == null ? 'Not set' : <code>{JSON.stringify(prop.default)}</code>}</td>
              </tr>
            ))}</tbody>
          </table>
        </details>
      )}
      <ul>
        {doc.guidance.do.map((note) => <li key={note}><strong>Do:</strong> {note}</li>)}
        {doc.guidance.dont.map((note) => <li key={note}><strong>Don’t:</strong> {note}</li>)}
      </ul>
      <p><strong>Accessibility:</strong> {doc.accessibility}</p>
      <details>
        <summary>Import and example</summary>
        {doc.cssPath && <p>Styles: <code>{doc.cssPath}</code></p>}
        <Source code={doc.example} language="tsx" />
      </details>
    </>
  );
}

function Usage({ doc }: { doc: RecordDoc }) {
  return (
    <section aria-labelledby={anchor(doc.name)}>
      <h2 id={anchor(doc.name)}>{componentDisplayName(doc.name)}</h2>
      <UsageDetails doc={doc} />
      {doc.patterns?.map((pattern) => (
        <details key={pattern.name}>
          <summary>{pattern.title}</summary>
          <UsageDetails doc={pattern} />
        </details>
      ))}
    </section>
  );
}

export function ComponentDocsPage() {
  const meta = useOf('meta', ['meta']);
  const docs = meta.type === 'meta' ? docsForStory(meta.preparedMeta.title) as RecordDoc[] : [];
  const doc = docs[0];
  return (
    <>
      <Title />
      <Description />
      {doc ? <Canvas source={{ code: doc.example, type: 'code', language: 'tsx' }} /> : <Primary />}
      <Controls />
      {docs.map((doc) => <Usage key={doc.name} doc={doc} />)}
      <Stories />
    </>
  );
}

export function AllComponentDocs() {
  const sorted = [...records].sort((a, b) =>
    componentDisplayName(a.name).localeCompare(componentDisplayName(b.name), 'en'),
  );
  return (
    <>
      <nav aria-label="Component reference">
        <p>{sorted.map((doc, index) => (
          <span key={doc.name}>
            {index > 0 ? ' · ' : ''}
            <a href={'#' + anchor(doc.name)}>{componentDisplayName(doc.name)}</a>
          </span>
        ))}</p>
      </nav>
      {sorted.map((doc) => <Usage key={doc.name} doc={doc} />)}
    </>
  );
}
