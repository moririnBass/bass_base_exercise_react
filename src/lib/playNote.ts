// 音を出す装置。ブラウザは操作される前に音を出せないので、最初に鳴らすときに作る
let audioContext: AudioContext | undefined;

const DURATION_SECONDS = 1.2;

/**
 * 目的: 指定した高さの音を、ベースらしい音色で短く鳴らす
 * @param midi input: 音の高さ（MIDIノート番号。4弦開放の E は 28）
 * @returns output: なし（スピーカーから音が出る）
 */
export const playNote = (midi: number): void => {
  audioContext ??= new AudioContext();
  void audioContext.resume();
  const now = audioContext.currentTime;

  // 低い音はスマホのスピーカーでは聞こえにくいので、倍音の多いノコギリ波を使う
  const oscillator = audioContext.createOscillator();
  oscillator.type = "sawtooth";
  // MIDI 69 = 440Hz。12上がるごとに周波数が2倍になる
  oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);

  // 高い成分を削って、耳に痛くない丸い音にする
  const filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;

  // 弾いた瞬間が一番大きく、だんだん消えるようにする
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.4, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + DURATION_SECONDS);

  oscillator.connect(filter).connect(gain).connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + DURATION_SECONDS);
};
