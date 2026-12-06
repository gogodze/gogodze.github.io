import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App";
import { canonicalUrl, pages, person, shareImage, siteUrl, type Page } from "./site";
import { profile } from "./constants/portfolio";

export { pages, canonicalUrl, siteUrl };

export function renderPage(page: Page, year: number) {
  const body = renderToString(<App page={page} year={year} />);
  const url = canonicalUrl(page);
  const image = shareImage(page);
  const imageUrl = new URL(image.image, siteUrl).href;
  const head = renderToStaticMarkup(
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={image.alt} />
      <meta property="og:image:width" content={String(image.width)} />
      <meta property="og:image:height" content={String(image.height)} />
      <meta name="twitter:card" content="summary_large_image" />
    </>,
  );
  const jsonLd = JSON.stringify(person).replace(/</g, "\\u003c");
  const structuredData = page.kind === "home" || page.kind === "about"
    ? '<script type="application/ld+json">' + jsonLd + '</script>'
    : "";
  return { head: head + structuredData, body };
}

export function renderLlmsText() {
  const renderLink = (page: Page) =>
    "- [" + (page.project?.title ?? page.title.split(" · ")[0]) + "](" +
    canonicalUrl(page) + "): " + page.description;
  return [
    "# " + profile.name,
    "",
    "> " + pages[0].description,
    "",
    "## Portfolio",
    "",
    ...pages.filter((page) => !page.project).map(renderLink),
    "",
    "## Projects",
    "",
    ...pages.filter((page) => page.project).map(renderLink),
    "",
  ].join("\n");
}
