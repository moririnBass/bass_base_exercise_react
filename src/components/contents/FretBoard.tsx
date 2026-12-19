import { Fretboard as NotiqsFretboard } from "@notiqs/fretboard";
import type { FretPosition } from "@notiqs/fretboard";
import "@notiqs/fretboard/styles.css";
import { SOUND_NOTES, BOWS } from "../../lib/constants";
import { playNote } from "../../lib/playNote";
import type { DisplayMode, Tone } from "../../lib/types";

// 表示する最後のフレット番号（0 = 開放弦 から 24 まで）
// 将来的に24フレット以外にも対応できるようにしたい
const MAX_FRET = 24;

type FretBoardProps = {
  bowCount: number;
  tones: Tone[];
  displayMode: DisplayMode;
};

/**
 * 目的: ベースの指板を描き、構成音の位置に印をつける。印を押すとその音が鳴る
 * @param bowCount input: 弦の本数（4〜6）
 * @param tones input: 印をつける構成音の一覧
 * @param displayMode input: 印に音名と度数のどちらを書くか
 * @returns output: 指板の画面要素
 */
function FretBoard({ bowCount, tones, displayMode }: FretBoardProps) {
  // 選択したベースの種類に応じて画面描画する弦を変更
  const activeBows = BOWS.filter((bow) => bow.bow_count <= bowCount);

  /**
   * 目的: ライブラリに渡す「どの弦の何フレットに、何を表示するか」の一覧を作る
   * input: なし（外側の activeBows・tones・displayMode を使う）
   * @returns output: 表示位置の配列
   */
  const createPositions = (): FretPosition[] => {
    const positions: FretPosition[] = [];
    activeBows.forEach((bow, stringIndex) => {
      for (let fret = 0; fret <= MAX_FRET; fret++) {
        // sound_note（開放弦の音のインデックス）にフレット数を加算
        const seq = (bow.sound_note + fret) % SOUND_NOTES.length;
        const tone = tones.find((item) => item.seq === seq);
        if (!tone) {
          continue;
        }
        positions.push({
          string: stringIndex,
          fret,
          note: tone.name,
          displayOverride: displayMode === "degree" ? tone.degree : tone.name,
          isRoot: tone.category === "root",
          category: tone.category,
        });
      }
    });
    return positions;
  };

  return (
    <NotiqsFretboard
      positions={createPositions()}
      tuning={activeBows.map((bow) => bow.midi)}
      stringNames={activeBows.map((bow) => SOUND_NOTES[bow.sound_note].name)}
      maxFrets={MAX_FRET}
      onNoteClick={({ midi }) => playNote(midi)}
      classNames={{ root: "bass-fretboard" }}
    />
  );
}

export default FretBoard;
