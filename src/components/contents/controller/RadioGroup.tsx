type RadioGroupProps<T extends string | number> = {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/**
 * 目的: 「いくつかの中から1つ選ぶ」ボタンの並びを表示する
 * 見た目はボタンだが中身はラジオボタンなので、キーボードの矢印キーでも選べる
 * @param legend input: 何を選ぶ欄かの見出し
 * @param name input: ラジオボタンのグループ名（画面内で重複しない名前）
 * @param options input: 選択肢の一覧
 * @param value input: 選択中の値
 * @param onChange input: 選択が変わったときに、新しい値を受け取る関数
 * @returns output: ボタンの並びの画面要素
 */
function RadioGroup<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
}: RadioGroupProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-gray-700">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-gray-400 bg-white px-3 text-sm font-medium hover:bg-gray-100 peer-checked:border-blue-700 peer-checked:bg-blue-700 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-700">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default RadioGroup;
