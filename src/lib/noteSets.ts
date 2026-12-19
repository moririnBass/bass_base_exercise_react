import { CODE_TONES, SOUND_NOTES } from "./constants";
import { CHROMATIC, SCALES } from "./scales";
import type { NoteCategory, NoteSet, NoteSetKind, Tone } from "./types";

// コードもスケールと同じ形（NoteSet）にそろえる。"m7:マイナー・セブンス" の ":" より前を id にする
export const CHORDS: NoteSet[] = CODE_TONES.map((chord) => ({
  id: chord.chordName.split(":")[0],
  // URL では大文字と小文字の違いに頼らないよう、"M7" は "maj7" にして "m7" と区別する
  slug: chord.chordName.split(":")[0].replace("M7", "maj7").toLowerCase(),
  // "m7:マイナー・セブンス" → "m7（マイナー・セブンス）"
  label: chord.chordName.replace(/:(.*)/, "（$1）"),
  interval: chord.interval,
  degrees: chord.degrees,
}));

// 種類（コード・スケール）から、選べるものの一覧を取り出すための表
export const NOTE_SETS: Record<NoteSetKind, NoteSet[]> = {
  scale: SCALES,
  chord: CHORDS,
};

/**
 * 目的: id からコード/スケールを探す
 * @param kind input: コードかスケールか
 * @param id input: 探したい id（例 "m7"）
 * @returns output: 見つかったもの。無ければ undefined
 */
export const findNoteSet = (
  kind: NoteSetKind,
  id: string,
): NoteSet | undefined =>
  NOTE_SETS[kind].find((noteSet) => noteSet.id === id);

/**
 * 目的: 度数から音の役割（色分けの種類）を決める
 * @param degree input: 度数（例 "♭3"）
 * @returns output: 3度・5度・7度ならその役割、それ以外は "extension"
 */
const toCategory = (degree: string): NoteCategory => {
  const categories: Record<string, NoteCategory> = {
    "3": "third",
    "5": "fifth",
    "7": "seventh",
  };
  return categories[degree.replace(/[♭♯]/g, "")] ?? "extension";
};

/**
 * 目的: ルート音とコード/スケールから、構成音の一覧を作る
 * 例: ルート 0(C) とメジャーコード → C(R), E(3), G(5)
 * @param root input: ルート音の番号（0 = C 〜 11 = B）
 * @param noteSet input: コード/スケール。undefined なら12音すべてを返す
 * @returns output: 構成音の配列（先頭は必ずルート音）
 */
export const createTones = (
  root: number,
  noteSet: NoteSet | undefined,
): Tone[] => {
  const { interval, degrees } = noteSet ?? CHROMATIC;
  return [0, ...interval].map((semitone, index) => {
    const note = SOUND_NOTES[(root + semitone) % SOUND_NOTES.length];
    const degree = index === 0 ? "R" : degrees[index - 1];
    const normalCategory = noteSet ? toCategory(degree) : "other";
    return {
      seq: note.seq,
      semitone,
      name: note.name,
      degree,
      category: index === 0 ? "root" : normalCategory,
    };
  });
};
