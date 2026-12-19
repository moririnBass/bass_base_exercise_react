// コードとスケールのどちらを見ているか
export type NoteSetKind = "chord" | "scale";

// 指板の印に「音名（C, D…）」と「度数（R, ♭3…）」のどちらを書くか
export type DisplayMode = "note" | "degree";

// コードとスケールを同じ形で扱うための型
export type NoteSet = {
  id: string; // URL にも使う名前（例 "m7", "minor pentatonic"）
  slug: string; // ページの URL に使う名前（例 "minor-pentatonic"）
  label: string; // 画面に表示する名前
  guide?: string; // どんな響きで、どんなときに使うかの説明（スケールだけにある）
  interval: number[]; // ルート音から何半音離れているか（ルート自身の 0 は含まない）
  degrees: string[]; // interval と同じ順番の度数（例 "♭3", "5"）
};

// 画面で選ばれている内容のすべて
export type ViewState = {
  root: number; // ルート音の番号（0 = C 〜 11 = B）
  kind: NoteSetKind;
  // 選んでいる NoteSet の id。"" は「全ての音」
  // コードとスケールを切り替えても前の選択に戻れるよう、種類ごとに別々に覚えておく
  noteSetIds: Record<NoteSetKind, string>;
  bowCount: number;
  displayMode: DisplayMode;
};

// 音の役割。色分けに使う
export type NoteCategory =
  | "root"
  | "third"
  | "fifth"
  | "seventh"
  | "extension"
  | "other";

// 構成音1つ分の情報
export type Tone = {
  seq: number; // 音の番号（0 = C 〜 11 = B）
  semitone: number; // ルート音から何半音上か
  name: string; // 音名
  degree: string; // 度数
  category: NoteCategory;
};
