import { POSTS } from "../data.mjs";
import { pagehead, prose, quote, fmtDate } from "./_lib.mjs";

const sorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export default sorted.map((post, i) => {
  const others = sorted.filter((p) => p.slug !== post.slug).slice(0, 3);
  return {
    out: "news/" + post.slug + "/index.html",
    nav: "news",
    type: "article",
    title: post.title + " — Dawn Alliance",
    description: post.lede,
    body: [
      pagehead({
        trail: [
          { label: "Home", href: "{{B}}" },
          { label: "News", href: "{{B}}news/" },
          { label: post.kind },
        ],
        label: post.kind,
        title: post.title,
        lede: post.lede,
        meta: "Press office · " + fmtDate(post.date),
      }),
      '<section class="section">',
      '  <div class="shell article">',
      '    <div class="article__body" data-reveal>',
      '      <div class="prose">',
      prose(post.body),
      post.quote ? quote(post.quote.text, post.quote.by) : "",
      "      </div>",
      '      <div class="article__foot">',
      '        <p class="article__stamp">Issued ' + fmtDate(post.date) + " · Dawn Alliance press office</p>",
      '        <div class="article__actions">',
      '          <button class="btn btn--ghost" type="button" data-copy-link>Copy link</button>',
      '          <button class="btn btn--ghost" type="button" data-print>Print this page</button>',
      "        </div>",
      "      </div>",
      "    </div>",
      '    <aside class="article__aside">',
      '      <p class="aside__label">More from the newsroom</p>',
      '      <ul class="aside__list">',
      others
        .map(
          (p) =>
            "        <li><span>" +
            p.kind +
            "</span><a href=\"{{B}}news/" +
            p.slug +
            '/">' +
            p.title +
            "</a></li>"
        )
        .join("\n"),
      "      </ul>",
      '      <p class="aside__label">The record</p>',
      '      <p class="aside__note">Every commitment in the 2021 manifesto, with its contract and its cost. <a href="{{B}}news/2026-audit-published/">Read the audit</a>.</p>',
      "    </aside>",
      "  </div>",
      "</section>",
      '<section class="section section--sand">',
      '  <div class="shell cta-band" data-reveal>',
      '    <div><p class="eyebrow"><span class="eyebrow__mark"></span>Next</p><h2 class="cta-band__title">Read the whole record.</h2></div>',
      '    <div class="cta-band__actions"><a class="btn btn--solid" href="{{B}}#record">In numbers</a><a class="btn btn--ghost" href="{{B}}manifesto/">The 2027 programme</a></div>',
      "  </div>",
      "</section>",
    ].join("\n"),
  };
});
