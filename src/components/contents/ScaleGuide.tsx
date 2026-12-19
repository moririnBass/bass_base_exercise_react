import type { MouseEvent } from "react";
import { createPagePath } from "../../lib/pagePath";
import { SCALES } from "../../lib/scales";
import type { NoteSet } from "../../lib/types";

type ScaleGuideProps = {
  noteSet: NoteSet | undefined;
  onSelect: (scaleId: string) => void;
};

/**
 * 目的: 表示中のスケールの説明と、全スケールへのリンクの一覧を表示する
 * @param noteSet input: 表示中のコード/スケール。説明が無いもの（コードなど）では一覧だけを出す
 * @param onSelect input: 一覧から選ばれたスケールの id を受け取る関数
 * @returns output: 説明と一覧の画面要素
 */
function ScaleGuide({ noteSet, onSelect }: ScaleGuideProps) {
  /**
   * 目的: リンクが押されたとき、ページを開き直さずに指板の表示だけを切り替える
   * @param event input: 押されたときの情報
   * @param scaleId input: 押されたスケールの id
   * @returns output: なし（onSelect を呼ぶ）
   */
  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    scaleId: string,
  ): void => {
    // 新しいタブなどで開く操作のときは、普通のリンクとして動かす
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    onSelect(scaleId);
  };

  return (
    <div className="grid gap-6 border-t border-gray-300 pt-6">
      {noteSet?.guide && (
        <section aria-labelledby="scale-guide-title">
          <h2 id="scale-guide-title" className="text-lg font-bold">
            {noteSet.label}とは
          </h2>
          <p className="mt-2 max-w-prose leading-relaxed">{noteSet.guide}</p>
          <p className="mt-2 text-sm text-gray-700">
            度数: {["R", ...noteSet.degrees].join("・")}
          </p>
        </section>
      )}
      <nav aria-labelledby="scale-list-title">
        <h2 id="scale-list-title" className="text-lg font-bold">
          スケール一覧
        </h2>
        <ul className="mt-1 flex flex-wrap gap-x-5">
          {SCALES.map((scale) => (
            <li key={scale.id}>
              {/* href は検索エンジンがページを見つけるためと、新しいタブで開くために必要 */}
              <a
                href={createPagePath("scale", scale)}
                aria-current={scale.id === noteSet?.id ? "true" : undefined}
                className="inline-flex min-h-11 items-center text-sm text-blue-700 underline underline-offset-4 aria-[current]:font-bold aria-[current]:text-gray-900 aria-[current]:no-underline"
                onClick={(event) => handleClick(event, scale.id)}
              >
                {scale.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default ScaleGuide;
