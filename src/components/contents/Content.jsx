import { useState } from "react";
import FretBoard from "./FretBoard";
import Controller from "./controller/Controller";

function Content() {
  const [quality, setQuality] = useState("");
  const [scale, setScale] = useState("");
  const [rootSound, setRootSound] = useState();
  const [bowCount, setBowCount] = useState(4);

  /**
   * 目的: 選択されたルート音を保存する
   * input: e = プルダウンの変更イベント（e.target.value は "3" のような文字列）
   * output: なし（rootSound を数値に更新する。未選択なら undefined）
   */
  const changeRootSound = (e) => {
    // Number("") は 0（= C）になってしまうので、未選択は先に分けておく
    setRootSound(e.target.value === "" ? undefined : Number(e.target.value));
  };
  /**
   * 目的: 選択されたコードを保存する。同時に表示できるのは片方なのでスケールは未選択に戻す
   * input: e = プルダウンの変更イベント（e.target.value は "4,7" のような文字列）
   * output: なし（quality と scale を更新する）
   */
  const changeQuality = (e) => {
    setQuality(e.target.value);
    setScale("");
  };
  /**
   * 目的: 選択されたスケールを保存する。同時に表示できるのは片方なのでコードは未選択に戻す
   * input: e = プルダウンの変更イベント（e.target.value は "2,4,5,7,9,11" のような文字列）
   * output: なし（scale と quality を更新する）
   */
  const changeScale = (e) => {
    setScale(e.target.value);
    setQuality("");
  };
  const changeBowCount = (e) => {
    setBowCount(Number(e.target.value));
  };

  return (
    <>
      <FretBoard
        bowCount={bowCount}
        rootSoundNumber={rootSound}
        quality={scale || quality}
      />
      <Controller
        changeRootSound={changeRootSound}
        quality={quality}
        changeQuality={changeQuality}
        scale={scale}
        changeScale={changeScale}
        changeBowCount={changeBowCount}
      />
    </>
  );
}

export default Content;
