import { SOUND_NOTES } from "./constants";
import type { NoteSet } from "./types";

/**
 * 目的: 今表示している内容の名前を作る
 * @param root input: ルート音の番号（0 = C 〜 11 = B）
 * @param noteSet input: コード/スケール。undefined なら「全ての音」
 * @returns output: 表示の名前（例 "A マイナーペンタトニック"）
 */
export const createHeading = (
  root: number,
  noteSet: NoteSet | undefined,
): string => `${SOUND_NOTES[root].name} ${noteSet?.label ?? "全ての音"}`;

/**
 * 目的: ブラウザのタブや検索結果・SNS に出る、ページの名前を作る
 * @param heading input: ページの内容を表す名前（例 "A マイナーペンタトニック"）
 * @returns output: サイト名を付けたページの名前
 */
export const createPageTitle = (heading: string): string =>
  `${heading} | ベース指板 スケール・コード早見表`;
