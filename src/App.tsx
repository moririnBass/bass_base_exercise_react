import "./App.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Content from "./components/contents/Content";
import type { ParsedView } from "./lib/viewState";

type AppProps = {
  initial: ParsedView;
};

/**
 * 目的: ページ全体（ヘッダー・中央・フッター）を組み立てる
 * @param initial input: 開いたときの選択内容と、URL から読み取れなかった項目名
 * @returns output: ページ全体の画面要素
 */
function App({ initial }: AppProps) {
  return (
    <div>
      <Header />
      <Content initial={initial} />
      <Footer />
    </div>
  );
}

export default App;
