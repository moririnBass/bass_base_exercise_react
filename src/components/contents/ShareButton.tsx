import { useState } from "react";

/**
 * 目的: 今の表示を開ける URL をコピーするボタンを表示する
 * input: なし（選択内容は URL に入っているので、それをそのまま使う）
 * @returns output: ボタンと、結果のメッセージの画面要素
 */
function ShareButton() {
  const [message, setMessage] = useState("");

  /**
   * 目的: 今の URL をクリップボードにコピーし、結果を画面に出す
   * input: なし
   * output: なし（message を更新する）
   */
  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("コピーしました");
    } catch {
      // コピーを許可していないブラウザなどでは失敗する
      setMessage("コピーできませんでした。アドレスバーのURLを使ってください");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        className="min-h-11 cursor-pointer rounded-lg border border-gray-400 bg-white px-4 text-sm font-medium hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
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
