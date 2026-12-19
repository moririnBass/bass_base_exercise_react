import { all } from "@tonaljs/scale-type";

export type Scale = {
  name: string; // ライブラリ上の英語名（重複しないので key にも使う）
  label: string; // 画面に表示する名前
  interval: number[]; // ルート音から何半音離れているか（ルート自身の 0 は含まない）
};

export type ScaleGroup = {
  groupName: string;
  scales: Scale[];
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

// ライブラリに入っている全スケール
export const SCALES: Scale[] = all().map((scale) => {
  const japanese = POPULAR_SCALE_LABELS[scale.name];
  return {
    name: scale.name,
    label: japanese ? `${scale.name}:${japanese}` : scale.name,
    interval: chromaToInterval(scale.chroma),
  };
});

/**
 * 目的: 「よく使うスケール」以外から、音の数が範囲内のスケールだけを取り出す
 * @param min input: 音の数の下限（ルート音を含めて数える）
 * @param max input: 音の数の上限（ルート音を含めて数える）
 * @returns output: 条件に合うスケールの配列
 */
const findOtherScales = (min: number, max: number): Scale[] =>
  SCALES.filter((scale) => {
    const noteCount = scale.interval.length + 1;
    return (
      !(scale.name in POPULAR_SCALE_LABELS) &&
      noteCount >= min &&
      noteCount <= max
    );
  });

// 110種類を1列に並べると探しにくいので、グループに分けておく
export const SCALE_GROUPS: ScaleGroup[] = [
  {
    groupName: "よく使うスケール",
    scales: Object.keys(POPULAR_SCALE_LABELS).flatMap((name) =>
      SCALES.filter((scale) => scale.name === name),
    ),
  },
  { groupName: "その他：5音", scales: findOtherScales(1, 5) },
  { groupName: "その他：6音", scales: findOtherScales(6, 6) },
  { groupName: "その他：7音", scales: findOtherScales(7, 7) },
  { groupName: "その他：8音以上", scales: findOtherScales(8, 12) },
];
