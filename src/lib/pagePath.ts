import { SOUND_NOTES } from "./constants";
import { NOTE_SETS } from "./noteSets";
import type { NoteSet, NoteSetKind } from "./types";

// 種類ごとの、URL の最初の区切りに書く名前
const FOLDERS: Record<NoteSetKind, string> = {
  scale: "scales",
  chord: "chords",
};

/**
 * 目的: ルート音を、URL に使える文字だけの名前にする（"#" は URL では特別な意味を持つため）
 * 例: "C#/Db" → "c-sharp"
 * @param noteName input: 音名
 * @returns output: URL 用の名前
 */
const toRootSlug = (noteName: string): string =>
  noteName.split("/")[0].toLowerCase().replace("#", "-sharp");

/**
 * 目的: コード/スケールのページの場所（URL のサイト名より後ろの部分）を作る
 * 例: "/scales/minor-pentatonic/"、ルート音もあれば "/scales/minor-pentatonic/a/"
 * @param kind input: コードかスケールか
 * @param noteSet input: コード/スケール
 * @param root input: ルート音の番号。省くと、ルート音を決めないページになる
 * @returns output: "/" で始まり "/" で終わる文字列
 */
export const createPagePath = (
  kind: NoteSetKind,
  noteSet: NoteSet,
  root?: number,
): string => {
  const path = `/${FOLDERS[kind]}/${noteSet.slug}/`;
  return root === undefined
    ? path
    : `${path}${toRootSlug(SOUND_NOTES[root].name)}/`;
};

/**
 * 目的: ページの場所から、どの音のどのコード/スケールかを読み取る（createPagePath の逆）
 * 例: "/scales/minor-pentatonic/a/" → { scale: "minor pentatonic", root: "A" }
 * @param pathname input: URL のサイト名より後ろの部分（? 以降は含まない）
 * @returns output: 読み取れた項目。トップページなら空。
 *   知らない名前はそのまま返し、正しいかどうかは受け取った側（parseView）で調べる
 */
export const readPagePath = (pathname: string): Record<string, string> => {
  const [, folder, slug, rootSlug] = pathname.split("/");
  const kind = (["scale", "chord"] as const).find(
    (item) => FOLDERS[item] === folder,
  );
  if (!kind || !slug) {
    return {};
  }
  const noteSet = NOTE_SETS[kind].find((item) => item.slug === slug);
  const values: Record<string, string> = { [kind]: noteSet?.id ?? slug };
  if (rootSlug) {
    const note = SOUND_NOTES.find((item) => toRootSlug(item.name) === rootSlug);
    values.root = note?.name.split("/")[0] ?? rootSlug;
  }
  return values;
};
