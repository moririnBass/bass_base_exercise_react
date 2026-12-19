// ビルドのときだけ動くファイル（画面を開いた人のブラウザでは動かない）
// 検索エンジンや SNS は JavaScript を動かさないことがあるので、先に中身の入った HTML を作っておく
import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { SITE_URL, SOUND_NOTES } from "./lib/constants";
import { createTones, NOTE_SETS } from "./lib/noteSets";
import { createPagePath } from "./lib/pagePath";
import { createHeading, createPageTitle } from "./lib/pageTitle";
import type { NoteSet, NoteSetKind, ViewState } from "./lib/types";
import { DEFAULT_VIEW } from "./lib/viewState";

type Page = {
  path: string; // ページの場所（例 "/scales/dorian/d/"）
  view: ViewState;
  title: string;
  description: string;
  isSearchable: boolean; // 検索結果に出すページなら true
};

type OutputFile = {
  name: string; // 書き出す場所（例 "scales/dorian/d/index.html"）
  content: string;
};

// index.html の中で書き換える場所
const ROOT_PATTERN = /<div id="root"><\/div>/;
const META_PATTERN = /<!--page-meta-->[\s\S]*<!--\/page-meta-->/;

/**
 * 目的: コード/スケールとルート音から、そのページで表示する選択内容を作る
 * @param kind input: コードかスケールか
 * @param noteSet input: コード/スケール
 * @param root input: ルート音の番号
 * @returns output: 選択内容（弦の数と指板の文字は初期値）
 */
const createView = (
  kind: NoteSetKind,
  noteSet: NoteSet,
  root: number,
): ViewState => ({
  ...DEFAULT_VIEW,
  root,
  kind,
  noteSetIds: { ...DEFAULT_VIEW.noteSetIds, [kind]: noteSet.id },
});

/**
 * 目的: スケールを説明するページの情報を作る。検索から来る人のためのページ
 * @param scale input: スケール
 * @returns output: ページの情報
 */
const createScalePage = (scale: NoteSet): Page => ({
  path: createPagePath("scale", scale),
  view: createView("scale", scale, DEFAULT_VIEW.root),
  title: createPageTitle(`${scale.label}スケール`),
  description: `${scale.guide ?? ""}ベースの指板での位置と構成音（${["R", ...scale.degrees].join("・")}）を、4・5・6弦で確認できます。`,
  isSearchable: true,
});

/**
 * 目的: ルート音まで決まったページの情報を作る。友達に送った URL を、内容の分かる名前で見せるためのページ
 * @param kind input: コードかスケールか
 * @param noteSet input: コード/スケール
 * @param root input: ルート音の番号
 * @returns output: ページの情報
 */
const createSharedPage = (
  kind: NoteSetKind,
  noteSet: NoteSet,
  root: number,
): Page => {
  const heading = createHeading(root, noteSet);
  const noteNames = createTones(root, noteSet).map((tone) => tone.name);
  return {
    path: createPagePath(kind, noteSet, root),
    view: createView(kind, noteSet, root),
    title: createPageTitle(heading),
    description: `${heading}の構成音は ${noteNames.join("・")}。ベースの指板のどこにあるかを、音名と度数で確認できます。`,
    // ルート音が違うだけの似たページが並ばないよう、検索結果にはスケールごとのページだけを出す
    isSearchable: false,
  };
};

/**
 * 目的: 作るページの一覧を用意する（トップページは除く）
 * input: なし
 * @returns output: スケールごとのページと、全コード/スケール × 12音のページ
 */
const createPages = (): Page[] => [
  ...NOTE_SETS.scale.map(createScalePage),
  ...(["scale", "chord"] as const).flatMap((kind) =>
    NOTE_SETS[kind].flatMap((noteSet) =>
      SOUND_NOTES.map((note) => createSharedPage(kind, noteSet, note.seq)),
    ),
  ),
];

/**
 * 目的: ページの名前や説明を、HTML の head に書くタグにする
 * @param page input: ページの情報
 * @returns output: タグの文字列
 */
const renderMeta = (page: Page): string => {
  const url = `${SITE_URL}${page.path}`;
  return renderToStaticMarkup(
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      {page.isSearchable ? (
        <link rel="canonical" href={url} />
      ) : (
        <meta name="robots" content="noindex" />
      )}
    </>,
  );
};

/**
 * 目的: HTML の空の場所に、React で作った画面を入れる
 * @param html input: 元の HTML
 * @param view input: 表示する選択内容
 * @returns output: 画面の中身が入った HTML
 */
const fillRoot = (html: string, view: ViewState): string => {
  const app = renderToStaticMarkup(<App initial={{ view, unreadable: [] }} />);
  return html.replace(ROOT_PATTERN, () => `<div id="root">${app}</div>`);
};

/**
 * 目的: 検索エンジンに、検索結果に出してほしいページの一覧を伝えるファイルを作る
 * @param paths input: ページの場所の一覧
 * @returns output: sitemap.xml の中身
 */
const renderSitemap = (paths: string[]): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");

/**
 * 目的: 書き出すファイルをすべて作る
 * @param template input: ビルドで作られた index.html の中身
 * @returns output: ファイルの場所と中身の一覧
 * @throws index.html に書き換える場所が無いとき（中身の無いページを公開しないように止める）
 */
export const renderSite = (template: string): OutputFile[] => {
  if (!ROOT_PATTERN.test(template) || !META_PATTERN.test(template)) {
    throw new Error("index.html に、書き換える場所（root か page-meta）がありません");
  }
  const pages = createPages();
  const searchablePaths = pages
    .filter((page) => page.isSearchable)
    .map((page) => page.path);
  return [
    { name: "index.html", content: fillRoot(template, DEFAULT_VIEW) },
    ...pages.map((page) => ({
      name: `${page.path.slice(1)}index.html`,
      content: fillRoot(
        template.replace(META_PATTERN, () => renderMeta(page)),
        page.view,
      ),
    })),
    { name: "sitemap.xml", content: renderSitemap(["/", ...searchablePaths]) },
  ];
};
