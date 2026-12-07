// The home page. Sections keep their original anchors (#record, #regions, …),
// because the navigation links back into them from every other page.

import { ALLIES, NINE_POINTS, SPEECH, SOCIAL_POSTS, MOTTO } from "../data.mjs";

// The coalition, as a moving strip of badges: the party (61 seats), the three
// allied groups (16 between them), then the party again so the strip cycles.
const chip = (name, seats, { self = false, mark = "" } = {}) =>
  '<li class="coalition-chip' + (self ? " coalition-chip--self" : "") + '">' +
  '<span class="coalition-chip__mark" aria-hidden="true">' + (mark || name.charAt(0)) + "</span>" +
  '<span class="coalition-chip__name">' + name + "<small>" + seats + (seats === 1 ? " seat" : " seats") + "</small></span>" +
  "</li>";

const point = (p) =>
  '          <li class="plan__point"><span class="plan__n">' +
  p.n +
  '</span><div class="plan__body"><h3 class="plan__name">' +
  p.title +
  '</h3><p class="plan__promise">' +
  p.promise +
  '</p><p class="plan__first"><b>First into the budget</b>' +
  p.first +
  "</p></div></li>";

const NINE_POINTS_HTML = NINE_POINTS.map(point).join("\n");
const CHANNEL_NAME = { facebook: "Facebook", x: "X", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" };

const post = (p) =>
  '          <article class="post post--' + p.channel + '">' +
  '<p class="post__head"><span class="post__channel">' + p.kind + " · " + CHANNEL_NAME[p.channel] + '</span><span class="post__when">' + p.hours + 'h</span></p>' +
  '<p class="post__text">' + p.text + "</p>" +
  '<p class="post__meta">' + p.meta + "</p>" +
  "</article>";

const POSTS_HTML = SOCIAL_POSTS.map(post).join("\n");

const SPEECH_HTML = SPEECH.paras.map((x) => "            <p>" + x.text + "</p>").join("\n");

const COALITION_CHIPS = [
  chip("Dawn Alliance", 61, { self: true, mark: "DA" }),
  ...ALLIES.map((a) => chip(a.name, a.seats)),
].join("");

export default {
  out: "index.html",
  nav: "home",
  title: "Dawn Alliance | " + MOTTO,
  description: "The Dawn Alliance is the governing party of the Republic of Solanga. Five years of record: water, power, roads, clinics, schools and jobs, region by region.",
  body: `    <section class="hero" id="top">
      <div class="shell hero__grid">
        <div class="hero__copy">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>In government since January 2022</p>
          <h1 class="hero__title">Peace.<br>Progress.<br>Unity.</h1>
          <p class="hero__lede">Three words we are content to be judged by. Five years ago we promised a Solanga that works: since then, water in 612 villages, 1,840 kilometres of new road, and 118,000 people with a pay slip.</p>
          <div class="hero__actions">
            <a class="btn btn--solid" href="#record">Read the record</a>
            <a class="btn btn--ghost" href="#policy">The next five years</a>
          </div>
          <p class="hero__meta">Dawn Alliance · founded 2016 · 214 branches</p>
        </div>
        <figure class="hero__figure">
          <div class="hero__art">
            <img src="assets/portrait.svg" alt="Illustrated profile portrait of Awa Sélane, wearing a cream headwrap and a dark high-collared tunic." width="640" height="800">
            <span class="hero__stamp">2022<span>-</span>2026</span>
          </div>
          <figcaption class="hero__caption">
            <span class="hero__name">Awa Sélane</span>
            <span class="hero__role">Party Leader · President of the Republic</span>
          </figcaption>
          <div class="hero__party">
            <img src="assets/emblem.svg" alt="" width="96" height="101" aria-hidden="true">
            <p class="hero__word"><span>Dawn</span> <span>Alliance</span></p>
            <p class="hero__motto">“${MOTTO}”</p>
          </div>
        </figure>
      </div>

      <div class="coalition-strip">
        <p class="coalition-strip__label">Coalition</p>
        <div class="coalition-strip__rail">
          <div class="coalition-strip__track">
            <ul class="coalition-strip__set">
              ${COALITION_CHIPS}
            </ul>
            <ul class="coalition-strip__set" aria-hidden="true">
              ${COALITION_CHIPS}
            </ul>
          </div>
        </div>
      </div>

      <div class="shell rail">
        <dl class="rail__list">
          <div class="rail__item"><dt>Projects delivered</dt><dd data-count="543">543</dd></div>
          <div class="rail__item"><dt>Villages on piped water</dt><dd data-count="612">612</dd></div>
          <div class="rail__item"><dt>Kilometres of road built</dt><dd data-count="1840">1,840</dd></div>
          <div class="rail__item"><dt>Formal jobs created</dt><dd data-count="118000">118,000</dd></div>
        </dl>
      </div>
    </section>

    <div class="ticker" aria-hidden="true">
      <div class="ticker__track">
        <span class="ticker__set">612 villages on piped water<i></i>1,840 km of road<i></i>340 MW of solar<i></i>96 clinics<i></i>1,200 classrooms<i></i>118,000 jobs<i></i>543 projects<i></i>7 regions<i></i></span>
        <span class="ticker__set">612 villages on piped water<i></i>1,840 km of road<i></i>340 MW of solar<i></i>96 clinics<i></i>1,200 classrooms<i></i>118,000 jobs<i></i>543 projects<i></i>7 regions<i></i></span>
      </div>
    </div>

    <section class="section record" id="record">
      <div class="shell">
        <div class="record__intro">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>Our record · 2022-2026</p>
          <h2 class="display">A promise<br>is a schedule.</h2>
          <div class="record__body">
            <p>When we published our manifesto in 2021, we published a timetable with it: 214 commitments, each with a date, a ministry and a line in the budget. This page is the audit: what was built, what was late, and what is still owed.</p>
            <p>We are not asking to be believed. We are asking to be checked.</p>
          </div>
        </div>

        <dl class="figures">
          <div class="figure"><dt><span class="figure__num" data-count="1.9" data-decimals="1">1.9</span><span class="figure__unit">M</span></dt><dd>People now within 500 m of a standpipe<small>0.6 M in 2021</small></dd></div>
          <div class="figure"><dt><span class="figure__num" data-count="79">79</span><span class="figure__unit">%</span></dt><dd>Households connected to the grid<small>61% in 2021</small></dd></div>
          <div class="figure"><dt><span class="figure__num" data-count="26">26</span><span class="figure__unit">%</span></dt><dd>Youth unemployment<small>38% in 2021</small></dd></div>
          <div class="figure"><dt><span class="figure__num" data-count="94">94</span><span class="figure__unit">%</span></dt><dd>Girls enrolled in secondary school<small>81% in 2021</small></dd></div>
          <div class="figure"><dt><span class="figure__num" data-count="7.4" data-decimals="1">7.4</span><span class="figure__unit">%</span></dt><dd>Inflation, down from a 2022 peak<small>11.2% in 2022</small></dd></div>
          <div class="figure"><dt><span class="figure__num" data-count="187">187</span><span class="figure__unit">/214</span></dt><dd>Manifesto commitments delivered<small>27 in progress, 0 abandoned</small></dd></div>
        </dl>
        <p class="source">Source: Solanga Bureau of Statistics, 2026; Ministry of Finance budget execution reports; party audit, November 2026.</p>
      </div>
    </section>

    <section class="section section--tight" id="plan">
      <div class="shell">
        <div class="plan__head" data-reveal>
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>Nine points · 2027-2031</p>
          <h2 class="display">Nine points,<br>one direction.</h2>
          <p class="section__note">Nine chapters, 81 new commitments, each with a date, a ministry and a line in the budget. Where the money is not yet voted, the plan says so.</p>
        </div>
        <ol class="plan__grid" data-reveal>
          ${NINE_POINTS_HTML}
        </ol>
        <div class="posts__foot">
          <a class="btn btn--solid" href="{{B}}manifesto/">Read the full manifesto</a>
          <a class="btn btn--ghost" href="{{B}}manifesto/#chapters">The nine chapters</a>
          <span>Adopted by congress, 12 December 2026 · 78 of 81 commitments costed</span>
        </div>
      </div>
    </section>
    <section class="section" id="posts">
      <div class="shell">
        <header class="section__head section__head--row">
          <div>
            <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>On the channels</p>
            <h2 class="display">The same figures,<br>everywhere.</h2>
          </div>
          <a class="link" href="{{B}}social/">Every channel and where to follow</a>
        </header>
        <div class="posts" data-reveal>
          ${POSTS_HTML}
          <div class="posts__join">
            <p class="posts__join--label">The channels</p>
            <p class="posts__join--text">Five accounts, the same figures on each, and a press office that answers by telephone before it answers by post.</p>
            <a class="posts__join--link" href="{{B}}social/">Follow the party</a>
          </div>
        </div>
        <p class="source">Illustrative posts, kept in the party’s own order: statement, correction, photograph, explainer, speech. The accounts are fictional and nothing here is published to any platform.</p>
      </div>
    </section>

    <section class="section section--sand" id="speech">
      <div class="shell">
        <div class="speech">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>The leader’s speech</p>
          <h2 class="section__title">Eighteen minutes, and the questions after them.</h2>
          <p class="speech__meta"><span>${SPEECH.place}</span><span>${SPEECH.date}</span><span>${SPEECH.minutes} minutes, read</span></p>
          <div class="speech__text">
            ${SPEECH_HTML}
          </div>
          <p class="speech__pull">“${SPEECH.pull}”</p>
          <p class="speech__foot">Awa Sélane, leader of the Dawn Alliance, to the third ordinary congress. There is also <a href="{{B}}news/general-assembly-speech/">a statement from the press office</a>.</p>
        </div>
      </div>
    </section>
<section class="section works" id="works">
      <div class="shell">
        <header class="section__head">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>What we built</p>
          <h2 class="display">Six things<br>you can stand on.</h2>
          <p class="section__note">Every project below has a contract number, a completion date and a regional office that will show you the file.</p>
        </header>
        <ol class="works__grid">
          <li class="work"><span class="work__index">01</span><h3 class="work__title">Water</h3><p class="work__num">612<small>villages</small></p><p class="work__text">Piped water reached 612 villages, from 94 in 2021. The Kélimane North plant alone serves 340,000 people, and 1.9 million now live within 500 metres of a standpipe.</p><p class="work__where">Kélimane · Bas-Solanga · Haut-Solanga</p></li>
          <li class="work"><span class="work__index">02</span><h3 class="work__title">Power</h3><p class="work__num">340<small>MW of solar</small></p><p class="work__text">Three solar fields and the Fouta hydro station added 540 MW to a grid that had 480. Blackouts are down 78%, and 79% of households are connected, up from 61%.</p><p class="work__where">Ndamba · Fouta · Îles</p></li>
          <li class="work"><span class="work__index">03</span><h3 class="work__title">Roads</h3><p class="work__num">1,840<small>kilometres</small></p><p class="work__text">The Kélimane-Ndamba highway cut a nine-hour drive to three hours twenty. 1,840 kilometres of road were built or resurfaced, 310 of them in the capital region alone.</p><p class="work__where">All seven regions</p></li>
          <li class="work"><span class="work__index">04</span><h3 class="work__title">Health</h3><p class="work__num">96<small>clinics</small></p><p class="work__text">Ninety-six clinics built or rebuilt, and free maternal care now covers 214,000 mothers a year. Under-five mortality is down 31% since 2021.</p><p class="work__where">Haut-Solanga · Moriba · Îles</p></li>
          <li class="work"><span class="work__index">05</span><h3 class="work__title">Schools</h3><p class="work__num">1,200<small>classrooms</small></p><p class="work__text">1,200 classrooms and 4,600 teachers hired. School meals now run in every primary school in the seven regions, and girls’ secondary enrolment is at 94%.</p><p class="work__where">Bas-Solanga · Fouta · Moriba</p></li>
          <li class="work"><span class="work__index">06</span><h3 class="work__title">Jobs</h3><p class="work__num">118,000<small>formal jobs</small></p><p class="work__text">One hundred and eighteen thousand formal jobs, most in agro-processing, the ports and solar maintenance. Youth unemployment fell from 38% to 26%.</p><p class="work__where">Kélimane · Ndamba · Bas-Solanga</p></li>
        </ol>
      </div>
    </section>

    <section class="section ledger" id="ledger">
      <div class="shell">
        <header class="section__head section__head--light">
          <p class="eyebrow eyebrow--light"><span class="eyebrow__mark" aria-hidden="true"></span>The ledger · 2022-2026</p>
          <h2 class="display">Where the money went.</h2>
          <p class="section__note">The 2026 audit runs to 214 pages. Every line of it is published, including the fourteen commitments we have not finished.</p>
        </header>

        <div class="ledger__grid">
          <figure class="panel">
            <figcaption class="panel__title">Budget execution by sector<small>Share of the 2022-2026 capital and recurrent budget</small></figcaption>
            <div class="stack" role="img" aria-label="Budget shares: education 24 percent, infrastructure 21, health 19, agriculture 12, energy 11, security 8, other 5.">
              <span class="stack__seg" style="--w:24;--c:var(--c-edu)"><b></b></span>
              <span class="stack__seg" style="--w:21;--c:var(--c-inf)"><b></b></span>
              <span class="stack__seg" style="--w:19;--c:var(--c-hea)"><b></b></span>
              <span class="stack__seg" style="--w:12;--c:var(--c-agr)"><b></b></span>
              <span class="stack__seg" style="--w:11;--c:var(--c-ene)"><b></b></span>
              <span class="stack__seg" style="--w:8;--c:var(--c-sec)"><b></b></span>
              <span class="stack__seg" style="--w:5;--c:var(--c-oth)"><b></b></span>
            </div>
            <ul class="legend">
              <li><i style="--c:var(--c-edu)"></i>Education<b>24%</b></li>
              <li><i style="--c:var(--c-inf)"></i>Infrastructure<b>21%</b></li>
              <li><i style="--c:var(--c-hea)"></i>Health<b>19%</b></li>
              <li><i style="--c:var(--c-agr)"></i>Agriculture<b>12%</b></li>
              <li><i style="--c:var(--c-ene)"></i>Energy<b>11%</b></li>
              <li><i style="--c:var(--c-sec)"></i>Security<b>8%</b></li>
              <li><i style="--c:var(--c-oth)"></i>Other<b>5%</b></li>
            </ul>
          </figure>

          <figure class="panel">
            <figcaption class="panel__title">Formal jobs added, by year<small>Thousands of registered positions, 2022-2026</small></figcaption>
            <div class="bars" role="img" aria-label="Formal jobs added per year, in thousands: 2022: 9, 2023: 18, 2024: 25, 2025: 34, 2026: 32.">
              <div class="bars__col" style="--h:23"><span class="bars__val">9</span><span class="bars__bar"></span><span class="bars__year">2022</span></div>
              <div class="bars__col" style="--h:46"><span class="bars__val">18</span><span class="bars__bar"></span><span class="bars__year">2023</span></div>
              <div class="bars__col" style="--h:63"><span class="bars__val">25</span><span class="bars__bar"></span><span class="bars__year">2024</span></div>
              <div class="bars__col" style="--h:86"><span class="bars__val">34</span><span class="bars__bar"></span><span class="bars__year">2025</span></div>
              <div class="bars__col" style="--h:81"><span class="bars__val">32</span><span class="bars__bar"></span><span class="bars__year">2026</span></div>
            </div>
            <p class="panel__foot">2026 is a part-year figure, to 30 November.</p>
          </figure>
        </div>
        <p class="source source--light">Source: Ministry of Finance, budget execution reports 2022-2026; Solanga Bureau of Statistics, labour force survey, November 2026.</p>
      </div>
    </section>

    <section class="section regions" id="regions">
      <div class="shell">
        <header class="section__head">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>The record, region by region</p>
          <h2 class="display">Every region,<br>on the record.</h2>
          <p class="section__note">The Îles get the same share per head as the capital. That is written into the party’s rules, not into a speech.</p>
        </header>

        <div class="regions__grid">
          <div class="map__frame">
<svg class="map" viewBox="0 0 400 520" role="img" aria-labelledby="map-title map-desc">
  <title id="map-title">The Republic of Solanga, by region</title>
  <desc id="map-desc">A stylised map of Solanga divided into six regions (Haut-Solanga, Fouta, Kélimane, Ndamba, Bas-Solanga and Moriba) plus the offshore Îles de la Solanga. The selected region is highlighted.</desc>
  <g class="map__region" data-region="haut"><path d="M208.0,172.8 L144.4,32.9 L170.0,36.0 L214.0,24.0 L262.0,30.0 L300.0,18.0 L340.0,40.0 L356.0,66.0 L352.0,104.0 L366.0,140.0 L364.6,144.9 Z"/><text x="268" y="82">Haut-Solanga</text></g>
  <g class="map__region" data-region="fouta"><path d="M70.0,42.0 L120.0,30.0 L144.4,32.9 L208.0,172.8 L191.4,203.2 L69.1,213.6 L66.0,206.0 L82.0,172.0 L68.0,138.0 L84.0,106.0 L72.0,74.0 Z"/><text x="104" y="152">Fouta</text></g>
  <g class="map__region" data-region="ndamba"><path d="M220.1,326.2 L217.6,324.3 L191.4,203.2 L208.0,172.8 L364.6,144.9 L356.0,176.0 L370.0,210.0 L358.0,248.0 L370.0,282.0 L363.3,304.7 Z"/><text x="300" y="230">Ndamba</text></g>
  <g class="map__region" data-region="kelimane"><path d="M191.4,203.2 L217.6,324.3 L70.1,346.0 L66.0,340.0 L82.0,306.0 L64.0,272.0 L80.0,240.0 L69.1,213.6 Z"/><text x="110" y="272">Kélimane</text></g>
  <g class="map__region" data-region="bas"><path d="M217.6,324.3 L220.1,326.2 L228.7,488.5 L222.0,492.0 L190.0,480.0 L158.0,492.0 L126.0,480.0 L100.0,494.0 L78.0,468.0 L88.0,436.0 L72.0,404.0 L88.0,372.0 L70.1,346.0 Z"/><text x="146" y="420">Bas-Solanga</text></g>
  <g class="map__region" data-region="moriba"><path d="M220.1,326.2 L363.3,304.7 L360.0,316.0 L372.0,348.0 L356.0,380.0 L362.0,414.0 L344.0,446.0 L316.0,468.0 L286.0,482.0 L252.0,476.0 L228.7,488.5 Z"/><text x="312" y="398">Moriba</text></g>
  <g class="map__region" data-region="iles"><path d="M30.0,286.0 L40.0,280.0 L48.0,288.0 L46.0,298.0 L36.0,302.0 L28.0,296.0 Z"/><path d="M18.0,330.0 L28.0,322.0 L38.0,330.0 L36.0,342.0 L24.0,344.0 L16.0,338.0 Z"/><path d="M40.0,366.0 L48.0,362.0 L54.0,368.0 L52.0,376.0 L44.0,378.0 L38.0,373.0 Z"/><text x="30" y="356" class="map__isles">Îles</text></g>
  <g class="map__scale" aria-hidden="true"><path d="M296,498 h72"/><path d="M296,494 v8 M332,496 v4 M368,494 v8"/><text x="296" y="512">0</text><text x="368" y="512">120 km</text></g>
</svg>
          </div>
          <div class="regions__side">
            <div class="region__panel">
              <div class="region__head">
                <p class="region__count" data-region-count>Region 03 of 07</p>
                <h3 class="region__name" data-region-name>Kélimane</h3>
              </div>
              <p class="region__note" data-region-note>The capital region: the riverfront works, the Kélimane North water plant and the port road.</p>
              <dl class="region__stats">
                <div><dt>Projects</dt><dd data-region-projects>112</dd></div>
                <div><dt>Road built</dt><dd data-region-road>310 km</dd></div>
                <div><dt>Villages on water</dt><dd data-region-water>128</dd></div>
              </dl>
              <div class="region__share"><span class="region__bar"><span data-region-bar style="width:21%"></span></span><p>Share of the national programme</p></div>
              <div class="region__works">
                <p class="region__works-title">Three on the ground</p>
                <ul class="region__list" data-region-works></ul>
              </div>
            </div>
            <div class="regions__tabs" role="group" aria-label="Choose a region">
              <button class="rtab" type="button" data-region-btn="kelimane" aria-pressed="true">Kélimane</button>
              <button class="rtab" type="button" data-region-btn="ndamba" aria-pressed="false">Ndamba</button>
              <button class="rtab" type="button" data-region-btn="bas" aria-pressed="false">Bas-Solanga</button>
              <button class="rtab" type="button" data-region-btn="haut" aria-pressed="false">Haut-Solanga</button>
              <button class="rtab" type="button" data-region-btn="fouta" aria-pressed="false">Fouta</button>
              <button class="rtab" type="button" data-region-btn="moriba" aria-pressed="false">Moriba</button>
              <button class="rtab" type="button" data-region-btn="iles" aria-pressed="false">Îles</button>
            </div>
            <p class="regions__foot">Every figure on this panel is published in the 2026 regional audit, with the contract number attached. <a class="link" href="#news">Read the audit</a></p>
          </div>
        </div>
      </div>
    </section>

    <section class="section story" id="party">
      <div class="shell story__grid">
        <div class="story__copy">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>The party · founded 2016</p>
          <h2 class="display">Fourteen organisations,<br>one alliance.</h2>
          <p class="story__lede">In March 2016, fourteen organisations, among them teachers’ unions, fisherfolk cooperatives, market women’s associations, diaspora circles and two student movements, met in a hall on Riverside Avenue in Kélimane.</p>
          <p>They agreed on three things: water, work, and the truth about both. The alliance they formed has been in government since January 2022.</p>
          <p>We are a party of schedules. We publish what we intend to do and the date we intend to do it, then we publish what happened. Where we are late, we say so.</p>
        </div>
        <ol class="values">
          <li class="value"><span class="value__n">01</span><h3>The record is public.</h3><p>Every contract above 50 million sana is published within thirty days. So is every missed deadline, with the name of the ministry that missed it.</p></li>
          <li class="value"><span class="value__n">02</span><h3>The timetable is the promise.</h3><p>A policy without a date is an opinion. We publish the date, the ministry and the budget line, then we report against all three.</p></li>
          <li class="value"><span class="value__n">03</span><h3>No region left behind.</h3><p>The Îles receive the same investment per head as Kélimane. It is a rule of the party, voted at the 2018 congress and unchanged since.</p></li>
        </ol>
      </div>
      <div class="shell structure">
        <dl class="structure__list">
          <div><dt>National Congress</dt><dd>Every three years · 1,400 delegates</dd></div>
          <div><dt>National Executive</dt><dd>21 members · meets monthly</dd></div>
          <div><dt>Regional offices</dt><dd>7 · one in every region</dd></div>
          <div><dt>Branches</dt><dd>214 · 28,400 members</dd></div>
        </dl>
      </div>
    </section>

    <section class="section leader" id="leader">
      <div class="shell leader__grid">
        <figure class="leader__figure">
          <div class="leader__art"><img src="assets/portrait.svg" alt="Illustrated profile portrait of Awa Sélane." width="640" height="800"></div>
          <figcaption>Awa Sélane, in the 2026 congress programme. The portrait is an illustration; the Alliance does not use stock photography.<span>Illustration · Dawn Alliance design office</span></figcaption>
        </figure>
        <div class="leader__copy">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>The leader</p>
          <h2 class="display">Awa Sélane</h2>
          <p class="leader__role">Party Leader · President of the Republic of Solanga</p>
          <p>Born in Kélimane in 1971, Awa Sélane trained as a water engineer in Dakar and worked for eleven years on rural supply before standing for mayor. She was mayor of Kélimane from 2013 to 2021, and has led the Alliance since 2018.</p>
          <p>She was elected president in December 2021 with 54.3% of the vote. Her government’s first act was to publish every public contract signed since 2015.</p>
          <blockquote class="quote">
            <p>“We did not campaign on hope. We campaigned on a timetable. Five years later, the timetable is the record.”</p>
          </blockquote>
          <p class="signature" aria-hidden="true">Awa Sélane</p>
        </div>
      </div>
      <div class="shell secretariat">
        <h3 class="secretariat__title">National Secretariat</h3>
        <ul class="secretariat__list">
          <li><span class="s-name">Fatou Ndiago</span><span class="s-role">Secretary General</span><span class="s-since">since 2018</span></li>
          <li><span class="s-name">Mamadou Kouré</span><span class="s-role">Leader in the National Assembly</span><span class="s-since">since 2022</span></li>
          <li><span class="s-name">Neneh Waly</span><span class="s-role">National Women’s Wing</span><span class="s-since">since 2017</span></li>
          <li><span class="s-name">Yaya Sané</span><span class="s-role">National Youth Wing</span><span class="s-since">since 2019</span></li>
          <li><span class="s-name">Dr Ousman Boyo</span><span class="s-role">Policy and Research</span><span class="s-since">since 2021</span></li>
          <li><span class="s-name">Khady Mbenga</span><span class="s-role">Treasurer</span><span class="s-since">since 2016</span></li>
        </ul>
      </div>
    </section>

    <section class="section policy" id="policy">
      <div class="shell">
        <header class="section__head">
          <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>The next five years</p>
          <h2 class="display">Six commitments<br>for 2027-2031.</h2>
          <p class="section__note">Each one carries a date, a ministry and a budget line. The full programme is 96 pages; the summary is below.</p>
        </header>
        <ol class="pledges">
          <li class="pledge"><span class="pledge__n">01</span><h3>Water in every household</h3><p>Piped water to every household by 2031, starting with the 180 villages still on boreholes. Costed at 41 billion sana over five years.</p><span class="pledge__tag">Ministry of Water · 2031</span></li>
          <li class="pledge"><span class="pledge__n">02</span><h3>A grid that holds</h3><p>1.5 GW installed, 60% of it renewable, and a national grid that can carry it. The Fouta line and the Îles interconnector come first.</p><span class="pledge__tag">Ministry of Energy · 2030</span></li>
          <li class="pledge"><span class="pledge__n">03</span><h3>250,000 jobs</h3><p>A vocational campus in every region, and a guarantee of a place for every school leaver who wants one.</p><span class="pledge__tag">Ministry of Labour · 2031</span></li>
          <li class="pledge"><span class="pledge__n">04</span><h3>A clinic within five kilometres</h3><p>Every household within five kilometres of a staffed clinic, and free maternal care written into law rather than into a budget line.</p><span class="pledge__tag">Ministry of Health · 2029</span></li>
          <li class="pledge"><span class="pledge__n">05</span><h3>Free secondary school</h3><p>Free schooling through grade 12, and school meals in every secondary school by 2029.</p><span class="pledge__tag">Ministry of Education · 2029</span></li>
          <li class="pledge"><span class="pledge__n">06</span><h3>Term limits in law</h3><p>Two terms, written into the constitution. Every contract and every audit published, and an opposition chair of the public accounts committee.</p><span class="pledge__tag">The Presidency · 2027</span></li>
        </ol>
      </div>
    </section>

    <section class="section news" id="news">
      <div class="shell">
        <header class="section__head section__head--row">
          <div>
            <p class="eyebrow"><span class="eyebrow__mark" aria-hidden="true"></span>Newsroom</p>
            <h2 class="display">From the press office.</h2>
          </div>
          <a class="link" href="{{B}}news/">All statements and notices</a>
        </header>
        <ul class="news__list">
          <li class="item"><a href="{{B}}news/2027-congress-notice/"><time datetime="2026-11-09">9 November 2026</time><span class="item__kind">Notice</span><h3>Notice of the 2027 congress</h3><p>Nominations for the leadership and the secretariat close on 15 January. Every candidate publishes a declaration of assets within seven days of selection.</p><span class="item__arrow" aria-hidden="true">→</span></a></li>
          <li class="item"><a href="{{B}}news/2026-audit-published/"><time datetime="2026-12-04">4 December 2026</time><span class="item__kind">Record</span><h3>The 2026 audit is published in full</h3><p>214 commitments, 187 delivered, 27 in progress. The full audit, the contract register and the regional breakdown are published together.</p><span class="item__arrow" aria-hidden="true">→</span></a></li>
          <li class="item"><a href="{{B}}news/fouta-water-statement/"><time datetime="2026-11-27">27 November 2026</time><span class="item__kind">Statement</span><h3>Statement on the water dispute in Fouta</h3><p>The Saré pipeline serves 41 villages and 63,000 people. We have asked the regulator to publish the inspection reports in full.</p><span class="item__arrow" aria-hidden="true">→</span></a></li>
        </ul>
      </div>
    </section>

    <section class="section join" id="join">
      <div class="shell join__grid">
        <div class="join__copy">
          <p class="eyebrow eyebrow--light"><span class="eyebrow__mark" aria-hidden="true"></span>Join the Alliance</p>
          <h2 class="display">Every branch meets on the first Saturday.</h2>
          <p class="join__lede">Bring a neighbour. Membership is 2,000 sana a year, or nothing if that is what you can afford. The rule is that nobody is turned away for the fee.</p>
          <div class="join__office">
            <p class="join__label">National Secretariat</p>
            <p>14 Riverside Avenue<br>Kélimane 1042<br>Republic of Solanga</p>
            <p><a href="tel:+2320000000">+232 20 000 000</a><br><a href="mailto:office@dawnalliance.sl">office@dawnalliance.sl</a></p>
            <p class="join__hours">Open Monday to Friday, 9.00-17.00</p>
          </div>
          <div class="join__next">
            <p class="join__label">What happens next</p>
            <ol class="steps">
              <li><b>01</b> A branch officer calls you, usually within a week.</li>
              <li><b>02</b> You are invited to the next first-Saturday meeting in your ward.</li>
              <li><b>03</b> Your membership card is issued at the branch, not by post.</li>
            </ol>
          </div>
        </div>
        <form class="form" data-form novalidate>
          <h3 class="form__title">Membership application</h3>
          <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" type="text" autocomplete="name" required><span class="field__error" data-error-for="f-name"></span></div>
          <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required><span class="field__error" data-error-for="f-email"></span></div>
          <div class="field"><label for="f-region">Region</label><select id="f-region" name="region" required><option value="">Choose your region</option><option>Kélimane</option><option>Ndamba</option><option>Bas-Solanga</option><option>Haut-Solanga</option><option>Fouta</option><option>Moriba</option><option>Îles de la Solanga</option></select><span class="field__error" data-error-for="f-region"></span></div>
          <div class="field"><label for="f-phone">Phone <span>(optional)</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
          <fieldset class="checks"><legend>I would like to</legend><label><input type="checkbox" name="want" value="join" checked> Become a member</label><label><input type="checkbox" name="want" value="volunteer"> Volunteer in my branch</label><label><input type="checkbox" name="want" value="host"> Host a meeting</label></fieldset>
          <label class="consent"><input type="checkbox" name="consent" required> I agree to the party’s data policy and to being contacted about branch meetings.</label>
          <button class="btn btn--submit" type="submit">Send my application</button>
          <p class="form__note" data-form-note role="status"></p>
        </form>
      </div>
    </section>

  `,
};