import { useState } from "react";
import { SOUND_NOTES } from "../../lib/constants";
import { createTones, findNoteSet } from "../../lib/noteSets";
import type { ViewState } from "../../lib/types";
import { parseView, toSearch } from "../../lib/viewState";
import Controller from "./controller/Controller";
import FretBoard from "./FretBoard";
import ShareButton from "./ShareButton";
import ToneSummary from "./ToneSummary";

/**
 * 目的: 選択内容を管理し、指板・構成音・選択欄を並べて表示する
 * input: なし（最初の選択内容は URL から読み取る）
 * @returns output: ページ中央部分の画面要素
 */
function Content() {
  const [view, setView] = useState(() => parseView(window.location.search));

  const noteSet = findNoteSet(view.kind, view.noteSetId);
  const tones = createTones(view.root, noteSet);
  const rootName = SOUND_NOTES[view.root].name;

  /**
   * 目的: 選択内容の一部を変更し、URL にも反映する
   * @param changes input: 変わった項目だけを入れたもの（例 { root: 4 }）
   * @returns output: なし（view と URL を更新する）
   */
  const updateView = (changes: Partial<ViewState>): void => {
    const nextView = { ...view, ...changes };
    setView(nextView);
    // 履歴を増やさずに URL だけ書き換える（「戻る」を何度も押さなくて済む）
    window.history.replaceState(null, "", toSearch(nextView));
  };

  return (
    <main className="container mx-auto grid grid-cols-1 gap-8 px-4 py-6">
      <div>
        <FretBoard
          bowCount={view.bowCount}
          tones={tones}
          displayMode={view.displayMode}
        />
        <p className="text-sm text-gray-700">
          印を押すと音が鳴ります。横にスクロールすると24フレットまで見られます。
        </p>
      </div>
      <ToneSummary
        title={`${rootName} ${noteSet ? noteSet.label : "全ての音"}`}
        tones={tones}
        root={view.root}
      />
      <Controller view={view} onChange={updateView} />
      <ShareButton />
    </main>
  );
}

export default Content;
