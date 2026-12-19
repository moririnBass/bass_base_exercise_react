import { YOUTUBE_URL } from "../../lib/constants";

/**
 * 目的: 作者のYouTubeチャンネルへのリンクを表示する
 * input: なし
 * @returns output: 新しいタブでチャンネルを開くリンクの画面要素
 */
function YouTubeLink() {
  return (
    <a
      href={YOUTUBE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-red-700 px-4 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
    >
      <span aria-hidden="true">▶</span>
      YouTubeで演奏動画を見る（もりりんベース）
    </a>
  );
}

export default YouTubeLink;
