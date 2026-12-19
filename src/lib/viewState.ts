import { SOUND_NOTES } from "./constants";
import { findNoteSet } from "./noteSets";
import type { ViewState } from "./types";

// 初めて開いたときの表示（Cメジャースケール・4弦）
export const DEFAULT_VIEW: ViewState = {
  root: 0,
  kind: "scale",
  noteSetId: "major",
  bowCount: 4,
  displayMode: "note",
};

/**
 * 目的: URL の ? 以降から、画面の選択内容を復元する
 * 例: "?root=E&scale=minor+pentatonic&strings=5"
 * @param search input: URL の ? 以降の文字列
 * @returns output: 選択内容。書かれていない・正しくない項目は初期値にする
 */
export const parseView = (search: string): ViewState => {
  const params = new URLSearchParams(search);
  const view = { ...DEFAULT_VIEW };

  const rootName = params.get("root");
  const root = SOUND_NOTES.find(
    (note) => rootName !== null && note.name.split("/").includes(rootName),
  );
  if (root) {
    view.root = root.seq;
  }

  const kind = params.has("chord") ? "chord" : "scale";
  const noteSetId = params.get(kind);
  // "" は「全ての音」という正しい選択なので、そのまま受け入れる
  if (noteSetId === "" || (noteSetId && findNoteSet(kind, noteSetId))) {
    view.kind = kind;
    view.noteSetId = noteSetId;
  }

  const bowCount = Number(params.get("strings"));
  if ([4, 5, 6].includes(bowCount)) {
    view.bowCount = bowCount;
  }
  if (params.get("view") === "degree") {
    view.displayMode = "degree";
  }
  return view;
};

/**
 * 目的: 画面の選択内容を、URL の ? 以降の文字列に変換する（parseView の逆）
 * @param view input: 選択内容
 * @returns output: "?root=C&scale=major&strings=4&view=note" のような文字列
 */
export const toSearch = (view: ViewState): string => {
  const params = new URLSearchParams({
    root: SOUND_NOTES[view.root].name.split("/")[0],
    [view.kind]: view.noteSetId,
    strings: String(view.bowCount),
    view: view.displayMode,
  });
  return `?${params}`;
};
