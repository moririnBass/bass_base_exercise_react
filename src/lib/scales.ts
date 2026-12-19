import { all } from "@tonaljs/scale-type";
import type { NoteSet } from "./types";

export type ScaleGroup = {
  groupName: string;
  scales: NoteSet[];
};

// よく使うスケールの日本語名。ここに書いた順番で「よく使うスケール」に並ぶ
const POPULAR_SCALE_LABELS: Record<string, string> = {
  major: "メジャー（アイオニアン）",
  minor: "ナチュラルマイナー（エオリアン）",
  "harmonic minor": "ハーモニックマイナー",
  "melodic minor": "メロディックマイナー",
  "major pentatonic": "メジャーペンタトニック",
  "minor pentatonic": "マイナーペンタトニック",
  "major blues": "メジャーブルース",
  "minor blues": "マイナーブルース",
  dorian: "ドリアン",
  phrygian: "フリジアン",
  lydian: "リディアン",
  mixolydian: "ミクソリディアン",
  locrian: "ロクリアン",
  "lydian dominant": "リディアンドミナント",
  "phrygian dominant": "フリジアンドミナント",
  altered: "オルタード",
  "whole tone": "ホールトーン",
  diminished: "ディミニッシュ（全音・半音）",
  "half-whole diminished": "コンビネーション・オブ・ディミニッシュ（半音・全音）",
  bebop: "ビバップ",
  chromatic: "クロマチック（全12音）",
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

// ライブラリに入っている全スケール
export const SCALES: NoteSet[] = all().map((scale) => {
  const japanese = POPULAR_SCALE_LABELS[scale.name];
  return {
    id: scale.name,
    label: japanese ?? scale.name,
    interval: chromaToInterval(scale.chroma),
    // 先頭はルート自身（1P）なので除く
    degrees: scale.intervals.slice(1).map(toDegree),
  };
});

/**
 * 目的: 「よく使うスケール」以外から、音の数が範囲内のスケールだけを取り出す
 * @param min input: 音の数の下限（ルート音を含めて数える）
 * @param max input: 音の数の上限（ルート音を含めて数える）
 * @returns output: 条件に合うスケールの配列
 */
const findOtherScales = (min: number, max: number): NoteSet[] =>
  SCALES.filter((scale) => {
    const noteCount = scale.interval.length + 1;
    return (
      !(scale.id in POPULAR_SCALE_LABELS) &&
      noteCount >= min &&
      noteCount <= max
    );
  });

// 110種類を1列に並べると探しにくいので、グループに分けておく
export const SCALE_GROUPS: ScaleGroup[] = [
  {
    groupName: "よく使うスケール",
    scales: Object.keys(POPULAR_SCALE_LABELS).flatMap((name) =>
      SCALES.filter((scale) => scale.id === name),
    ),
  },
  { groupName: "その他：5音", scales: findOtherScales(1, 5) },
  { groupName: "その他：6音", scales: findOtherScales(6, 6) },
  { groupName: "その他：7音", scales: findOtherScales(7, 7) },
  { groupName: "その他：8音以上", scales: findOtherScales(8, 12) },
];
