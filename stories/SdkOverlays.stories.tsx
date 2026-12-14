import { useState } from 'react';
import { PopupSelect } from '../src/PopupSelect.js';
import { Tooltip } from '../src/SdkTooltip.js';

export default { title: 'Components/SDK overlays' };

const options = [{ value: 'recent', label: 'Most recent' }, { value: 'title', label: 'By title' }];

function AppStyledOverlays() {
  const [value, setValue] = useState('recent');
  return (
    <>
      <style>{`
        .demo-popup, .demo-tooltip { background: Canvas; color: CanvasText; border: 1px solid; padding: 0.5rem; }
        .demo-option { padding: 0.25rem; }
        .demo-option[data-highlighted] { background: Highlight; color: HighlightText; }
      `}</style>
      <PopupSelect label="Sort by" value={value} options={options} onValueChange={setValue}
        classes={{ content: 'demo-popup', option: 'demo-option' }} />
      <Tooltip text="Save the selected sort order" className="demo-tooltip" side="bottom">
        <button type="button">Save</button>
      </Tooltip>
    </>
  );
}

export const AppStyled = { render: () => <AppStyledOverlays /> };
