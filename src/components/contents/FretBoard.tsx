import { Fretboard as NotiqsFretboard } from "@notiqs/fretboard";
import type { FretPosition } from "@notiqs/fretboard";
import "@notiqs/fretboard/styles.css";
import { SOUND_NOTES, BOWS } from "../../lib/constants";
import type { FretBoardProps } from "../../lib/types";

// 表示する最後のフレット番号（0 = 開放弦 から 24 まで）
// 将来的に24フレット以外にも対応できるようにしたい
const MAX_FRET = 24;

/**
 * 目的: ベースの指板を描き、選択したコード/スケールの音だけに印をつける
 * @param bowCount input: 弦の本数（4〜6）
 * @param rootSoundNumber input: ルート音の番号（0 = C 〜 11 = B。未選択は undefined）
 * @param quality input: ルートから何半音離れた音を使うか（例 "4,7"。未選択は ""）
 * @returns output: 指板の画面要素
 */
function FretBoard({ bowCount = 4, rootSoundNumber, quality }: FretBoardProps) {
  // 選択したベースの種類に応じて画面描画する弦を変更
  const activeBows = BOWS.filter((bow) => bow.bow_count <= bowCount);

  /**
   * 目的: 印をつける音の番号を求める
   * input: なし（外側の rootSoundNumber と quality を使う）
   * @returns output: 音の番号の配列。例: Cメジャーなら [0, 4, 7]。
   *                  ルート/コード・スケールのいずれかが未選択なら undefined
   */
  const intervalArray = (): number[] | undefined => {
    if (rootSoundNumber === undefined || !quality) {
      return undefined;
    }
    return [
      rootSoundNumber,
      ...quality
        .split(",")
        .map(
          (interval) =>
            (rootSoundNumber + Number(interval)) % SOUND_NOTES.length,
        ),
    ];
  };

  /**
   * 目的: ライブラリに渡す「どの弦の何フレットに、何の音を表示するか」の一覧を作る
   * @param viewTargets input: 印をつける音の番号。undefined のときは全ての音を表示する
   * @returns output: 表示位置の配列
   */
  const createPositions = (
    viewTargets: number[] | undefined,
  ): FretPosition[] => {
    const positions: FretPosition[] = [];
    activeBows.forEach((bow, stringIndex) => {
      for (let fret = 0; fret <= MAX_FRET; fret++) {
        // sound_note（開放弦の音のインデックス）にフレット数を加算
        const note = SOUND_NOTES[(bow.sound_note + fret) % SOUND_NOTES.length];
        if (viewTargets && !viewTargets.includes(note.seq)) {
          continue;
        }
        const isRoot = note.seq === rootSoundNumber;
        // 色分け用。ルート音は紫、選んだコード/スケールの音は青、
        // 未選択で全部の音を出すときは目立たない色にする
        const normalCategory = viewTargets ? "scale" : "other";
        positions.push({
          string: stringIndex,
          fret,
          note: note.name,
          displayOverride: note.name,
          isRoot,
          category: isRoot ? "root" : normalCategory,
        });
      }
    });
    return positions;
  };

  return (
    <div className="m-5">
      <NotiqsFretboard
        positions={createPositions(intervalArray())}
        // ライブラリは12で割った余りで音名を決めるので、0〜11 の番号をそのまま渡せる
        tuning={activeBows.map((bow) => bow.sound_note)}
        stringNames={activeBows.map((bow) => SOUND_NOTES[bow.sound_note].name)}
        maxFrets={MAX_FRET}
        styles={{
          // "C#/Db" のような長い音名が収まるように横長にする
          noteMarker: { width: 44, height: 30, fontSize: "0.75rem" },
        }}
      />
    </div>
  );
}

export default FretBoard;
