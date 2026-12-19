// npm run build の最後に動く。src/prerender.tsx が作ったページを dist に書き出す
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderSite } from "../dist-ssr/prerender.js";

const OUTPUT_DIRECTORY = "dist";

/**
 * 目的: 全ページの HTML と sitemap.xml を作り、公開用のフォルダに保存する
 * input: なし（ビルドで作られた dist/index.html を読む）
 * output: なし（dist の中にファイルを書き、書いた数を画面に出す）
 */
const writeSite = async () => {
  const template = await readFile(join(OUTPUT_DIRECTORY, "index.html"), "utf8");
  const files = renderSite(template);
  await Promise.all(
    files.map(async ({ name, content }) => {
      const path = join(OUTPUT_DIRECTORY, name);
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, content);
    }),
  );
  console.log(`${files.length} 個のファイルを書き出しました`);
};

await writeSite();
