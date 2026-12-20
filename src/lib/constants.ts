export type SoundNote = {
  seq: number;
  name: string;
};

export type Bow = {
  no: number;
  bow_count: number;
  sound_note: number;
  midi: number; // 開放弦の高さ（MIDIノート番号。60 = 真ん中のド）。音を鳴らすのに使う
};

export type CodeTone = {
  seq: number;
  chordName: string;
  interval: [...number[]];
  degrees: string[]; // interval と同じ順番の度数
};

// 本番サイトの URL。検索エンジンや SNS に、ページや画像の場所を伝えるときに使う
export const SITE_URL = "https://bass-base-exercise.vercel.app";

// 作者のYouTubeチャンネル
export const YOUTUBE_URL = "https://www.youtube.com/@moririn_bass";

// 同じ作者のリズムのアプリ（相互リンク）
export const RHYTHM_APP_NAME = "リズムアイデアストッカー";
export const RHYTHM_APP_URL = "https://rhythm-idea-stocker.vercel.app/";

export const SOUND_NOTES: SoundNote[] = [
  { seq: 0, name: "C" },
  { seq: 1, name: "C#/Db" },
  { seq: 2, name: "D" },
  { seq: 3, name: "D#/Eb" },
  { seq: 4, name: "E" },
  { seq: 5, name: "F" },
  { seq: 6, name: "F#/Gb" },
  { seq: 7, name: "G" },
  { seq: 8, name: "G#/Ab" },
  { seq: 9, name: "A" },
  { seq: 10, name: "A#/Bb" },
  { seq: 11, name: "B" },
];

export const BOWS: Bow[] = [
  { no: 1, bow_count: 6, sound_note: 0, midi: 48 }, // C string
  { no: 2, bow_count: 4, sound_note: 7, midi: 43 }, // G string
  { no: 3, bow_count: 4, sound_note: 2, midi: 38 }, // D string
  { no: 4, bow_count: 4, sound_note: 9, midi: 33 }, // A string
  { no: 5, bow_count: 4, sound_note: 4, midi: 28 }, // E string
  { no: 6, bow_count: 5, sound_note: 11, midi: 23 }, // B string
];

export const CODE_TONES: CodeTone[] = [
  // 1. 三和音（トライアド）
  {
    seq: 1,
    chordName: "Major:メジャー",
    interval: [4, 7],
    degrees: ["3", "5"],
  },
  {
    seq: 2,
    chordName: "minor:マイナー",
    interval: [3, 7],
    degrees: ["♭3", "5"],
  },
  {
    seq: 3,
    chordName: "dim:ディミニッシュ",
    interval: [3, 6],
    degrees: ["♭3", "♭5"],
  },
  {
    seq: 4,
    chordName: "aug:オーグメント",
    interval: [4, 8],
    degrees: ["3", "♯5"],
  },
  {
    seq: 5,
    chordName: "sus4:サスペンデッド・フォー",
    interval: [5, 7],
    degrees: ["4", "5"],
  },
  // 2. 四和音（セブンス・コード）
  {
    seq: 6,
    chordName: "M7:メジャー・セブンス",
    interval: [4, 7, 11],
    degrees: ["3", "5", "7"],
  },
  {
    seq: 7,
    chordName: "m7:マイナー・セブンス",
    interval: [3, 7, 10],
    degrees: ["♭3", "5", "♭7"],
  },
  {
    seq: 8,
    chordName: "7:ドミナント・セブンス",
    interval: [4, 7, 10],
    degrees: ["3", "5", "♭7"],
  },
  {
    seq: 9,
    chordName: "mM7:マイナー・メジャー・セブンス",
    interval: [3, 7, 11],
    degrees: ["♭3", "5", "7"],
  },
  {
    seq: 10,
    chordName: "m7-5:マイナー・セブンス・フラットファイブ",
    interval: [3, 6, 10],
    degrees: ["♭3", "♭5", "♭7"],
  },
  {
    seq: 11,
    chordName: "dim7:ディミニッシュ・セブンス",
    interval: [3, 6, 9],
    degrees: ["♭3", "♭5", "♭♭7"],
  },
  // 3. テンション・その他
  {
    seq: 12,
    chordName: "add9:アドナインス",
    interval: [2, 4, 7],
    degrees: ["9", "3", "5"],
  },
  {
    seq: 13,
    chordName: "6:シックス",
    interval: [4, 7, 9],
    degrees: ["3", "5", "6"],
  },
  {
    seq: 14,
    chordName: "m6:マイナー・シックス",
    interval: [3, 7, 9],
    degrees: ["♭3", "5", "6"],
  },
  {
    seq: 15,
    chordName: "7sus4:セブン・サスフォー",
    interval: [5, 7, 10],
    degrees: ["4", "5", "♭7"],
  },
];
