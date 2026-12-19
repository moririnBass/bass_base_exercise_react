import { useRef } from "react";
import { Fretboard as NotiqsFretboard } from "@notiqs/fretboard";
import type { FretPosition } from "@notiqs/fretboard";
import "@notiqs/fretboard/styles.css";
import { SOUND_NOTES, BOWS } from "../../lib/constants";
import { playNote } from "../../lib/playNote";
import type { DisplayMode, Tone } from "../../lib/types";

// 表示する最後のフレット番号（0 = 開放弦 から 24 まで）
// 将来的に24フレット以外にも対応できるようにしたい
const MAX_FRET = 24;

// スマホで、押すと指板の左端に来るフレット。一度に見えるのは6フレット分ほどなので、5つおきにする
const JUMP_FRETS = [0, 5, 10, 15, 20];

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
 * @returns output: 指板と、見たいフレットへ移動するボタン（スマホの縦向きだけ）の画面要素
 */
function FretBoard({ bowCount, tones, displayMode }: FretBoardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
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

  /**
   * 目的: 指板を横に動かして、指定したフレットが左端に見えるようにする
   * @param fret input: 左端に表示したいフレット番号
   * @returns output: なし（指板の横スクロール位置が変わる）
   */
  const jumpToFret = (fret: number): void => {
    const board = containerRef.current?.querySelector(".bass-fretboard");
    const cell = board?.querySelector(`[data-fret="${fret}"]`);
    // 弦の名前は左端に固定されているので、そのすぐ右に来るようにする
    const stringName = board?.querySelector(".notiqs-fretboard-stringName");
    if (!board || !cell || !stringName) {
      return;
    }
    board.scrollLeft +=
      cell.getBoundingClientRect().left -
      stringName.getBoundingClientRect().right;
  };

  return (
    <div ref={containerRef}>
      <NotiqsFretboard
        positions={createPositions()}
        tuning={activeBows.map((bow) => bow.midi)}
        stringNames={activeBows.map((bow) => SOUND_NOTES[bow.sound_note].name)}
        maxFrets={MAX_FRET}
        onNoteClick={({ midi }) => playNote(midi)}
        classNames={{ root: "bass-fretboard" }}
      />
      {/* 幅の広い画面では5フレット以降も見えていて、横向きのスマホでは高さが足りないので出さない */}
      <div
        role="group"
        aria-label="見たいフレットへ移動"
        className="flex items-center gap-2 pt-1 pb-2 md:hidden [@media(max-height:480px)]:hidden"
      >
        <span className="text-xs font-bold text-gray-700">フレット</span>
        {JUMP_FRETS.map((fret) => (
          <button
            key={fret}
            type="button"
            aria-label={`${fret}フレットから表示`}
            className="min-h-11 flex-1 cursor-pointer rounded-lg border border-gray-400 bg-white text-sm font-medium hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            onClick={() => jumpToFret(fret)}
          >
            {fret}〜
          </button>
        ))}
      </div>
    </div>
  );
}

export default FretBoard;
