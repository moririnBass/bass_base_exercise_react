import { SOUND_NOTES } from "./constants";
import { findNoteSet } from "./noteSets";
import { createPagePath, readPagePath } from "./pagePath";
import type { ViewState } from "./types";

// 初めて開いたときの表示（Cメジャースケール・4弦）
export const DEFAULT_VIEW: ViewState = {
  root: 0,
  kind: "scale",
  noteSetIds: { scale: "major", chord: "Major" },
  bowCount: 4,
  displayMode: "note",
};

// URL の ? 以降に書く項目の名前
const VIEW_PARAMS = ["root", "scale", "chord", "strings", "view"];
// 前回の選択内容を、ブラウザの中（localStorage）に保存するときの名前
const STORAGE_KEY = "bass-base-exercise:view";

export type ParsedView = {
  view: ViewState;
  unreadable: string[]; // 書かれていたのに読み取れなかった項目の名前（例 "ルート音"）
};

/**
 * 目的: URL の ? 以降から、画面の選択内容を復元する
 * 例: "?root=E&scale=minor+pentatonic&strings=5"
 * @param search input: URL の ? 以降の文字列、またはそれを項目ごとに分けたもの
 * @returns output: 選択内容と、読み取れなかった項目名。
 *   書かれていない項目・正しくない項目は初期値にする
 */
export const parseView = (search: string | URLSearchParams): ParsedView => {
  const params = new URLSearchParams(search);
  const view = { ...DEFAULT_VIEW };
  const unreadable: string[] = [];

  const rootName = params.get("root");
  if (rootName !== null) {
    const root = SOUND_NOTES.find((note) =>
      note.name.split("/").includes(rootName),
    );
    if (root) {
      view.root = root.seq;
    } else {
      unreadable.push("ルート音");
    }
  }

  const kind = params.has("chord") ? "chord" : "scale";
  const noteSetId = params.get(kind);
  if (noteSetId !== null) {
    view.kind = kind;
    // "" は「全ての音」という正しい選択なので、そのまま受け入れる
    if (noteSetId === "" || findNoteSet(kind, noteSetId)) {
      view.noteSetIds = { ...view.noteSetIds, [kind]: noteSetId };
    } else {
      unreadable.push(kind === "chord" ? "コード名" : "スケール名");
    }
  }

  const strings = params.get("strings");
  if (strings !== null) {
    if (["4", "5", "6"].includes(strings)) {
      view.bowCount = Number(strings);
    } else {
      unreadable.push("ベースの種類");
    }
  }

  const displayMode = params.get("view");
  if (displayMode === "note" || displayMode === "degree") {
    view.displayMode = displayMode;
  } else if (displayMode !== null) {
    unreadable.push("指板の文字");
  }
  return { view, unreadable };
};

/**
 * 目的: 画面の選択内容を、URL の ? 以降の文字列に変換する（parseView の逆）
 * @param view input: 選択内容
 * @returns output: "?root=C&scale=major&strings=4&view=note" のような文字列
 */
export const toSearch = (view: ViewState): string => {
  const params = new URLSearchParams({
    root: SOUND_NOTES[view.root].name.split("/")[0],
    [view.kind]: view.noteSetIds[view.kind],
    strings: String(view.bowCount),
    view: view.displayMode,
  });
  return `?${params}`;
};

/**
 * 目的: 画面の選択内容を、その表示を開ける URL（サイト名より後ろの部分）に変換する
 * 例: "/scales/minor-pentatonic/a/?strings=4&view=note"
 * @param view input: 選択内容
 * @returns output: "/" から始まる URL の後ろの部分
 */
export const toPath = (view: ViewState): string => {
  const noteSet = findNoteSet(view.kind, view.noteSetIds[view.kind]);
  // 「全ての音」には専用のページが無いので、トップページの ? 以降にすべて書く
  if (!noteSet) {
    return `/${toSearch(view)}`;
  }
  const params = new URLSearchParams({
    strings: String(view.bowCount),
    view: view.displayMode,
  });
  return `${createPagePath(view.kind, noteSet, view.root)}?${params}`;
};

/**
 * 目的: 選択内容をブラウザの中に保存し、次に開いたときに続きから使えるようにする
 * @param view input: 保存する選択内容
 * @returns output: なし（保存できない設定のブラウザでは、何もしない）
 */
export const saveView = (view: ViewState): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, toSearch(view));
  } catch {
    // 保存を禁止しているブラウザでも、指板の表示はそのまま使えるようにする
  }
};

/**
 * 目的: ページを開いたときに表示する内容を決める
 * 優先順位: 1. URL に書かれた内容（友達から届いたURLなど） 2. 前回の内容 3. 初期値
 * input: なし（今の URL と、ブラウザに保存した内容を読む）
 * @returns output: 選択内容と、URL から読み取れなかった項目名
 */
export const loadView = (): ParsedView => {
  const { pathname, search } = window.location;
  const params = new URLSearchParams(search);
  // "/scales/dorian/d/" のようなページでは、音とスケールを URL の道筋（パス）から読み取る
  Object.entries(readPagePath(pathname)).forEach(([name, value]) =>
    params.set(name, value),
  );
  // SNS などが URL に付ける無関係な項目（例 ?fbclid=…）だけのときは、前回の内容を使う
  if (VIEW_PARAMS.some((name) => params.has(name))) {
    return parseView(params);
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) ?? "";
    return { view: parseView(saved).view, unreadable: [] };
  } catch {
    return { view: DEFAULT_VIEW, unreadable: [] };
  }
};
