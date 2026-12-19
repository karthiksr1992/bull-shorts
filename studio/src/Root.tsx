// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import * as STORY_LOOK from '@story/look';
const wide = ((STORY_LOOK as {ASPECT?: number}).ASPECT ?? 9 / 16) > 1;   // horizontal 16:9 story?
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={wide ? 1920 : 1080} height={wide ? 1080 : 1920} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={wide ? 960 : 540} height={wide ? 540 : 960} />
</>);
