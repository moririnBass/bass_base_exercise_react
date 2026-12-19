import { useState } from "react";

const BUTTON_CLASS =
  "min-h-11 cursor-pointer rounded-lg border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

type ShareButtonProps = {
  path: string;
  title: string;
};

/**
 * 目的: 今の表示を友達に送るボタンと、URL をコピーするボタンを表示する
 * @param path input: 今の表示を開ける URL の、サイト名より後ろの部分
 * @param title input: 今の表示の名前（例 "A マイナーペンタトニック"）。URL と一緒に送る
 * @returns output: ボタンと、結果のメッセージの画面要素
 */
function ShareButton({ path, title }: ShareButtonProps) {
  const [message, setMessage] = useState("");
  // 共有メニュー（LINE などを選ぶ画面）に対応していないブラウザでは、コピーだけを出す
  const canShare = typeof navigator.share === "function";

  /**
   * 目的: 友達に送るための、サイト名から始まる URL を作る
   * input: なし（外側の path と、今開いているサイトの場所を使う）
   * @returns output: "https://" から始まる URL
   */
  const createUrl = (): string => `${window.location.origin}${path}`;

  /**
   * 目的: スマホなどの共有メニューを開き、今の表示の名前と URL を渡す
   * input: なし（外側の path・title を使う）
   * output: なし（開けなかったときだけ message を更新する）
   */
  const openShareMenu = async (): Promise<void> => {
    setMessage("");
    try {
      await navigator.share({ text: title, url: createUrl() });
    } catch (error) {
      // AbortError は「送らずに閉じた」だけなので、失敗として扱わない
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      setMessage("共有メニューを開けませんでした。URLをコピーして送ってください");
    }
  };

  /**
   * 目的: 今の表示の URL をクリップボードにコピーし、結果を画面に出す
   * input: なし（外側の path を使う）
   * output: なし（message を更新する）
   */
  const copyUrl = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(createUrl());
      setMessage("コピーしました");
    } catch {
      // コピーを許可していないブラウザなどでは失敗する
      setMessage("コピーできませんでした。アドレスバーのURLを使ってください");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {canShare && (
        <button
          type="button"
          className={`${BUTTON_CLASS} border-blue-700 bg-blue-700 text-white hover:bg-blue-800`}
          onClick={openShareMenu}
        >
          この表示を友達に送る
        </button>
      )}
      <button
        type="button"
        className={`${BUTTON_CLASS} border-gray-400 bg-white hover:bg-gray-100`}
        onClick={copyUrl}
      >
        この表示のURLをコピー
      </button>
      <span role="status" className="text-sm text-gray-700">
        {message}
      </span>
    </div>
  );
}

export default ShareButton;
