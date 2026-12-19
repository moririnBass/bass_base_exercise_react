import { SOUND_NOTES } from "../../../lib/constants";
import { CHORDS } from "../../../lib/noteSets";
import { SCALE_GROUPS } from "../../../lib/scales";
import type { DisplayMode, NoteSetKind, ViewState } from "../../../lib/types";
import RadioGroup from "./RadioGroup";

const KIND_OPTIONS: { value: NoteSetKind; label: string }[] = [
  { value: "scale", label: "スケール" },
  { value: "chord", label: "コード" },
];
const DISPLAY_OPTIONS: { value: DisplayMode; label: string }[] = [
  { value: "note", label: "音名" },
  { value: "degree", label: "度数" },
];
const BOW_COUNT_OPTIONS = [4, 5, 6].map((count) => ({
  value: count,
  label: `${count}弦`,
}));
const ROOT_OPTIONS = SOUND_NOTES.map((note) => ({
  value: note.seq,
  label: note.name,
}));
// スケール⇔コードを切り替えた直後に選んでおくもの
const FIRST_NOTE_SET_ID: Record<NoteSetKind, string> = {
  scale: "major",
  chord: "Major",
};

type ControllerProps = {
  view: ViewState;
  onChange: (changes: Partial<ViewState>) => void;
};

/**
 * 目的: 指板に何を表示するかを選ぶ欄をまとめて表示する
 * @param view input: 今の選択内容
 * @param onChange input: 変わった項目だけを受け取る関数（例 { root: 4 }）
 * @returns output: 選択欄の画面要素
 */
function Controller({ view, onChange }: ControllerProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <RadioGroup
        legend="ルート音"
        name="root"
        options={ROOT_OPTIONS}
        value={view.root}
        onChange={(root) => onChange({ root })}
      />
      <div className="grid content-start gap-3">
        <RadioGroup
          legend="表示する種類"
          name="kind"
          options={KIND_OPTIONS}
          value={view.kind}
          onChange={(kind) =>
            onChange({ kind, noteSetId: FIRST_NOTE_SET_ID[kind] })
          }
        />
        <label
          htmlFor="note-set-selector"
          className="text-sm font-bold text-gray-700"
        >
          {view.kind === "scale" ? "スケール名" : "コード名"}
        </label>
        <select
          id="note-set-selector"
          className="min-h-11 w-full rounded-lg border border-gray-400 bg-white px-3 text-base"
          value={view.noteSetId}
          onChange={(e) => onChange({ noteSetId: e.target.value })}
        >
          <option value="">指定なし（全ての音を表示）</option>
          {view.kind === "scale"
            ? SCALE_GROUPS.map((group) => (
                <optgroup key={group.groupName} label={group.groupName}>
                  {group.scales.map((scale) => (
                    <option key={scale.id} value={scale.id}>
                      {scale.label}
                    </option>
                  ))}
                </optgroup>
              ))
            : CHORDS.map((chord) => (
                <option key={chord.id} value={chord.id}>
                  {chord.label}
                </option>
              ))}
        </select>
      </div>
      <RadioGroup
        legend="指板の文字"
        name="display-mode"
        options={DISPLAY_OPTIONS}
        value={view.displayMode}
        onChange={(displayMode) => onChange({ displayMode })}
      />
      <RadioGroup
        legend="ベースの種類"
        name="bow-count"
        options={BOW_COUNT_OPTIONS}
        value={view.bowCount}
        onChange={(bowCount) => onChange({ bowCount })}
      />
    </div>
  );
}

export default Controller;
