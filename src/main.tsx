import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { loadView } from "./lib/viewState";

// HTML には、検索エンジン向けにビルド時の画面が入っている。React はそれを消して作り直す
// 前回の保存内容などで表示が変わるので、同じ画面であることが条件の hydrateRoot は使わない

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App initial={loadView()} />
  </React.StrictMode>,
);
