import { get } from "@tonaljs/scale-type";
import type { NoteSet } from "./types";

type ScaleText = {
  label: string; // 画面に表示する名前
  guide: string; // どんな響きで、どんなときに使うかの説明
};

// 選べるスケール。左の名前は、ライブラリでの名前（URL にも使う）
// ここに書いた順番で選択欄に並ぶ。1つ足すだけで、選択欄・説明・検索用のページがまとめて増える
const SCALE_TEXTS: Record<string, ScaleText> = {
  major: {
    label: "メジャー（アイオニアン）",
    guide:
      "「ドレミファソラシド」の並びです。明るい響きで、ほかのスケールを覚えるときの基準になります。",
  },
  minor: {
    label: "ナチュラルマイナー（エオリアン）",
    guide:
      "メジャースケールの3・6・7番目の音を半音下げた並びです。暗く落ち着いた響きで、マイナーキーの曲の基本になります。",
  },
  "major pentatonic": {
    label: "メジャーペンタトニック",
    guide:
      "メジャースケールから4番目と7番目の音を抜いた、5つの音の並びです。明るい曲のベースラインやフィルで使いやすいスケールです。",
  },
  "minor pentatonic": {
    label: "マイナーペンタトニック",
    guide:
      "ナチュラルマイナーから2番目と6番目の音を抜いた、5つの音の並びです。ロックやブルース、ファンクでよく使われ、初めてアドリブに挑戦するときにも向いています。",
  },
  "major blues": {
    label: "メジャーブルース",
    guide:
      "メジャーペンタトニックに♭3の音を足した、6つの音の並びです。♭3から3へ半音で動くと、明るさの中にブルースらしい響きが出ます。",
  },
  "minor blues": {
    label: "マイナーブルース",
    guide:
      "マイナーペンタトニックに♭5の音を足した、6つの音の並びです。♭5は、4や5へつなぐ途中の音として使うとなじみます。",
  },
  "harmonic minor": {
    label: "ハーモニックマイナー",
    guide:
      "ナチュラルマイナーの7番目の音を半音上げた並びです。マイナーキーの曲で、ルートのコードへ戻る直前の7（ドミナント・セブンス）コードの上でよく使われます。",
  },
  "melodic minor": {
    label: "メロディックマイナー",
    guide:
      "ナチュラルマイナーの6番目と7番目の音を半音上げた並びです。メジャースケールの3番目だけを半音下げた形と同じで、ジャズでよく使われます。",
  },
  dorian: {
    label: "ドリアン",
    guide:
      "ナチュラルマイナーの6番目の音を半音上げた並びです。暗くなりすぎない響きで、m7コードが続くファンクやジャズでよく使われます。",
  },
  phrygian: {
    label: "フリジアン",
    guide:
      "ナチュラルマイナーの2番目の音を半音下げた並びです。♭2の音が、フラメンコやメタルで聞くような緊張感を作ります。",
  },
  lydian: {
    label: "リディアン",
    guide:
      "メジャースケールの4番目の音を半音上げた並びです。♯4の音が浮遊感を作り、M7コードの上でよく使われます。",
  },
  mixolydian: {
    label: "ミクソリディアン",
    guide:
      "メジャースケールの7番目の音を半音下げた並びです。ブルースやファンク、ロックで、7（ドミナント・セブンス）コードの上によく使われます。",
  },
  locrian: {
    label: "ロクリアン",
    guide:
      "ナチュラルマイナーの2番目と5番目の音を半音下げた並びです。不安定な響きで、m7-5コードの上で使われます。",
  },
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
 * @param text input: 画面に表示する名前と説明。説明は無くてもよい
 * @returns output: 半音の数と度数が入ったスケール
 */
const createScale = (
  name: string,
  text: Pick<NoteSet, "label" | "guide">,
): NoteSet => {
  const scale = get(name);
  return {
    id: name,
    slug: name.replaceAll(" ", "-"),
    ...text,
    interval: chromaToInterval(scale.chroma),
    // 先頭はルート自身（1P）なので除く
    degrees: scale.intervals.slice(1).map(toDegree),
  };
};

// 選択欄に出すスケールの一覧
export const SCALES: NoteSet[] = Object.entries(SCALE_TEXTS).map(
  ([name, text]) => createScale(name, text),
);

// 12音すべて。「指定なし（全ての音を表示）」のときに使うので、選択欄には出さない
export const CHROMATIC: NoteSet = createScale("chromatic", {
  label: "クロマチック",
});
