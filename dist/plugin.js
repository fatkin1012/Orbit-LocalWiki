import s, { useState as $, useRef as H, useEffect as K, useMemo as De, useCallback as oe } from "react";
import { createRoot as ta } from "react-dom/client";
const vt = [
  {
    id: "blank",
    label: "Blank entry",
    title: "",
    tags: "",
    requirement: "",
    steps: ""
  },
  {
    id: "incident",
    label: "SAP incident",
    title: "",
    tags: "incident",
    requirement: `Symptom:
Impact:
Environment:`,
    steps: `1. Reproduce
2. Check /n monitoring
3. Root cause
4. Fix
5. Verify`
  },
  {
    id: "howto",
    label: "How-to guide",
    title: "",
    tags: "howto",
    requirement: `Goal:
Prerequisites:`,
    steps: `1. Step one
2. Step two
3. Verify result`
  },
  {
    id: "meeting",
    label: "Meeting note",
    title: "",
    tags: "meeting",
    requirement: `Attendees:
Agenda:`,
    steps: `- [ ] Action item
- Decision:
- Follow-up:`
  }
], aa = (a) => new Promise((e, t) => {
  const r = new FileReader();
  r.onload = () => {
    typeof r.result == "string" ? e(r.result) : t(new Error("invalid file result"));
  }, r.onerror = () => t(new Error("file read error")), r.readAsDataURL(a);
});
function ra({ onSubmit: a }) {
  const [e, t] = $(""), [r, n] = $(""), [i, o] = $(""), [l, c] = $(""), [u, C] = $(""), [U, G] = $([]), [se, M] = $(!1), [V, Q] = $(!1), O = H(0), v = H(null), k = async (w) => {
    const _ = w.filter((I) => I.type.startsWith("image/"));
    if (_.length)
      try {
        const I = await Promise.all(_.map(aa));
        G((Y) => [...Y, ...I]);
      } catch (I) {
        console.error("failed to add images", I);
      }
  }, h = (w) => {
    const _ = Array.from(w.clipboardData?.files ?? []);
    _.length && (w.preventDefault(), k(_));
  }, S = (w) => {
    const _ = vt.find((I) => I.id === w);
    !_ || _.id === "blank" || (o(_.tags), c(_.requirement), C(_.steps));
  }, F = async (w) => {
    w.preventDefault();
    const _ = e.trim();
    if (!_ || se) return;
    const I = r.split(",").map((J) => J.trim()).filter(Boolean), Y = i.split(",").map((J) => J.trim()).filter(Boolean);
    M(!0);
    try {
      await a({
        title: _,
        tCodes: I,
        tags: Y,
        requirement: l,
        steps: u,
        images: U
      }), t(""), n(""), o(""), c(""), C(""), G([]);
    } finally {
      M(!1);
    }
  };
  return /* @__PURE__ */ s.createElement("form", { className: "task-form", onSubmit: F }, /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Template"), /* @__PURE__ */ s.createElement(
    "select",
    {
      defaultValue: "blank",
      onChange: (w) => {
        S(w.target.value), w.target.value = "blank";
      }
    },
    vt.map((w) => /* @__PURE__ */ s.createElement("option", { key: w.id, value: w.id }, w.label))
  )), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Title"), /* @__PURE__ */ s.createElement("input", { value: e, onChange: (w) => t(w.target.value), placeholder: "Entry title" })), /* @__PURE__ */ s.createElement("div", { className: "form-row" }, /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "T-Codes"), /* @__PURE__ */ s.createElement(
    "input",
    {
      value: r,
      onChange: (w) => n(w.target.value),
      placeholder: "SE16, MM03"
    }
  )), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Tags"), /* @__PURE__ */ s.createElement(
    "input",
    {
      value: i,
      onChange: (w) => o(w.target.value),
      placeholder: "sap, printer"
    }
  ))), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Description"), /* @__PURE__ */ s.createElement(
    "textarea",
    {
      value: l,
      onChange: (w) => c(w.target.value),
      placeholder: "What are we solving?"
    }
  )), /* @__PURE__ */ s.createElement("div", { className: "field steps-field" }, /* @__PURE__ */ s.createElement("label", null, "Steps (Markdown supported)"), /* @__PURE__ */ s.createElement(
    "textarea",
    {
      className: "steps-input",
      value: u,
      onChange: (w) => C(w.target.value),
      placeholder: "1. Step one\n- [ ] Check item\n`code` **bold**"
    }
  )), /* @__PURE__ */ s.createElement(
    "div",
    {
      className: `field attach-field ${V ? "drag-over" : ""}`,
      onPaste: h,
      onDragOver: (w) => w.preventDefault(),
      onDragEnter: (w) => {
        w.preventDefault(), O.current += 1, Q(!0);
      },
      onDragLeave: (w) => {
        w.preventDefault(), O.current -= 1, O.current <= 0 && (O.current = 0, Q(!1));
      },
      onDrop: (w) => {
        w.preventDefault(), Q(!1), O.current = 0, k(Array.from(w.dataTransfer.files));
      },
      tabIndex: 0
    },
    /* @__PURE__ */ s.createElement("div", { className: "images-head" }, /* @__PURE__ */ s.createElement("span", { className: "images-label" }, "Screenshots (optional)"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => v.current?.click() }, "Add Image"), /* @__PURE__ */ s.createElement("span", { className: "muted small-text" }, "or paste / drop")),
    /* @__PURE__ */ s.createElement(
      "input",
      {
        ref: v,
        type: "file",
        accept: "image/*",
        multiple: !0,
        style: { display: "none" },
        onChange: (w) => {
          const _ = Array.from(w.target.files ?? []);
          w.target.value = "", k(_);
        }
      }
    ),
    U.length ? /* @__PURE__ */ s.createElement("div", { className: "attach-previews" }, U.map((w, _) => /* @__PURE__ */ s.createElement("div", { className: "attach-preview", key: `draft-${_}` }, /* @__PURE__ */ s.createElement("img", { src: w, alt: `attachment-${_}` }), /* @__PURE__ */ s.createElement("div", { className: "image-actions" }, /* @__PURE__ */ s.createElement(
      "button",
      {
        type: "button",
        "aria-label": "Remove image",
        onClick: () => G((I) => I.filter((Y, J) => J !== _))
      },
      "−"
    ))))) : /* @__PURE__ */ s.createElement("div", { className: "attach-hint" }, "Drop or paste images here")
  ), /* @__PURE__ */ s.createElement("div", { className: "actions" }, /* @__PURE__ */ s.createElement("button", { type: "submit", disabled: se || !e.trim() }, se ? "Saving…" : "Save entry")));
}
const Vt = (a) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Re = (a, e) => {
  const t = e.trim();
  if (!t || !a) return a;
  const r = new RegExp(`(${Vt(t)})`, "gi");
  return a.split(r).map(
    (n, i) => n.toLowerCase() === t.toLowerCase() ? /* @__PURE__ */ s.createElement("mark", { className: "search-hit", key: `hit-${i}` }, n) : /* @__PURE__ */ s.createElement(s.Fragment, { key: `text-${i}` }, n)
  );
}, ze = (a, e) => {
  const t = e.trim();
  if (!t || !a) return 0;
  const r = new RegExp(Vt(t), "gi");
  return (a.match(r) ?? []).length;
}, na = /^https?:\/\//i;
function Ie(a, e) {
  const t = [], r = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|~~[^~]+~~|\[[^\]]+\]\([^)]+\))/g;
  let n = 0, i, o = 0;
  for (; i = r.exec(a); ) {
    i.index > n && t.push(a.slice(n, i.index));
    const l = i[0], c = `${e}-${o++}`;
    if (l.startsWith("`"))
      t.push(/* @__PURE__ */ s.createElement("code", { key: c }, l.slice(1, -1)));
    else if (l.startsWith("**"))
      t.push(/* @__PURE__ */ s.createElement("strong", { key: c }, l.slice(2, -2)));
    else if (l.startsWith("~~"))
      t.push(/* @__PURE__ */ s.createElement("del", { key: c }, l.slice(2, -2)));
    else if (l.startsWith("*"))
      t.push(/* @__PURE__ */ s.createElement("em", { key: c }, l.slice(1, -1)));
    else {
      const u = l.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      u && na.test(u[2]) ? t.push(
        /* @__PURE__ */ s.createElement("a", { key: c, href: u[2], target: "_blank", rel: "noopener noreferrer" }, u[1])
      ) : t.push(l);
    }
    n = i.index + l.length;
  }
  return n < a.length && t.push(a.slice(n)), t;
}
const ia = (a) => /^\s*(```|#{1,6}\s|[-*]\s|\d+[.)]\s|>\s|-{3,}\s*$|\*{3,}\s*$)/.test(a);
function sa(a) {
  const e = (a || "").replace(/\r\n/g, `
`).split(`
`), t = [];
  let r = 0, n = 0;
  for (; r < e.length; ) {
    const i = e[r];
    if (!i.trim()) {
      r += 1;
      continue;
    }
    if (i.trimStart().startsWith("```")) {
      const c = [];
      for (r += 1; r < e.length && !e[r].trimStart().startsWith("```"); )
        c.push(e[r]), r += 1;
      r += 1, t.push(
        /* @__PURE__ */ s.createElement("pre", { key: `pre-${n++}` }, /* @__PURE__ */ s.createElement("code", null, c.join(`
`)))
      );
      continue;
    }
    const o = i.match(/^(#{1,6})\s+(.*)$/);
    if (o) {
      const u = `h${Math.min(6, o[1].length)}`;
      t.push(/* @__PURE__ */ s.createElement(u, { key: `h-${n++}` }, Ie(o[2], `h-${n}`))), r += 1;
      continue;
    }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(i)) {
      t.push(/* @__PURE__ */ s.createElement("hr", { key: `hr-${n++}` })), r += 1;
      continue;
    }
    if (/^\s*[-*]\s+\[[ xX]\]\s+/.test(i)) {
      const c = [];
      for (; r < e.length && /^\s*[-*]\s+\[[ xX]\]\s+/.test(e[r]); ) {
        const u = e[r].match(/^\s*[-*]\s+\[([ xX])\]\s+(.*)$/);
        u && c.push(
          /* @__PURE__ */ s.createElement("li", { key: `task-${n++}`, className: "md-task" }, /* @__PURE__ */ s.createElement("input", { type: "checkbox", checked: u[1].toLowerCase() === "x", readOnly: !0 }), " ", Ie(u[2], `task-${n}`))
        ), r += 1;
      }
      t.push(/* @__PURE__ */ s.createElement("ul", { key: `ul-task-${n++}`, className: "md-checklist" }, c));
      continue;
    }
    if (/^\s*[-*]\s+/.test(i)) {
      const c = [];
      for (; r < e.length && /^\s*[-*]\s+/.test(e[r]) && !/\[[ xX]\]/.test(e[r]); )
        c.push(/* @__PURE__ */ s.createElement("li", { key: `li-${n++}` }, Ie(e[r].replace(/^\s*[-*]\s+/, ""), `li-${n}`))), r += 1;
      t.push(/* @__PURE__ */ s.createElement("ul", { key: `ul-${n++}` }, c));
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(i)) {
      const c = [];
      for (; r < e.length && /^\s*\d+[.)]\s+/.test(e[r]); )
        c.push(/* @__PURE__ */ s.createElement("li", { key: `oli-${n++}` }, Ie(e[r].replace(/^\s*\d+[.)]\s+/, ""), `oli-${n}`))), r += 1;
      t.push(/* @__PURE__ */ s.createElement("ol", { key: `ol-${n++}` }, c));
      continue;
    }
    if (i.startsWith("> ")) {
      const c = [];
      for (; r < e.length && e[r].startsWith("> "); )
        c.push(e[r].slice(2)), r += 1;
      t.push(
        /* @__PURE__ */ s.createElement("blockquote", { key: `quote-${n++}` }, Ie(c.join(" "), `quote-${n}`))
      );
      continue;
    }
    const l = [i];
    for (r += 1; r < e.length && e[r].trim() && !ia(e[r]); )
      l.push(e[r]), r += 1;
    t.push(/* @__PURE__ */ s.createElement("p", { key: `p-${n++}` }, Ie(l.join(" "), `p-${n}`)));
  }
  return t.length ? /* @__PURE__ */ s.createElement("div", { className: "markdown-body" }, t) : /* @__PURE__ */ s.createElement("p", { className: "muted" }, "(empty)");
}
const oa = (a) => new Promise((e, t) => {
  const r = new FileReader();
  r.onload = () => {
    typeof r.result == "string" ? e(r.result) : t(new Error("invalid file result"));
  }, r.onerror = () => t(new Error("file read error")), r.readAsDataURL(a);
}), la = (a, e) => a.startsWith("data:") ? a : e(a), yt = (a) => a ? new Date(a).toLocaleString() : "";
function ca({
  task: a,
  mode: e,
  query: t,
  resolveImage: r,
  onUpdate: n,
  onDeleteTask: i,
  onDeleteImage: o,
  onRestore: l,
  onPin: c,
  onArchive: u,
  onTagClick: C,
  onOpenViewer: U,
  onAddImages: G,
  onRemoveImage: se
}) {
  const M = e !== "active" || !!t.trim(), [V, Q] = $(a.requirement ?? ""), [O, v] = $(a.steps ?? ""), [k, h] = $("idle"), [S, F] = $(!1), [w, _] = $(!1), [I, Y] = $((a.tags ?? []).join(", ")), [J, ee] = $(!1), [B, re] = $(""), [X, te] = $(""), le = H(!1), pe = H(null);
  K(() => {
    le.current || (Q(a.requirement ?? ""), v(a.steps ?? ""));
  }, [a.id, a.requirement, a.steps]), K(() => {
    if (V === (a.requirement ?? "") && O === (a.steps ?? ""))
      return;
    h("pending");
    const b = window.setTimeout(() => {
      n(a.id, (E) => ({ ...E, requirement: V, steps: O })), h("saved"), window.setTimeout(() => h((E) => E === "saved" ? "idle" : E), 1400);
    }, 700);
    return () => window.clearTimeout(b);
  }, [V, O, a.id, a.requirement, a.steps, n]), K(() => {
    if (!X) return;
    const b = window.setTimeout(() => te(""), 1800);
    return () => window.clearTimeout(b);
  }, [X]);
  const me = a.images ?? [], ne = me.map((b) => la(b, r)), fe = async (b) => {
    const E = b.filter((D) => D.type.startsWith("image/"));
    if (E.length)
      try {
        const D = await Promise.all(E.map(oa));
        await G(a.id, D);
      } catch (D) {
        console.error("[sapwiki] add images failed", D), te("Failed to add image");
      }
  }, xe = async (b) => {
    try {
      const E = await (await fetch(b)).blob(), D = window.ClipboardItem;
      if (!D || !navigator.clipboard?.write) throw new Error("clipboard unavailable");
      await navigator.clipboard.write([new D({ [E.type || "image/png"]: E })]), te("Image copied");
    } catch (E) {
      console.warn("[sapwiki] copy image failed", E), te("Copy not supported");
    }
  }, _e = (b, E) => {
    const D = document.createElement("a");
    D.href = b, D.download = `${a.title.replace(/[^\w.-]+/g, "_") || "image"}-${E + 1}.png`, D.click();
  }, p = async () => {
    const b = [
      `# ${a.title}`,
      a.tags?.length ? `Tags: ${a.tags.join(", ")}` : "",
      a.tCodes?.length ? `T-Codes: ${a.tCodes.join(", ")}` : a.tCode ? `T-Code: ${a.tCode}` : "",
      "",
      "## Description",
      V || "",
      "",
      "## Steps",
      O || ""
    ].filter((E, D, Ce) => E || Ce[D - 1] !== "");
    try {
      await navigator.clipboard.writeText(b.join(`
`)), te("Markdown copied");
    } catch (E) {
      console.error("[sapwiki] copy markdown failed", E), te("Copy failed");
    }
  }, x = () => {
    const b = I.split(",").map((E) => E.trim()).filter(Boolean);
    n(a.id, (E) => ({ ...E, tags: b })), _(!1);
  }, P = () => {
    const b = [...a.tCodes ?? []];
    a.tCode && !b.includes(a.tCode) && b.unshift(a.tCode), re(b.join(", ")), ee(!0);
  }, z = () => {
    const b = B.split(",").map((E) => E.trim()).filter(Boolean);
    n(a.id, (E) => ({ ...E, tCodes: b, tCode: "" })), ee(!1);
  }, Ee = yt(a.updatedAt ?? a.createdAt);
  return /* @__PURE__ */ s.createElement("article", { className: `card task-card ${a.pinned ? "is-pinned" : ""} ${e !== "active" ? "is-readonly" : ""}` }, /* @__PURE__ */ s.createElement("header", { className: "task-header" }, /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("div", { className: "eyebrow" }, yt(a.createdAt), a.updatedAt && a.updatedAt !== a.createdAt ? ` · updated ${Ee}` : ""), /* @__PURE__ */ s.createElement("h3", null, t.trim() ? Re(a.title, t) : a.title), /* @__PURE__ */ s.createElement("div", { className: "tags" }, a.tCode ? /* @__PURE__ */ s.createElement("span", { className: "pill" }, t.trim() ? Re(a.tCode, t) : a.tCode) : null, (a.tCodes ?? []).map((b) => /* @__PURE__ */ s.createElement("span", { key: `${a.id}-${b}`, className: "pill" }, t.trim() ? Re(b, t) : b)), J ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(
    "input",
    {
      className: "edit-tcodes-input",
      value: B,
      onChange: (b) => re(b.target.value),
      placeholder: "SE16, MM03"
    }
  ), /* @__PURE__ */ s.createElement("div", { className: "edit-actions" }, /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: z }, "Save"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => ee(!1) }, "Cancel"))) : e === "active" && /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: P }, "Edit T-Codes"), (a.tags ?? []).map((b) => /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      key: `${a.id}-tag-${b}`,
      className: "pill pill-tag",
      onClick: () => C(b),
      title: "Filter by this tag"
    },
    "#",
    t.trim() ? Re(b, t) : b
  )), w ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(
    "input",
    {
      className: "edit-tcodes-input",
      value: I,
      onChange: (b) => Y(b.target.value),
      placeholder: "sap, printer, network"
    }
  ), /* @__PURE__ */ s.createElement("div", { className: "edit-actions" }, /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: x }, "Save"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => _(!1) }, "Cancel"))) : e === "active" && /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      className: "ghost small",
      onClick: () => {
        Y((a.tags ?? []).join(", ")), _(!0);
      }
    },
    a.tags?.length ? "Edit tags" : "Add tags"
  ))), /* @__PURE__ */ s.createElement("div", { className: "task-actions" }, e === "trash" ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => l(a.id) }, "Restore"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => i(a) }, "Delete forever")) : /* @__PURE__ */ s.createElement(s.Fragment, null, e === "active" && /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      className: `ghost small ${a.pinned ? "active" : ""}`,
      onClick: () => c(a.id),
      title: a.pinned ? "Unpin" : "Pin"
    },
    a.pinned ? "Unpin" : "Pin"
  ), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: p, title: "Copy as Markdown" }, "MD"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => u(a.id) }, e === "archived" ? "Unarchive" : "Archive"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => i(a) }, "Delete")))), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Description"), M ? /* @__PURE__ */ s.createElement("div", { className: "notes-readonly" }, a.requirement?.trim() ? Re(a.requirement, t) : /* @__PURE__ */ s.createElement("span", { className: "muted" }, "(empty)")) : /* @__PURE__ */ s.createElement(
    "textarea",
    {
      value: V,
      onChange: (b) => Q(b.target.value),
      onFocus: () => {
        le.current = !0;
      },
      onBlur: () => {
        le.current = !1;
      },
      rows: 3
    }
  )), /* @__PURE__ */ s.createElement("div", { className: "field notes-field" }, /* @__PURE__ */ s.createElement("div", { className: "field-head" }, /* @__PURE__ */ s.createElement("label", null, "Steps / Notes"), e === "active" && !t.trim() && /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => F((b) => !b) }, S ? "Edit" : "Preview")), M ? /* @__PURE__ */ s.createElement("div", { className: "notes-readonly notes-readonly-tall" }, a.steps?.trim() ? Re(a.steps, t) : /* @__PURE__ */ s.createElement("span", { className: "muted" }, "(empty)")) : S ? /* @__PURE__ */ s.createElement("div", { className: "notes-readonly notes-readonly-tall markdown-wrap" }, sa(O)) : /* @__PURE__ */ s.createElement(
    "textarea",
    {
      className: "notes-input",
      value: O,
      onChange: (b) => v(b.target.value),
      onFocus: () => {
        le.current = !0;
      },
      onBlur: () => {
        le.current = !1;
      },
      placeholder: "Supports Markdown: **bold**, `code`, - lists, - [ ] tasks"
    }
  )), /* @__PURE__ */ s.createElement(
    "div",
    {
      className: "field images",
      onPaste: (b) => {
        const E = Array.from(b.clipboardData?.files ?? []).filter((D) => D.type.startsWith("image/"));
        E.length && (b.preventDefault(), fe(E));
      },
      onDragOver: (b) => {
        e === "active" && b.preventDefault();
      },
      onDrop: (b) => {
        if (e !== "active") return;
        b.preventDefault();
        const E = Array.from(b.dataTransfer.files).filter((D) => D.type.startsWith("image/"));
        E.length && fe(E);
      }
    },
    /* @__PURE__ */ s.createElement("div", { className: "images-head" }, /* @__PURE__ */ s.createElement("span", { className: "images-label" }, "Image(s)"), e === "active" && /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => pe.current?.click() }, "Add Image"), e === "active" && /* @__PURE__ */ s.createElement("span", { className: "muted small-text" }, "or paste / drop")),
    e === "active" && /* @__PURE__ */ s.createElement(
      "input",
      {
        ref: pe,
        type: "file",
        accept: "image/*",
        multiple: !0,
        style: { display: "none" },
        onChange: (b) => {
          const E = Array.from(b.target.files ?? []);
          b.target.value = "", fe(E);
        }
      }
    ),
    ne.length ? /* @__PURE__ */ s.createElement("div", { className: "image-row" }, me.map((b, E) => /* @__PURE__ */ s.createElement("div", { className: "attach-preview", key: `${a.id}-img-${E}` }, /* @__PURE__ */ s.createElement(
      "img",
      {
        src: ne[E],
        alt: `${a.title} ${E + 1}`,
        className: "preview clickable",
        loading: "lazy",
        decoding: "async",
        onClick: () => {
          const D = ne.filter(Boolean);
          D.length && U(a.id, D, Math.min(E, D.length - 1), a.title);
        }
      }
    ), /* @__PURE__ */ s.createElement("div", { className: "image-actions" }, /* @__PURE__ */ s.createElement("button", { type: "button", "aria-label": "Download image", onClick: () => _e(ne[E], E) }, "↓"), /* @__PURE__ */ s.createElement("button", { type: "button", "aria-label": "Copy image", onClick: () => void xe(ne[E]) }, "⧉"), e === "active" && /* @__PURE__ */ s.createElement(
      "button",
      {
        type: "button",
        "aria-label": "Delete image",
        onClick: () => o(a, b)
      },
      "−"
    ))))) : /* @__PURE__ */ s.createElement("div", { className: "attach-hint" }, "No images")
  ), /* @__PURE__ */ s.createElement("div", { className: "card-foot" }, /* @__PURE__ */ s.createElement("span", { className: `save-status ${k}` }, k === "pending" ? "Saving…" : k === "saved" ? "Saved" : ""), X ? /* @__PURE__ */ s.createElement("span", { className: "notice" }, X) : null));
}
function da(a) {
  const { tasks: e, mode: t, query: r } = a;
  if (!e.length) {
    const n = r.trim() ? "No entries match this search." : t === "trash" ? "Trash is empty." : t === "archived" ? "No archived entries." : "Add a new entry or import from your legacy backup.";
    return /* @__PURE__ */ s.createElement("div", { className: "empty card" }, /* @__PURE__ */ s.createElement("h3", null, r.trim() ? "No results" : t === "trash" ? "Trash" : "No entries yet"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, n));
  }
  return /* @__PURE__ */ s.createElement("div", { className: "task-grid" }, e.map((n) => /* @__PURE__ */ s.createElement(ca, { key: n.id, task: n, mode: t, query: r, ...a })));
}
function ua(a) {
  let e = a ? a.parentElement : null;
  for (; e; ) {
    if (e instanceof HTMLElement) {
      const r = window.getComputedStyle(e), n = /(auto|scroll|overlay)/.test(r.overflowY) && e.scrollHeight > e.clientHeight + 1, i = /(auto|scroll|overlay)/.test(r.overflowX) && e.scrollWidth > e.clientWidth + 1;
      if (n || i)
        return e;
    }
    const t = e.getRootNode();
    e = t instanceof ShadowRoot ? t.host : e.parentNode;
  }
  return null;
}
function Bt({ className: a, children: e, labelledBy: t, onBackdrop: r }) {
  const n = H(null);
  return K(() => {
    const i = n.current;
    if (!i) return;
    const o = ua(i);
    if (!o || o === document.documentElement || o === document.body)
      return;
    const l = () => {
      i.style.position = "absolute", i.style.top = `${o.scrollTop}px`, i.style.left = `${o.scrollLeft}px`, i.style.width = `${o.clientWidth}px`, i.style.height = `${o.clientHeight}px`, i.style.right = "auto", i.style.bottom = "auto", i.style.setProperty("--pv-vh", `${o.clientHeight * 0.01}px`);
    };
    return l(), o.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("resize", l), () => {
      o.removeEventListener("scroll", l), window.removeEventListener("resize", l), i.style.removeProperty("--pv-vh");
    };
  }, []), /* @__PURE__ */ s.createElement(
    "div",
    {
      ref: n,
      className: a,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": t,
      onMouseDown: (i) => {
        i.target === i.currentTarget && r?.();
      }
    },
    e
  );
}
function pa({
  isOpen: a,
  images: e,
  initialIndex: t,
  title: r = "",
  onClose: n,
  onSaveAnnotated: i
}) {
  const [o, l] = $(t), [c, u] = $(!1), [C, U] = $(!1), [G, se] = $("#ff3344"), [M, V] = $(4), [Q, O] = $(0), [v, k] = $(!1), h = H(null), S = H(null), F = H(!1), w = H(!1), _ = H(null), I = H([]), Y = () => {
    const p = [
      window.visualViewport?.height ?? 0,
      window.innerHeight,
      document.documentElement?.clientHeight ?? 0
    ].filter((x) => Number.isFinite(x) && x > 0);
    return p.length ? Math.min(...p) : window.innerHeight;
  }, J = () => {
    const p = Y() * 0.01;
    document.documentElement.style.setProperty("--pv-vh", `${p}px`);
  }, ee = De(() => e[o], [e, o]);
  K(() => {
    a && (l(t), u(!1), U(!1));
  }, [t, a]), K(() => {
    if (!a) return;
    const p = (x) => {
      x.key === "Escape" && n(), x.key === "ArrowRight" && l((P) => (P + 1) % e.length), x.key === "ArrowLeft" && l((P) => (P - 1 + e.length) % e.length);
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [e.length, a, n]);
  const B = () => {
    const p = S.current;
    if (!p) return;
    const x = p.toDataURL("image/png");
    I.current[I.current.length - 1] !== x && (I.current = [...I.current, x], O(I.current.length - 1));
  }, re = () => {
    const p = h.current, x = S.current;
    if (!p || !x) return;
    x.width = p.clientWidth, x.height = p.clientHeight;
    const P = x.getContext("2d");
    P && (P.clearRect(0, 0, x.width, x.height), I.current = [x.toDataURL("image/png")], O(0));
  };
  K(() => {
    if (!a) return;
    J();
    const p = () => {
      J(), re();
    }, x = window.visualViewport;
    window.addEventListener("resize", p), x?.addEventListener("resize", p);
    const P = window.requestAnimationFrame(p), z = window.setTimeout(p, 120);
    return () => {
      window.removeEventListener("resize", p), x?.removeEventListener("resize", p), window.cancelAnimationFrame(P), window.clearTimeout(z);
    };
  }, [a, o]), K(() => {
    if (!a) return;
    const p = h.current;
    if (!p || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      re();
    });
    return x.observe(p), () => x.disconnect();
  }, [a, o]), K(() => {
    if (a)
      return J(), () => {
        document.documentElement.style.removeProperty("--pv-vh");
      };
  }, [a]);
  const X = (p, x) => {
    const P = S.current;
    if (!P) return;
    const z = P.getContext("2d");
    z && (z.globalCompositeOperation = C ? "destination-out" : "source-over", z.strokeStyle = C ? "rgba(0,0,0,1)" : G, z.lineWidth = M, z.lineCap = "round", z.lineJoin = "round", z.beginPath(), z.moveTo(p.x, p.y), z.lineTo(x.x, x.y), z.stroke());
  }, te = (p) => {
    const x = S.current;
    if (!x) return { x: 0, y: 0 };
    const P = x.getBoundingClientRect();
    return { x: p.clientX - P.left, y: p.clientY - P.top };
  }, le = (p) => {
    if (!c) return;
    const x = te(p);
    F.current = !0, w.current = !0, _.current = x, X(x, x), p.currentTarget.setPointerCapture(p.pointerId);
  }, pe = (p) => {
    if (!c || !F.current || !_.current) return;
    const x = te(p);
    X(_.current, x), w.current = !0, _.current = x;
  }, me = (p) => {
    F.current && w.current && B(), F.current = !1, w.current = !1, _.current = null, p.currentTarget.hasPointerCapture(p.pointerId) && p.currentTarget.releasePointerCapture(p.pointerId);
  }, ne = () => {
    const p = S.current;
    if (!p || I.current.length <= 1) return;
    I.current = I.current.slice(0, -1);
    const x = I.current[I.current.length - 1];
    if (!x) return;
    const P = p.getContext("2d");
    if (!P) return;
    const z = new Image();
    z.onload = () => {
      P.clearRect(0, 0, p.width, p.height), P.drawImage(z, 0, 0, p.width, p.height), O(I.current.length - 1);
    }, z.src = x;
  }, fe = () => {
    const p = S.current;
    if (!p) return;
    const x = p.getContext("2d");
    x && (x.clearRect(0, 0, p.width, p.height), B());
  }, xe = async () => {
    const p = e[o], x = S.current, P = h.current;
    if (!(!p || !x || !P)) {
      k(!0);
      try {
        const z = await new Promise((Ee, b) => {
          const E = new Image();
          E.onload = () => {
            const D = document.createElement("canvas");
            D.width = E.naturalWidth, D.height = E.naturalHeight;
            const Ce = D.getContext("2d");
            if (!Ce) {
              b(new Error("Could not create drawing context."));
              return;
            }
            Ce.drawImage(E, 0, 0, D.width, D.height);
            const Se = new Image();
            Se.onload = () => {
              Ce.drawImage(Se, 0, 0, D.width, D.height), Ee(D.toDataURL("image/png"));
            }, Se.onerror = () => Ee(D.toDataURL("image/png")), Se.src = x.toDataURL("image/png");
          }, E.onerror = () => b(new Error("Failed to load source image.")), E.src = p;
        });
        i(z, o), fe(), u(!1), U(!1);
      } finally {
        k(!1);
      }
    }
  }, _e = () => {
    if (!ee) return;
    const p = document.createElement("a");
    p.href = ee, p.download = `image-${o + 1}.png`, p.click();
  };
  return !a || e.length === 0 || !ee ? null : /* @__PURE__ */ s.createElement(Bt, { className: "pv-overlay" }, /* @__PURE__ */ s.createElement("div", { className: "pv-dialog" }, /* @__PURE__ */ s.createElement("div", { className: "pv-header" }, /* @__PURE__ */ s.createElement("p", { className: "pv-title" }, r, " - Image ", o + 1, " / ", e.length), /* @__PURE__ */ s.createElement("div", { className: "pv-controls" }, /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => l((p) => (p - 1 + e.length) % e.length) }, "Prev"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => l((p) => (p + 1) % e.length) }, "Next"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: _e, className: "ghost" }, "Download"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: n, className: "ghost" }, "Close"))), /* @__PURE__ */ s.createElement("div", { className: "pv-toolbar" }, /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => u((p) => !p), className: c ? "active" : "" }, c ? "Drawing On" : "Draw"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => {
    U((p) => !p), c || u(!0);
  }, className: C ? "active" : "" }, C ? "Eraser On" : "Eraser"), /* @__PURE__ */ s.createElement("div", { className: "pv-brush-group" }, /* @__PURE__ */ s.createElement("label", null, "Color"), /* @__PURE__ */ s.createElement("input", { type: "color", value: G, onChange: (p) => se(p.target.value), "aria-label": "Brush color" }), /* @__PURE__ */ s.createElement("label", { htmlFor: "brush-size" }, "Brush"), /* @__PURE__ */ s.createElement("input", { id: "brush-size", type: "range", min: 2, max: 18, value: M, onChange: (p) => V(Number(p.target.value)) })), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: ne, disabled: Q === 0 }, "Undo"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: fe }, "Clear"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: xe, disabled: v, className: "primary" }, v ? "Saving..." : "Save as new")), /* @__PURE__ */ s.createElement("div", { className: "pv-body" }, /* @__PURE__ */ s.createElement("div", { className: "pv-image-wrap" }, /* @__PURE__ */ s.createElement(
    "img",
    {
      ref: h,
      src: ee,
      alt: `Viewer image ${o + 1}`,
      className: "pv-image",
      onLoad: re
    }
  ), /* @__PURE__ */ s.createElement("canvas", { ref: S, className: `pv-canvas ${c ? C ? "erase" : "draw" : "disabled"}`, onPointerDown: le, onPointerMove: pe, onPointerUp: me, onPointerLeave: me })))));
}
function nt({ title: a, children: e, actions: t, onClose: r }) {
  return K(() => {
    const n = (i) => {
      i.key === "Escape" && r();
    };
    return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
  }, [r]), /* @__PURE__ */ s.createElement(
    Bt,
    {
      className: "confirm-overlay",
      labelledBy: "sapwiki-dialog-title",
      onBackdrop: r
    },
    /* @__PURE__ */ s.createElement("div", { className: "confirm-dialog" }, /* @__PURE__ */ s.createElement("h3", { id: "sapwiki-dialog-title" }, a), e ? /* @__PURE__ */ s.createElement("div", { className: "confirm-body" }, e) : null, /* @__PURE__ */ s.createElement("div", { className: "confirm-actions" }, t.map((n) => /* @__PURE__ */ s.createElement(
      "button",
      {
        key: n.label,
        type: "button",
        className: n.variant === "danger" ? "danger" : n.variant === "primary" ? "primary" : "ghost",
        disabled: n.disabled,
        onClick: () => void n.onClick()
      },
      n.label
    ))))
  );
}
var Z;
(function(a) {
  a.assertEqual = (n) => {
  };
  function e(n) {
  }
  a.assertIs = e;
  function t(n) {
    throw new Error();
  }
  a.assertNever = t, a.arrayToEnum = (n) => {
    const i = {};
    for (const o of n)
      i[o] = o;
    return i;
  }, a.getValidEnumValues = (n) => {
    const i = a.objectKeys(n).filter((l) => typeof n[n[l]] != "number"), o = {};
    for (const l of i)
      o[l] = n[l];
    return a.objectValues(o);
  }, a.objectValues = (n) => a.objectKeys(n).map(function(i) {
    return n[i];
  }), a.objectKeys = typeof Object.keys == "function" ? (n) => Object.keys(n) : (n) => {
    const i = [];
    for (const o in n)
      Object.prototype.hasOwnProperty.call(n, o) && i.push(o);
    return i;
  }, a.find = (n, i) => {
    for (const o of n)
      if (i(o))
        return o;
  }, a.isInteger = typeof Number.isInteger == "function" ? (n) => Number.isInteger(n) : (n) => typeof n == "number" && Number.isFinite(n) && Math.floor(n) === n;
  function r(n, i = " | ") {
    return n.map((o) => typeof o == "string" ? `'${o}'` : o).join(i);
  }
  a.joinValues = r, a.jsonStringifyReplacer = (n, i) => typeof i == "bigint" ? i.toString() : i;
})(Z || (Z = {}));
var wt;
(function(a) {
  a.mergeShapes = (e, t) => ({
    ...e,
    ...t
    // second overwrites first
  });
})(wt || (wt = {}));
const g = Z.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), ge = (a) => {
  switch (typeof a) {
    case "undefined":
      return g.undefined;
    case "string":
      return g.string;
    case "number":
      return Number.isNaN(a) ? g.nan : g.number;
    case "boolean":
      return g.boolean;
    case "function":
      return g.function;
    case "bigint":
      return g.bigint;
    case "symbol":
      return g.symbol;
    case "object":
      return Array.isArray(a) ? g.array : a === null ? g.null : a.then && typeof a.then == "function" && a.catch && typeof a.catch == "function" ? g.promise : typeof Map < "u" && a instanceof Map ? g.map : typeof Set < "u" && a instanceof Set ? g.set : typeof Date < "u" && a instanceof Date ? g.date : g.object;
    default:
      return g.unknown;
  }
}, d = Z.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class ue extends Error {
  get errors() {
    return this.issues;
  }
  constructor(e) {
    super(), this.issues = [], this.addIssue = (r) => {
      this.issues = [...this.issues, r];
    }, this.addIssues = (r = []) => {
      this.issues = [...this.issues, ...r];
    };
    const t = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e;
  }
  format(e) {
    const t = e || function(i) {
      return i.message;
    }, r = { _errors: [] }, n = (i) => {
      for (const o of i.issues)
        if (o.code === "invalid_union")
          o.unionErrors.map(n);
        else if (o.code === "invalid_return_type")
          n(o.returnTypeError);
        else if (o.code === "invalid_arguments")
          n(o.argumentsError);
        else if (o.path.length === 0)
          r._errors.push(t(o));
        else {
          let l = r, c = 0;
          for (; c < o.path.length; ) {
            const u = o.path[c];
            c === o.path.length - 1 ? (l[u] = l[u] || { _errors: [] }, l[u]._errors.push(t(o))) : l[u] = l[u] || { _errors: [] }, l = l[u], c++;
          }
        }
    };
    return n(this), r;
  }
  static assert(e) {
    if (!(e instanceof ue))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, Z.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(e = (t) => t.message) {
    const t = {}, r = [];
    for (const n of this.issues)
      if (n.path.length > 0) {
        const i = n.path[0];
        t[i] = t[i] || [], t[i].push(e(n));
      } else
        r.push(e(n));
    return { formErrors: r, fieldErrors: t };
  }
  get formErrors() {
    return this.flatten();
  }
}
ue.create = (a) => new ue(a);
const st = (a, e) => {
  let t;
  switch (a.code) {
    case d.invalid_type:
      a.received === g.undefined ? t = "Required" : t = `Expected ${a.expected}, received ${a.received}`;
      break;
    case d.invalid_literal:
      t = `Invalid literal value, expected ${JSON.stringify(a.expected, Z.jsonStringifyReplacer)}`;
      break;
    case d.unrecognized_keys:
      t = `Unrecognized key(s) in object: ${Z.joinValues(a.keys, ", ")}`;
      break;
    case d.invalid_union:
      t = "Invalid input";
      break;
    case d.invalid_union_discriminator:
      t = `Invalid discriminator value. Expected ${Z.joinValues(a.options)}`;
      break;
    case d.invalid_enum_value:
      t = `Invalid enum value. Expected ${Z.joinValues(a.options)}, received '${a.received}'`;
      break;
    case d.invalid_arguments:
      t = "Invalid function arguments";
      break;
    case d.invalid_return_type:
      t = "Invalid function return type";
      break;
    case d.invalid_date:
      t = "Invalid date";
      break;
    case d.invalid_string:
      typeof a.validation == "object" ? "includes" in a.validation ? (t = `Invalid input: must include "${a.validation.includes}"`, typeof a.validation.position == "number" && (t = `${t} at one or more positions greater than or equal to ${a.validation.position}`)) : "startsWith" in a.validation ? t = `Invalid input: must start with "${a.validation.startsWith}"` : "endsWith" in a.validation ? t = `Invalid input: must end with "${a.validation.endsWith}"` : Z.assertNever(a.validation) : a.validation !== "regex" ? t = `Invalid ${a.validation}` : t = "Invalid";
      break;
    case d.too_small:
      a.type === "array" ? t = `Array must contain ${a.exact ? "exactly" : a.inclusive ? "at least" : "more than"} ${a.minimum} element(s)` : a.type === "string" ? t = `String must contain ${a.exact ? "exactly" : a.inclusive ? "at least" : "over"} ${a.minimum} character(s)` : a.type === "number" ? t = `Number must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${a.minimum}` : a.type === "bigint" ? t = `Number must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${a.minimum}` : a.type === "date" ? t = `Date must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(a.minimum))}` : t = "Invalid input";
      break;
    case d.too_big:
      a.type === "array" ? t = `Array must contain ${a.exact ? "exactly" : a.inclusive ? "at most" : "less than"} ${a.maximum} element(s)` : a.type === "string" ? t = `String must contain ${a.exact ? "exactly" : a.inclusive ? "at most" : "under"} ${a.maximum} character(s)` : a.type === "number" ? t = `Number must be ${a.exact ? "exactly" : a.inclusive ? "less than or equal to" : "less than"} ${a.maximum}` : a.type === "bigint" ? t = `BigInt must be ${a.exact ? "exactly" : a.inclusive ? "less than or equal to" : "less than"} ${a.maximum}` : a.type === "date" ? t = `Date must be ${a.exact ? "exactly" : a.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(a.maximum))}` : t = "Invalid input";
      break;
    case d.custom:
      t = "Invalid input";
      break;
    case d.invalid_intersection_types:
      t = "Intersection results could not be merged";
      break;
    case d.not_multiple_of:
      t = `Number must be a multiple of ${a.multipleOf}`;
      break;
    case d.not_finite:
      t = "Number must be finite";
      break;
    default:
      t = e.defaultError, Z.assertNever(a);
  }
  return { message: t };
};
let ma = st;
function fa() {
  return ma;
}
const ha = (a) => {
  const { data: e, path: t, errorMaps: r, issueData: n } = a, i = [...t, ...n.path || []], o = {
    ...n,
    path: i
  };
  if (n.message !== void 0)
    return {
      ...n,
      path: i,
      message: n.message
    };
  let l = "";
  const c = r.filter((u) => !!u).slice().reverse();
  for (const u of c)
    l = u(o, { data: e, defaultError: l }).message;
  return {
    ...n,
    path: i,
    message: l
  };
};
function m(a, e) {
  const t = fa(), r = ha({
    issueData: e,
    data: a.data,
    path: a.path,
    errorMaps: [
      a.common.contextualErrorMap,
      // contextual error map is first priority
      a.schemaErrorMap,
      // then schema-bound map if available
      t,
      // then global override map
      t === st ? void 0 : st
      // then global default map
    ].filter((n) => !!n)
  });
  a.common.issues.push(r);
}
class ae {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(e, t) {
    const r = [];
    for (const n of t) {
      if (n.status === "aborted")
        return N;
      n.status === "dirty" && e.dirty(), r.push(n.value);
    }
    return { status: e.value, value: r };
  }
  static async mergeObjectAsync(e, t) {
    const r = [];
    for (const n of t) {
      const i = await n.key, o = await n.value;
      r.push({
        key: i,
        value: o
      });
    }
    return ae.mergeObjectSync(e, r);
  }
  static mergeObjectSync(e, t) {
    const r = {};
    for (const n of t) {
      const { key: i, value: o } = n;
      if (i.status === "aborted" || o.status === "aborted")
        return N;
      i.status === "dirty" && e.dirty(), o.status === "dirty" && e.dirty(), i.value !== "__proto__" && (typeof o.value < "u" || n.alwaysSet) && (r[i.value] = o.value);
    }
    return { status: e.value, value: r };
  }
}
const N = Object.freeze({
  status: "aborted"
}), Ve = (a) => ({ status: "dirty", value: a }), ie = (a) => ({ status: "valid", value: a }), bt = (a) => a.status === "aborted", kt = (a) => a.status === "dirty", Oe = (a) => a.status === "valid", Je = (a) => typeof Promise < "u" && a instanceof Promise;
var y;
(function(a) {
  a.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, a.toString = (e) => typeof e == "string" ? e : e?.message;
})(y || (y = {}));
class be {
  constructor(e, t, r, n) {
    this._cachedPath = [], this.parent = e, this.data = t, this._path = r, this._key = n;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const xt = (a, e) => {
  if (Oe(e))
    return { success: !0, data: e.value };
  if (!a.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const t = new ue(a.common.issues);
      return this._error = t, this._error;
    }
  };
};
function R(a) {
  if (!a)
    return {};
  const { errorMap: e, invalid_type_error: t, required_error: r, description: n } = a;
  if (e && (t || r))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: n } : { errorMap: (o, l) => {
    const { message: c } = a;
    return o.code === "invalid_enum_value" ? { message: c ?? l.defaultError } : typeof l.data > "u" ? { message: c ?? r ?? l.defaultError } : o.code !== "invalid_type" ? { message: l.defaultError } : { message: c ?? t ?? l.defaultError };
  }, description: n };
}
class L {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return ge(e.data);
  }
  _getOrReturnCtx(e, t) {
    return t || {
      common: e.parent.common,
      data: e.data,
      parsedType: ge(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new ae(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: ge(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const t = this._parse(e);
    if (Je(t))
      throw new Error("Synchronous parse encountered promise.");
    return t;
  }
  _parseAsync(e) {
    const t = this._parse(e);
    return Promise.resolve(t);
  }
  parse(e, t) {
    const r = this.safeParse(e, t);
    if (r.success)
      return r.data;
    throw r.error;
  }
  safeParse(e, t) {
    const r = {
      common: {
        issues: [],
        async: t?.async ?? !1,
        contextualErrorMap: t?.errorMap
      },
      path: t?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: ge(e)
    }, n = this._parseSync({ data: e, path: r.path, parent: r });
    return xt(r, n);
  }
  "~validate"(e) {
    const t = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: ge(e)
    };
    if (!this["~standard"].async)
      try {
        const r = this._parseSync({ data: e, path: [], parent: t });
        return Oe(r) ? {
          value: r.value
        } : {
          issues: t.common.issues
        };
      } catch (r) {
        r?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), t.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: e, path: [], parent: t }).then((r) => Oe(r) ? {
      value: r.value
    } : {
      issues: t.common.issues
    });
  }
  async parseAsync(e, t) {
    const r = await this.safeParseAsync(e, t);
    if (r.success)
      return r.data;
    throw r.error;
  }
  async safeParseAsync(e, t) {
    const r = {
      common: {
        issues: [],
        contextualErrorMap: t?.errorMap,
        async: !0
      },
      path: t?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: ge(e)
    }, n = this._parse({ data: e, path: r.path, parent: r }), i = await (Je(n) ? n : Promise.resolve(n));
    return xt(r, i);
  }
  refine(e, t) {
    const r = (n) => typeof t == "string" || typeof t > "u" ? { message: t } : typeof t == "function" ? t(n) : t;
    return this._refinement((n, i) => {
      const o = e(n), l = () => i.addIssue({
        code: d.custom,
        ...r(n)
      });
      return typeof Promise < "u" && o instanceof Promise ? o.then((c) => c ? !0 : (l(), !1)) : o ? !0 : (l(), !1);
    });
  }
  refinement(e, t) {
    return this._refinement((r, n) => e(r) ? !0 : (n.addIssue(typeof t == "function" ? t(r, n) : t), !1));
  }
  _refinement(e) {
    return new Ze({
      schema: this,
      typeName: T.ZodEffects,
      effect: { type: "refinement", refinement: e }
    });
  }
  superRefine(e) {
    return this._refinement(e);
  }
  constructor(e) {
    this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (t) => this["~validate"](t)
    };
  }
  optional() {
    return we.create(this, this._def);
  }
  nullable() {
    return Pe.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ce.create(this);
  }
  promise() {
    return Qe.create(this, this._def);
  }
  or(e) {
    return Ge.create([this, e], this._def);
  }
  and(e) {
    return Xe.create(this, e, this._def);
  }
  transform(e) {
    return new Ze({
      ...R(this._def),
      schema: this,
      typeName: T.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const t = typeof e == "function" ? e : () => e;
    return new ct({
      ...R(this._def),
      innerType: this,
      defaultValue: t,
      typeName: T.ZodDefault
    });
  }
  brand() {
    return new Pa({
      typeName: T.ZodBranded,
      type: this,
      ...R(this._def)
    });
  }
  catch(e) {
    const t = typeof e == "function" ? e : () => e;
    return new dt({
      ...R(this._def),
      innerType: this,
      catchValue: t,
      typeName: T.ZodCatch
    });
  }
  describe(e) {
    const t = this.constructor;
    return new t({
      ...this._def,
      description: e
    });
  }
  pipe(e) {
    return mt.create(this, e);
  }
  readonly() {
    return ut.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const ga = /^c[^\s-]{8,}$/i, va = /^[0-9a-z]+$/, ya = /^[0-9A-HJKMNP-TV-Z]{26}$/i, wa = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, ba = /^[a-z0-9_-]{21}$/i, ka = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, xa = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, _a = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, Ea = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let it;
const Ca = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Na = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Ta = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Aa = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Sa = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Ra = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Ut = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Ia = new RegExp(`^${Ut}$`);
function Ft(a) {
  let e = "[0-5]\\d";
  a.precision ? e = `${e}\\.\\d{${a.precision}}` : a.precision == null && (e = `${e}(\\.\\d+)?`);
  const t = a.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`;
}
function $a(a) {
  return new RegExp(`^${Ft(a)}$`);
}
function Da(a) {
  let e = `${Ut}T${Ft(a)}`;
  const t = [];
  return t.push(a.local ? "Z?" : "Z"), a.offset && t.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${t.join("|")})`, new RegExp(`^${e}$`);
}
function Oa(a, e) {
  return !!((e === "v4" || !e) && Ca.test(a) || (e === "v6" || !e) && Ta.test(a));
}
function ja(a, e) {
  if (!ka.test(a))
    return !1;
  try {
    const [t] = a.split(".");
    if (!t)
      return !1;
    const r = t.replace(/-/g, "+").replace(/_/g, "/").padEnd(t.length + (4 - t.length % 4) % 4, "="), n = JSON.parse(atob(r));
    return !(typeof n != "object" || n === null || "typ" in n && n?.typ !== "JWT" || !n.alg || e && n.alg !== e);
  } catch {
    return !1;
  }
}
function La(a, e) {
  return !!((e === "v4" || !e) && Na.test(a) || (e === "v6" || !e) && Aa.test(a));
}
class ye extends L {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== g.string) {
      const i = this._getOrReturnCtx(e);
      return m(i, {
        code: d.invalid_type,
        expected: g.string,
        received: i.parsedType
      }), N;
    }
    const r = new ae();
    let n;
    for (const i of this._def.checks)
      if (i.kind === "min")
        e.data.length < i.value && (n = this._getOrReturnCtx(e, n), m(n, {
          code: d.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), r.dirty());
      else if (i.kind === "max")
        e.data.length > i.value && (n = this._getOrReturnCtx(e, n), m(n, {
          code: d.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), r.dirty());
      else if (i.kind === "length") {
        const o = e.data.length > i.value, l = e.data.length < i.value;
        (o || l) && (n = this._getOrReturnCtx(e, n), o ? m(n, {
          code: d.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }) : l && m(n, {
          code: d.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }), r.dirty());
      } else if (i.kind === "email")
        _a.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
          validation: "email",
          code: d.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "emoji")
        it || (it = new RegExp(Ea, "u")), it.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
          validation: "emoji",
          code: d.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "uuid")
        wa.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
          validation: "uuid",
          code: d.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "nanoid")
        ba.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
          validation: "nanoid",
          code: d.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "cuid")
        ga.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
          validation: "cuid",
          code: d.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "cuid2")
        va.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
          validation: "cuid2",
          code: d.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "ulid")
        ya.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
          validation: "ulid",
          code: d.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "url")
        try {
          new URL(e.data);
        } catch {
          n = this._getOrReturnCtx(e, n), m(n, {
            validation: "url",
            code: d.invalid_string,
            message: i.message
          }), r.dirty();
        }
      else i.kind === "regex" ? (i.regex.lastIndex = 0, i.regex.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
        validation: "regex",
        code: d.invalid_string,
        message: i.message
      }), r.dirty())) : i.kind === "trim" ? e.data = e.data.trim() : i.kind === "includes" ? e.data.includes(i.value, i.position) || (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.invalid_string,
        validation: { includes: i.value, position: i.position },
        message: i.message
      }), r.dirty()) : i.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : i.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : i.kind === "startsWith" ? e.data.startsWith(i.value) || (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.invalid_string,
        validation: { startsWith: i.value },
        message: i.message
      }), r.dirty()) : i.kind === "endsWith" ? e.data.endsWith(i.value) || (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.invalid_string,
        validation: { endsWith: i.value },
        message: i.message
      }), r.dirty()) : i.kind === "datetime" ? Da(i).test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.invalid_string,
        validation: "datetime",
        message: i.message
      }), r.dirty()) : i.kind === "date" ? Ia.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.invalid_string,
        validation: "date",
        message: i.message
      }), r.dirty()) : i.kind === "time" ? $a(i).test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.invalid_string,
        validation: "time",
        message: i.message
      }), r.dirty()) : i.kind === "duration" ? xa.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
        validation: "duration",
        code: d.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "ip" ? Oa(e.data, i.version) || (n = this._getOrReturnCtx(e, n), m(n, {
        validation: "ip",
        code: d.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "jwt" ? ja(e.data, i.alg) || (n = this._getOrReturnCtx(e, n), m(n, {
        validation: "jwt",
        code: d.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "cidr" ? La(e.data, i.version) || (n = this._getOrReturnCtx(e, n), m(n, {
        validation: "cidr",
        code: d.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "base64" ? Sa.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
        validation: "base64",
        code: d.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "base64url" ? Ra.test(e.data) || (n = this._getOrReturnCtx(e, n), m(n, {
        validation: "base64url",
        code: d.invalid_string,
        message: i.message
      }), r.dirty()) : Z.assertNever(i);
    return { status: r.value, value: e.data };
  }
  _regex(e, t, r) {
    return this.refinement((n) => e.test(n), {
      validation: t,
      code: d.invalid_string,
      ...y.errToObj(r)
    });
  }
  _addCheck(e) {
    return new ye({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...y.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...y.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...y.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...y.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...y.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...y.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...y.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...y.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...y.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...y.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...y.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...y.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...y.errToObj(e) });
  }
  datetime(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: e
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof e?.precision > "u" ? null : e?.precision,
      offset: e?.offset ?? !1,
      local: e?.local ?? !1,
      ...y.errToObj(e?.message)
    });
  }
  date(e) {
    return this._addCheck({ kind: "date", message: e });
  }
  time(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: e
    }) : this._addCheck({
      kind: "time",
      precision: typeof e?.precision > "u" ? null : e?.precision,
      ...y.errToObj(e?.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...y.errToObj(e) });
  }
  regex(e, t) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...y.errToObj(t)
    });
  }
  includes(e, t) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: t?.position,
      ...y.errToObj(t?.message)
    });
  }
  startsWith(e, t) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...y.errToObj(t)
    });
  }
  endsWith(e, t) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...y.errToObj(t)
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...y.errToObj(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...y.errToObj(t)
    });
  }
  length(e, t) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...y.errToObj(t)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, y.errToObj(e));
  }
  trim() {
    return new ye({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new ye({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new ye({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === "base64url");
  }
  get minLength() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e;
  }
}
ye.create = (a) => new ye({
  checks: [],
  typeName: T.ZodString,
  coerce: a?.coerce ?? !1,
  ...R(a)
});
function Za(a, e) {
  const t = (a.toString().split(".")[1] || "").length, r = (e.toString().split(".")[1] || "").length, n = t > r ? t : r, i = Number.parseInt(a.toFixed(n).replace(".", "")), o = Number.parseInt(e.toFixed(n).replace(".", ""));
  return i % o / 10 ** n;
}
class je extends L {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== g.number) {
      const i = this._getOrReturnCtx(e);
      return m(i, {
        code: d.invalid_type,
        expected: g.number,
        received: i.parsedType
      }), N;
    }
    let r;
    const n = new ae();
    for (const i of this._def.checks)
      i.kind === "int" ? Z.isInteger(e.data) || (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.invalid_type,
        expected: "integer",
        received: "float",
        message: i.message
      }), n.dirty()) : i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.too_small,
        minimum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), n.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.too_big,
        maximum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), n.dirty()) : i.kind === "multipleOf" ? Za(e.data, i.value) !== 0 && (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), n.dirty()) : i.kind === "finite" ? Number.isFinite(e.data) || (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.not_finite,
        message: i.message
      }), n.dirty()) : Z.assertNever(i);
    return { status: n.value, value: e.data };
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, y.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, y.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, y.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, y.toString(t));
  }
  setLimit(e, t, r, n) {
    return new je({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: r,
          message: y.toString(n)
        }
      ]
    });
  }
  _addCheck(e) {
    return new je({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: y.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: y.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: y.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: y.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: y.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: y.toString(t)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: y.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: y.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: y.toString(e)
    });
  }
  get minValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && Z.isInteger(e.value));
  }
  get isFinite() {
    let e = null, t = null;
    for (const r of this._def.checks) {
      if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf")
        return !0;
      r.kind === "min" ? (t === null || r.value > t) && (t = r.value) : r.kind === "max" && (e === null || r.value < e) && (e = r.value);
    }
    return Number.isFinite(t) && Number.isFinite(e);
  }
}
je.create = (a) => new je({
  checks: [],
  typeName: T.ZodNumber,
  coerce: a?.coerce || !1,
  ...R(a)
});
class Be extends L {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== g.bigint)
      return this._getInvalidInput(e);
    let r;
    const n = new ae();
    for (const i of this._def.checks)
      i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.too_small,
        type: "bigint",
        minimum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), n.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.too_big,
        type: "bigint",
        maximum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), n.dirty()) : i.kind === "multipleOf" ? e.data % i.value !== BigInt(0) && (r = this._getOrReturnCtx(e, r), m(r, {
        code: d.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), n.dirty()) : Z.assertNever(i);
    return { status: n.value, value: e.data };
  }
  _getInvalidInput(e) {
    const t = this._getOrReturnCtx(e);
    return m(t, {
      code: d.invalid_type,
      expected: g.bigint,
      received: t.parsedType
    }), N;
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, y.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, y.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, y.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, y.toString(t));
  }
  setLimit(e, t, r, n) {
    return new Be({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: r,
          message: y.toString(n)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Be({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: y.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: y.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: y.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: y.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: y.toString(t)
    });
  }
  get minValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e;
  }
}
Be.create = (a) => new Be({
  checks: [],
  typeName: T.ZodBigInt,
  coerce: a?.coerce ?? !1,
  ...R(a)
});
class ot extends L {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== g.boolean) {
      const r = this._getOrReturnCtx(e);
      return m(r, {
        code: d.invalid_type,
        expected: g.boolean,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
ot.create = (a) => new ot({
  typeName: T.ZodBoolean,
  coerce: a?.coerce || !1,
  ...R(a)
});
class Ke extends L {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== g.date) {
      const i = this._getOrReturnCtx(e);
      return m(i, {
        code: d.invalid_type,
        expected: g.date,
        received: i.parsedType
      }), N;
    }
    if (Number.isNaN(e.data.getTime())) {
      const i = this._getOrReturnCtx(e);
      return m(i, {
        code: d.invalid_date
      }), N;
    }
    const r = new ae();
    let n;
    for (const i of this._def.checks)
      i.kind === "min" ? e.data.getTime() < i.value && (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.too_small,
        message: i.message,
        inclusive: !0,
        exact: !1,
        minimum: i.value,
        type: "date"
      }), r.dirty()) : i.kind === "max" ? e.data.getTime() > i.value && (n = this._getOrReturnCtx(e, n), m(n, {
        code: d.too_big,
        message: i.message,
        inclusive: !0,
        exact: !1,
        maximum: i.value,
        type: "date"
      }), r.dirty()) : Z.assertNever(i);
    return {
      status: r.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new Ke({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: y.toString(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: y.toString(t)
    });
  }
  get minDate() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "min" && (e === null || t.value > e) && (e = t.value);
    return e != null ? new Date(e) : null;
  }
  get maxDate() {
    let e = null;
    for (const t of this._def.checks)
      t.kind === "max" && (e === null || t.value < e) && (e = t.value);
    return e != null ? new Date(e) : null;
  }
}
Ke.create = (a) => new Ke({
  checks: [],
  coerce: a?.coerce || !1,
  typeName: T.ZodDate,
  ...R(a)
});
class _t extends L {
  _parse(e) {
    if (this._getType(e) !== g.symbol) {
      const r = this._getOrReturnCtx(e);
      return m(r, {
        code: d.invalid_type,
        expected: g.symbol,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
_t.create = (a) => new _t({
  typeName: T.ZodSymbol,
  ...R(a)
});
class Et extends L {
  _parse(e) {
    if (this._getType(e) !== g.undefined) {
      const r = this._getOrReturnCtx(e);
      return m(r, {
        code: d.invalid_type,
        expected: g.undefined,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
Et.create = (a) => new Et({
  typeName: T.ZodUndefined,
  ...R(a)
});
class Ct extends L {
  _parse(e) {
    if (this._getType(e) !== g.null) {
      const r = this._getOrReturnCtx(e);
      return m(r, {
        code: d.invalid_type,
        expected: g.null,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
Ct.create = (a) => new Ct({
  typeName: T.ZodNull,
  ...R(a)
});
class Nt extends L {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return ie(e.data);
  }
}
Nt.create = (a) => new Nt({
  typeName: T.ZodAny,
  ...R(a)
});
class Tt extends L {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return ie(e.data);
  }
}
Tt.create = (a) => new Tt({
  typeName: T.ZodUnknown,
  ...R(a)
});
class ke extends L {
  _parse(e) {
    const t = this._getOrReturnCtx(e);
    return m(t, {
      code: d.invalid_type,
      expected: g.never,
      received: t.parsedType
    }), N;
  }
}
ke.create = (a) => new ke({
  typeName: T.ZodNever,
  ...R(a)
});
class At extends L {
  _parse(e) {
    if (this._getType(e) !== g.undefined) {
      const r = this._getOrReturnCtx(e);
      return m(r, {
        code: d.invalid_type,
        expected: g.void,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
At.create = (a) => new At({
  typeName: T.ZodVoid,
  ...R(a)
});
class ce extends L {
  _parse(e) {
    const { ctx: t, status: r } = this._processInputParams(e), n = this._def;
    if (t.parsedType !== g.array)
      return m(t, {
        code: d.invalid_type,
        expected: g.array,
        received: t.parsedType
      }), N;
    if (n.exactLength !== null) {
      const o = t.data.length > n.exactLength.value, l = t.data.length < n.exactLength.value;
      (o || l) && (m(t, {
        code: o ? d.too_big : d.too_small,
        minimum: l ? n.exactLength.value : void 0,
        maximum: o ? n.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: n.exactLength.message
      }), r.dirty());
    }
    if (n.minLength !== null && t.data.length < n.minLength.value && (m(t, {
      code: d.too_small,
      minimum: n.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: n.minLength.message
    }), r.dirty()), n.maxLength !== null && t.data.length > n.maxLength.value && (m(t, {
      code: d.too_big,
      maximum: n.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: n.maxLength.message
    }), r.dirty()), t.common.async)
      return Promise.all([...t.data].map((o, l) => n.type._parseAsync(new be(t, o, t.path, l)))).then((o) => ae.mergeArray(r, o));
    const i = [...t.data].map((o, l) => n.type._parseSync(new be(t, o, t.path, l)));
    return ae.mergeArray(r, i);
  }
  get element() {
    return this._def.type;
  }
  min(e, t) {
    return new ce({
      ...this._def,
      minLength: { value: e, message: y.toString(t) }
    });
  }
  max(e, t) {
    return new ce({
      ...this._def,
      maxLength: { value: e, message: y.toString(t) }
    });
  }
  length(e, t) {
    return new ce({
      ...this._def,
      exactLength: { value: e, message: y.toString(t) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
ce.create = (a, e) => new ce({
  type: a,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: T.ZodArray,
  ...R(e)
});
function $e(a) {
  if (a instanceof W) {
    const e = {};
    for (const t in a.shape) {
      const r = a.shape[t];
      e[t] = we.create($e(r));
    }
    return new W({
      ...a._def,
      shape: () => e
    });
  } else return a instanceof ce ? new ce({
    ...a._def,
    type: $e(a.element)
  }) : a instanceof we ? we.create($e(a.unwrap())) : a instanceof Pe ? Pe.create($e(a.unwrap())) : a instanceof Ae ? Ae.create(a.items.map((e) => $e(e))) : a;
}
class W extends L {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), t = Z.objectKeys(e);
    return this._cached = { shape: e, keys: t }, this._cached;
  }
  _parse(e) {
    if (this._getType(e) !== g.object) {
      const u = this._getOrReturnCtx(e);
      return m(u, {
        code: d.invalid_type,
        expected: g.object,
        received: u.parsedType
      }), N;
    }
    const { status: r, ctx: n } = this._processInputParams(e), { shape: i, keys: o } = this._getCached(), l = [];
    if (!(this._def.catchall instanceof ke && this._def.unknownKeys === "strip"))
      for (const u in n.data)
        o.includes(u) || l.push(u);
    const c = [];
    for (const u of o) {
      const C = i[u], U = n.data[u];
      c.push({
        key: { status: "valid", value: u },
        value: C._parse(new be(n, U, n.path, u)),
        alwaysSet: u in n.data
      });
    }
    if (this._def.catchall instanceof ke) {
      const u = this._def.unknownKeys;
      if (u === "passthrough")
        for (const C of l)
          c.push({
            key: { status: "valid", value: C },
            value: { status: "valid", value: n.data[C] }
          });
      else if (u === "strict")
        l.length > 0 && (m(n, {
          code: d.unrecognized_keys,
          keys: l
        }), r.dirty());
      else if (u !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const u = this._def.catchall;
      for (const C of l) {
        const U = n.data[C];
        c.push({
          key: { status: "valid", value: C },
          value: u._parse(
            new be(n, U, n.path, C)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: C in n.data
        });
      }
    }
    return n.common.async ? Promise.resolve().then(async () => {
      const u = [];
      for (const C of c) {
        const U = await C.key, G = await C.value;
        u.push({
          key: U,
          value: G,
          alwaysSet: C.alwaysSet
        });
      }
      return u;
    }).then((u) => ae.mergeObjectSync(r, u)) : ae.mergeObjectSync(r, c);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return y.errToObj, new W({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (t, r) => {
          const n = this._def.errorMap?.(t, r).message ?? r.defaultError;
          return t.code === "unrecognized_keys" ? {
            message: y.errToObj(e).message ?? n
          } : {
            message: n
          };
        }
      } : {}
    });
  }
  strip() {
    return new W({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new W({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(e) {
    return new W({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...e
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(e) {
    return new W({
      unknownKeys: e._def.unknownKeys,
      catchall: e._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...e._def.shape()
      }),
      typeName: T.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(e, t) {
    return this.augment({ [e]: t });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(e) {
    return new W({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const t = {};
    for (const r of Z.objectKeys(e))
      e[r] && this.shape[r] && (t[r] = this.shape[r]);
    return new W({
      ...this._def,
      shape: () => t
    });
  }
  omit(e) {
    const t = {};
    for (const r of Z.objectKeys(this.shape))
      e[r] || (t[r] = this.shape[r]);
    return new W({
      ...this._def,
      shape: () => t
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return $e(this);
  }
  partial(e) {
    const t = {};
    for (const r of Z.objectKeys(this.shape)) {
      const n = this.shape[r];
      e && !e[r] ? t[r] = n : t[r] = n.optional();
    }
    return new W({
      ...this._def,
      shape: () => t
    });
  }
  required(e) {
    const t = {};
    for (const r of Z.objectKeys(this.shape))
      if (e && !e[r])
        t[r] = this.shape[r];
      else {
        let i = this.shape[r];
        for (; i instanceof we; )
          i = i._def.innerType;
        t[r] = i;
      }
    return new W({
      ...this._def,
      shape: () => t
    });
  }
  keyof() {
    return Wt(Z.objectKeys(this.shape));
  }
}
W.create = (a, e) => new W({
  shape: () => a,
  unknownKeys: "strip",
  catchall: ke.create(),
  typeName: T.ZodObject,
  ...R(e)
});
W.strictCreate = (a, e) => new W({
  shape: () => a,
  unknownKeys: "strict",
  catchall: ke.create(),
  typeName: T.ZodObject,
  ...R(e)
});
W.lazycreate = (a, e) => new W({
  shape: a,
  unknownKeys: "strip",
  catchall: ke.create(),
  typeName: T.ZodObject,
  ...R(e)
});
class Ge extends L {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), r = this._def.options;
    function n(i) {
      for (const l of i)
        if (l.result.status === "valid")
          return l.result;
      for (const l of i)
        if (l.result.status === "dirty")
          return t.common.issues.push(...l.ctx.common.issues), l.result;
      const o = i.map((l) => new ue(l.ctx.common.issues));
      return m(t, {
        code: d.invalid_union,
        unionErrors: o
      }), N;
    }
    if (t.common.async)
      return Promise.all(r.map(async (i) => {
        const o = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await i._parseAsync({
            data: t.data,
            path: t.path,
            parent: o
          }),
          ctx: o
        };
      })).then(n);
    {
      let i;
      const o = [];
      for (const c of r) {
        const u = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        }, C = c._parseSync({
          data: t.data,
          path: t.path,
          parent: u
        });
        if (C.status === "valid")
          return C;
        C.status === "dirty" && !i && (i = { result: C, ctx: u }), u.common.issues.length && o.push(u.common.issues);
      }
      if (i)
        return t.common.issues.push(...i.ctx.common.issues), i.result;
      const l = o.map((c) => new ue(c));
      return m(t, {
        code: d.invalid_union,
        unionErrors: l
      }), N;
    }
  }
  get options() {
    return this._def.options;
  }
}
Ge.create = (a, e) => new Ge({
  options: a,
  typeName: T.ZodUnion,
  ...R(e)
});
function lt(a, e) {
  const t = ge(a), r = ge(e);
  if (a === e)
    return { valid: !0, data: a };
  if (t === g.object && r === g.object) {
    const n = Z.objectKeys(e), i = Z.objectKeys(a).filter((l) => n.indexOf(l) !== -1), o = { ...a, ...e };
    for (const l of i) {
      const c = lt(a[l], e[l]);
      if (!c.valid)
        return { valid: !1 };
      o[l] = c.data;
    }
    return { valid: !0, data: o };
  } else if (t === g.array && r === g.array) {
    if (a.length !== e.length)
      return { valid: !1 };
    const n = [];
    for (let i = 0; i < a.length; i++) {
      const o = a[i], l = e[i], c = lt(o, l);
      if (!c.valid)
        return { valid: !1 };
      n.push(c.data);
    }
    return { valid: !0, data: n };
  } else return t === g.date && r === g.date && +a == +e ? { valid: !0, data: a } : { valid: !1 };
}
class Xe extends L {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e), n = (i, o) => {
      if (bt(i) || bt(o))
        return N;
      const l = lt(i.value, o.value);
      return l.valid ? ((kt(i) || kt(o)) && t.dirty(), { status: t.value, value: l.data }) : (m(r, {
        code: d.invalid_intersection_types
      }), N);
    };
    return r.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      }),
      this._def.right._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      })
    ]).then(([i, o]) => n(i, o)) : n(this._def.left._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }), this._def.right._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }));
  }
}
Xe.create = (a, e, t) => new Xe({
  left: a,
  right: e,
  typeName: T.ZodIntersection,
  ...R(t)
});
class Ae extends L {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== g.array)
      return m(r, {
        code: d.invalid_type,
        expected: g.array,
        received: r.parsedType
      }), N;
    if (r.data.length < this._def.items.length)
      return m(r, {
        code: d.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), N;
    !this._def.rest && r.data.length > this._def.items.length && (m(r, {
      code: d.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), t.dirty());
    const i = [...r.data].map((o, l) => {
      const c = this._def.items[l] || this._def.rest;
      return c ? c._parse(new be(r, o, r.path, l)) : null;
    }).filter((o) => !!o);
    return r.common.async ? Promise.all(i).then((o) => ae.mergeArray(t, o)) : ae.mergeArray(t, i);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new Ae({
      ...this._def,
      rest: e
    });
  }
}
Ae.create = (a, e) => {
  if (!Array.isArray(a))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new Ae({
    items: a,
    typeName: T.ZodTuple,
    rest: null,
    ...R(e)
  });
};
class St extends L {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== g.map)
      return m(r, {
        code: d.invalid_type,
        expected: g.map,
        received: r.parsedType
      }), N;
    const n = this._def.keyType, i = this._def.valueType, o = [...r.data.entries()].map(([l, c], u) => ({
      key: n._parse(new be(r, l, r.path, [u, "key"])),
      value: i._parse(new be(r, c, r.path, [u, "value"]))
    }));
    if (r.common.async) {
      const l = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const c of o) {
          const u = await c.key, C = await c.value;
          if (u.status === "aborted" || C.status === "aborted")
            return N;
          (u.status === "dirty" || C.status === "dirty") && t.dirty(), l.set(u.value, C.value);
        }
        return { status: t.value, value: l };
      });
    } else {
      const l = /* @__PURE__ */ new Map();
      for (const c of o) {
        const u = c.key, C = c.value;
        if (u.status === "aborted" || C.status === "aborted")
          return N;
        (u.status === "dirty" || C.status === "dirty") && t.dirty(), l.set(u.value, C.value);
      }
      return { status: t.value, value: l };
    }
  }
}
St.create = (a, e, t) => new St({
  valueType: e,
  keyType: a,
  typeName: T.ZodMap,
  ...R(t)
});
class Ue extends L {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== g.set)
      return m(r, {
        code: d.invalid_type,
        expected: g.set,
        received: r.parsedType
      }), N;
    const n = this._def;
    n.minSize !== null && r.data.size < n.minSize.value && (m(r, {
      code: d.too_small,
      minimum: n.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: n.minSize.message
    }), t.dirty()), n.maxSize !== null && r.data.size > n.maxSize.value && (m(r, {
      code: d.too_big,
      maximum: n.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: n.maxSize.message
    }), t.dirty());
    const i = this._def.valueType;
    function o(c) {
      const u = /* @__PURE__ */ new Set();
      for (const C of c) {
        if (C.status === "aborted")
          return N;
        C.status === "dirty" && t.dirty(), u.add(C.value);
      }
      return { status: t.value, value: u };
    }
    const l = [...r.data.values()].map((c, u) => i._parse(new be(r, c, r.path, u)));
    return r.common.async ? Promise.all(l).then((c) => o(c)) : o(l);
  }
  min(e, t) {
    return new Ue({
      ...this._def,
      minSize: { value: e, message: y.toString(t) }
    });
  }
  max(e, t) {
    return new Ue({
      ...this._def,
      maxSize: { value: e, message: y.toString(t) }
    });
  }
  size(e, t) {
    return this.min(e, t).max(e, t);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
Ue.create = (a, e) => new Ue({
  valueType: a,
  minSize: null,
  maxSize: null,
  typeName: T.ZodSet,
  ...R(e)
});
class Rt extends L {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    return this._def.getter()._parse({ data: t.data, path: t.path, parent: t });
  }
}
Rt.create = (a, e) => new Rt({
  getter: a,
  typeName: T.ZodLazy,
  ...R(e)
});
class It extends L {
  _parse(e) {
    if (e.data !== this._def.value) {
      const t = this._getOrReturnCtx(e);
      return m(t, {
        received: t.data,
        code: d.invalid_literal,
        expected: this._def.value
      }), N;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
It.create = (a, e) => new It({
  value: a,
  typeName: T.ZodLiteral,
  ...R(e)
});
function Wt(a, e) {
  return new Le({
    values: a,
    typeName: T.ZodEnum,
    ...R(e)
  });
}
class Le extends L {
  _parse(e) {
    if (typeof e.data != "string") {
      const t = this._getOrReturnCtx(e), r = this._def.values;
      return m(t, {
        expected: Z.joinValues(r),
        received: t.parsedType,
        code: d.invalid_type
      }), N;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
      const t = this._getOrReturnCtx(e), r = this._def.values;
      return m(t, {
        received: t.data,
        code: d.invalid_enum_value,
        options: r
      }), N;
    }
    return ie(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const e = {};
    for (const t of this._def.values)
      e[t] = t;
    return e;
  }
  get Values() {
    const e = {};
    for (const t of this._def.values)
      e[t] = t;
    return e;
  }
  get Enum() {
    const e = {};
    for (const t of this._def.values)
      e[t] = t;
    return e;
  }
  extract(e, t = this._def) {
    return Le.create(e, {
      ...this._def,
      ...t
    });
  }
  exclude(e, t = this._def) {
    return Le.create(this.options.filter((r) => !e.includes(r)), {
      ...this._def,
      ...t
    });
  }
}
Le.create = Wt;
class $t extends L {
  _parse(e) {
    const t = Z.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(e);
    if (r.parsedType !== g.string && r.parsedType !== g.number) {
      const n = Z.objectValues(t);
      return m(r, {
        expected: Z.joinValues(n),
        received: r.parsedType,
        code: d.invalid_type
      }), N;
    }
    if (this._cache || (this._cache = new Set(Z.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
      const n = Z.objectValues(t);
      return m(r, {
        received: r.data,
        code: d.invalid_enum_value,
        options: n
      }), N;
    }
    return ie(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
$t.create = (a, e) => new $t({
  values: a,
  typeName: T.ZodNativeEnum,
  ...R(e)
});
class Qe extends L {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    if (t.parsedType !== g.promise && t.common.async === !1)
      return m(t, {
        code: d.invalid_type,
        expected: g.promise,
        received: t.parsedType
      }), N;
    const r = t.parsedType === g.promise ? t.data : Promise.resolve(t.data);
    return ie(r.then((n) => this._def.type.parseAsync(n, {
      path: t.path,
      errorMap: t.common.contextualErrorMap
    })));
  }
}
Qe.create = (a, e) => new Qe({
  type: a,
  typeName: T.ZodPromise,
  ...R(e)
});
class Ze extends L {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === T.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e), n = this._def.effect || null, i = {
      addIssue: (o) => {
        m(r, o), o.fatal ? t.abort() : t.dirty();
      },
      get path() {
        return r.path;
      }
    };
    if (i.addIssue = i.addIssue.bind(i), n.type === "preprocess") {
      const o = n.transform(r.data, i);
      if (r.common.async)
        return Promise.resolve(o).then(async (l) => {
          if (t.value === "aborted")
            return N;
          const c = await this._def.schema._parseAsync({
            data: l,
            path: r.path,
            parent: r
          });
          return c.status === "aborted" ? N : c.status === "dirty" || t.value === "dirty" ? Ve(c.value) : c;
        });
      {
        if (t.value === "aborted")
          return N;
        const l = this._def.schema._parseSync({
          data: o,
          path: r.path,
          parent: r
        });
        return l.status === "aborted" ? N : l.status === "dirty" || t.value === "dirty" ? Ve(l.value) : l;
      }
    }
    if (n.type === "refinement") {
      const o = (l) => {
        const c = n.refinement(l, i);
        if (r.common.async)
          return Promise.resolve(c);
        if (c instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return l;
      };
      if (r.common.async === !1) {
        const l = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return l.status === "aborted" ? N : (l.status === "dirty" && t.dirty(), o(l.value), { status: t.value, value: l.value });
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((l) => l.status === "aborted" ? N : (l.status === "dirty" && t.dirty(), o(l.value).then(() => ({ status: t.value, value: l.value }))));
    }
    if (n.type === "transform")
      if (r.common.async === !1) {
        const o = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        if (!Oe(o))
          return N;
        const l = n.transform(o.value, i);
        if (l instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: t.value, value: l };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((o) => Oe(o) ? Promise.resolve(n.transform(o.value, i)).then((l) => ({
          status: t.value,
          value: l
        })) : N);
    Z.assertNever(n);
  }
}
Ze.create = (a, e, t) => new Ze({
  schema: a,
  typeName: T.ZodEffects,
  effect: e,
  ...R(t)
});
Ze.createWithPreprocess = (a, e, t) => new Ze({
  schema: e,
  effect: { type: "preprocess", transform: a },
  typeName: T.ZodEffects,
  ...R(t)
});
class we extends L {
  _parse(e) {
    return this._getType(e) === g.undefined ? ie(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
we.create = (a, e) => new we({
  innerType: a,
  typeName: T.ZodOptional,
  ...R(e)
});
class Pe extends L {
  _parse(e) {
    return this._getType(e) === g.null ? ie(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Pe.create = (a, e) => new Pe({
  innerType: a,
  typeName: T.ZodNullable,
  ...R(e)
});
class ct extends L {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    let r = t.data;
    return t.parsedType === g.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
      data: r,
      path: t.path,
      parent: t
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
ct.create = (a, e) => new ct({
  innerType: a,
  typeName: T.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...R(e)
});
class dt extends L {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), r = {
      ...t,
      common: {
        ...t.common,
        issues: []
      }
    }, n = this._def.innerType._parse({
      data: r.data,
      path: r.path,
      parent: {
        ...r
      }
    });
    return Je(n) ? n.then((i) => ({
      status: "valid",
      value: i.status === "valid" ? i.value : this._def.catchValue({
        get error() {
          return new ue(r.common.issues);
        },
        input: r.data
      })
    })) : {
      status: "valid",
      value: n.status === "valid" ? n.value : this._def.catchValue({
        get error() {
          return new ue(r.common.issues);
        },
        input: r.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
dt.create = (a, e) => new dt({
  innerType: a,
  typeName: T.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...R(e)
});
class Dt extends L {
  _parse(e) {
    if (this._getType(e) !== g.nan) {
      const r = this._getOrReturnCtx(e);
      return m(r, {
        code: d.invalid_type,
        expected: g.nan,
        received: r.parsedType
      }), N;
    }
    return { status: "valid", value: e.data };
  }
}
Dt.create = (a) => new Dt({
  typeName: T.ZodNaN,
  ...R(a)
});
class Pa extends L {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), r = t.data;
    return this._def.type._parse({
      data: r,
      path: t.path,
      parent: t
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class mt extends L {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.common.async)
      return (async () => {
        const i = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return i.status === "aborted" ? N : i.status === "dirty" ? (t.dirty(), Ve(i.value)) : this._def.out._parseAsync({
          data: i.value,
          path: r.path,
          parent: r
        });
      })();
    {
      const n = this._def.in._parseSync({
        data: r.data,
        path: r.path,
        parent: r
      });
      return n.status === "aborted" ? N : n.status === "dirty" ? (t.dirty(), {
        status: "dirty",
        value: n.value
      }) : this._def.out._parseSync({
        data: n.value,
        path: r.path,
        parent: r
      });
    }
  }
  static create(e, t) {
    return new mt({
      in: e,
      out: t,
      typeName: T.ZodPipeline
    });
  }
}
class ut extends L {
  _parse(e) {
    const t = this._def.innerType._parse(e), r = (n) => (Oe(n) && (n.value = Object.freeze(n.value)), n);
    return Je(t) ? t.then((n) => r(n)) : r(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ut.create = (a, e) => new ut({
  innerType: a,
  typeName: T.ZodReadonly,
  ...R(e)
});
var T;
(function(a) {
  a.ZodString = "ZodString", a.ZodNumber = "ZodNumber", a.ZodNaN = "ZodNaN", a.ZodBigInt = "ZodBigInt", a.ZodBoolean = "ZodBoolean", a.ZodDate = "ZodDate", a.ZodSymbol = "ZodSymbol", a.ZodUndefined = "ZodUndefined", a.ZodNull = "ZodNull", a.ZodAny = "ZodAny", a.ZodUnknown = "ZodUnknown", a.ZodNever = "ZodNever", a.ZodVoid = "ZodVoid", a.ZodArray = "ZodArray", a.ZodObject = "ZodObject", a.ZodUnion = "ZodUnion", a.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", a.ZodIntersection = "ZodIntersection", a.ZodTuple = "ZodTuple", a.ZodRecord = "ZodRecord", a.ZodMap = "ZodMap", a.ZodSet = "ZodSet", a.ZodFunction = "ZodFunction", a.ZodLazy = "ZodLazy", a.ZodLiteral = "ZodLiteral", a.ZodEnum = "ZodEnum", a.ZodEffects = "ZodEffects", a.ZodNativeEnum = "ZodNativeEnum", a.ZodOptional = "ZodOptional", a.ZodNullable = "ZodNullable", a.ZodDefault = "ZodDefault", a.ZodCatch = "ZodCatch", a.ZodPromise = "ZodPromise", a.ZodBranded = "ZodBranded", a.ZodPipeline = "ZodPipeline", a.ZodReadonly = "ZodReadonly";
})(T || (T = {}));
const de = ye.create, We = je.create, Ma = ot.create;
ke.create;
const Ye = ce.create, za = W.create;
Ge.create;
Xe.create;
Ae.create;
Le.create;
Qe.create;
we.create;
Pe.create;
const qt = "tasks", Ht = "tasks-backup", Yt = "2.0.0", Va = "TASK_COUNT_CHANGED", Jt = "sapwiki", et = `plugin-${Jt}`, tt = "orbit-img:", Ba = 7 * 24 * 60 * 60 * 1e3, Ua = za({
  id: de(),
  title: de().min(1, "Title is required"),
  requirement: de().optional().default(""),
  steps: de().optional().default(""),
  tCode: de().optional().default(""),
  tCodes: Ye(de()).optional().default([]),
  tags: Ye(de()).optional().default([]),
  pinned: Ma().optional().default(!1),
  createdAt: We().default(() => Date.now()),
  updatedAt: We().optional(),
  archivedAt: We().nullable().optional(),
  deletedAt: We().nullable().optional(),
  imageData: de().optional(),
  images: Ye(de()).optional().default([])
}), ft = Ye(Ua), Ot = 240, Fa = (a) => {
  try {
    const e = typeof a == "string" ? a : JSON.stringify(a);
    return e.length > Ot ? `${e.slice(0, Ot)}...` : e;
  } catch (e) {
    return `[unserializable ${String(e)}]`;
  }
}, jt = (a) => {
  if (typeof a != "string") return a;
  try {
    return JSON.parse(a);
  } catch {
    return a;
  }
}, Wa = (a) => {
  const e = jt(a);
  if (Array.isArray(e))
    return { candidate: e, source: "raw" };
  if (e && typeof e == "object") {
    const t = e, r = ["data", "value", "payload", "tasks", "cases"];
    for (const n of r) {
      const i = jt(t[n]);
      if (Array.isArray(i))
        return { candidate: i, source: n };
    }
  }
  return { candidate: [], source: "raw" };
}, qa = (a) => {
  if (!a || typeof a != "object") return a;
  const e = { ...a }, t = Array.isArray(e.images) ? e.images.slice() : [], r = [
    e.imageData,
    e.image,
    e.imageBase64,
    e.screenshot,
    ...Array.isArray(e.screenshots) ? e.screenshots : [],
    e.imageUri,
    e.photo
  ];
  Array.isArray(e.images) && r.push(...e.images);
  for (const n of r)
    typeof n == "string" && n && !t.includes(n) && t.push(n);
  return t.length && (e.images = t, e.imageData || (e.imageData = t[0])), !e.tCode && typeof e.tcode == "string" && (e.tCode = e.tcode), !e.tCodes && Array.isArray(e.tcodes) && (e.tCodes = e.tcodes), e;
}, Ha = (a) => Array.isArray(a) ? a.map((e) => qa(e)) : a, ht = (a) => {
  const { candidate: e, source: t } = Wa(a), r = Ha(e), n = ft.safeParse(r);
  return n.success ? { tasks: n.data, source: t, ok: !0 } : (console.error("[task-board] restore failed", n.error), { tasks: [], source: t, ok: !1 });
}, Ya = async (a) => {
  console.info("[task-board] restore start");
  try {
    const e = await a.storage.get(qt), { tasks: t, source: r, ok: n } = ht(e);
    return console.info("[task-board] restore payload", {
      preview: Fa(e),
      extractedPath: r
    }), n && console.info("[task-board] restore success", {
      count: t.length,
      source: r
    }), t;
  } catch (e) {
    return console.error("[task-board] restore failed", e), [];
  }
}, Lt = async (a, e) => {
  console.info(`[task-board] save triggered (count=${e.length})`);
  const t = ft.safeParse(e);
  if (!t.success) {
    console.error("[task-board] save failed", t.error);
    return;
  }
  try {
    await a.storage.save(qt, t.data, Yt);
  } catch (r) {
    console.error("[task-board] save failed", r);
  }
}, Ja = async (a, e) => {
  try {
    await a.storage.save(Ht, e, Yt);
  } catch (t) {
    console.error("[task-board] backup save failed", t);
  }
}, Ka = async (a) => {
  try {
    const e = await a.storage.get(Ht), { tasks: t, ok: r } = ht(e);
    return r && t.length ? t : null;
  } catch (e) {
    return console.error("[task-board] backup load failed", e), null;
  }
}, Kt = "1.0.0", Zt = 1600, Pt = 0.82, Ga = 400 * 1024, gt = (a, e) => `orbitImage.${a}.${e}`, at = (a) => a.startsWith(tt), Gt = (a) => {
  if (!at(a)) return null;
  const [e, t] = a.slice(tt.length).split(":");
  return !e || !t ? null : { taskId: e, imageId: t };
}, Xa = (a) => new Promise((e, t) => {
  const r = new Image();
  r.onload = () => e(r), r.onerror = () => t(new Error("Could not decode image.")), r.src = a;
});
async function Qa(a) {
  if (!a.startsWith("data:image/") || /^data:image\/(svg|gif)/i.test(a) || a.length <= Ga) return a;
  try {
    const e = await Xa(a), t = Math.max(e.naturalWidth, e.naturalHeight), r = t > Zt ? Zt / t : 1, n = document.createElement("canvas");
    n.width = Math.max(1, Math.round(e.naturalWidth * r)), n.height = Math.max(1, Math.round(e.naturalHeight * r));
    const i = n.getContext("2d");
    if (!i) return a;
    i.drawImage(e, 0, 0, n.width, n.height);
    const l = [
      n.toDataURL("image/webp", Pt),
      n.toDataURL("image/jpeg", Pt)
    ].filter((c) => c.startsWith("data:image/")).reduce(
      (c, u) => u.length < c.length ? u : c,
      a
    );
    return l.length < a.length ? l : a;
  } catch (e) {
    return console.warn("[sapwiki] image compression failed, keeping original", e), a;
  }
}
async function pt(a, e, t) {
  const r = await Qa(t), n = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return await a.storage.save(gt(e, n), r, Kt), `${tt}${e}:${n}`;
}
async function Xt(a, e) {
  const t = Gt(e);
  if (!t) return at(e) ? null : e;
  try {
    return await a.storage.get(gt(t.taskId, t.imageId));
  } catch (r) {
    return console.warn("[sapwiki] image load failed", e, r), null;
  }
}
async function qe(a, e) {
  const t = Gt(e);
  if (t)
    try {
      await a.storage.save(gt(t.taskId, t.imageId), "", Kt);
    } catch (r) {
      console.warn("[sapwiki] image delete failed", e, r);
    }
}
async function Mt(a, e) {
  let t = !1;
  const r = [];
  for (const n of e) {
    const i = [...n.images ?? []];
    n.imageData && !i.includes(n.imageData) && i.push(n.imageData);
    const o = [];
    for (const l of i)
      if (l) {
        if (at(l)) {
          o.push(l);
          continue;
        }
        if (l.startsWith("data:")) {
          try {
            o.push(await pt(a, n.id, l)), t = !0;
          } catch (c) {
            console.warn("[sapwiki] legacy image migration failed", c), o.push(l);
          }
          continue;
        }
        o.push(l);
      }
    n.imageData !== void 0 && (t = !0), (n.images?.length ?? 0) !== o.length && (t = !0), r.push({ ...n, images: o, imageData: void 0 });
  }
  return { tasks: r, changed: t };
}
async function er(a, e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    for (const i of n.images ?? [])
      at(i) && t.add(i);
  const r = /* @__PURE__ */ new Map();
  for (const n of t) {
    const i = await Xt(a, n);
    i && r.set(n, i);
  }
  return r;
}
const tr = (a) => ({
  id: crypto.randomUUID ? crypto.randomUUID() : `task-${Date.now()}`,
  title: a.title.trim(),
  requirement: a.requirement ?? "",
  steps: a.steps ?? "",
  tCode: a.tCode ?? "",
  tCodes: a.tCodes ?? [],
  tags: a.tags ?? [],
  pinned: a.pinned ?? !1,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  archivedAt: a.archivedAt ?? null,
  deletedAt: a.deletedAt ?? null,
  images: a.images ?? [],
  imageData: a.imageData
}), ar = (a) => {
  const [e, t] = $([]), [r, n] = $(!1), i = H(!1);
  K(() => {
    let v = !0;
    return (async () => {
      const k = await Ya(a), { tasks: h, changed: S } = await Mt(a, k), F = Date.now(), w = [];
      let _ = !1;
      for (const I of h) {
        if (I.deletedAt && F - I.deletedAt >= Ba) {
          _ = !0, await Promise.all((I.images ?? []).map((Y) => qe(a, Y)));
          continue;
        }
        w.push(I);
      }
      v && (t(w), n(!0), (S || _) && Lt(a, w));
    })(), () => {
      v = !1;
    };
  }, [a]), K(() => {
    if (r) {
      if (!i.current) {
        i.current = !0;
        return;
      }
      Lt(a, e), a.eventBus.emit(Va, {
        count: e.filter((v) => !v.deletedAt && !v.archivedAt).length
      });
    }
  }, [a, r, e]);
  const o = oe(
    async (v) => {
      const k = tr(v);
      try {
        const h = [];
        for (const S of v.images ?? [])
          h.push(await pt(a, k.id, S));
        k.images = h, k.imageData = void 0;
      } catch (h) {
        console.error("[sapwiki] failed to store images for new entry", h);
      }
      t((h) => [...h, k]);
    },
    [a]
  ), l = oe((v, k) => {
    t(
      (h) => h.map(
        (S) => S.id === v ? { ...k(S), updatedAt: Date.now() } : S
      )
    );
  }, []), c = oe((v) => {
    t(
      (k) => k.map(
        (h) => h.id === v ? { ...h, deletedAt: Date.now(), updatedAt: Date.now() } : h
      )
    );
  }, []), u = oe((v) => {
    t(
      (k) => k.map(
        (h) => h.id === v ? { ...h, deletedAt: null, updatedAt: Date.now() } : h
      )
    );
  }, []), C = oe(
    async (v) => {
      const k = e.find((h) => h.id === v);
      k && await Promise.all((k.images ?? []).map((h) => qe(a, h))), t((h) => h.filter((S) => S.id !== v));
    },
    [a, e]
  ), U = oe(async () => {
    const v = e.filter((k) => k.deletedAt);
    for (const k of v)
      await Promise.all((k.images ?? []).map((h) => qe(a, h)));
    t((k) => k.filter((h) => !h.deletedAt));
  }, [a, e]), G = oe((v) => {
    t(
      (k) => k.map(
        (h) => h.id === v ? { ...h, pinned: !h.pinned, updatedAt: Date.now() } : h
      )
    );
  }, []), se = oe((v) => {
    t(
      (k) => k.map(
        (h) => h.id === v ? {
          ...h,
          archivedAt: h.archivedAt ? null : Date.now(),
          updatedAt: Date.now()
        } : h
      )
    );
  }, []), M = oe(
    async (v, k) => {
      if (k.length)
        try {
          const h = [];
          for (const S of k)
            h.push(await pt(a, v, S));
          l(v, (S) => ({ ...S, images: [...S.images ?? [], ...h] }));
        } catch (h) {
          console.error("[sapwiki] failed to add images", h);
        }
    },
    [a, l]
  ), V = oe(
    async (v, k) => {
      l(v, (h) => ({
        ...h,
        images: (h.images ?? []).filter((S) => S !== k)
      })), await qe(a, k);
    },
    [a, l]
  ), Q = oe(
    async (v, k) => {
      const h = ft.safeParse(v);
      if (!h.success) return { added: 0, replaced: 0, total: 0 };
      const S = await Mt(a, h.data);
      let F;
      if (k === "replace")
        F = S.tasks;
      else {
        const w = new Map(e.map((_) => [_.id, _]));
        S.tasks.forEach((_) => w.set(_.id, _)), F = Array.from(w.values());
      }
      return t(F), {
        added: Math.max(0, F.length - e.length),
        replaced: S.tasks.length,
        total: F.length
      };
    },
    [a, e]
  ), O = De(
    () => ({
      total: e.filter((v) => !v.deletedAt && !v.archivedAt).length,
      archived: e.filter((v) => !v.deletedAt && v.archivedAt).length,
      trash: e.filter((v) => v.deletedAt).length,
      tags: Array.from(
        new Set(
          e.filter((v) => !v.deletedAt && !v.archivedAt).flatMap((v) => v.tags ?? [])
        )
      ).sort((v, k) => v.localeCompare(k))
    }),
    [e]
  );
  return {
    tasks: e,
    hydrated: r,
    addTask: o,
    updateTask: l,
    removeTask: c,
    restoreTask: u,
    purgeTask: C,
    emptyTrash: U,
    togglePin: G,
    toggleArchive: se,
    addImages: M,
    removeImage: V,
    replaceTasks: Q,
    stats: O
  };
};
function rr(a, e) {
  const t = H(/* @__PURE__ */ new Map()), [, r] = $(0);
  return K(() => {
    let n = !0;
    const i = /* @__PURE__ */ new Set();
    e.forEach((l) => {
      (l.images ?? []).forEach((c) => {
        c.startsWith(tt) && i.add(c);
      });
    });
    for (const l of Array.from(t.current.keys()))
      i.has(l) || t.current.delete(l);
    const o = Array.from(i).filter((l) => !t.current.has(l));
    if (o.length)
      return (async () => {
        let l = !1;
        for (const c of o) {
          const u = await Xt(a, c);
          if (!n) return;
          u && (t.current.set(c, u), l = !0);
        }
        n && l && r((c) => c + 1);
      })(), () => {
        n = !1;
      };
  }, [a, e]), (n) => t.current.get(n) ?? "";
}
const zt = {
  updated: "Recently updated",
  created: "Newest first",
  title: "Title A–Z"
}, nr = ({ context: a }) => {
  const {
    tasks: e,
    hydrated: t,
    addTask: r,
    updateTask: n,
    removeTask: i,
    restoreTask: o,
    purgeTask: l,
    emptyTrash: c,
    togglePin: u,
    toggleArchive: C,
    addImages: U,
    removeImage: G,
    replaceTasks: se,
    stats: M
  } = ar(a), [V, Q] = $(""), [O, v] = $("active"), [k, h] = $("updated"), [S, F] = $(""), [w, _] = $(""), [I, Y] = $(null), [J, ee] = $(null), [B, re] = $(null), [X, te] = $(null), le = H(null), pe = H(null), me = H(null), ne = H(-1), fe = rr(a, e), xe = De(
    () => e.filter((f) => O === "active" ? !f.deletedAt && !f.archivedAt : O === "archived" ? !f.deletedAt && !!f.archivedAt : !!f.deletedAt),
    [e, O]
  ), _e = De(
    () => S ? xe.filter((f) => (f.tags ?? []).includes(S)) : xe,
    [S, xe]
  ), p = De(() => {
    const f = V.trim().toLowerCase();
    return [...f ? _e.filter(
      (j) => [
        j.title,
        j.requirement ?? "",
        j.steps ?? "",
        j.tCode ?? "",
        (j.tCodes ?? []).join(" "),
        (j.tags ?? []).join(" ")
      ].join(" ").toLowerCase().includes(f)
    ) : _e].sort((j, q) => !!j.pinned != !!q.pinned ? j.pinned ? -1 : 1 : k === "title" ? j.title.localeCompare(q.title) : k === "created" ? q.createdAt - j.createdAt : (q.updatedAt ?? q.createdAt) - (j.updatedAt ?? j.createdAt));
  }, [S, V, k, _e]), x = De(() => {
    const f = V.trim();
    return f ? p.reduce((A, j) => A + ze(j.title, f) + ze(j.requirement ?? "", f) + ze(j.steps ?? "", f) + ze((j.tags ?? []).join(" "), f) + ze([j.tCode ?? "", (j.tCodes ?? []).join(" ")].join(" "), f), 0) : 0;
  }, [V, p]);
  K(() => {
    ne.current = -1;
  }, [V, O, S, k]), K(() => {
    if (!w) return;
    const f = window.setTimeout(() => _(""), 2400);
    return () => window.clearTimeout(f);
  }, [w]), K(() => {
    const f = (A) => {
      (A.metaKey || A.ctrlKey) && A.key.toLowerCase() === "f" && (A.preventDefault(), pe.current?.focus(), pe.current?.select());
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, []);
  const P = (f) => {
    const A = le.current?.querySelectorAll("mark.search-hit");
    !A || !A.length || (ne.current = (ne.current + f + A.length) % A.length, A[ne.current].scrollIntoView({ block: "center" }));
  }, z = async (f) => {
    const A = f.target.files?.[0];
    if (f.target.value = "", !!A)
      try {
        const j = await A.text(), { tasks: q, ok: Ne, source: he } = ht(j);
        if (!Ne || !q.length) {
          _("Invalid backup file");
          return;
        }
        Y({ tasks: q, source: he });
      } catch (j) {
        console.error("[sapwiki] import failed", j), _("Import failed");
      }
  }, Ee = async (f) => {
    if (!I) return;
    await Ja(a, e);
    const A = await se(I.tasks, f);
    Y(null), v("active"), Q(""), _(`Imported ${A.replaced} entries (${f})`);
  }, b = async () => {
    try {
      const f = await er(a, e), A = e.map((Fe) => ({
        ...Fe,
        imageData: void 0,
        images: (Fe.images ?? []).map((rt) => rt.startsWith("data:") ? rt : f.get(rt) ?? "").filter(Boolean)
      })), j = new Blob([JSON.stringify(A, null, 2)], { type: "application/json" }), q = URL.createObjectURL(j), Ne = document.createElement("a");
      Ne.href = q;
      const he = /* @__PURE__ */ new Date(), Me = (Fe) => Fe.toString().padStart(2, "0");
      Ne.download = `LocalWiki_Backup_${he.getFullYear()}${Me(he.getMonth() + 1)}${Me(
        he.getDate()
      )}_${Me(he.getHours())}${Me(he.getMinutes())}${Me(he.getSeconds())}.json`, Ne.click(), URL.revokeObjectURL(q), _("JSON exported");
    } catch (f) {
      console.error("[sapwiki] export failed", f), _("Export failed");
    }
  }, E = (f) => f.map((A) => {
    const j = [
      A.tags?.length ? `Tags: ${A.tags.join(", ")}` : "",
      A.tCodes?.length ? `T-Codes: ${A.tCodes.join(", ")}` : A.tCode ? `T-Code: ${A.tCode}` : "",
      `Updated: ${new Date(A.updatedAt ?? A.createdAt).toLocaleString()}`
    ].filter(Boolean).join(`  
`);
    return [
      `# ${A.title}`,
      j,
      "",
      "## Description",
      A.requirement || "_No description_",
      "",
      "## Steps",
      A.steps || "_No steps_",
      A.images?.length ? `
_${A.images.length} image(s) attached in the app._` : ""
    ].join(`
`);
  }).join(`

---

`), D = () => {
    const f = e.filter((Ne) => !Ne.deletedAt);
    if (!f.length) {
      _("Nothing to export");
      return;
    }
    const A = new Blob([E(f)], { type: "text/markdown;charset=utf-8" }), j = URL.createObjectURL(A), q = document.createElement("a");
    q.href = j, q.download = "LocalWiki.md", q.click(), URL.revokeObjectURL(j), _("Markdown exported");
  }, Ce = async () => {
    const f = await Ka(a);
    if (!f) {
      _("No backup found");
      return;
    }
    ee(f);
  }, Se = async () => {
    J && (await se(J, "replace"), ee(null), v("active"), _("Backup restored"));
  }, Qt = async () => {
    B && (B.kind === "image" ? await G(B.task.id, B.ref) : B.task.deletedAt ? await l(B.task.id) : i(B.task.id), re(null));
  }, ea = (f, A, j, q) => {
    A.length && te({ taskId: f, images: A, index: j, title: q });
  };
  return /* @__PURE__ */ s.createElement("div", { className: "app", "data-theme": a.theme, ref: le }, /* @__PURE__ */ s.createElement("header", { className: "hero card" }, /* @__PURE__ */ s.createElement("div", { className: "hero-copy" }, /* @__PURE__ */ s.createElement("h1", null, "Local wiki"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, "Persisted locally with host storage. Import legacy backups, add notes, and keep images with each entry."), /* @__PURE__ */ s.createElement("div", { className: "chips" }, /* @__PURE__ */ s.createElement("span", { className: `chip ${t ? "chip-ok" : "chip-warn"}` }, /* @__PURE__ */ s.createElement("span", { className: "dot" }), " ", t ? "Ready" : "Restoring data..."), /* @__PURE__ */ s.createElement("span", { className: "chip soft" }, M.total, " entries"), M.archived ? /* @__PURE__ */ s.createElement("span", { className: "chip soft" }, M.archived, " archived") : null, M.trash ? /* @__PURE__ */ s.createElement("span", { className: "chip soft" }, M.trash, " in trash") : null)), /* @__PURE__ */ s.createElement("div", { className: "hero-actions" }, /* @__PURE__ */ s.createElement("button", { className: "ghost", onClick: () => me.current?.click(), disabled: !t }, "Import"), /* @__PURE__ */ s.createElement("button", { onClick: b, disabled: !t || !e.length }, "Export JSON"), /* @__PURE__ */ s.createElement("button", { className: "ghost", onClick: D, disabled: !t || !e.length }, "Export MD"), /* @__PURE__ */ s.createElement(
    "input",
    {
      ref: me,
      type: "file",
      accept: "application/json",
      hidden: !0,
      onChange: z
    }
  ), /* @__PURE__ */ s.createElement("div", { className: "header-search" }, /* @__PURE__ */ s.createElement(
    "input",
    {
      ref: pe,
      "aria-label": "Search entries",
      className: "search-input",
      placeholder: "Search title, description, steps, tags, or T-code",
      value: V,
      onChange: (f) => Q(f.target.value),
      onKeyDown: (f) => {
        f.key === "Enter" && (f.preventDefault(), P(f.shiftKey ? -1 : 1));
      }
    }
  ), V.trim() ? /* @__PURE__ */ s.createElement("span", { className: "search-meta" }, x, " match", x === 1 ? "" : "es", " · Enter / Shift+Enter") : null))), /* @__PURE__ */ s.createElement("section", { className: "toolbar card" }, /* @__PURE__ */ s.createElement("div", { className: "view-tabs", role: "tablist", "aria-label": "Views" }, /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": O === "active",
      className: O === "active" ? "active" : "",
      onClick: () => v("active")
    },
    "Notes ",
    /* @__PURE__ */ s.createElement("span", { className: "count" }, M.total)
  ), /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": O === "archived",
      className: O === "archived" ? "active" : "",
      onClick: () => v("archived")
    },
    "Archived ",
    /* @__PURE__ */ s.createElement("span", { className: "count" }, M.archived)
  ), /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": O === "trash",
      className: O === "trash" ? "active" : "",
      onClick: () => v("trash")
    },
    "Trash ",
    /* @__PURE__ */ s.createElement("span", { className: "count" }, M.trash)
  )), /* @__PURE__ */ s.createElement("div", { className: "toolbar-right" }, /* @__PURE__ */ s.createElement("label", { className: "sort-label" }, "Sort", /* @__PURE__ */ s.createElement("select", { value: k, onChange: (f) => h(f.target.value) }, Object.keys(zt).map((f) => /* @__PURE__ */ s.createElement("option", { key: f, value: f }, zt[f])))), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: Ce }, "Restore backup"), O === "trash" && M.trash > 0 ? /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small danger-text", onClick: () => void c() }, "Empty trash") : null), M.tags.length ? /* @__PURE__ */ s.createElement("div", { className: "tag-filter" }, /* @__PURE__ */ s.createElement("span", { className: "muted small-text" }, "Tags:"), S ? /* @__PURE__ */ s.createElement("button", { type: "button", className: "pill pill-tag active", onClick: () => F("") }, "#", S, " ×") : M.tags.slice(0, 12).map((f) => /* @__PURE__ */ s.createElement(
    "button",
    {
      key: f,
      type: "button",
      className: "pill pill-tag",
      onClick: () => F(f)
    },
    "#",
    f
  ))) : null), /* @__PURE__ */ s.createElement("section", { className: "layout" }, /* @__PURE__ */ s.createElement("div", { className: "panel card" }, /* @__PURE__ */ s.createElement("div", { className: "panel-header" }, /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("h2", null, "Add an entry"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, "Quickly record SAP cases, solutions, and visuals for future reference."))), /* @__PURE__ */ s.createElement(ra, { onSubmit: r })), /* @__PURE__ */ s.createElement("div", { className: "panel card" }, /* @__PURE__ */ s.createElement("div", { className: "panel-header" }, /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("h2", null, O === "trash" ? "Trash" : O === "archived" ? "Archived" : "Notes"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, V.trim() ? `${x} match${x === 1 ? "" : "es"} across ${p.length} ${p.length === 1 ? "entry" : "entries"}` : "Edit inline, keep evidence, and tidy up when complete."))), /* @__PURE__ */ s.createElement(
    da,
    {
      tasks: p,
      mode: O,
      query: V.trim(),
      resolveImage: fe,
      onUpdate: n,
      onDeleteTask: (f) => re({ task: f, kind: "task" }),
      onDeleteImage: (f, A) => re({ task: f, kind: "image", ref: A }),
      onRestore: o,
      onPin: u,
      onArchive: C,
      onTagClick: (f) => F((A) => A === f ? "" : f),
      onOpenViewer: ea,
      onAddImages: U,
      onRemoveImage: G
    }
  ))), /* @__PURE__ */ s.createElement(
    pa,
    {
      isOpen: !!X,
      images: X?.images ?? [],
      initialIndex: X?.index ?? 0,
      title: X?.title ?? "",
      onClose: () => te(null),
      onSaveAnnotated: async (f) => {
        X && (await U(X.taskId, [f]), te(null), _("Annotated image saved as a new image"));
      }
    }
  ), B ? /* @__PURE__ */ s.createElement(
    nt,
    {
      title: B.kind === "image" ? "Delete this image?" : B.task.deletedAt ? "Delete forever?" : "Move to trash?",
      onClose: () => re(null),
      actions: [
        { label: "Cancel", variant: "ghost", onClick: () => re(null) },
        {
          label: B.kind === "image" ? "Delete image" : B.task.deletedAt ? "Delete forever" : "Move to trash",
          variant: "danger",
          onClick: Qt
        }
      ]
    },
    B.kind === "image" ? /* @__PURE__ */ s.createElement("p", null, "The selected image will be permanently deleted.") : B.task.deletedAt ? /* @__PURE__ */ s.createElement("p", null, "This entry will be permanently deleted. This cannot be undone.") : /* @__PURE__ */ s.createElement("p", null, "「", B.task.title, "」will be moved to trash and kept for 7 days.")
  ) : null, I ? /* @__PURE__ */ s.createElement(
    nt,
    {
      title: "Import backup",
      onClose: () => Y(null),
      actions: [
        { label: "Cancel", variant: "ghost", onClick: () => Y(null) },
        { label: "Merge", variant: "primary", onClick: () => Ee("merge") },
        { label: "Replace all", variant: "danger", onClick: () => Ee("replace") }
      ]
    },
    /* @__PURE__ */ s.createElement("p", null, "Incoming entries: ", /* @__PURE__ */ s.createElement("strong", null, I.tasks.length)),
    /* @__PURE__ */ s.createElement("p", null, "Existing entries: ", /* @__PURE__ */ s.createElement("strong", null, e.length), " · Current data will be backed up automatically."),
    /* @__PURE__ */ s.createElement("p", { className: "muted" }, "Merge keeps both sets (same id is overwritten). Replace removes current entries first.")
  ) : null, J ? /* @__PURE__ */ s.createElement(
    nt,
    {
      title: "Restore last backup",
      onClose: () => ee(null),
      actions: [
        { label: "Cancel", variant: "ghost", onClick: () => ee(null) },
        { label: "Restore", variant: "danger", onClick: Se }
      ]
    },
    /* @__PURE__ */ s.createElement("p", null, "This will replace the current ", e.length, " entries with the backup (", J.length, " entries).")
  ) : null, w ? /* @__PURE__ */ s.createElement("div", { className: "toast" }, w) : null);
}, ir = "#plugin-sapwiki{--bg: #f4f6fb;--card: #ffffff;--card-strong: #0f172a;--border: #e2e8f0;--text: #0f172a;--muted: #5b6577;--primary: #0f52ba;--primary-strong: #0a3c87;--accent: #22c55e;--warn: #f59e0b;font-family:Segoe UI,system-ui,-apple-system,sans-serif;color:var(--text);background:radial-gradient(circle at 20% 20%,#e5edff,transparent 45%),radial-gradient(circle at 80% 0%,#e8fff4,transparent 35%),var(--bg);min-height:100vh;overflow-x:hidden}#plugin-sapwiki .app{box-sizing:border-box;padding:12px 20px 24px;width:calc(100% - 40px);max-width:none;margin:0;display:flex;flex-direction:column;gap:12px}#plugin-sapwiki *,#plugin-sapwiki *:before,#plugin-sapwiki *:after{box-sizing:inherit}#plugin-sapwiki .card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:18px 20px;box-shadow:0 14px 38px #0f172a14}#plugin-sapwiki .hero{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;background:linear-gradient(135deg,#0f172a,#153e75);color:#e2e8f0;border:none;box-shadow:0 20px 50px #0f172a47}#plugin-sapwiki .hero .muted{color:#e2e8f0d9}#plugin-sapwiki .hero h1{margin:6px 0 10px;color:#f8fafc}#plugin-sapwiki .hero-copy{max-width:640px}#plugin-sapwiki .hero-actions{display:flex;gap:10px;align-items:flex-start}#plugin-sapwiki .header-search{width:100%;margin-top:12px}#plugin-sapwiki .search-input{width:360px;max-width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:#fff;font:inherit}@media (min-width: 1000px){#plugin-sapwiki .hero-actions{align-items:center}#plugin-sapwiki .header-search{margin-left:12px;margin-top:0}}#plugin-sapwiki .eyebrow{text-transform:uppercase;letter-spacing:.08em;font-size:11px;color:inherit;margin:0 0 4px}#plugin-sapwiki .muted{color:var(--muted);margin:0}#plugin-sapwiki .chips{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}#plugin-sapwiki .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:#ffffff14;color:#f8fafc;border:1px solid rgba(255,255,255,.16);font-weight:600}#plugin-sapwiki .chip.soft{background:#e2e8f0;color:var(--text);border:1px solid transparent}#plugin-sapwiki .chip-ok{background:#22c55e29;color:#e8fff2;border-color:#22c55e52}#plugin-sapwiki .chip-warn{background:#f59e0b2e;color:#fef3c7;border-color:#f59e0b4d}#plugin-sapwiki .dot{width:10px;height:10px;border-radius:50%;display:inline-block;background:#f8fafc;box-shadow:0 0 0 4px #ffffff14}#plugin-sapwiki .layout{display:flex;gap:20px;align-items:flex-start}#plugin-sapwiki .layout>.panel:first-child{flex:0 0 30%}#plugin-sapwiki .layout>.panel:last-child{flex:1 1 70%}#plugin-sapwiki .panel{display:flex;flex-direction:column;gap:12px}#plugin-sapwiki .panel.card{border:none;box-shadow:0 10px 30px #0f172a0f}#plugin-sapwiki .panel-header h2{margin:4px 0 6px}#plugin-sapwiki .label{text-transform:uppercase;font-size:12px;letter-spacing:.06em;color:var(--muted);margin:0}#plugin-sapwiki .toolbar,#plugin-sapwiki .actions{display:flex;gap:10px;align-items:center}#plugin-sapwiki button{padding:11px 16px;border-radius:12px;border:1px solid var(--primary-strong);background:var(--primary);color:#fff;font-weight:650;cursor:pointer;transition:transform .12s ease,box-shadow .16s ease,background .16s ease;box-shadow:0 8px 20px #0f52ba40}#plugin-sapwiki button:disabled{opacity:.6;cursor:not-allowed;box-shadow:none}#plugin-sapwiki button:hover:not(:disabled){transform:translateY(-1px);background:var(--primary-strong)}#plugin-sapwiki button.ghost{background:transparent;color:var(--primary-strong);border-color:var(--border);box-shadow:none}#plugin-sapwiki .hero button.ghost{color:#f8fafc;border-color:#ffffff47}#plugin-sapwiki .task-form{display:grid;gap:12px}#plugin-sapwiki .layout>.panel:first-child .task-form{display:flex;flex-direction:column;gap:12px;flex:0 0 auto}#plugin-sapwiki .layout>.panel:first-child .task-form .steps-field{display:flex;flex-direction:column;min-height:220px}#plugin-sapwiki .layout>.panel:first-child .task-form .steps-field textarea.steps-input{min-height:220px;resize:vertical}#plugin-sapwiki .layout>.panel:last-child .task-grid{flex:1 1 auto;overflow:auto}#plugin-sapwiki .task-card{display:flex;flex-direction:column;gap:12px;min-height:220px}#plugin-sapwiki .task-card .notes-field{display:flex;flex-direction:column}#plugin-sapwiki .task-card .notes-field textarea.notes-input{min-height:270px;resize:vertical}#plugin-sapwiki .field{display:flex;flex-direction:column;gap:6px}#plugin-sapwiki .two-col{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}#plugin-sapwiki label{font-weight:600;color:var(--text)}#plugin-sapwiki input,#plugin-sapwiki textarea{width:100%;border-radius:12px;border:1px solid var(--border);padding:12px 14px;font:inherit;background:#f8fafc;transition:border .12s ease,box-shadow .12s ease}#plugin-sapwiki input:focus,#plugin-sapwiki textarea:focus{border-color:var(--primary);box-shadow:0 0 0 4px #0f52ba1f;outline:none}#plugin-sapwiki textarea{resize:vertical;min-height:100px}#plugin-sapwiki .task-grid{display:grid;grid-template-columns:repeat(2,minmax(260px,1fr));gap:12px}#plugin-sapwiki .task-card h3{margin:4px 0 8px}#plugin-sapwiki .task-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:8px}#plugin-sapwiki .tags{display:flex;flex-wrap:wrap;gap:6px}#plugin-sapwiki .tags .edit-tcodes-input{min-width:180px;max-width:420px;padding:8px 10px;border-radius:8px;border:1px solid var(--border);background:#fff;font:inherit}#plugin-sapwiki .tags .edit-actions{display:inline-flex;gap:8px;align-items:center}#plugin-sapwiki .tags button.small{padding:6px 8px;border-radius:8px;font-size:13px}#plugin-sapwiki .attach-field{border:2px dashed rgba(15,23,42,.08);background:linear-gradient(180deg,#f8fafc99,#f8fafc66);padding:12px;border-radius:12px;cursor:default}#plugin-sapwiki .attach-field.drag-over{border-color:#0f52ba99;box-shadow:0 6px 18px #0f52ba14}#plugin-sapwiki .attach-hint{color:var(--muted);padding:18px 10px}#plugin-sapwiki .attach-previews{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}#plugin-sapwiki .attach-preview{position:relative;width:96px;height:96px;border-radius:8px;overflow:hidden;border:1px solid var(--border);background:#fff}#plugin-sapwiki .attach-preview img{width:100%;height:100%;object-fit:contain;object-position:center top;display:block;background:#f8fafc}#plugin-sapwiki .attach-preview .remove{position:absolute;right:8px;top:8px;width:22px;height:22px;border-radius:50%;background:#ef4444;color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1;padding:0;cursor:pointer;box-shadow:0 2px 6px #0000001f}#plugin-sapwiki .attach-preview .remove:hover{background:#dc2626;transform:translateY(-1px)}#plugin-sapwiki .pill{background:#e2e8f0;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--text);border:1px solid transparent}#plugin-sapwiki .preview{width:100%;max-height:220px;object-fit:contain;border-radius:10px;border:1px solid var(--border);background:#f8fafc}#plugin-sapwiki .preview.clickable{cursor:pointer}#plugin-sapwiki .pv-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#0009;z-index:9999;padding:clamp(12px,2.2vw,24px)}#plugin-sapwiki .pv-dialog{width:min(96vw,1400px);height:calc((var(--pv-vh, 1vh) * 100) - 32px);max-height:calc((var(--pv-vh, 1vh) * 100) - 32px);border-radius:16px;background:#04243a;color:#fff;border:1px solid rgba(255,255,255,.08);padding:16px;box-shadow:0 30px 60px #02102899;display:grid;grid-template-rows:auto auto minmax(0,1fr);overflow:hidden}#plugin-sapwiki .pv-toolbar .pv-brush-group{margin:0 auto;display:flex;gap:8px;align-items:center}#plugin-sapwiki .pv-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}#plugin-sapwiki .pv-title{font-weight:700;color:#d1fae5}#plugin-sapwiki .pv-controls button{margin-left:8px}#plugin-sapwiki .pv-controls button.ghost{color:#fff;border-color:#ffffff0f}#plugin-sapwiki .pv-toolbar{position:relative;display:flex;gap:8px;align-items:center;margin-bottom:12px;--pv-toolbar-btn-h: 36px;justify-content:center}#plugin-sapwiki .pv-toolbar button,#plugin-sapwiki .pv-toolbar .primary,#plugin-sapwiki .pv-toolbar input[type=color]{height:var(--pv-toolbar-btn-h);min-height:var(--pv-toolbar-btn-h);display:inline-flex;align-items:center;justify-content:center;padding:0 12px;border-radius:10px}#plugin-sapwiki .pv-toolbar button{padding:0 12px}#plugin-sapwiki .pv-toolbar input[type=color]{width:var(--pv-toolbar-btn-h);padding:0;border-radius:8px}#plugin-sapwiki .pv-toolbar input[type=range]{height:28px;margin:0 8px;align-self:center;width:340px;max-width:40vw}#plugin-sapwiki .pv-toolbar .pv-brush-group{position:static;margin:0 12px;display:flex;gap:8px;align-items:center}#plugin-sapwiki .pv-toolbar input[type=color]{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:36px;height:36px;padding:0;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:transparent;cursor:pointer}#plugin-sapwiki .pv-toolbar input[type=color]::-webkit-color-swatch-wrapper{padding:0}#plugin-sapwiki .pv-toolbar input[type=color]::-webkit-color-swatch{border-radius:6px;border:none}#plugin-sapwiki .pv-toolbar input[type=color]::-moz-color-swatch{border-radius:6px;border:none}#plugin-sapwiki .pv-toolbar button.active{background:#22c55e29;color:#eafff0}#plugin-sapwiki .pv-toolbar .primary{background:#10b981;color:#fff}#plugin-sapwiki .pv-body{min-height:0;display:grid;place-items:center;overflow:hidden}#plugin-sapwiki .pv-image-wrap{position:relative;display:inline-block;max-width:100%;max-height:100%}#plugin-sapwiki .pv-image{display:block;width:auto;height:auto;object-fit:contain;object-position:center center;transform:none;max-width:100%;max-height:100%;border-radius:12px}#plugin-sapwiki .pv-canvas{position:absolute;left:0;top:0}#plugin-sapwiki .pv-canvas.disabled{pointer-events:none}#plugin-sapwiki .pv-canvas.draw{cursor:crosshair}#plugin-sapwiki .pv-canvas.erase{cursor:cell}@media (max-width: 860px){#plugin-sapwiki .pv-dialog{width:min(98vw,1400px);height:calc((var(--pv-vh, 1vh) * 100) - 24px);max-height:calc((var(--pv-vh, 1vh) * 100) - 24px);padding:12px;border-radius:12px}#plugin-sapwiki .pv-header{flex-direction:column;align-items:flex-start}#plugin-sapwiki .pv-controls{width:100%;display:flex;flex-wrap:wrap;gap:8px}#plugin-sapwiki .pv-controls button{margin-left:0}#plugin-sapwiki .pv-toolbar{flex-wrap:wrap}}#plugin-sapwiki .field.images .images-head{display:flex;align-items:center;gap:10px}#plugin-sapwiki .field.images .images-label{font-weight:600;font-size:.92rem}#plugin-sapwiki .field.images .image-row{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start}#plugin-sapwiki .field.images .image-row .attach-preview{width:140px;height:96px}#plugin-sapwiki .field.images .image-row .preview{width:100%;height:100%;max-height:none;object-fit:contain;object-position:center top}#plugin-sapwiki .empty{text-align:left;padding:16px;border-style:dashed;border-color:var(--border);background:linear-gradient(135deg,#f8fafc,#eef2ff)}@media (max-width: 900px){#plugin-sapwiki .layout{display:grid;grid-template-columns:1fr}#plugin-sapwiki .task-grid{grid-template-columns:1fr}#plugin-sapwiki .hero{align-items:flex-start}#plugin-sapwiki .hero-actions{width:100%;flex-wrap:wrap}#plugin-sapwiki button,#plugin-sapwiki button.ghost{width:auto}}#plugin-sapwiki mark.search-hit{background:#fde68a;color:inherit;padding:0 2px;border-radius:3px;box-decoration-break:clone;-webkit-box-decoration-break:clone}#plugin-sapwiki .notes-readonly{white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid var(--border);background:#f8fafc;border-radius:10px;padding:10px 12px;min-height:72px;max-height:280px;overflow:auto;line-height:1.5}#plugin-sapwiki .notes-readonly-tall{min-height:140px}#plugin-sapwiki .confirm-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:#0f172a8c;z-index:10000}#plugin-sapwiki .confirm-dialog{width:min(420px,92vw);background:var(--card);color:var(--text);border-radius:16px;border:1px solid var(--border);box-shadow:0 24px 60px #02102859;padding:20px}#plugin-sapwiki .confirm-dialog h3{margin:0 0 8px;font-size:1.05rem}#plugin-sapwiki .confirm-dialog p{margin:0;color:var(--muted);line-height:1.5}#plugin-sapwiki .confirm-thumb{display:block;max-width:100%;max-height:220px;margin:12px auto 0;border-radius:10px;border:1px solid var(--border);background:#fff}#plugin-sapwiki .confirm-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}#plugin-sapwiki .confirm-actions .danger{background:#dc2626;border-color:#dc2626;color:#fff}#plugin-sapwiki .confirm-actions .danger:hover{background:#b91c1c;border-color:#b91c1c}#plugin-sapwiki .toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:12px 16px}#plugin-sapwiki .view-tabs{display:flex;gap:6px;flex-wrap:wrap}#plugin-sapwiki .view-tabs button{background:#eef2f7;color:var(--text);border:1px solid var(--border);padding:8px 12px;border-radius:10px;font-weight:600}#plugin-sapwiki .view-tabs button.active{background:var(--primary);color:#fff;border-color:var(--primary)}#plugin-sapwiki .view-tabs .count{opacity:.75;font-weight:500;margin-left:4px}#plugin-sapwiki .toolbar-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#plugin-sapwiki .sort-label{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--muted)}#plugin-sapwiki .sort-label select{padding:7px 9px;border-radius:8px;border:1px solid var(--border);background:#fff;font:inherit}#plugin-sapwiki .tag-filter{display:flex;flex-wrap:wrap;gap:6px;align-items:center;width:100%}#plugin-sapwiki .pill-tag{border:1px solid var(--border);background:#eef2ff;color:#31427a;cursor:pointer}#plugin-sapwiki .pill-tag.active{background:var(--primary);color:#fff;border-color:var(--primary)}#plugin-sapwiki .danger-text{color:#dc2626}#plugin-sapwiki .small-text{font-size:12px}#plugin-sapwiki .search-meta{display:block;font-size:12px;color:var(--muted);margin-top:6px}#plugin-sapwiki .task-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}#plugin-sapwiki .task-card{content-visibility:auto;contain-intrinsic-size:320px}#plugin-sapwiki .task-card.is-pinned{border-color:#f59e0b;box-shadow:0 10px 30px #f59e0b26}#plugin-sapwiki .field-head{display:flex;justify-content:space-between;align-items:center;gap:8px}#plugin-sapwiki .card-foot{display:flex;justify-content:flex-end;gap:10px;min-height:18px;font-size:12px;color:var(--muted)}#plugin-sapwiki .save-status.pending{color:#b45309}#plugin-sapwiki .save-status.saved{color:#15803d}#plugin-sapwiki .notice{color:#0f52ba}#plugin-sapwiki .form-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}#plugin-sapwiki .attach-preview .image-actions{position:absolute;right:6px;bottom:6px;display:flex;gap:4px;opacity:0;transition:opacity .15s ease}#plugin-sapwiki .attach-preview:hover .image-actions,#plugin-sapwiki .attach-preview:focus-within .image-actions{opacity:1}#plugin-sapwiki .attach-preview .image-actions button{width:24px;height:24px;border-radius:50%;border:none;background:#0f172abf;color:#fff;cursor:pointer;font-size:13px;line-height:1;padding:0}#plugin-sapwiki .attach-preview .image-actions button:hover{background:#0f52ba}#plugin-sapwiki .field.images{border:1px dashed transparent;border-radius:12px;padding:4px}#plugin-sapwiki .field.images:focus-within{border-color:#0f52ba40}#plugin-sapwiki .markdown-body{font-size:14px;line-height:1.6}#plugin-sapwiki .markdown-body h1,#plugin-sapwiki .markdown-body h2,#plugin-sapwiki .markdown-body h3,#plugin-sapwiki .markdown-body h4{margin:10px 0 6px}#plugin-sapwiki .markdown-body p{margin:6px 0}#plugin-sapwiki .markdown-body ul,#plugin-sapwiki .markdown-body ol{margin:6px 0 6px 20px;padding:0}#plugin-sapwiki .markdown-body li{margin:2px 0}#plugin-sapwiki .markdown-body code{background:#eef2f7;padding:1px 5px;border-radius:4px;font-size:.92em}#plugin-sapwiki .markdown-body pre{background:#0f172a;color:#e2e8f0;padding:10px 12px;border-radius:8px;overflow:auto}#plugin-sapwiki .markdown-body pre code{background:transparent;color:inherit;padding:0}#plugin-sapwiki .markdown-body blockquote{margin:6px 0;padding:4px 10px;border-left:3px solid var(--border);color:var(--muted)}#plugin-sapwiki .markdown-body .md-task{list-style:none;margin-left:-16px}#plugin-sapwiki .markdown-body .md-checklist{list-style:none;margin-left:2px}#plugin-sapwiki .markdown-body a{color:var(--primary)}#plugin-sapwiki .toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%);background:#0f172a;color:#fff;padding:10px 16px;border-radius:999px;box-shadow:0 12px 30px #02102859;z-index:10001;font-size:13px}#plugin-sapwiki .confirm-body{display:flex;flex-direction:column;gap:8px}#plugin-sapwiki .app[data-theme=dark]{--bg: #0b1220;--card: #111a2c;--border: #24324a;--text: #e5edff;--muted: #93a4c3;color-scheme:dark}#plugin-sapwiki .app[data-theme=dark] .search-input,#plugin-sapwiki .app[data-theme=dark] input,#plugin-sapwiki .app[data-theme=dark] textarea,#plugin-sapwiki .app[data-theme=dark] select{background:#0f1a2c;color:var(--text);border-color:var(--border)}#plugin-sapwiki .app[data-theme=dark] .notes-readonly{background:#0f1a2c}#plugin-sapwiki .app[data-theme=dark] .view-tabs button,#plugin-sapwiki .app[data-theme=dark] .pill{background:#152238;color:var(--text)}#plugin-sapwiki .app[data-theme=dark] .markdown-body code{background:#152238}", sr = "2.0.2", or = {
  version: sr
};
let Te = null, He = null, ve = null;
const lr = (a) => {
  const e = a.querySelector(`#${et}`);
  if (e) return e;
  const t = document.createElement("div");
  return t.id = et, a.appendChild(t), t;
}, cr = (a) => {
  if (ve) return;
  ve = document.createElement("style"), ve.id = `${et}-style`, ve.textContent = ir;
  const e = a.getRootNode();
  (e instanceof ShadowRoot ? e : document.head).appendChild(ve);
}, pr = {
  id: Jt,
  name: "SAPWiki",
  version: or?.version,
  mount(a, e) {
    document.body.style.removeProperty("overflow"), document.documentElement.style.removeProperty("--pv-vh"), cr(a);
    const t = lr(a);
    He = t, Te && Te.unmount(), Te = ta(t), Te.render(
      /* @__PURE__ */ s.createElement(s.StrictMode, null, /* @__PURE__ */ s.createElement(nr, { context: e }))
    );
  },
  unmount(a) {
    Te && (Te.unmount(), Te = null), He && (He.replaceChildren(), He = null);
    const e = a.querySelector(`#${et}`);
    e && e.replaceChildren(), ve && (ve.remove(), ve = null), document.body.style.removeProperty("overflow"), document.documentElement.style.removeProperty("--pv-vh");
  }
};
export {
  pr as default
};
//# sourceMappingURL=plugin.js.map
