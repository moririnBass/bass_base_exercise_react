import xLogo from "../../assets/xLogo.svg";
import { YOUTUBE_URL } from "../../lib/constants";

/**
 * 目的: ページ上部に、サイト名と作者の YouTube・X へのリンクを表示する
 * input: なし
 * @returns output: ヘッダーの画面要素
 */
function Header() {
  return (
    <header className="bg-blue-700 body-font">
      <div className="text-white container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <div className="text-center md:text-left">
          <h1 className="text-lg font-bold">ベース指板 スケール・コード早見表</h1>
          <p className="text-sm">BassBaseExercise</p>
        </div>
        <div className="mt-4 flex items-center gap-6 md:mt-0 md:ml-auto">
          {/* py-3 で押せる範囲を広げ、-my-3 でヘッダーの高さは変えないようにする */}
          <a
            className="-my-3 py-3 text-sm font-medium underline underline-offset-4"
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">▶ </span>
            YouTube
          </a>
          <a
            className="h-5 w-5 inline-flex items-center border-0 focus:outline-none justify-center text-base"
            href="https://x.com/kusakimoririn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={xLogo} className="logo react" alt="X（旧Twitter）@kusakimoririn" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
