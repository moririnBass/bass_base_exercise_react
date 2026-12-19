import RootSelector from "./RootSelector";
import BowCountSelector from "./BowCountSelector";
import ChordQualitySelector from "./ChordQualitySelector";
import ScaleSelector from "./ScaleSelector";

/**
 * 目的: 弦の数・ルート音・コード・スケールの選択欄をまとめて表示する
 * input: quality / scale = 選択中の値、change〜 = 選択が変わったときに呼ばれる関数
 * output: 選択欄の画面要素
 */
function Controller({
  changeRootSound,
  quality,
  changeQuality,
  scale,
  changeScale,
  changeBowCount,
}) {
  return (
    <div className="container mx-auto flex flex-col md:flex-row md:flex-wrap gap-4 p-4">
      <BowCountSelector changeBowCount={changeBowCount} />
      <RootSelector changeRootSound={changeRootSound} />
      <ChordQualitySelector quality={quality} changeQuality={changeQuality} />
      <ScaleSelector scale={scale} changeScale={changeScale} />
    </div>
  );
}

export default Controller;
