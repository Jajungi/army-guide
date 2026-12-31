(function () {
  const data = window.GUIDE;
  const pages = [
    "home",
    "army",
    "before",
    "pack",
    "period",
    "phone",
    "leave",
    "life",
    "memorize",
    "help",
    "sources"
  ];

  const badgeLabel = {
    official: "공식",
    lived: "경험·요약",
    check: "확인 필요"
  };

  const homeKickers = {
    "#army": "01",
    "#before": "02",
    "#pack": "03",
    "#memorize": "04",
    "#phone": "05",
    "#period": "06",
    "#life": "07",
    "#help": "08"
  };

  function badge(kind) {
    return `<span class="badge ${kind}">${badgeLabel[kind] || kind}</span>`;
  }

  function pageHead(title, lead) {
    return `<h1>${title}</h1><p class="lead">${lead}</p>`;
  }

  function article(item) {
    return `<article class="card">
      <div class="card-head">
        <h3>${item.title}</h3>
        ${badge(item.badge)}
      </div>
      <p>${item.body || item.text}</p>
      ${item.source ? `<p class="source">${item.source}</p>` : ""}
    </article>`;
  }

  function list(items) {
    return `<ul class="clean">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }

  function checkedCount() {
    return data.checklist.filter((item) => localStorage.getItem("army-guide-" + item.id) === "1").length;
  }

  function renderHome() {
    const done = checkedCount();
    const total = data.checklist.length;
    const cards = data.homeCards
      .map(
        (card) => `<a class="card" href="${card.href}">
          <span class="kicker">${homeKickers[card.href] || ""}</span>
          <h3>${card.title}</h3>
          <p>${card.text}</p>
        </a>`
      )
      .join("");
    const checks = data.checklist
      .map((item) => {
        const checked = localStorage.getItem("army-guide-" + item.id) === "1";
        return `<label class="check-item ${checked ? "done" : ""}">
          <input type="checkbox" data-check="${item.id}" ${checked ? "checked" : ""} />
          <span>${item.text}</span>
        </label>`;
      })
      .join("");
    document.getElementById("home").innerHTML = `
      <div class="hero">
        <div class="hero-copy">
          <span class="eyebrow">입대 전 안내 · ${data.updated}</span>
          <h1>육군 가기 전에<br />이것부터 보면 됩니다</h1>
          <p>훈련소와 사단 신교대, 준비물, 주차별 교육, 자대 배치, 휴대폰, 꼭 외울 문구를 모아 두었습니다. 공식 안내를 먼저 두고, 경험담은 따로 표시합니다.</p>
          <div class="hero-actions">
            <a class="btn btn-gold" href="#army">육군 입영 보기</a>
            <a class="btn btn-ghost" href="#pack">준비물 보기</a>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat"><span>육군·해병대</span><strong>18개월</strong></div>
          <div class="stat"><span>훈련병 휴대폰</span><strong>휴무일 1시간</strong></div>
          <div class="stat"><span>2026 병장 봉급</span><strong>150만 원</strong></div>
        </div>
      </div>
      <div class="grid">${cards}</div>
      <div class="check-panel" style="margin-top:22px">
        <div class="check-top">
          <div>
            <h2>출발 전 체크</h2>
            <p class="lead" style="margin:4px 0 0">${done} / ${total} 완료 · 이 브라우저에만 저장됩니다.</p>
          </div>
          <div class="check-tools">
            <button type="button" id="reset-check">초기화</button>
          </div>
        </div>
        <div class="progress" aria-hidden="true"><span style="width:${(done / total) * 100}%"></span></div>
        ${checks}
      </div>
      <div class="note"><strong>먼저 볼 것.</strong> 입영 부대 공지가 이 사이트보다 우선입니다. 육군 복무신조 공식 전문은 확인하지 못해 싣지 않았습니다.</div>
    `;
    document.querySelectorAll("[data-check]").forEach((box) => {
      box.addEventListener("change", () => {
        localStorage.setItem("army-guide-" + box.dataset.check, box.checked ? "1" : "0");
        renderHome();
      });
    });
    document.getElementById("reset-check").addEventListener("click", () => {
      data.checklist.forEach((item) => localStorage.removeItem("army-guide-" + item.id));
      renderHome();
    });
  }

  function renderArmy() {
    const weeks = data.army.weeks
      .map(
        (item) => `<article class="week-item">
          <strong>${item.week}</strong>
          <div>
            <b>${item.title}</b>
            <p>${item.text}</p>
          </div>
        </article>`
      )
      .join("");
    document.getElementById("army").innerHTML = `
      ${pageHead("육군 입영과 신병교육", "입영통지서에 육군훈련소가 나오는지, 사단 신병교육대가 나오는지부터 확인하면 됩니다.")}
      <div class="note"><strong>위치는 적지 않습니다.</strong> 가는 길과 집결 시각은 입영통지서와 병무청 입영부대 안내를 보세요. 암구호, 부대 위치, 경계 방식은 다루지 않습니다.</div>
      <div class="grid">${data.army.cards.map(article).join("")}</div>
      <h2>육군훈련소 현역 6주 ${badge("official")}</h2>
      <div class="week-list">${weeks}</div>
      <p class="source">${data.army.weekNote}</p>
      <h2>자대 배치 안내 시기 ${badge("official")}</h2>
      ${tiles(data.army.assign)}
      <h2>후반기 교육 기간 ${badge("official")}</h2>
      <p class="lead">육군훈련소 FAQ가 안내한 병과학교별 기간입니다. 실제 입교 여부와 기간은 특기와 기수에 따라 달라질 수 있습니다.</p>
      ${tiles(data.army.schools)}
    `;
  }

  function renderBefore() {
    document.getElementById("before").innerHTML = `
      ${pageHead("입대 전에 할 일", "검사, 서류, 휴학, 두발처럼 입영 당일 전에 끝나는 일입니다.")}
      <div class="grid">${data.before.map(article).join("")}</div>
    `;
  }

  function renderPack(branch) {
    const current = data.packs[branch] || data.packs.army;
    const tabs = Object.keys(data.packs)
      .map(
        (key) =>
          `<button type="button" data-branch="${key}" class="${key === branch ? "active" : ""}">${data.packs[key].name}</button>`
      )
      .join("");
    document.getElementById("pack").innerHTML = `
      ${pageHead("준비물", "군마다 목록이 다릅니다. 육군 목록은 육군훈련소 기준이고, 사단 신교대는 해당 부대 안내가 우선입니다.")}
      <div class="tabs">${tabs}</div>
      ${current.uncertain ? `<div class="note"><strong>확인 필요.</strong> ${current.notes[0]}</div>` : ""}
      <div class="grid">
        <article class="card pack-required">
          <div class="card-head"><h3>필수</h3>${badge(current.uncertain ? "check" : "official")}</div>
          ${list(current.required)}
        </article>
        <article class="card pack-allowed">
          <div class="card-head"><h3>가져가도 되는 것</h3></div>
          ${list(current.allowed)}
        </article>
        <article class="card pack-banned">
          <div class="card-head"><h3>주의·금지</h3></div>
          ${list(current.banned)}
        </article>
      </div>
      ${current.uncertain ? "" : `<div class="note">${current.notes.join(" ")}</div>`}
      <p class="source">${current.source}</p>
    `;
    document.querySelectorAll("[data-branch]").forEach((btn) => {
      btn.addEventListener("click", () => renderPack(btn.dataset.branch));
    });
  }

  function tiles(rows) {
    return `<div class="stat-grid">${rows
      .map((row) => `<div class="stat-tile"><span>${row[0]}</span><strong>${row[1]}</strong></div>`)
      .join("")}</div>`;
  }

  function renderPeriod() {
    document.getElementById("period").innerHTML = `
      ${pageHead("복무기간, 진급, 월급", "숫자는 공식 안내를 기준으로 적었습니다. 2027 병 봉급은 아직 넣지 않았습니다.")}
      <h2>실제 복무기간 ${badge("official")}</h2>
      ${tiles(data.period.months)}
      ${list(data.period.notes)}
      <h2>진급 최저기간 ${badge("official")}</h2>
      ${tiles(data.period.ranks)}
      ${list(data.period.rankNotes)}
      <h2>2026 월급 ${badge("official")}</h2>
      ${tiles(data.period.pay)}
      ${list(data.period.payNotes)}
    `;
  }

  function renderSimple(id, title, lead, items) {
    document.getElementById(id).innerHTML = `
      ${pageHead(title, lead)}
      <div class="grid">${items.map(article).join("")}</div>
    `;
  }

  const MEMO_KEY = "army-guide-memo";
  let cardIndex = Number(localStorage.getItem("army-guide-memo-index") || 0);
  if (!Number.isInteger(cardIndex) || cardIndex < 0 || cardIndex >= data.memorize.length) cardIndex = 0;
  let revealed = false;
  let memoFilter = "must";
  let memoOrder = data.memorize.map((_, index) => index);
  let touchStartX = 0;

  function memoState() {
    try {
      return JSON.parse(localStorage.getItem(MEMO_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveMemoState(state) {
    localStorage.setItem(MEMO_KEY, JSON.stringify(state));
  }

  function mustCards() {
    return data.memorize.filter((item) => item.must);
  }

  function knownCount(scope) {
    const state = memoState();
    const items = scope === "must" ? mustCards() : data.memorize;
    return items.filter((item) => state[item.id] === "known").length;
  }

  function inMemoScope(item) {
    if (memoFilter === "must" || memoFilter === "left") return item.must;
    return true;
  }

  function visibleMemoIndexes() {
    const state = memoState();
    return memoOrder.filter((index) => {
      const item = data.memorize[index];
      const status = state[item.id];
      if (!inMemoScope(item) && memoFilter !== "known" && memoFilter !== "all") return false;
      if (memoFilter === "must") return item.must;
      if (memoFilter === "left") return item.must && status !== "known";
      if (memoFilter === "known") return status === "known";
      return true;
    });
  }

  function currentMemoIndex() {
    const visible = visibleMemoIndexes();
    if (!visible.length) return -1;
    if (!visible.includes(cardIndex)) cardIndex = visible[0];
    return cardIndex;
  }

  function moveMemo(step) {
    const visible = visibleMemoIndexes();
    if (!visible.length) return;
    const pos = Math.max(0, visible.indexOf(currentMemoIndex()));
    cardIndex = visible[(pos + step + visible.length) % visible.length];
    revealed = false;
    localStorage.setItem("army-guide-memo-index", String(cardIndex));
    renderMemorize();
  }

  function markMemo(status) {
    const index = currentMemoIndex();
    if (index < 0) return;
    const state = memoState();
    state[data.memorize[index].id] = status;
    saveMemoState(state);
    moveMemo(1);
  }

  function renderMemorize() {
    const visible = visibleMemoIndexes();
    const index = currentMemoIndex();
    const known = knownCount("must");
    const total = mustCards().length;
    const filters = [
      ["must", "필수"],
      ["all", "전체"],
      ["left", "남은 필수"],
      ["known", "외운 것"]
    ]
      .map(
        ([id, label]) =>
          `<button type="button" data-filter="${id}" class="${memoFilter === id ? "active" : ""}">${label}</button>`
      )
      .join("");

    if (index < 0) {
      document.getElementById("memorize").innerHTML = `
        ${pageHead("꼭 외워야 하는 것", data.memorizeIntro)}
        <div class="study-bar">
          <div class="study-filters">${filters}</div>
          <div class="study-count">필수 ${known} / ${total} 외움</div>
        </div>
        <div class="note">이 분류에 남은 카드가 없습니다. 필수나 전체를 눌러 다시 보면 됩니다.</div>
      `;
      bindMemoChrome();
      return;
    }

    const card = data.memorize[index];
    const status = memoState()[card.id];
    const pos = visible.indexOf(index) + 1;
    document.getElementById("memorize").innerHTML = `
      ${pageHead("꼭 외워야 하는 것", data.memorizeIntro + " 카드를 누르거나 스페이스로 가린 내용을 확인하세요.")}
      <div class="note">군가 가사는 저작권 때문에 싣지 않았습니다. 입소 후 교육 시간에 배우면 됩니다. 직속상관 이름은 부대마다 달라 여기 적지 않았습니다.</div>
      <div class="study-bar">
        <div class="study-filters">${filters}</div>
        <div class="study-tools">
          <span class="study-count">필수 ${known} / ${total} 외움</span>
          <button type="button" id="shuffle-card">섞기</button>
        </div>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${(known / total) * 100}%"></span></div>
      <div class="flash ${status === "known" ? "known-card" : ""}" id="flash-card" tabindex="0">
        <div class="flash-meta">
          <span>${badge(card.badge)}${card.must ? ' <span class="badge official">필수</span>' : ""}</span>
          <span>${pos} / ${visible.length}</span>
        </div>
        <h2>${card.title}</h2>
        <p class="prompt">${card.hint}</p>
        <div class="answer ${revealed ? "" : "hidden-answer"}" id="flash-answer">${
          revealed ? card.text : "눌러서 내용 보기"
        }</div>
        <p class="flash-hint">카드 누르기 · 스페이스 보기 · ← → 넘기기</p>
        <p class="source">${card.source}</p>
        <div class="flash-actions">
          <button type="button" id="prev-card">이전</button>
          <button type="button" class="primary" id="toggle-card">${revealed ? "가리기" : "보기"}</button>
          <button type="button" id="next-card">다음</button>
        </div>
        ${
          revealed
            ? `<div class="flash-grade">
                <button type="button" class="again" id="again-card">다시 볼게</button>
                <button type="button" class="known" id="known-card">외웠다</button>
              </div>`
            : ""
        }
      </div>
      <h2>목록에서 고르기</h2>
      <div class="memo-list">
        ${data.memorize
          .map((item, itemIndex) => {
            if (memoFilter === "must" || memoFilter === "left") {
              if (!item.must) return "";
            }
            const itemStatus = memoState()[item.id];
            return `<button type="button" data-memo="${itemIndex}" class="${itemIndex === index ? "current" : ""}">
              <span>${item.must ? "필수 · " : ""}${item.title}</span>
              <small>${itemStatus === "known" ? "외움" : "남음"}</small>
            </button>`;
          })
          .join("")}
      </div>
    `;
    bindMemoChrome();
    bindMemoCard();
  }

  function bindMemoChrome() {
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        memoFilter = btn.dataset.filter;
        revealed = false;
        renderMemorize();
      });
    });
    const shuffle = document.getElementById("shuffle-card");
    if (shuffle) {
      shuffle.addEventListener("click", () => {
        memoOrder = memoOrder
          .map((value) => ({ value, sort: Math.random() }))
          .sort((a, b) => a.sort - b.sort)
          .map((item) => item.value);
        revealed = false;
        renderMemorize();
      });
    }
  }

  function bindMemoCard() {
    const toggle = () => {
      revealed = !revealed;
      renderMemorize();
    };
    document.getElementById("toggle-card").addEventListener("click", toggle);
    document.getElementById("flash-answer").addEventListener("click", toggle);
    document.getElementById("prev-card").addEventListener("click", () => moveMemo(-1));
    document.getElementById("next-card").addEventListener("click", () => moveMemo(1));
    const again = document.getElementById("again-card");
    const known = document.getElementById("known-card");
    if (again) again.addEventListener("click", () => markMemo("again"));
    if (known) known.addEventListener("click", () => markMemo("known"));
    document.querySelectorAll("[data-memo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cardIndex = Number(btn.dataset.memo);
        if (memoFilter === "known") memoFilter = data.memorize[cardIndex].must ? "must" : "all";
        revealed = false;
        localStorage.setItem("army-guide-memo-index", String(cardIndex));
        renderMemorize();
        document.getElementById("flash-card").focus();
      });
    });
    const card = document.getElementById("flash-card");
    card.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    card.addEventListener("touchend", (event) => {
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) < 50) return;
      moveMemo(delta < 0 ? 1 : -1);
    }, { passive: true });
    card.focus();
  }

  function helpPhone(text) {
    const patterns = [/\(\d{2,3}\)\s*\d{3,4}-\d{4}/, /\d{4}-\d{4}/, /\b\d{4}\b/, /\b\d{3}\b/];
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) return match[0];
    }
    return "";
  }

  function renderHelp() {
    document.getElementById("help").innerHTML = `
      ${pageHead("힘들 때 연락할 곳", "구타, 폭언, 성 관련 문제, 적응 문제는 혼자 참지 말고 공식 창구를 쓰면 됩니다.")}
      <div class="grid">${data.help
        .map((item) => {
          const phone = helpPhone(item.text);
          return `<article class="card help-card">
            <div class="card-head"><h3>${item.title}</h3>${badge(item.badge)}</div>
            <p>${item.text}</p>
            ${phone ? `<span class="phone">${phone}</span>` : ""}
          </article>`;
        })
        .join("")}</div>
    `;
  }

  function renderSources() {
    document.getElementById("sources").innerHTML = `
      ${pageHead("출처", "읽은 페이지만 적었습니다. 인스타 글은 공식 안내를 대신하지 않습니다.")}
      <div class="grid">
        ${data.sources
          .map(
            (item) => `<article class="card source-card"><h3>${item.name}</h3><p><a href="${item.url}" target="_blank" rel="noreferrer">원문 열기</a></p></article>`
          )
          .join("")}
      </div>
    `;
  }

  function collectSearchItems() {
    const items = [];
    data.army.cards.forEach((item) => items.push({ page: "army", title: item.title, text: item.body }));
    data.army.weeks.forEach((item) => items.push({ page: "army", title: item.week + " " + item.title, text: item.text }));
    data.before.forEach((item) => items.push({ page: "before", title: item.title, text: item.body }));
    Object.values(data.packs).forEach((pack) => {
      items.push({
        page: "pack",
        title: pack.name + " 준비물",
        text: pack.required.concat(pack.allowed, pack.banned, pack.notes).join(" ")
      });
    });
    data.phone.forEach((item) => items.push({ page: "phone", title: item.title, text: item.body }));
    data.leave.forEach((item) => items.push({ page: "leave", title: item.title, text: item.body }));
    data.life.forEach((item) => items.push({ page: "life", title: item.title, text: item.body }));
    data.memorize.forEach((item) => items.push({ page: "memorize", title: item.title, text: item.text }));
    data.help.forEach((item) => items.push({ page: "help", title: item.title, text: item.text }));
    items.push({ page: "period", title: "복무기간 월급 진급", text: JSON.stringify(data.period) });
    return items;
  }

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const hits = collectSearchItems().filter(
      (item) => item.title.toLowerCase().includes(q) || item.text.toLowerCase().includes(q)
    );
    document.getElementById("search-results").innerHTML = `
      ${pageHead("검색 결과", `“${query}”에 대한 결과 ${hits.length}건`)}
      <div class="grid">
        ${
          hits.length
            ? hits
                .map(
                  (item) => `<a class="card" href="#${item.page}"><h3>${item.title}</h3><p>${item.text.slice(0, 140)}</p></a>`
                )
                .join("")
            : `<article class="card"><p>맞는 내용이 없습니다.</p></article>`
        }
      </div>
    `;
  }

  function resetScroll() {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }

  function show(page) {
    const searchPage = document.getElementById("search-results");
    pages.forEach((id) => {
      document.getElementById(id).hidden = id !== page;
    });
    searchPage.hidden = true;
    document.querySelectorAll(".nav a, .dock a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + page);
    });
  }

  function route() {
    const query = document.getElementById("search").value;
    if (query.trim()) {
      pages.forEach((id) => {
        document.getElementById(id).hidden = true;
      });
      document.getElementById("search-results").hidden = false;
      document.querySelectorAll(".nav a, .dock a").forEach((link) => link.classList.remove("active"));
      renderSearch(query);
      resetScroll();
      return;
    }
    const page = (location.hash || "#home").slice(1);
    const current = pages.includes(page) ? page : "home";
    if (current === "home") renderHome();
    if (current === "army") renderArmy();
    if (current === "before") renderBefore();
    if (current === "pack") renderPack("army");
    if (current === "period") renderPeriod();
    if (current === "phone") renderSimple("phone", "휴대폰과 편지", "훈련병 연락, 손편지, 소포, 자대 사용 시간을 나눠 적었습니다.", data.phone);
    if (current === "leave") renderSimple("leave", "휴가와 면회", "공식 휴가 제도와 훈련소·신교대 수료 면회를 정리했습니다.", data.leave);
    if (current === "life") renderSimple("life", "훈련과 복무 생활", "지급품, 식사, 특기, 후반기, 일과, 자기개발처럼 복무 중에 자주 찾는 내용입니다.", data.life);
    if (current === "memorize") renderMemorize();
    if (current === "help") renderHelp();
    if (current === "sources") renderSources();
    show(current);
    resetScroll();
  }

  window.addEventListener("hashchange", () => {
    document.getElementById("search").value = "";
    route();
  });
  window.addEventListener("load", resetScroll);
  document.getElementById("search").addEventListener("input", route);
  document.addEventListener("keydown", (event) => {
    if (document.getElementById("memorize").hidden) return;
    if (document.getElementById("search").value.trim()) return;
    const tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      revealed = !revealed;
      renderMemorize();
    }
    if (event.key === "ArrowRight") moveMemo(1);
    if (event.key === "ArrowLeft") moveMemo(-1);
  });
  route();
})();
