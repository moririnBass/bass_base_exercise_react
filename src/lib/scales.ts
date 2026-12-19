import { get } from "@tonaljs/scale-type";
import type { NoteSet } from "./types";

// 選べるスケール。左がライブラリでの名前（URL にも使う）、右が画面に表示する名前
// ここに書いた順番で選択欄に並ぶ。1行足すだけで、選べるスケールを増やせる
const SCALE_LABELS: Record<string, string> = {
  major: "メジャー（アイオニアン）",
  minor: "ナチュラルマイナー（エオリアン）",
  "major pentatonic": "メジャーペンタトニック",
  "minor pentatonic": "マイナーペンタトニック",
  "major blues": "メジャーブルース",
  "minor blues": "マイナーブルース",
  "harmonic minor": "ハーモニックマイナー",
  "melodic minor": "メロディックマイナー",
  dorian: "ドリアン",
  phrygian: "フリジアン",
  lydian: "リディアン",
  mixolydian: "ミクソリディアン",
  locrian: "ロクリアン",
};

/**
 * 目的: ライブラリの音の並び（chroma）を、半音の数の配列に変換する
 * 例: メジャー "101011010101" → [2, 4, 5, 7, 9, 11]
 * @param chroma input: 12文字の文字列。左からルート+0半音, +1半音…で、"1" が使う音
 * @returns output: ルートから何半音離れているかの配列（ルート自身の 0 は除く）
 */
const chromaToInterval = (chroma: string): number[] =>
  chroma
    .split("")
    .map((flag, semitone) => (flag === "1" ? semitone : 0))
    .filter((semitone) => semitone !== 0);

/**
 * 目的: ライブラリの音程の書き方を、譜面などでよく見る度数の書き方に変換する
 * 例: "3m" → "♭3"、"4A" → "♯4"、"5P" → "5"
 * @param interval input: 数字＋記号（P=完全 M=長 m=短 A=増 d=減）の文字列
 * @returns output: 度数の文字列
 */
const toDegree = (interval: string): string => {
  const number = interval.slice(0, -1);
  const quality = interval.slice(-1);
  // 4度と5度は「完全」が基準なので、減(d)は半音1つ下。それ以外は「長」が基準なので2つ下
  const isPerfect = number === "4" || number === "5";
  const accidentals: Record<string, string> = {
    P: "",
    M: "",
    m: "♭",
    A: "♯",
    d: isPerfect ? "♭" : "♭♭",
  };
  return accidentals[quality] + number;
};

/**
 * 目的: ライブラリからスケールを1つ取り出し、このアプリで使う形（NoteSet）に変換する
 * @param name input: ライブラリでのスケール名（例 "minor pentatonic"）
 * @param label input: 画面に表示する名前（例 "マイナーペンタトニック"）
 * @returns output: 半音の数と度数が入ったスケール
 */
const createScale = (name: string, label: string): NoteSet => {
  const scale = get(name);
  return {
    id: name,
    label,
    interval: chromaToInterval(scale.chroma),
    // 先頭はルート自身（1P）なので除く
    degrees: scale.intervals.slice(1).map(toDegree),
  };
};

// 選択欄に出すスケールの一覧
export const SCALES: NoteSet[] = Object.entries(SCALE_LABELS).map(
  ([name, label]) => createScale(name, label),
);

// 12音すべて。「指定なし（全ての音を表示）」のときに使うので、選択欄には出さない
export const CHROMATIC: NoteSet = createScale("chromatic", "クロマチック");
