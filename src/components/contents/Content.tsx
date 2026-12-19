import { useState } from "react";
import { SOUND_NOTES } from "../../lib/constants";
import { createTones, findNoteSet } from "../../lib/noteSets";
import type { ViewState } from "../../lib/types";
import { loadView, saveView, toSearch } from "../../lib/viewState";
import Controller from "./controller/Controller";
import FretBoard from "./FretBoard";
import ShareButton from "./ShareButton";
import ToneSummary from "./ToneSummary";
import YouTubeLink from "./YouTubeLink";

/**
 * 目的: 選択内容を管理し、指板・構成音・選択欄を並べて表示する
 * input: なし（最初の選択内容は URL か、前回の保存内容から読み取る）
 * @returns output: ページ中央部分の画面要素
 */
function Content() {
  const [initial] = useState(loadView);
  const [view, setView] = useState(initial.view);
  const [unreadable, setUnreadable] = useState(initial.unreadable);

  const noteSet = findNoteSet(view.kind, view.noteSetIds[view.kind]);
  const tones = createTones(view.root, noteSet);
  const title = `${SOUND_NOTES[view.root].name} ${noteSet ? noteSet.label : "全ての音"}`;
  // 前回の内容から復元した直後はアドレスバーに ? 以降が無いので、選択内容から作り直す
  const shareUrl = `${window.location.origin}${window.location.pathname}${toSearch(view)}`;

  /**
   * 目的: 選択内容の一部を変更し、URL とブラウザの保存内容にも反映する
   * @param changes input: 変わった項目だけを入れたもの（例 { root: 4 }）
   * @returns output: なし（view・URL・保存内容を更新し、URL の注意書きを消す）
   */
  const updateView = (changes: Partial<ViewState>): void => {
    const nextView = { ...view, ...changes };
    setView(nextView);
    setUnreadable([]);
    saveView(nextView);
    // 履歴を増やさずに URL だけ書き換える（「戻る」を何度も押さなくて済む）
    window.history.replaceState(null, "", toSearch(nextView));
  };

  return (
    // grid だと指板が自分のマスから出られず固定できないので、flex で縦に並べる
    <main className="container mx-auto flex flex-col gap-6 px-4 py-6">
      {unreadable.length > 0 && (
        <p
          role="status"
          className="rounded-lg border border-amber-700 bg-amber-50 p-3 text-sm text-amber-900"
        >
          URLの「{unreadable.join("」「")}
          」を読み取れなかったため、代わりに初期設定で表示しています。下の欄から選び直してください。
        </p>
      )}
      {/* 下の欄を操作している間も指板が見えるように、画面の上に固定する */}
      <div className="sticky top-0 z-10 -mx-4 border-b border-gray-300 bg-white px-4 pt-2">
        <FretBoard
          bowCount={view.bowCount}
          tones={tones}
          displayMode={view.displayMode}
        />
      </div>
      <p className="-mt-4 text-sm text-gray-700">
        印を押すと音が鳴ります。横にスクロールすると24フレットまで見られます。
      </p>
      <ToneSummary title={title} tones={tones} root={view.root} />
      <Controller view={view} onChange={updateView} />
      {/* key が変わると作り直されるので、選び直したときに前の「コピーしました」が消える */}
      <ShareButton key={shareUrl} url={shareUrl} title={title} />
      <YouTubeLink />
    </main>
  );
}

export default Content;
