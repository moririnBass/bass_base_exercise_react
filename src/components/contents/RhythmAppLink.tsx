import { RHYTHM_APP_NAME, RHYTHM_APP_URL } from "../../lib/constants";

/**
 * 目的: 同じ作者のリズムのアプリを案内する。使う音が分かったあと、リズムで迷う人のため。
 *       向こうのアプリにも、このアプリへのリンクがある（相互リンク）
 * input: なし
 * @returns output: 見出しと、新しいタブでアプリを開くリンクの画面要素
 */
function RhythmAppLink() {
  return (
    <section
      aria-labelledby="rhythm-app-title"
      className="border-t border-gray-300 pt-6"
    >
      <h2 id="rhythm-app-title" className="text-lg font-bold">
        同じ作者のアプリ
      </h2>
      <a
        href={RHYTHM_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 block max-w-prose rounded-lg border border-blue-700 px-4 py-3 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <span className="block font-bold text-blue-700 underline underline-offset-4">
          {RHYTHM_APP_NAME}
        </span>
        <span className="mt-1 block text-sm text-gray-700">
          音は分かるのに、リズムが単調になるときに。リズムを作って貯めて、練習できます
        </span>
        <span className="sr-only">（新しいタブで開く）</span>
      </a>
    </section>
  );
}

export default RhythmAppLink;
