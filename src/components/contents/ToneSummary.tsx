import { playNote } from "../../lib/playNote";
import type { NoteCategory, Tone } from "../../lib/types";

// 構成音ボタンの音域。36 = C2 なので、ルート音は C2〜B2 の高さで鳴る
const BASE_MIDI = 36;

const LEGENDS: { category: NoteCategory; label: string }[] = [
  { category: "root", label: "ルート" },
  { category: "third", label: "3度" },
  { category: "fifth", label: "5度" },
  { category: "seventh", label: "7度" },
  { category: "extension", label: "その他の構成音" },
];

type ToneSummaryProps = {
  title: string;
  tones: Tone[];
  root: number;
};

/**
 * 目的: 今表示しているコード/スケールの名前・構成音・色の意味をまとめて表示する
 * @param title input: 見出し（例 "C メジャー"）
 * @param tones input: 構成音の一覧
 * @param root input: ルート音の番号。音を鳴らす高さの計算に使う
 * @returns output: 構成音の一覧の画面要素
 */
function ToneSummary({ title, tones, root }: ToneSummaryProps) {
  return (
    <section aria-labelledby="tone-summary-title">
      <h2 id="tone-summary-title" className="text-xl font-bold">
        {title}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {tones.map((tone) => (
          <li key={tone.semitone}>
            <button
              type="button"
              aria-label={`${tone.name}（${tone.degree}）の音を鳴らす`}
              className="flex min-h-12 min-w-12 cursor-pointer flex-col items-center justify-center rounded-lg px-2 text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              style={{ backgroundColor: `var(--note-${tone.category})` }}
              onClick={() => playNote(BASE_MIDI + root + tone.semitone)}
            >
              <span className="text-sm font-bold">{tone.name}</span>
              <span className="text-xs">{tone.degree}</span>
            </button>
          </li>
        ))}
      </ul>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700">
        {LEGENDS.filter(({ category }) =>
          tones.some((tone) => tone.category === category),
        ).map(({ category, label }) => (
          <li key={category} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-sm"
              style={{ backgroundColor: `var(--note-${category})` }}
            />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ToneSummary;
