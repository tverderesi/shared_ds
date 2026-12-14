import { useState } from 'react';
import type { Meta } from '@storybook/react-vite';
import { Command } from '../src/Command.js';
import * as Dialog from '../src/Dialog.js';
import { useCommandPalette } from '../src/useCommandPalette.js';

export default { title: 'Components/Command Search' } satisfies Meta;

function SearchActions() {
  const [result, setResult] = useState('No action selected');
  const palette = useCommandPalette({ modifier: 'control', key: 'k' });
  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-expanded={palette.open}
        aria-keyshortcuts="Control+K" onClick={palette.show}>Search actions</button>
      <p role="status">{result}</p>
      <Dialog.Root open={palette.open} onOpenChange={palette.onOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay style={{ position: 'fixed', inset: 0, background: '#0004' }} />
          <Dialog.Content onOpenAutoFocus={palette.onOpenAutoFocus} onCloseAutoFocus={palette.onCloseAutoFocus}
            style={{ position: 'fixed', inset: '10% 20% auto', padding: 16, background: 'Canvas', color: 'CanvasText' }}>
            <Dialog.Title>Actions</Dialog.Title>
            <Dialog.Description>Filter actions using the search box.</Dialog.Description>
            <Dialog.Close>Close</Dialog.Close>
            <Command label="Filter actions">
              <Command.Input ref={palette.inputRef} aria-label="Filter actions" />
              <Command.List>
                <Command.Empty>No matching action</Command.Empty>
                <Command.Item value="archive" onSelect={() => palette.select(() => setResult('Archived'))}>Archive</Command.Item>
                <Command.Item value="copy" onSelect={() => palette.select(() => setResult('Copied'))}>Copy</Command.Item>
              </Command.List>
            </Command>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
export const SearchableActions = { render: () => <SearchActions /> };
