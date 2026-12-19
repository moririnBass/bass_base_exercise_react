import { CODE_TONES } from "../../../lib/constants";

/**
 * 目的: コードを選ぶプルダウンを表示する
 * input: quality = 選択中のコード（"4,7" の形。未選択は ""）、changeQuality = 変更時に呼ばれる関数
 * output: プルダウンの画面要素
 */
function ChordQualitySelector({ quality, changeQuality }) {
  const handleQuality = (e) => changeQuality(e);

  return (
    <div className="px-5 pb-5">
      <label htmlFor="chord-quality" className="sr-only">
        コード名を選択
      </label>
      <select
        id="chord-quality"
        className="block w-full md:w-auto px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-xl focus:ring-brand focus:border-brand shadow-xl placeholder:text-body"
        value={quality}
        onChange={handleQuality}
      >
        <option value="">コード名を選択してください</option>
        {CODE_TONES.map((note) => (
          <option key={note.seq} value={note.interval.join(",")}>
            {note.chordName}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ChordQualitySelector;
