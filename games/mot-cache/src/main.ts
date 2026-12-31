import { createKidsGame } from '@kids/kit';
import { STYLE } from './style';
import { TitleScene } from './scenes/TitleScene';
import { PlayScene } from './scenes/PlayScene';

createKidsGame({ scenes: [TitleScene, PlayScene], background: STYLE.background });
