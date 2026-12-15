import { createRef } from 'react';
import {
  Root as RawDialog, Trigger as RawDialogTrigger, Content as RawDialogContent,
  Dialog, DialogTrigger, DialogContent,
} from '@tverderesi/tessellate/dialog';
import {
  Root as RawTabs, List as RawTabsList, Trigger as RawTabsTrigger, Content as RawTabsContent,
  Tabs, TabsList, TabsTrigger, TabsContent,
} from '@tverderesi/tessellate/tabs';

const trigger = createRef<HTMLButtonElement>();
const container = createRef<HTMLDivElement>();

<RawDialog><RawDialogTrigger ref={trigger} asChild><button /></RawDialogTrigger>
  <RawDialogContent ref={container} forceMount />
</RawDialog>;
<Dialog><DialogTrigger ref={trigger}>Open</DialogTrigger>
  <DialogContent ref={container} showCloseButton={false} />
</Dialog>;
<RawTabs defaultValue="files"><RawTabsList><RawTabsTrigger ref={trigger} value="files">Files</RawTabsTrigger></RawTabsList>
  <RawTabsContent ref={container} value="files" />
</RawTabs>;
<Tabs defaultValue="files" orientation="vertical"><TabsList intent="line">
  <TabsTrigger ref={trigger} value="files">Files</TabsTrigger>
</TabsList><TabsContent ref={container} value="files" /></Tabs>;

// @ts-expect-error Only the styled DialogContent owns this option.
<RawDialogContent showCloseButton={false} />;
// @ts-expect-error The styled TabsList only accepts documented intents.
<TabsList intent="unknown" />;
