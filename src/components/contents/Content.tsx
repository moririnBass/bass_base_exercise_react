import { useState } from "react";
import { createTones, findNoteSet } from "../../lib/noteSets";
import { createHeading, createPageTitle } from "../../lib/pageTitle";
import type { ViewState } from "../../lib/types";
import { saveView, toPath } from "../../lib/viewState";
import type { ParsedView } from "../../lib/viewState";
import Controller from "./controller/Controller";
import FretBoard from "./FretBoard";
import RhythmAppLink from "./RhythmAppLink";
import ScaleGuide from "./ScaleGuide";
import ShareButton from "./ShareButton";
import ToneSummary from "./ToneSummary";
import YouTubeLink from "./YouTubeLink";

type ContentProps = {
  initial: ParsedView;
};

/**
 * 目的: 選択内容を管理し、指板・構成音・選択欄を並べて表示する
 * @param initial input: 開いたときの選択内容と、URL から読み取れなかった項目名
 * @returns output: ページ中央部分の画面要素
 */
function Content({ initial }: ContentProps) {
  const [view, setView] = useState(initial.view);
  const [unreadable, setUnreadable] = useState(initial.unreadable);

  const noteSet = findNoteSet(view.kind, view.noteSetIds[view.kind]);
  const tones = createTones(view.root, noteSet);
  const title = createHeading(view.root, noteSet);
  // 前回の内容から復元した直後はアドレスバーに内容が無いので、選択内容から作る
  const sharePath = toPath(view);

  /**
   * 目的: 選択内容の一部を変更し、URL・ページ名・ブラウザの保存内容にも反映する
   * @param changes input: 変わった項目だけを入れたもの（例 { root: 4 }）
   * @returns output: なし（view・URL・ページ名・保存内容を更新し、URL の注意書きを消す）
   */
  const updateView = (changes: Partial<ViewState>): void => {
    const nextView = { ...view, ...changes };
    setView(nextView);
    setUnreadable([]);
    saveView(nextView);
    // 履歴を増やさずに URL だけ書き換える（「戻る」を何度も押さなくて済む）
    window.history.replaceState(null, "", toPath(nextView));
    document.title = createPageTitle(
      createHeading(
        nextView.root,
        findNoteSet(nextView.kind, nextView.noteSetIds[nextView.kind]),
      ),
    );
    // 開いたときのページを指す「正式な URL」は、選び直した後の表示とは違うので消す
    document.querySelector('link[rel="canonical"]')?.remove();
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
      <ShareButton key={sharePath} path={sharePath} title={title} />
      <YouTubeLink />
      <ScaleGuide
        noteSet={noteSet}
        onSelect={(scaleId) =>
          updateView({
            kind: "scale",
            noteSetIds: { ...view.noteSetIds, scale: scaleId },
          })
        }
      />
      <RhythmAppLink />
    </main>
  );
}

export default Content;
