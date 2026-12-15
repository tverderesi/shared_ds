import { useState } from 'react';
import { PaneResizeHandle } from '../src/PaneResizeHandle.js';

function AdjustablePane() {
  const [width, setWidth] = useState(200);
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <section id="story-sidebar" style={{ width, border: '1px solid', padding: 8 }}>Sidebar</section>
      <PaneResizeHandle
        aria-label="Resize sidebar" aria-controls="story-sidebar"
        value={width} min={150} max={375} onValueChange={setWidth}
        style={{ width: 8, cursor: 'col-resize', touchAction: 'none', background: 'GrayText' }}
      />
      <section style={{ flex: 1, padding: 8 }}>Main workspace</section>
    </div>
  );
}

export const HorizontalResize = { render: () => <AdjustablePane /> };
