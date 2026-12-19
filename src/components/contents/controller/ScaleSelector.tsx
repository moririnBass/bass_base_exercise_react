import type { ChangeEvent } from "react";
import { SCALE_GROUPS } from "../../../lib/scales";

type ScaleSelectorProps = {
  scale: string;
  changeScale: (e: ChangeEvent<HTMLSelectElement>) => void;
};

/**
 * 目的: スケールを選ぶプルダウンを表示する
 * @param scale input: 選択中のスケール（"2,4,5,7,9,11" の形。未選択は ""）
 * @param changeScale input: 選択が変わったときに呼ばれる関数
 * @returns output: プルダウンの画面要素
 */
function ScaleSelector({ scale, changeScale }: ScaleSelectorProps) {
  return (
    <div className="px-5 pb-5">
      <label htmlFor="scale-selector" className="sr-only">
        スケールを選択
      </label>
      <select
        id="scale-selector"
        className="block w-full md:w-80 px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-xl focus:ring-brand focus:border-brand shadow-xl placeholder:text-body"
        value={scale}
        onChange={changeScale}
      >
        <option value="">スケールを選択してください</option>
        {SCALE_GROUPS.map((group) => (
          <optgroup key={group.groupName} label={group.groupName}>
            {group.scales.map((item) => (
              <option key={item.name} value={item.interval.join(",")}>
                {item.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

export default ScaleSelector;
