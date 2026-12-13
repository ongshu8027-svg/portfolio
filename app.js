// data.js의 내용을 화면에 그려 주는 코드입니다. 내용을 바꿀 때는 data.js만 고치면 됩니다.
const $ = (sel) => document.querySelector(sel);

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  });
  [].concat(children).forEach((child) => child && node.append(child));
  return node;
}

// 소개
$("#role").textContent = PROFILE.role;
$("#headline").textContent = PROFILE.headline;
$("#intro").textContent = PROFILE.intro;
$("#github-link").href = PROFILE.github;

// 프로젝트 카드
PROJECTS.forEach((project) => {
  const card = el("button", { class: "card", type: "button" }, [
    el("img", { src: project.cover, alt: `${project.title} 대표 이미지` }),
    el("div", { class: "card-body" }, [
      el("h3", { text: project.title }),
      el("p", { class: "sub", text: project.subtitle }),
      el("p", { class: "meta", text: `${project.period} · ${project.team}` }),
      el("p", { class: "role", text: project.myRole }),
      el("ul", { class: "tags" }, project.stack.slice(0, 6).map((s) => el("li", { text: s }))),
    ]),
  ]);
  card.addEventListener("click", () => openDetail(project));
  $("#project-cards").append(card);
});

// 프로젝트 상세 (팝업)
function openDetail(p) {
  const body = $("#detail-body");
  body.replaceChildren();

  const info = el("dl", { class: "info" }, [
    el("dt", { text: "기간" }), el("dd", { text: p.period }),
    el("dt", { text: "팀" }), el("dd", { text: p.team }),
    el("dt", { text: "담당" }), el("dd", { text: p.myRole }),
    el("dt", { text: "기술" }), el("dd", { text: p.stack.join(", ") }),
    el("dt", { text: "GitHub" }), el("dd", {}, el("a", { href: p.github, target: "_blank", rel: "noopener", text: p.github })),
  ]);

  const features = el("table", {}, p.features.map(([name, desc]) =>
    el("tr", {}, [el("td", { text: name }), el("td", { text: desc })])));

  const screens = el("div", { class: "screens" }, p.screens.map(([src, caption]) =>
    el("figure", {}, [
      el("a", { href: src, target: "_blank", rel: "noopener" }, el("img", { src, alt: caption, loading: "lazy" })),
      el("figcaption", { text: caption }),
    ])));

  const troubles = p.troubles.map((t, i) => {
    const box = el("details", { class: "trouble" }, [
      el("summary", { text: t.title }),
      el("p", {}, [el("b", { text: "문제" }), t.problem]),
      el("p", {}, [el("b", { text: "원인" }), t.cause]),
      el("p", {}, [el("b", { text: "해결" }), t.solution]),
      el("p", {}, [el("b", { text: "배운 점" }), t.lesson]),
      t.link ? el("p", {}, el("a", { href: t.link, target: "_blank", rel: "noopener", text: "관련 커밋 보기 →" })) : null,
    ]);
    if (i === 0) box.open = true;
    return box;
  });

  body.append(el("div", { class: "detail" }, [
    el("h3", { text: p.title }),
    el("p", { class: "sub", text: p.subtitle }),
    el("p", { text: p.summary }),
    info,
    el("h4", { text: "구현 기능" }), features,
    el("h4", { text: "주요 화면" }),
    p.screensNote ? el("p", { class: "note", text: p.screensNote }) : null,
    screens,
    el("h4", { text: "트러블슈팅" }), ...troubles,
  ]));

  $("#detail").showModal();
}

$("#detail .close").addEventListener("click", () => $("#detail").close());
$("#detail").addEventListener("click", (e) => { if (e.target.id === "detail") e.target.close(); });

// 기술
SKILLS.forEach((group) => {
  const dl = el("dl", {}, group.items.flatMap((item) => [
    el("dt", { text: item.name }), el("dd", { text: item.note }),
  ]));
  $("#skill-list").append(el("div", { class: "skill-group" }, [el("h3", { text: group.group }), dl]));
});

// 이력
HISTORY.forEach((h) => {
  $("#history-list").append(el("li", {}, [
    el("div", { class: "period", text: h.period }),
    el("div", { class: "title", text: h.title }),
    h.desc ? el("div", { class: "desc", text: h.desc }) : null,
  ]));
});

// 연락처
const contacts = [
  ["✉️ " + PROFILE.email, "mailto:" + PROFILE.email],
  ["GitHub", PROFILE.github],
];
if (PROFILE.notion) contacts.push(["Notion 포트폴리오", PROFILE.notion]);
contacts.forEach(([label, href]) => {
  $("#contact-list").append(el("a", { href, target: href.startsWith("http") ? "_blank" : "_self", rel: "noopener", text: label }));
});
