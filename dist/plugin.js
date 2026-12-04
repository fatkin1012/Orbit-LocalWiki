import s, { useState as I, useRef as F, useEffect as H, useMemo as $e, useCallback as se } from "react";
import { createRoot as Xt } from "react-dom/client";
const gt = [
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
], Qt = (a) => new Promise((e, t) => {
  const r = new FileReader();
  r.onload = () => {
    typeof r.result == "string" ? e(r.result) : t(new Error("invalid file result"));
  }, r.onerror = () => t(new Error("file read error")), r.readAsDataURL(a);
});
function ea({ onSubmit: a }) {
  const [e, t] = I(""), [r, n] = I(""), [i, o] = I(""), [l, d] = I(""), [p, C] = I(""), [z, Y] = I([]), [re, Z] = I(!1), [M, J] = I(!1), D = F(0), y = F(null), x = async (k) => {
    const _ = k.filter((R) => R.type.startsWith("image/"));
    if (_.length)
      try {
        const R = await Promise.all(_.map(Qt));
        Y((W) => [...W, ...R]);
      } catch (R) {
        console.error("failed to add images", R);
      }
  }, g = (k) => {
    const _ = Array.from(k.clipboardData?.files ?? []);
    _.length && (k.preventDefault(), x(_));
  }, A = (k) => {
    const _ = gt.find((R) => R.id === k);
    !_ || _.id === "blank" || (o(_.tags), d(_.requirement), C(_.steps));
  }, V = async (k) => {
    k.preventDefault();
    const _ = e.trim();
    if (!_ || re) return;
    const R = r.split(",").map((q) => q.trim()).filter(Boolean), W = i.split(",").map((q) => q.trim()).filter(Boolean);
    Z(!0);
    try {
      await a({
        title: _,
        tCodes: R,
        tags: W,
        requirement: l,
        steps: p,
        images: z
      }), t(""), n(""), o(""), d(""), C(""), Y([]);
    } finally {
      Z(!1);
    }
  };
  return /* @__PURE__ */ s.createElement("form", { className: "task-form", onSubmit: V }, /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Template"), /* @__PURE__ */ s.createElement(
    "select",
    {
      defaultValue: "blank",
      onChange: (k) => {
        A(k.target.value), k.target.value = "blank";
      }
    },
    gt.map((k) => /* @__PURE__ */ s.createElement("option", { key: k.id, value: k.id }, k.label))
  )), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Title"), /* @__PURE__ */ s.createElement("input", { value: e, onChange: (k) => t(k.target.value), placeholder: "Entry title" })), /* @__PURE__ */ s.createElement("div", { className: "form-row" }, /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "T-Codes"), /* @__PURE__ */ s.createElement(
    "input",
    {
      value: r,
      onChange: (k) => n(k.target.value),
      placeholder: "SE16, MM03"
    }
  )), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Tags"), /* @__PURE__ */ s.createElement(
    "input",
    {
      value: i,
      onChange: (k) => o(k.target.value),
      placeholder: "sap, printer"
    }
  ))), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Description"), /* @__PURE__ */ s.createElement(
    "textarea",
    {
      value: l,
      onChange: (k) => d(k.target.value),
      placeholder: "What are we solving?"
    }
  )), /* @__PURE__ */ s.createElement("div", { className: "field steps-field" }, /* @__PURE__ */ s.createElement("label", null, "Steps (Markdown supported)"), /* @__PURE__ */ s.createElement(
    "textarea",
    {
      className: "steps-input",
      value: p,
      onChange: (k) => C(k.target.value),
      placeholder: "1. Step one\n- [ ] Check item\n`code` **bold**"
    }
  )), /* @__PURE__ */ s.createElement(
    "div",
    {
      className: `field attach-field ${M ? "drag-over" : ""}`,
      onPaste: g,
      onDragOver: (k) => k.preventDefault(),
      onDragEnter: (k) => {
        k.preventDefault(), D.current += 1, J(!0);
      },
      onDragLeave: (k) => {
        k.preventDefault(), D.current -= 1, D.current <= 0 && (D.current = 0, J(!1));
      },
      onDrop: (k) => {
        k.preventDefault(), J(!1), D.current = 0, x(Array.from(k.dataTransfer.files));
      },
      tabIndex: 0
    },
    /* @__PURE__ */ s.createElement("div", { className: "images-head" }, /* @__PURE__ */ s.createElement("span", { className: "images-label" }, "Screenshots (optional)"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => y.current?.click() }, "Add Image"), /* @__PURE__ */ s.createElement("span", { className: "muted small-text" }, "or paste / drop")),
    /* @__PURE__ */ s.createElement(
      "input",
      {
        ref: y,
        type: "file",
        accept: "image/*",
        multiple: !0,
        style: { display: "none" },
        onChange: (k) => {
          const _ = Array.from(k.target.files ?? []);
          k.target.value = "", x(_);
        }
      }
    ),
    z.length ? /* @__PURE__ */ s.createElement("div", { className: "attach-previews" }, z.map((k, _) => /* @__PURE__ */ s.createElement("div", { className: "attach-preview", key: `draft-${_}` }, /* @__PURE__ */ s.createElement("img", { src: k, alt: `attachment-${_}` }), /* @__PURE__ */ s.createElement("div", { className: "image-actions" }, /* @__PURE__ */ s.createElement(
      "button",
      {
        type: "button",
        "aria-label": "Remove image",
        onClick: () => Y((R) => R.filter((W, q) => q !== _))
      },
      "−"
    ))))) : /* @__PURE__ */ s.createElement("div", { className: "attach-hint" }, "Drop or paste images here")
  ), /* @__PURE__ */ s.createElement("div", { className: "actions" }, /* @__PURE__ */ s.createElement("button", { type: "submit", disabled: re || !e.trim() }, re ? "Saving…" : "Save entry")));
}
const zt = (a) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Se = (a, e) => {
  const t = e.trim();
  if (!t || !a) return a;
  const r = new RegExp(`(${zt(t)})`, "gi");
  return a.split(r).map(
    (n, i) => n.toLowerCase() === t.toLowerCase() ? /* @__PURE__ */ s.createElement("mark", { className: "search-hit", key: `hit-${i}` }, n) : /* @__PURE__ */ s.createElement(s.Fragment, { key: `text-${i}` }, n)
  );
}, Me = (a, e) => {
  const t = e.trim();
  if (!t || !a) return 0;
  const r = new RegExp(zt(t), "gi");
  return (a.match(r) ?? []).length;
}, ta = /^https?:\/\//i;
function Re(a, e) {
  const t = [], r = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|~~[^~]+~~|\[[^\]]+\]\([^)]+\))/g;
  let n = 0, i, o = 0;
  for (; i = r.exec(a); ) {
    i.index > n && t.push(a.slice(n, i.index));
    const l = i[0], d = `${e}-${o++}`;
    if (l.startsWith("`"))
      t.push(/* @__PURE__ */ s.createElement("code", { key: d }, l.slice(1, -1)));
    else if (l.startsWith("**"))
      t.push(/* @__PURE__ */ s.createElement("strong", { key: d }, l.slice(2, -2)));
    else if (l.startsWith("~~"))
      t.push(/* @__PURE__ */ s.createElement("del", { key: d }, l.slice(2, -2)));
    else if (l.startsWith("*"))
      t.push(/* @__PURE__ */ s.createElement("em", { key: d }, l.slice(1, -1)));
    else {
      const p = l.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      p && ta.test(p[2]) ? t.push(
        /* @__PURE__ */ s.createElement("a", { key: d, href: p[2], target: "_blank", rel: "noopener noreferrer" }, p[1])
      ) : t.push(l);
    }
    n = i.index + l.length;
  }
  return n < a.length && t.push(a.slice(n)), t;
}
const aa = (a) => /^\s*(```|#{1,6}\s|[-*]\s|\d+[.)]\s|>\s|-{3,}\s*$|\*{3,}\s*$)/.test(a);
function ra(a) {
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
      const d = [];
      for (r += 1; r < e.length && !e[r].trimStart().startsWith("```"); )
        d.push(e[r]), r += 1;
      r += 1, t.push(
        /* @__PURE__ */ s.createElement("pre", { key: `pre-${n++}` }, /* @__PURE__ */ s.createElement("code", null, d.join(`
`)))
      );
      continue;
    }
    const o = i.match(/^(#{1,6})\s+(.*)$/);
    if (o) {
      const p = `h${Math.min(6, o[1].length)}`;
      t.push(/* @__PURE__ */ s.createElement(p, { key: `h-${n++}` }, Re(o[2], `h-${n}`))), r += 1;
      continue;
    }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(i)) {
      t.push(/* @__PURE__ */ s.createElement("hr", { key: `hr-${n++}` })), r += 1;
      continue;
    }
    if (/^\s*[-*]\s+\[[ xX]\]\s+/.test(i)) {
      const d = [];
      for (; r < e.length && /^\s*[-*]\s+\[[ xX]\]\s+/.test(e[r]); ) {
        const p = e[r].match(/^\s*[-*]\s+\[([ xX])\]\s+(.*)$/);
        p && d.push(
          /* @__PURE__ */ s.createElement("li", { key: `task-${n++}`, className: "md-task" }, /* @__PURE__ */ s.createElement("input", { type: "checkbox", checked: p[1].toLowerCase() === "x", readOnly: !0 }), " ", Re(p[2], `task-${n}`))
        ), r += 1;
      }
      t.push(/* @__PURE__ */ s.createElement("ul", { key: `ul-task-${n++}`, className: "md-checklist" }, d));
      continue;
    }
    if (/^\s*[-*]\s+/.test(i)) {
      const d = [];
      for (; r < e.length && /^\s*[-*]\s+/.test(e[r]) && !/\[[ xX]\]/.test(e[r]); )
        d.push(/* @__PURE__ */ s.createElement("li", { key: `li-${n++}` }, Re(e[r].replace(/^\s*[-*]\s+/, ""), `li-${n}`))), r += 1;
      t.push(/* @__PURE__ */ s.createElement("ul", { key: `ul-${n++}` }, d));
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(i)) {
      const d = [];
      for (; r < e.length && /^\s*\d+[.)]\s+/.test(e[r]); )
        d.push(/* @__PURE__ */ s.createElement("li", { key: `oli-${n++}` }, Re(e[r].replace(/^\s*\d+[.)]\s+/, ""), `oli-${n}`))), r += 1;
      t.push(/* @__PURE__ */ s.createElement("ol", { key: `ol-${n++}` }, d));
      continue;
    }
    if (i.startsWith("> ")) {
      const d = [];
      for (; r < e.length && e[r].startsWith("> "); )
        d.push(e[r].slice(2)), r += 1;
      t.push(
        /* @__PURE__ */ s.createElement("blockquote", { key: `quote-${n++}` }, Re(d.join(" "), `quote-${n}`))
      );
      continue;
    }
    const l = [i];
    for (r += 1; r < e.length && e[r].trim() && !aa(e[r]); )
      l.push(e[r]), r += 1;
    t.push(/* @__PURE__ */ s.createElement("p", { key: `p-${n++}` }, Re(l.join(" "), `p-${n}`)));
  }
  return t.length ? /* @__PURE__ */ s.createElement("div", { className: "markdown-body" }, t) : /* @__PURE__ */ s.createElement("p", { className: "muted" }, "(empty)");
}
function na(a) {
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
function Vt({ className: a, children: e, labelledBy: t, onBackdrop: r }) {
  const n = F(null);
  return H(() => {
    const i = n.current;
    if (!i) return;
    const o = na(i);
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
function nt({ title: a, children: e, actions: t, onClose: r }) {
  return H(() => {
    const n = (i) => {
      i.key === "Escape" && r();
    };
    return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
  }, [r]), /* @__PURE__ */ s.createElement(
    Vt,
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
const ia = (a) => new Promise((e, t) => {
  const r = new FileReader();
  r.onload = () => {
    typeof r.result == "string" ? e(r.result) : t(new Error("invalid file result"));
  }, r.onerror = () => t(new Error("file read error")), r.readAsDataURL(a);
}), sa = (a, e) => a.startsWith("data:") ? a : e(a), vt = (a) => a ? new Date(a).toLocaleString() : "";
function oa({
  task: a,
  mode: e,
  query: t,
  resolveImage: r,
  onUpdate: n,
  onDelete: i,
  onRestore: o,
  onPurge: l,
  onPin: d,
  onArchive: p,
  onTagClick: C,
  onOpenViewer: z,
  onAddImages: Y,
  onRemoveImage: re
}) {
  const Z = e !== "active" || !!t.trim(), [M, J] = I(a.requirement ?? ""), [D, y] = I(a.steps ?? ""), [x, g] = I("idle"), [A, V] = I(!1), [k, _] = I(!1), [R, W] = I((a.tags ?? []).join(", ")), [q, K] = I(!1), [ne, oe] = I(""), [G, X] = I(null), [pe, Q] = I(""), le = F(!1), ge = F(null);
  H(() => {
    le.current || (J(a.requirement ?? ""), y(a.steps ?? ""));
  }, [a.id, a.requirement, a.steps]), H(() => {
    if (M === (a.requirement ?? "") && D === (a.steps ?? ""))
      return;
    g("pending");
    const b = window.setTimeout(() => {
      n(a.id, (c) => ({ ...c, requirement: M, steps: D })), g("saved"), window.setTimeout(() => g((c) => c === "saved" ? "idle" : c), 1400);
    }, 700);
    return () => window.clearTimeout(b);
  }, [M, D, a.id, a.requirement, a.steps, n]), H(() => {
    if (!pe) return;
    const b = window.setTimeout(() => Q(""), 1800);
    return () => window.clearTimeout(b);
  }, [pe]);
  const me = a.images ?? [], ee = me.map((b) => sa(b, r)), ce = async (b) => {
    const c = b.filter((h) => h.type.startsWith("image/"));
    if (c.length)
      try {
        const h = await Promise.all(c.map(ia));
        await Y(a.id, h);
      } catch (h) {
        console.error("[sapwiki] add images failed", h), Q("Failed to add image");
      }
  }, m = async (b) => {
    try {
      const c = await (await fetch(b)).blob(), h = window.ClipboardItem;
      if (!h || !navigator.clipboard?.write) throw new Error("clipboard unavailable");
      await navigator.clipboard.write([new h({ [c.type || "image/png"]: c })]), Q("Image copied");
    } catch (c) {
      console.warn("[sapwiki] copy image failed", c), Q("Copy not supported");
    }
  }, E = (b, c) => {
    const h = document.createElement("a");
    h.href = b, h.download = `${a.title.replace(/[^\w.-]+/g, "_") || "image"}-${c + 1}.png`, h.click();
  }, L = async () => {
    const b = [
      `# ${a.title}`,
      a.tags?.length ? `Tags: ${a.tags.join(", ")}` : "",
      a.tCodes?.length ? `T-Codes: ${a.tCodes.join(", ")}` : a.tCode ? `T-Code: ${a.tCode}` : "",
      "",
      "## Description",
      M || "",
      "",
      "## Steps",
      D || ""
    ].filter((c, h, $) => c || $[h - 1] !== "");
    try {
      await navigator.clipboard.writeText(b.join(`
`)), Q("Markdown copied");
    } catch (c) {
      console.error("[sapwiki] copy markdown failed", c), Q("Copy failed");
    }
  }, P = () => {
    const b = R.split(",").map((c) => c.trim()).filter(Boolean);
    n(a.id, (c) => ({ ...c, tags: b })), _(!1);
  }, Te = () => {
    const b = [...a.tCodes ?? []];
    a.tCode && !b.includes(a.tCode) && b.unshift(a.tCode), oe(b.join(", ")), K(!0);
  }, Ae = () => {
    const b = ne.split(",").map((c) => c.trim()).filter(Boolean);
    n(a.id, (c) => ({ ...c, tCodes: b, tCode: "" })), K(!1);
  }, de = async () => {
    G && (G.kind === "image" ? await re(a.id, G.ref) : e === "trash" ? l(a.id) : i(a.id), X(null));
  }, te = vt(a.updatedAt ?? a.createdAt);
  return /* @__PURE__ */ s.createElement("article", { className: `card task-card ${a.pinned ? "is-pinned" : ""} ${e !== "active" ? "is-readonly" : ""}` }, /* @__PURE__ */ s.createElement("header", { className: "task-header" }, /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("div", { className: "eyebrow" }, vt(a.createdAt), a.updatedAt && a.updatedAt !== a.createdAt ? ` · updated ${te}` : ""), /* @__PURE__ */ s.createElement("h3", null, t.trim() ? Se(a.title, t) : a.title), /* @__PURE__ */ s.createElement("div", { className: "tags" }, a.tCode ? /* @__PURE__ */ s.createElement("span", { className: "pill" }, t.trim() ? Se(a.tCode, t) : a.tCode) : null, (a.tCodes ?? []).map((b) => /* @__PURE__ */ s.createElement("span", { key: `${a.id}-${b}`, className: "pill" }, t.trim() ? Se(b, t) : b)), q ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(
    "input",
    {
      className: "edit-tcodes-input",
      value: ne,
      onChange: (b) => oe(b.target.value),
      placeholder: "SE16, MM03"
    }
  ), /* @__PURE__ */ s.createElement("div", { className: "edit-actions" }, /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: Ae }, "Save"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => K(!1) }, "Cancel"))) : e === "active" && /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: Te }, "Edit T-Codes"), (a.tags ?? []).map((b) => /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      key: `${a.id}-tag-${b}`,
      className: "pill pill-tag",
      onClick: () => C(b),
      title: "Filter by this tag"
    },
    "#",
    t.trim() ? Se(b, t) : b
  )), k ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(
    "input",
    {
      className: "edit-tcodes-input",
      value: R,
      onChange: (b) => W(b.target.value),
      placeholder: "sap, printer, network"
    }
  ), /* @__PURE__ */ s.createElement("div", { className: "edit-actions" }, /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: P }, "Save"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => _(!1) }, "Cancel"))) : e === "active" && /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      className: "ghost small",
      onClick: () => {
        W((a.tags ?? []).join(", ")), _(!0);
      }
    },
    a.tags?.length ? "Edit tags" : "Add tags"
  ))), /* @__PURE__ */ s.createElement("div", { className: "task-actions" }, e === "trash" ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => o(a.id) }, "Restore"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => X({ kind: "task" }) }, "Delete forever")) : /* @__PURE__ */ s.createElement(s.Fragment, null, e === "active" && /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      className: `ghost small ${a.pinned ? "active" : ""}`,
      onClick: () => d(a.id),
      title: a.pinned ? "Unpin" : "Pin"
    },
    a.pinned ? "Unpin" : "Pin"
  ), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: L, title: "Copy as Markdown" }, "MD"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => p(a.id) }, e === "archived" ? "Unarchive" : "Archive"), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => X({ kind: "task" }) }, "Delete")))), /* @__PURE__ */ s.createElement("div", { className: "field" }, /* @__PURE__ */ s.createElement("label", null, "Description"), Z ? /* @__PURE__ */ s.createElement("div", { className: "notes-readonly" }, a.requirement?.trim() ? Se(a.requirement, t) : /* @__PURE__ */ s.createElement("span", { className: "muted" }, "(empty)")) : /* @__PURE__ */ s.createElement(
    "textarea",
    {
      value: M,
      onChange: (b) => J(b.target.value),
      onFocus: () => {
        le.current = !0;
      },
      onBlur: () => {
        le.current = !1;
      },
      rows: 3
    }
  )), /* @__PURE__ */ s.createElement("div", { className: "field notes-field" }, /* @__PURE__ */ s.createElement("div", { className: "field-head" }, /* @__PURE__ */ s.createElement("label", null, "Steps / Notes"), e === "active" && !t.trim() && /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => V((b) => !b) }, A ? "Edit" : "Preview")), Z ? /* @__PURE__ */ s.createElement("div", { className: "notes-readonly notes-readonly-tall" }, a.steps?.trim() ? Se(a.steps, t) : /* @__PURE__ */ s.createElement("span", { className: "muted" }, "(empty)")) : A ? /* @__PURE__ */ s.createElement("div", { className: "notes-readonly notes-readonly-tall markdown-wrap" }, ra(D)) : /* @__PURE__ */ s.createElement(
    "textarea",
    {
      className: "notes-input",
      value: D,
      onChange: (b) => y(b.target.value),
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
        const c = Array.from(b.clipboardData?.files ?? []).filter((h) => h.type.startsWith("image/"));
        c.length && (b.preventDefault(), ce(c));
      },
      onDragOver: (b) => {
        e === "active" && b.preventDefault();
      },
      onDrop: (b) => {
        if (e !== "active") return;
        b.preventDefault();
        const c = Array.from(b.dataTransfer.files).filter((h) => h.type.startsWith("image/"));
        c.length && ce(c);
      }
    },
    /* @__PURE__ */ s.createElement("div", { className: "images-head" }, /* @__PURE__ */ s.createElement("span", { className: "images-label" }, "Image(s)"), e === "active" && /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: () => ge.current?.click() }, "Add Image"), e === "active" && /* @__PURE__ */ s.createElement("span", { className: "muted small-text" }, "or paste / drop")),
    e === "active" && /* @__PURE__ */ s.createElement(
      "input",
      {
        ref: ge,
        type: "file",
        accept: "image/*",
        multiple: !0,
        style: { display: "none" },
        onChange: (b) => {
          const c = Array.from(b.target.files ?? []);
          b.target.value = "", ce(c);
        }
      }
    ),
    ee.length ? /* @__PURE__ */ s.createElement("div", { className: "image-row" }, me.map((b, c) => /* @__PURE__ */ s.createElement("div", { className: "attach-preview", key: `${a.id}-img-${c}` }, /* @__PURE__ */ s.createElement(
      "img",
      {
        src: ee[c],
        alt: `${a.title} ${c + 1}`,
        className: "preview clickable",
        loading: "lazy",
        decoding: "async",
        onClick: () => {
          const h = ee.filter(Boolean);
          h.length && z(a.id, h, Math.min(c, h.length - 1), a.title);
        }
      }
    ), /* @__PURE__ */ s.createElement("div", { className: "image-actions" }, /* @__PURE__ */ s.createElement("button", { type: "button", "aria-label": "Download image", onClick: () => E(ee[c], c) }, "↓"), /* @__PURE__ */ s.createElement("button", { type: "button", "aria-label": "Copy image", onClick: () => void m(ee[c]) }, "⧉"), e === "active" && /* @__PURE__ */ s.createElement(
      "button",
      {
        type: "button",
        "aria-label": "Delete image",
        onClick: () => X({ kind: "image", ref: b })
      },
      "−"
    ))))) : /* @__PURE__ */ s.createElement("div", { className: "attach-hint" }, "No images")
  ), /* @__PURE__ */ s.createElement("div", { className: "card-foot" }, /* @__PURE__ */ s.createElement("span", { className: `save-status ${x}` }, x === "pending" ? "Saving…" : x === "saved" ? "Saved" : ""), pe ? /* @__PURE__ */ s.createElement("span", { className: "notice" }, pe) : null), G && /* @__PURE__ */ s.createElement(
    nt,
    {
      title: G.kind === "image" ? "Delete this image?" : e === "trash" ? "Delete forever?" : "Move to trash?",
      onClose: () => X(null),
      actions: [
        { label: "Cancel", variant: "ghost", onClick: () => X(null) },
        {
          label: G.kind === "image" ? "Delete image" : e === "trash" ? "Delete forever" : "Move to trash",
          variant: "danger",
          onClick: de
        }
      ]
    },
    G.kind === "image" ? /* @__PURE__ */ s.createElement("p", null, "The selected image will be permanently deleted.") : e === "trash" ? /* @__PURE__ */ s.createElement("p", null, "This entry will be permanently deleted. This cannot be undone.") : /* @__PURE__ */ s.createElement("p", null, "「", a.title, "」will be moved to trash and kept for 7 days.")
  ));
}
function la(a) {
  const { tasks: e, mode: t, query: r } = a;
  if (!e.length) {
    const n = r.trim() ? "No entries match this search." : t === "trash" ? "Trash is empty." : t === "archived" ? "No archived entries." : "Add a new entry or import from your legacy backup.";
    return /* @__PURE__ */ s.createElement("div", { className: "empty card" }, /* @__PURE__ */ s.createElement("h3", null, r.trim() ? "No results" : t === "trash" ? "Trash" : "No entries yet"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, n));
  }
  return /* @__PURE__ */ s.createElement("div", { className: "task-grid" }, e.map((n) => /* @__PURE__ */ s.createElement(oa, { key: n.id, task: n, mode: t, query: r, ...a })));
}
function ca({
  isOpen: a,
  images: e,
  initialIndex: t,
  title: r = "",
  onClose: n,
  onSaveAnnotated: i
}) {
  const [o, l] = I(t), [d, p] = I(!1), [C, z] = I(!1), [Y, re] = I("#ff3344"), [Z, M] = I(4), [J, D] = I(0), [y, x] = I(!1), g = F(null), A = F(null), V = F(!1), k = F(!1), _ = F(null), R = F([]), W = () => {
    const m = [
      window.visualViewport?.height ?? 0,
      window.innerHeight,
      document.documentElement?.clientHeight ?? 0
    ].filter((E) => Number.isFinite(E) && E > 0);
    return m.length ? Math.min(...m) : window.innerHeight;
  }, q = () => {
    const m = W() * 0.01;
    document.documentElement.style.setProperty("--pv-vh", `${m}px`);
  }, K = $e(() => e[o], [e, o]);
  H(() => {
    a && (l(t), p(!1), z(!1));
  }, [t, a]), H(() => {
    if (!a) return;
    const m = (E) => {
      E.key === "Escape" && n(), E.key === "ArrowRight" && l((L) => (L + 1) % e.length), E.key === "ArrowLeft" && l((L) => (L - 1 + e.length) % e.length);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [e.length, a, n]);
  const ne = () => {
    const m = A.current;
    if (!m) return;
    const E = m.toDataURL("image/png");
    R.current[R.current.length - 1] !== E && (R.current = [...R.current, E], D(R.current.length - 1));
  }, oe = () => {
    const m = g.current, E = A.current;
    if (!m || !E) return;
    E.width = m.clientWidth, E.height = m.clientHeight;
    const L = E.getContext("2d");
    L && (L.clearRect(0, 0, E.width, E.height), R.current = [E.toDataURL("image/png")], D(0));
  };
  H(() => {
    if (!a) return;
    q();
    const m = () => {
      q(), oe();
    }, E = window.visualViewport;
    window.addEventListener("resize", m), E?.addEventListener("resize", m);
    const L = window.requestAnimationFrame(m), P = window.setTimeout(m, 120);
    return () => {
      window.removeEventListener("resize", m), E?.removeEventListener("resize", m), window.cancelAnimationFrame(L), window.clearTimeout(P);
    };
  }, [a, o]), H(() => {
    if (!a) return;
    const m = g.current;
    if (!m || typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(() => {
      oe();
    });
    return E.observe(m), () => E.disconnect();
  }, [a, o]), H(() => {
    if (a)
      return q(), () => {
        document.documentElement.style.removeProperty("--pv-vh");
      };
  }, [a]);
  const G = (m, E) => {
    const L = A.current;
    if (!L) return;
    const P = L.getContext("2d");
    P && (P.globalCompositeOperation = C ? "destination-out" : "source-over", P.strokeStyle = C ? "rgba(0,0,0,1)" : Y, P.lineWidth = Z, P.lineCap = "round", P.lineJoin = "round", P.beginPath(), P.moveTo(m.x, m.y), P.lineTo(E.x, E.y), P.stroke());
  }, X = (m) => {
    const E = A.current;
    if (!E) return { x: 0, y: 0 };
    const L = E.getBoundingClientRect();
    return { x: m.clientX - L.left, y: m.clientY - L.top };
  }, pe = (m) => {
    if (!d) return;
    const E = X(m);
    V.current = !0, k.current = !0, _.current = E, G(E, E), m.currentTarget.setPointerCapture(m.pointerId);
  }, Q = (m) => {
    if (!d || !V.current || !_.current) return;
    const E = X(m);
    G(_.current, E), k.current = !0, _.current = E;
  }, le = (m) => {
    V.current && k.current && ne(), V.current = !1, k.current = !1, _.current = null, m.currentTarget.hasPointerCapture(m.pointerId) && m.currentTarget.releasePointerCapture(m.pointerId);
  }, ge = () => {
    const m = A.current;
    if (!m || R.current.length <= 1) return;
    R.current = R.current.slice(0, -1);
    const E = R.current[R.current.length - 1];
    if (!E) return;
    const L = m.getContext("2d");
    if (!L) return;
    const P = new Image();
    P.onload = () => {
      L.clearRect(0, 0, m.width, m.height), L.drawImage(P, 0, 0, m.width, m.height), D(R.current.length - 1);
    }, P.src = E;
  }, me = () => {
    const m = A.current;
    if (!m) return;
    const E = m.getContext("2d");
    E && (E.clearRect(0, 0, m.width, m.height), ne());
  }, ee = async () => {
    const m = e[o], E = A.current, L = g.current;
    if (!(!m || !E || !L)) {
      x(!0);
      try {
        const P = await new Promise((Te, Ae) => {
          const de = new Image();
          de.onload = () => {
            const te = document.createElement("canvas");
            te.width = de.naturalWidth, te.height = de.naturalHeight;
            const b = te.getContext("2d");
            if (!b) {
              Ae(new Error("Could not create drawing context."));
              return;
            }
            b.drawImage(de, 0, 0, te.width, te.height);
            const c = new Image();
            c.onload = () => {
              b.drawImage(c, 0, 0, te.width, te.height), Te(te.toDataURL("image/png"));
            }, c.onerror = () => Te(te.toDataURL("image/png")), c.src = E.toDataURL("image/png");
          }, de.onerror = () => Ae(new Error("Failed to load source image.")), de.src = m;
        });
        i(P, o), me(), p(!1), z(!1);
      } finally {
        x(!1);
      }
    }
  }, ce = () => {
    if (!K) return;
    const m = document.createElement("a");
    m.href = K, m.download = `image-${o + 1}.png`, m.click();
  };
  return !a || e.length === 0 || !K ? null : /* @__PURE__ */ s.createElement(Vt, { className: "pv-overlay" }, /* @__PURE__ */ s.createElement("div", { className: "pv-dialog" }, /* @__PURE__ */ s.createElement("div", { className: "pv-header" }, /* @__PURE__ */ s.createElement("p", { className: "pv-title" }, r, " - Image ", o + 1, " / ", e.length), /* @__PURE__ */ s.createElement("div", { className: "pv-controls" }, /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => l((m) => (m - 1 + e.length) % e.length) }, "Prev"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => l((m) => (m + 1) % e.length) }, "Next"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: ce, className: "ghost" }, "Download"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: n, className: "ghost" }, "Close"))), /* @__PURE__ */ s.createElement("div", { className: "pv-toolbar" }, /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => p((m) => !m), className: d ? "active" : "" }, d ? "Drawing On" : "Draw"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: () => {
    z((m) => !m), d || p(!0);
  }, className: C ? "active" : "" }, C ? "Eraser On" : "Eraser"), /* @__PURE__ */ s.createElement("div", { className: "pv-brush-group" }, /* @__PURE__ */ s.createElement("label", null, "Color"), /* @__PURE__ */ s.createElement("input", { type: "color", value: Y, onChange: (m) => re(m.target.value), "aria-label": "Brush color" }), /* @__PURE__ */ s.createElement("label", { htmlFor: "brush-size" }, "Brush"), /* @__PURE__ */ s.createElement("input", { id: "brush-size", type: "range", min: 2, max: 18, value: Z, onChange: (m) => M(Number(m.target.value)) })), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: ge, disabled: J === 0 }, "Undo"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: me }, "Clear"), /* @__PURE__ */ s.createElement("button", { type: "button", onClick: ee, disabled: y, className: "primary" }, y ? "Saving..." : "Save as new")), /* @__PURE__ */ s.createElement("div", { className: "pv-body" }, /* @__PURE__ */ s.createElement("div", { className: "pv-image-wrap" }, /* @__PURE__ */ s.createElement(
    "img",
    {
      ref: g,
      src: K,
      alt: `Viewer image ${o + 1}`,
      className: "pv-image",
      onLoad: oe
    }
  ), /* @__PURE__ */ s.createElement("canvas", { ref: A, className: `pv-canvas ${d ? C ? "erase" : "draw" : "disabled"}`, onPointerDown: pe, onPointerMove: Q, onPointerUp: le, onPointerLeave: le })))));
}
var j;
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
})(j || (j = {}));
var yt;
(function(a) {
  a.mergeShapes = (e, t) => ({
    ...e,
    ...t
    // second overwrites first
  });
})(yt || (yt = {}));
const v = j.arrayToEnum([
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
]), ye = (a) => {
  switch (typeof a) {
    case "undefined":
      return v.undefined;
    case "string":
      return v.string;
    case "number":
      return Number.isNaN(a) ? v.nan : v.number;
    case "boolean":
      return v.boolean;
    case "function":
      return v.function;
    case "bigint":
      return v.bigint;
    case "symbol":
      return v.symbol;
    case "object":
      return Array.isArray(a) ? v.array : a === null ? v.null : a.then && typeof a.then == "function" && a.catch && typeof a.catch == "function" ? v.promise : typeof Map < "u" && a instanceof Map ? v.map : typeof Set < "u" && a instanceof Set ? v.set : typeof Date < "u" && a instanceof Date ? v.date : v.object;
    default:
      return v.unknown;
  }
}, u = j.arrayToEnum([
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
class he extends Error {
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
          let l = r, d = 0;
          for (; d < o.path.length; ) {
            const p = o.path[d];
            d === o.path.length - 1 ? (l[p] = l[p] || { _errors: [] }, l[p]._errors.push(t(o))) : l[p] = l[p] || { _errors: [] }, l = l[p], d++;
          }
        }
    };
    return n(this), r;
  }
  static assert(e) {
    if (!(e instanceof he))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, j.jsonStringifyReplacer, 2);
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
he.create = (a) => new he(a);
const it = (a, e) => {
  let t;
  switch (a.code) {
    case u.invalid_type:
      a.received === v.undefined ? t = "Required" : t = `Expected ${a.expected}, received ${a.received}`;
      break;
    case u.invalid_literal:
      t = `Invalid literal value, expected ${JSON.stringify(a.expected, j.jsonStringifyReplacer)}`;
      break;
    case u.unrecognized_keys:
      t = `Unrecognized key(s) in object: ${j.joinValues(a.keys, ", ")}`;
      break;
    case u.invalid_union:
      t = "Invalid input";
      break;
    case u.invalid_union_discriminator:
      t = `Invalid discriminator value. Expected ${j.joinValues(a.options)}`;
      break;
    case u.invalid_enum_value:
      t = `Invalid enum value. Expected ${j.joinValues(a.options)}, received '${a.received}'`;
      break;
    case u.invalid_arguments:
      t = "Invalid function arguments";
      break;
    case u.invalid_return_type:
      t = "Invalid function return type";
      break;
    case u.invalid_date:
      t = "Invalid date";
      break;
    case u.invalid_string:
      typeof a.validation == "object" ? "includes" in a.validation ? (t = `Invalid input: must include "${a.validation.includes}"`, typeof a.validation.position == "number" && (t = `${t} at one or more positions greater than or equal to ${a.validation.position}`)) : "startsWith" in a.validation ? t = `Invalid input: must start with "${a.validation.startsWith}"` : "endsWith" in a.validation ? t = `Invalid input: must end with "${a.validation.endsWith}"` : j.assertNever(a.validation) : a.validation !== "regex" ? t = `Invalid ${a.validation}` : t = "Invalid";
      break;
    case u.too_small:
      a.type === "array" ? t = `Array must contain ${a.exact ? "exactly" : a.inclusive ? "at least" : "more than"} ${a.minimum} element(s)` : a.type === "string" ? t = `String must contain ${a.exact ? "exactly" : a.inclusive ? "at least" : "over"} ${a.minimum} character(s)` : a.type === "number" ? t = `Number must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${a.minimum}` : a.type === "bigint" ? t = `Number must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${a.minimum}` : a.type === "date" ? t = `Date must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(a.minimum))}` : t = "Invalid input";
      break;
    case u.too_big:
      a.type === "array" ? t = `Array must contain ${a.exact ? "exactly" : a.inclusive ? "at most" : "less than"} ${a.maximum} element(s)` : a.type === "string" ? t = `String must contain ${a.exact ? "exactly" : a.inclusive ? "at most" : "under"} ${a.maximum} character(s)` : a.type === "number" ? t = `Number must be ${a.exact ? "exactly" : a.inclusive ? "less than or equal to" : "less than"} ${a.maximum}` : a.type === "bigint" ? t = `BigInt must be ${a.exact ? "exactly" : a.inclusive ? "less than or equal to" : "less than"} ${a.maximum}` : a.type === "date" ? t = `Date must be ${a.exact ? "exactly" : a.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(a.maximum))}` : t = "Invalid input";
      break;
    case u.custom:
      t = "Invalid input";
      break;
    case u.invalid_intersection_types:
      t = "Intersection results could not be merged";
      break;
    case u.not_multiple_of:
      t = `Number must be a multiple of ${a.multipleOf}`;
      break;
    case u.not_finite:
      t = "Number must be finite";
      break;
    default:
      t = e.defaultError, j.assertNever(a);
  }
  return { message: t };
};
let da = it;
function ua() {
  return da;
}
const pa = (a) => {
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
  const d = r.filter((p) => !!p).slice().reverse();
  for (const p of d)
    l = p(o, { data: e, defaultError: l }).message;
  return {
    ...n,
    path: i,
    message: l
  };
};
function f(a, e) {
  const t = ua(), r = pa({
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
      t === it ? void 0 : it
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
}), ze = (a) => ({ status: "dirty", value: a }), ie = (a) => ({ status: "valid", value: a }), wt = (a) => a.status === "aborted", bt = (a) => a.status === "dirty", De = (a) => a.status === "valid", Ye = (a) => typeof Promise < "u" && a instanceof Promise;
var w;
(function(a) {
  a.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, a.toString = (e) => typeof e == "string" ? e : e?.message;
})(w || (w = {}));
class xe {
  constructor(e, t, r, n) {
    this._cachedPath = [], this.parent = e, this.data = t, this._path = r, this._key = n;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const kt = (a, e) => {
  if (De(e))
    return { success: !0, data: e.value };
  if (!a.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const t = new he(a.common.issues);
      return this._error = t, this._error;
    }
  };
};
function S(a) {
  if (!a)
    return {};
  const { errorMap: e, invalid_type_error: t, required_error: r, description: n } = a;
  if (e && (t || r))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: n } : { errorMap: (o, l) => {
    const { message: d } = a;
    return o.code === "invalid_enum_value" ? { message: d ?? l.defaultError } : typeof l.data > "u" ? { message: d ?? r ?? l.defaultError } : o.code !== "invalid_type" ? { message: l.defaultError } : { message: d ?? t ?? l.defaultError };
  }, description: n };
}
class O {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return ye(e.data);
  }
  _getOrReturnCtx(e, t) {
    return t || {
      common: e.parent.common,
      data: e.data,
      parsedType: ye(e.data),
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
        parsedType: ye(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const t = this._parse(e);
    if (Ye(t))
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
      parsedType: ye(e)
    }, n = this._parseSync({ data: e, path: r.path, parent: r });
    return kt(r, n);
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
      parsedType: ye(e)
    };
    if (!this["~standard"].async)
      try {
        const r = this._parseSync({ data: e, path: [], parent: t });
        return De(r) ? {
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
    return this._parseAsync({ data: e, path: [], parent: t }).then((r) => De(r) ? {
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
      parsedType: ye(e)
    }, n = this._parse({ data: e, path: r.path, parent: r }), i = await (Ye(n) ? n : Promise.resolve(n));
    return kt(r, i);
  }
  refine(e, t) {
    const r = (n) => typeof t == "string" || typeof t > "u" ? { message: t } : typeof t == "function" ? t(n) : t;
    return this._refinement((n, i) => {
      const o = e(n), l = () => i.addIssue({
        code: u.custom,
        ...r(n)
      });
      return typeof Promise < "u" && o instanceof Promise ? o.then((d) => d ? !0 : (l(), !1)) : o ? !0 : (l(), !1);
    });
  }
  refinement(e, t) {
    return this._refinement((r, n) => e(r) ? !0 : (n.addIssue(typeof t == "function" ? t(r, n) : t), !1));
  }
  _refinement(e) {
    return new Le({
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
    return ke.create(this, this._def);
  }
  nullable() {
    return Ze.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ue.create(this);
  }
  promise() {
    return Xe.create(this, this._def);
  }
  or(e) {
    return Ke.create([this, e], this._def);
  }
  and(e) {
    return Ge.create(this, e, this._def);
  }
  transform(e) {
    return new Le({
      ...S(this._def),
      schema: this,
      typeName: T.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const t = typeof e == "function" ? e : () => e;
    return new lt({
      ...S(this._def),
      innerType: this,
      defaultValue: t,
      typeName: T.ZodDefault
    });
  }
  brand() {
    return new ja({
      typeName: T.ZodBranded,
      type: this,
      ...S(this._def)
    });
  }
  catch(e) {
    const t = typeof e == "function" ? e : () => e;
    return new ct({
      ...S(this._def),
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
    return pt.create(this, e);
  }
  readonly() {
    return dt.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const ma = /^c[^\s-]{8,}$/i, fa = /^[0-9a-z]+$/, ha = /^[0-9A-HJKMNP-TV-Z]{26}$/i, ga = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, va = /^[a-z0-9_-]{21}$/i, ya = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, wa = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, ba = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, ka = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let rt;
const xa = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, _a = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Ea = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Ca = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Na = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Ta = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Bt = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Aa = new RegExp(`^${Bt}$`);
function Ut(a) {
  let e = "[0-5]\\d";
  a.precision ? e = `${e}\\.\\d{${a.precision}}` : a.precision == null && (e = `${e}(\\.\\d+)?`);
  const t = a.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`;
}
function Sa(a) {
  return new RegExp(`^${Ut(a)}$`);
}
function Ra(a) {
  let e = `${Bt}T${Ut(a)}`;
  const t = [];
  return t.push(a.local ? "Z?" : "Z"), a.offset && t.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${t.join("|")})`, new RegExp(`^${e}$`);
}
function Ia(a, e) {
  return !!((e === "v4" || !e) && xa.test(a) || (e === "v6" || !e) && Ea.test(a));
}
function $a(a, e) {
  if (!ya.test(a))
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
function Da(a, e) {
  return !!((e === "v4" || !e) && _a.test(a) || (e === "v6" || !e) && Ca.test(a));
}
class be extends O {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== v.string) {
      const i = this._getOrReturnCtx(e);
      return f(i, {
        code: u.invalid_type,
        expected: v.string,
        received: i.parsedType
      }), N;
    }
    const r = new ae();
    let n;
    for (const i of this._def.checks)
      if (i.kind === "min")
        e.data.length < i.value && (n = this._getOrReturnCtx(e, n), f(n, {
          code: u.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), r.dirty());
      else if (i.kind === "max")
        e.data.length > i.value && (n = this._getOrReturnCtx(e, n), f(n, {
          code: u.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), r.dirty());
      else if (i.kind === "length") {
        const o = e.data.length > i.value, l = e.data.length < i.value;
        (o || l) && (n = this._getOrReturnCtx(e, n), o ? f(n, {
          code: u.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }) : l && f(n, {
          code: u.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }), r.dirty());
      } else if (i.kind === "email")
        ba.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
          validation: "email",
          code: u.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "emoji")
        rt || (rt = new RegExp(ka, "u")), rt.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
          validation: "emoji",
          code: u.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "uuid")
        ga.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
          validation: "uuid",
          code: u.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "nanoid")
        va.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
          validation: "nanoid",
          code: u.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "cuid")
        ma.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
          validation: "cuid",
          code: u.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "cuid2")
        fa.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
          validation: "cuid2",
          code: u.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "ulid")
        ha.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
          validation: "ulid",
          code: u.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "url")
        try {
          new URL(e.data);
        } catch {
          n = this._getOrReturnCtx(e, n), f(n, {
            validation: "url",
            code: u.invalid_string,
            message: i.message
          }), r.dirty();
        }
      else i.kind === "regex" ? (i.regex.lastIndex = 0, i.regex.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
        validation: "regex",
        code: u.invalid_string,
        message: i.message
      }), r.dirty())) : i.kind === "trim" ? e.data = e.data.trim() : i.kind === "includes" ? e.data.includes(i.value, i.position) || (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.invalid_string,
        validation: { includes: i.value, position: i.position },
        message: i.message
      }), r.dirty()) : i.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : i.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : i.kind === "startsWith" ? e.data.startsWith(i.value) || (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.invalid_string,
        validation: { startsWith: i.value },
        message: i.message
      }), r.dirty()) : i.kind === "endsWith" ? e.data.endsWith(i.value) || (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.invalid_string,
        validation: { endsWith: i.value },
        message: i.message
      }), r.dirty()) : i.kind === "datetime" ? Ra(i).test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.invalid_string,
        validation: "datetime",
        message: i.message
      }), r.dirty()) : i.kind === "date" ? Aa.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.invalid_string,
        validation: "date",
        message: i.message
      }), r.dirty()) : i.kind === "time" ? Sa(i).test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.invalid_string,
        validation: "time",
        message: i.message
      }), r.dirty()) : i.kind === "duration" ? wa.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
        validation: "duration",
        code: u.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "ip" ? Ia(e.data, i.version) || (n = this._getOrReturnCtx(e, n), f(n, {
        validation: "ip",
        code: u.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "jwt" ? $a(e.data, i.alg) || (n = this._getOrReturnCtx(e, n), f(n, {
        validation: "jwt",
        code: u.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "cidr" ? Da(e.data, i.version) || (n = this._getOrReturnCtx(e, n), f(n, {
        validation: "cidr",
        code: u.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "base64" ? Na.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
        validation: "base64",
        code: u.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "base64url" ? Ta.test(e.data) || (n = this._getOrReturnCtx(e, n), f(n, {
        validation: "base64url",
        code: u.invalid_string,
        message: i.message
      }), r.dirty()) : j.assertNever(i);
    return { status: r.value, value: e.data };
  }
  _regex(e, t, r) {
    return this.refinement((n) => e.test(n), {
      validation: t,
      code: u.invalid_string,
      ...w.errToObj(r)
    });
  }
  _addCheck(e) {
    return new be({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...w.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...w.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...w.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...w.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...w.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...w.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...w.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...w.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...w.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...w.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...w.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...w.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...w.errToObj(e) });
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
      ...w.errToObj(e?.message)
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
      ...w.errToObj(e?.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...w.errToObj(e) });
  }
  regex(e, t) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...w.errToObj(t)
    });
  }
  includes(e, t) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: t?.position,
      ...w.errToObj(t?.message)
    });
  }
  startsWith(e, t) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...w.errToObj(t)
    });
  }
  endsWith(e, t) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...w.errToObj(t)
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...w.errToObj(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...w.errToObj(t)
    });
  }
  length(e, t) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...w.errToObj(t)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, w.errToObj(e));
  }
  trim() {
    return new be({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new be({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new be({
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
be.create = (a) => new be({
  checks: [],
  typeName: T.ZodString,
  coerce: a?.coerce ?? !1,
  ...S(a)
});
function Oa(a, e) {
  const t = (a.toString().split(".")[1] || "").length, r = (e.toString().split(".")[1] || "").length, n = t > r ? t : r, i = Number.parseInt(a.toFixed(n).replace(".", "")), o = Number.parseInt(e.toFixed(n).replace(".", ""));
  return i % o / 10 ** n;
}
class Oe extends O {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== v.number) {
      const i = this._getOrReturnCtx(e);
      return f(i, {
        code: u.invalid_type,
        expected: v.number,
        received: i.parsedType
      }), N;
    }
    let r;
    const n = new ae();
    for (const i of this._def.checks)
      i.kind === "int" ? j.isInteger(e.data) || (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.invalid_type,
        expected: "integer",
        received: "float",
        message: i.message
      }), n.dirty()) : i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.too_small,
        minimum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), n.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.too_big,
        maximum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), n.dirty()) : i.kind === "multipleOf" ? Oa(e.data, i.value) !== 0 && (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), n.dirty()) : i.kind === "finite" ? Number.isFinite(e.data) || (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.not_finite,
        message: i.message
      }), n.dirty()) : j.assertNever(i);
    return { status: n.value, value: e.data };
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, w.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, w.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, w.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, w.toString(t));
  }
  setLimit(e, t, r, n) {
    return new Oe({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: r,
          message: w.toString(n)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Oe({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: w.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: w.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: w.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: w.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: w.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: w.toString(t)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: w.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: w.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: w.toString(e)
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
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && j.isInteger(e.value));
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
Oe.create = (a) => new Oe({
  checks: [],
  typeName: T.ZodNumber,
  coerce: a?.coerce || !1,
  ...S(a)
});
class Ve extends O {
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
    if (this._getType(e) !== v.bigint)
      return this._getInvalidInput(e);
    let r;
    const n = new ae();
    for (const i of this._def.checks)
      i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.too_small,
        type: "bigint",
        minimum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), n.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.too_big,
        type: "bigint",
        maximum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), n.dirty()) : i.kind === "multipleOf" ? e.data % i.value !== BigInt(0) && (r = this._getOrReturnCtx(e, r), f(r, {
        code: u.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), n.dirty()) : j.assertNever(i);
    return { status: n.value, value: e.data };
  }
  _getInvalidInput(e) {
    const t = this._getOrReturnCtx(e);
    return f(t, {
      code: u.invalid_type,
      expected: v.bigint,
      received: t.parsedType
    }), N;
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, w.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, w.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, w.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, w.toString(t));
  }
  setLimit(e, t, r, n) {
    return new Ve({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: r,
          message: w.toString(n)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Ve({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: w.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: w.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: w.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: w.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: w.toString(t)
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
Ve.create = (a) => new Ve({
  checks: [],
  typeName: T.ZodBigInt,
  coerce: a?.coerce ?? !1,
  ...S(a)
});
class st extends O {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== v.boolean) {
      const r = this._getOrReturnCtx(e);
      return f(r, {
        code: u.invalid_type,
        expected: v.boolean,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
st.create = (a) => new st({
  typeName: T.ZodBoolean,
  coerce: a?.coerce || !1,
  ...S(a)
});
class Je extends O {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== v.date) {
      const i = this._getOrReturnCtx(e);
      return f(i, {
        code: u.invalid_type,
        expected: v.date,
        received: i.parsedType
      }), N;
    }
    if (Number.isNaN(e.data.getTime())) {
      const i = this._getOrReturnCtx(e);
      return f(i, {
        code: u.invalid_date
      }), N;
    }
    const r = new ae();
    let n;
    for (const i of this._def.checks)
      i.kind === "min" ? e.data.getTime() < i.value && (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.too_small,
        message: i.message,
        inclusive: !0,
        exact: !1,
        minimum: i.value,
        type: "date"
      }), r.dirty()) : i.kind === "max" ? e.data.getTime() > i.value && (n = this._getOrReturnCtx(e, n), f(n, {
        code: u.too_big,
        message: i.message,
        inclusive: !0,
        exact: !1,
        maximum: i.value,
        type: "date"
      }), r.dirty()) : j.assertNever(i);
    return {
      status: r.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new Je({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: w.toString(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: w.toString(t)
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
Je.create = (a) => new Je({
  checks: [],
  coerce: a?.coerce || !1,
  typeName: T.ZodDate,
  ...S(a)
});
class xt extends O {
  _parse(e) {
    if (this._getType(e) !== v.symbol) {
      const r = this._getOrReturnCtx(e);
      return f(r, {
        code: u.invalid_type,
        expected: v.symbol,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
xt.create = (a) => new xt({
  typeName: T.ZodSymbol,
  ...S(a)
});
class _t extends O {
  _parse(e) {
    if (this._getType(e) !== v.undefined) {
      const r = this._getOrReturnCtx(e);
      return f(r, {
        code: u.invalid_type,
        expected: v.undefined,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
_t.create = (a) => new _t({
  typeName: T.ZodUndefined,
  ...S(a)
});
class Et extends O {
  _parse(e) {
    if (this._getType(e) !== v.null) {
      const r = this._getOrReturnCtx(e);
      return f(r, {
        code: u.invalid_type,
        expected: v.null,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
Et.create = (a) => new Et({
  typeName: T.ZodNull,
  ...S(a)
});
class Ct extends O {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return ie(e.data);
  }
}
Ct.create = (a) => new Ct({
  typeName: T.ZodAny,
  ...S(a)
});
class Nt extends O {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return ie(e.data);
  }
}
Nt.create = (a) => new Nt({
  typeName: T.ZodUnknown,
  ...S(a)
});
class _e extends O {
  _parse(e) {
    const t = this._getOrReturnCtx(e);
    return f(t, {
      code: u.invalid_type,
      expected: v.never,
      received: t.parsedType
    }), N;
  }
}
_e.create = (a) => new _e({
  typeName: T.ZodNever,
  ...S(a)
});
class Tt extends O {
  _parse(e) {
    if (this._getType(e) !== v.undefined) {
      const r = this._getOrReturnCtx(e);
      return f(r, {
        code: u.invalid_type,
        expected: v.void,
        received: r.parsedType
      }), N;
    }
    return ie(e.data);
  }
}
Tt.create = (a) => new Tt({
  typeName: T.ZodVoid,
  ...S(a)
});
class ue extends O {
  _parse(e) {
    const { ctx: t, status: r } = this._processInputParams(e), n = this._def;
    if (t.parsedType !== v.array)
      return f(t, {
        code: u.invalid_type,
        expected: v.array,
        received: t.parsedType
      }), N;
    if (n.exactLength !== null) {
      const o = t.data.length > n.exactLength.value, l = t.data.length < n.exactLength.value;
      (o || l) && (f(t, {
        code: o ? u.too_big : u.too_small,
        minimum: l ? n.exactLength.value : void 0,
        maximum: o ? n.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: n.exactLength.message
      }), r.dirty());
    }
    if (n.minLength !== null && t.data.length < n.minLength.value && (f(t, {
      code: u.too_small,
      minimum: n.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: n.minLength.message
    }), r.dirty()), n.maxLength !== null && t.data.length > n.maxLength.value && (f(t, {
      code: u.too_big,
      maximum: n.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: n.maxLength.message
    }), r.dirty()), t.common.async)
      return Promise.all([...t.data].map((o, l) => n.type._parseAsync(new xe(t, o, t.path, l)))).then((o) => ae.mergeArray(r, o));
    const i = [...t.data].map((o, l) => n.type._parseSync(new xe(t, o, t.path, l)));
    return ae.mergeArray(r, i);
  }
  get element() {
    return this._def.type;
  }
  min(e, t) {
    return new ue({
      ...this._def,
      minLength: { value: e, message: w.toString(t) }
    });
  }
  max(e, t) {
    return new ue({
      ...this._def,
      maxLength: { value: e, message: w.toString(t) }
    });
  }
  length(e, t) {
    return new ue({
      ...this._def,
      exactLength: { value: e, message: w.toString(t) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
ue.create = (a, e) => new ue({
  type: a,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: T.ZodArray,
  ...S(e)
});
function Ie(a) {
  if (a instanceof B) {
    const e = {};
    for (const t in a.shape) {
      const r = a.shape[t];
      e[t] = ke.create(Ie(r));
    }
    return new B({
      ...a._def,
      shape: () => e
    });
  } else return a instanceof ue ? new ue({
    ...a._def,
    type: Ie(a.element)
  }) : a instanceof ke ? ke.create(Ie(a.unwrap())) : a instanceof Ze ? Ze.create(Ie(a.unwrap())) : a instanceof Ne ? Ne.create(a.items.map((e) => Ie(e))) : a;
}
class B extends O {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), t = j.objectKeys(e);
    return this._cached = { shape: e, keys: t }, this._cached;
  }
  _parse(e) {
    if (this._getType(e) !== v.object) {
      const p = this._getOrReturnCtx(e);
      return f(p, {
        code: u.invalid_type,
        expected: v.object,
        received: p.parsedType
      }), N;
    }
    const { status: r, ctx: n } = this._processInputParams(e), { shape: i, keys: o } = this._getCached(), l = [];
    if (!(this._def.catchall instanceof _e && this._def.unknownKeys === "strip"))
      for (const p in n.data)
        o.includes(p) || l.push(p);
    const d = [];
    for (const p of o) {
      const C = i[p], z = n.data[p];
      d.push({
        key: { status: "valid", value: p },
        value: C._parse(new xe(n, z, n.path, p)),
        alwaysSet: p in n.data
      });
    }
    if (this._def.catchall instanceof _e) {
      const p = this._def.unknownKeys;
      if (p === "passthrough")
        for (const C of l)
          d.push({
            key: { status: "valid", value: C },
            value: { status: "valid", value: n.data[C] }
          });
      else if (p === "strict")
        l.length > 0 && (f(n, {
          code: u.unrecognized_keys,
          keys: l
        }), r.dirty());
      else if (p !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const p = this._def.catchall;
      for (const C of l) {
        const z = n.data[C];
        d.push({
          key: { status: "valid", value: C },
          value: p._parse(
            new xe(n, z, n.path, C)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: C in n.data
        });
      }
    }
    return n.common.async ? Promise.resolve().then(async () => {
      const p = [];
      for (const C of d) {
        const z = await C.key, Y = await C.value;
        p.push({
          key: z,
          value: Y,
          alwaysSet: C.alwaysSet
        });
      }
      return p;
    }).then((p) => ae.mergeObjectSync(r, p)) : ae.mergeObjectSync(r, d);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return w.errToObj, new B({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (t, r) => {
          const n = this._def.errorMap?.(t, r).message ?? r.defaultError;
          return t.code === "unrecognized_keys" ? {
            message: w.errToObj(e).message ?? n
          } : {
            message: n
          };
        }
      } : {}
    });
  }
  strip() {
    return new B({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new B({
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
    return new B({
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
    return new B({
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
    return new B({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const t = {};
    for (const r of j.objectKeys(e))
      e[r] && this.shape[r] && (t[r] = this.shape[r]);
    return new B({
      ...this._def,
      shape: () => t
    });
  }
  omit(e) {
    const t = {};
    for (const r of j.objectKeys(this.shape))
      e[r] || (t[r] = this.shape[r]);
    return new B({
      ...this._def,
      shape: () => t
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return Ie(this);
  }
  partial(e) {
    const t = {};
    for (const r of j.objectKeys(this.shape)) {
      const n = this.shape[r];
      e && !e[r] ? t[r] = n : t[r] = n.optional();
    }
    return new B({
      ...this._def,
      shape: () => t
    });
  }
  required(e) {
    const t = {};
    for (const r of j.objectKeys(this.shape))
      if (e && !e[r])
        t[r] = this.shape[r];
      else {
        let i = this.shape[r];
        for (; i instanceof ke; )
          i = i._def.innerType;
        t[r] = i;
      }
    return new B({
      ...this._def,
      shape: () => t
    });
  }
  keyof() {
    return Ft(j.objectKeys(this.shape));
  }
}
B.create = (a, e) => new B({
  shape: () => a,
  unknownKeys: "strip",
  catchall: _e.create(),
  typeName: T.ZodObject,
  ...S(e)
});
B.strictCreate = (a, e) => new B({
  shape: () => a,
  unknownKeys: "strict",
  catchall: _e.create(),
  typeName: T.ZodObject,
  ...S(e)
});
B.lazycreate = (a, e) => new B({
  shape: a,
  unknownKeys: "strip",
  catchall: _e.create(),
  typeName: T.ZodObject,
  ...S(e)
});
class Ke extends O {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), r = this._def.options;
    function n(i) {
      for (const l of i)
        if (l.result.status === "valid")
          return l.result;
      for (const l of i)
        if (l.result.status === "dirty")
          return t.common.issues.push(...l.ctx.common.issues), l.result;
      const o = i.map((l) => new he(l.ctx.common.issues));
      return f(t, {
        code: u.invalid_union,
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
      for (const d of r) {
        const p = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        }, C = d._parseSync({
          data: t.data,
          path: t.path,
          parent: p
        });
        if (C.status === "valid")
          return C;
        C.status === "dirty" && !i && (i = { result: C, ctx: p }), p.common.issues.length && o.push(p.common.issues);
      }
      if (i)
        return t.common.issues.push(...i.ctx.common.issues), i.result;
      const l = o.map((d) => new he(d));
      return f(t, {
        code: u.invalid_union,
        unionErrors: l
      }), N;
    }
  }
  get options() {
    return this._def.options;
  }
}
Ke.create = (a, e) => new Ke({
  options: a,
  typeName: T.ZodUnion,
  ...S(e)
});
function ot(a, e) {
  const t = ye(a), r = ye(e);
  if (a === e)
    return { valid: !0, data: a };
  if (t === v.object && r === v.object) {
    const n = j.objectKeys(e), i = j.objectKeys(a).filter((l) => n.indexOf(l) !== -1), o = { ...a, ...e };
    for (const l of i) {
      const d = ot(a[l], e[l]);
      if (!d.valid)
        return { valid: !1 };
      o[l] = d.data;
    }
    return { valid: !0, data: o };
  } else if (t === v.array && r === v.array) {
    if (a.length !== e.length)
      return { valid: !1 };
    const n = [];
    for (let i = 0; i < a.length; i++) {
      const o = a[i], l = e[i], d = ot(o, l);
      if (!d.valid)
        return { valid: !1 };
      n.push(d.data);
    }
    return { valid: !0, data: n };
  } else return t === v.date && r === v.date && +a == +e ? { valid: !0, data: a } : { valid: !1 };
}
class Ge extends O {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e), n = (i, o) => {
      if (wt(i) || wt(o))
        return N;
      const l = ot(i.value, o.value);
      return l.valid ? ((bt(i) || bt(o)) && t.dirty(), { status: t.value, value: l.data }) : (f(r, {
        code: u.invalid_intersection_types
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
Ge.create = (a, e, t) => new Ge({
  left: a,
  right: e,
  typeName: T.ZodIntersection,
  ...S(t)
});
class Ne extends O {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== v.array)
      return f(r, {
        code: u.invalid_type,
        expected: v.array,
        received: r.parsedType
      }), N;
    if (r.data.length < this._def.items.length)
      return f(r, {
        code: u.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), N;
    !this._def.rest && r.data.length > this._def.items.length && (f(r, {
      code: u.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), t.dirty());
    const i = [...r.data].map((o, l) => {
      const d = this._def.items[l] || this._def.rest;
      return d ? d._parse(new xe(r, o, r.path, l)) : null;
    }).filter((o) => !!o);
    return r.common.async ? Promise.all(i).then((o) => ae.mergeArray(t, o)) : ae.mergeArray(t, i);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new Ne({
      ...this._def,
      rest: e
    });
  }
}
Ne.create = (a, e) => {
  if (!Array.isArray(a))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new Ne({
    items: a,
    typeName: T.ZodTuple,
    rest: null,
    ...S(e)
  });
};
class At extends O {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== v.map)
      return f(r, {
        code: u.invalid_type,
        expected: v.map,
        received: r.parsedType
      }), N;
    const n = this._def.keyType, i = this._def.valueType, o = [...r.data.entries()].map(([l, d], p) => ({
      key: n._parse(new xe(r, l, r.path, [p, "key"])),
      value: i._parse(new xe(r, d, r.path, [p, "value"]))
    }));
    if (r.common.async) {
      const l = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const d of o) {
          const p = await d.key, C = await d.value;
          if (p.status === "aborted" || C.status === "aborted")
            return N;
          (p.status === "dirty" || C.status === "dirty") && t.dirty(), l.set(p.value, C.value);
        }
        return { status: t.value, value: l };
      });
    } else {
      const l = /* @__PURE__ */ new Map();
      for (const d of o) {
        const p = d.key, C = d.value;
        if (p.status === "aborted" || C.status === "aborted")
          return N;
        (p.status === "dirty" || C.status === "dirty") && t.dirty(), l.set(p.value, C.value);
      }
      return { status: t.value, value: l };
    }
  }
}
At.create = (a, e, t) => new At({
  valueType: e,
  keyType: a,
  typeName: T.ZodMap,
  ...S(t)
});
class Be extends O {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== v.set)
      return f(r, {
        code: u.invalid_type,
        expected: v.set,
        received: r.parsedType
      }), N;
    const n = this._def;
    n.minSize !== null && r.data.size < n.minSize.value && (f(r, {
      code: u.too_small,
      minimum: n.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: n.minSize.message
    }), t.dirty()), n.maxSize !== null && r.data.size > n.maxSize.value && (f(r, {
      code: u.too_big,
      maximum: n.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: n.maxSize.message
    }), t.dirty());
    const i = this._def.valueType;
    function o(d) {
      const p = /* @__PURE__ */ new Set();
      for (const C of d) {
        if (C.status === "aborted")
          return N;
        C.status === "dirty" && t.dirty(), p.add(C.value);
      }
      return { status: t.value, value: p };
    }
    const l = [...r.data.values()].map((d, p) => i._parse(new xe(r, d, r.path, p)));
    return r.common.async ? Promise.all(l).then((d) => o(d)) : o(l);
  }
  min(e, t) {
    return new Be({
      ...this._def,
      minSize: { value: e, message: w.toString(t) }
    });
  }
  max(e, t) {
    return new Be({
      ...this._def,
      maxSize: { value: e, message: w.toString(t) }
    });
  }
  size(e, t) {
    return this.min(e, t).max(e, t);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
Be.create = (a, e) => new Be({
  valueType: a,
  minSize: null,
  maxSize: null,
  typeName: T.ZodSet,
  ...S(e)
});
class St extends O {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    return this._def.getter()._parse({ data: t.data, path: t.path, parent: t });
  }
}
St.create = (a, e) => new St({
  getter: a,
  typeName: T.ZodLazy,
  ...S(e)
});
class Rt extends O {
  _parse(e) {
    if (e.data !== this._def.value) {
      const t = this._getOrReturnCtx(e);
      return f(t, {
        received: t.data,
        code: u.invalid_literal,
        expected: this._def.value
      }), N;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
Rt.create = (a, e) => new Rt({
  value: a,
  typeName: T.ZodLiteral,
  ...S(e)
});
function Ft(a, e) {
  return new je({
    values: a,
    typeName: T.ZodEnum,
    ...S(e)
  });
}
class je extends O {
  _parse(e) {
    if (typeof e.data != "string") {
      const t = this._getOrReturnCtx(e), r = this._def.values;
      return f(t, {
        expected: j.joinValues(r),
        received: t.parsedType,
        code: u.invalid_type
      }), N;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
      const t = this._getOrReturnCtx(e), r = this._def.values;
      return f(t, {
        received: t.data,
        code: u.invalid_enum_value,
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
    return je.create(e, {
      ...this._def,
      ...t
    });
  }
  exclude(e, t = this._def) {
    return je.create(this.options.filter((r) => !e.includes(r)), {
      ...this._def,
      ...t
    });
  }
}
je.create = Ft;
class It extends O {
  _parse(e) {
    const t = j.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(e);
    if (r.parsedType !== v.string && r.parsedType !== v.number) {
      const n = j.objectValues(t);
      return f(r, {
        expected: j.joinValues(n),
        received: r.parsedType,
        code: u.invalid_type
      }), N;
    }
    if (this._cache || (this._cache = new Set(j.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
      const n = j.objectValues(t);
      return f(r, {
        received: r.data,
        code: u.invalid_enum_value,
        options: n
      }), N;
    }
    return ie(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
It.create = (a, e) => new It({
  values: a,
  typeName: T.ZodNativeEnum,
  ...S(e)
});
class Xe extends O {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    if (t.parsedType !== v.promise && t.common.async === !1)
      return f(t, {
        code: u.invalid_type,
        expected: v.promise,
        received: t.parsedType
      }), N;
    const r = t.parsedType === v.promise ? t.data : Promise.resolve(t.data);
    return ie(r.then((n) => this._def.type.parseAsync(n, {
      path: t.path,
      errorMap: t.common.contextualErrorMap
    })));
  }
}
Xe.create = (a, e) => new Xe({
  type: a,
  typeName: T.ZodPromise,
  ...S(e)
});
class Le extends O {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === T.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e), n = this._def.effect || null, i = {
      addIssue: (o) => {
        f(r, o), o.fatal ? t.abort() : t.dirty();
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
          const d = await this._def.schema._parseAsync({
            data: l,
            path: r.path,
            parent: r
          });
          return d.status === "aborted" ? N : d.status === "dirty" || t.value === "dirty" ? ze(d.value) : d;
        });
      {
        if (t.value === "aborted")
          return N;
        const l = this._def.schema._parseSync({
          data: o,
          path: r.path,
          parent: r
        });
        return l.status === "aborted" ? N : l.status === "dirty" || t.value === "dirty" ? ze(l.value) : l;
      }
    }
    if (n.type === "refinement") {
      const o = (l) => {
        const d = n.refinement(l, i);
        if (r.common.async)
          return Promise.resolve(d);
        if (d instanceof Promise)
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
        if (!De(o))
          return N;
        const l = n.transform(o.value, i);
        if (l instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: t.value, value: l };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((o) => De(o) ? Promise.resolve(n.transform(o.value, i)).then((l) => ({
          status: t.value,
          value: l
        })) : N);
    j.assertNever(n);
  }
}
Le.create = (a, e, t) => new Le({
  schema: a,
  typeName: T.ZodEffects,
  effect: e,
  ...S(t)
});
Le.createWithPreprocess = (a, e, t) => new Le({
  schema: e,
  effect: { type: "preprocess", transform: a },
  typeName: T.ZodEffects,
  ...S(t)
});
class ke extends O {
  _parse(e) {
    return this._getType(e) === v.undefined ? ie(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ke.create = (a, e) => new ke({
  innerType: a,
  typeName: T.ZodOptional,
  ...S(e)
});
class Ze extends O {
  _parse(e) {
    return this._getType(e) === v.null ? ie(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Ze.create = (a, e) => new Ze({
  innerType: a,
  typeName: T.ZodNullable,
  ...S(e)
});
class lt extends O {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    let r = t.data;
    return t.parsedType === v.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
      data: r,
      path: t.path,
      parent: t
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
lt.create = (a, e) => new lt({
  innerType: a,
  typeName: T.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...S(e)
});
class ct extends O {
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
    return Ye(n) ? n.then((i) => ({
      status: "valid",
      value: i.status === "valid" ? i.value : this._def.catchValue({
        get error() {
          return new he(r.common.issues);
        },
        input: r.data
      })
    })) : {
      status: "valid",
      value: n.status === "valid" ? n.value : this._def.catchValue({
        get error() {
          return new he(r.common.issues);
        },
        input: r.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
ct.create = (a, e) => new ct({
  innerType: a,
  typeName: T.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...S(e)
});
class $t extends O {
  _parse(e) {
    if (this._getType(e) !== v.nan) {
      const r = this._getOrReturnCtx(e);
      return f(r, {
        code: u.invalid_type,
        expected: v.nan,
        received: r.parsedType
      }), N;
    }
    return { status: "valid", value: e.data };
  }
}
$t.create = (a) => new $t({
  typeName: T.ZodNaN,
  ...S(a)
});
class ja extends O {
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
class pt extends O {
  _parse(e) {
    const { status: t, ctx: r } = this._processInputParams(e);
    if (r.common.async)
      return (async () => {
        const i = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return i.status === "aborted" ? N : i.status === "dirty" ? (t.dirty(), ze(i.value)) : this._def.out._parseAsync({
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
    return new pt({
      in: e,
      out: t,
      typeName: T.ZodPipeline
    });
  }
}
class dt extends O {
  _parse(e) {
    const t = this._def.innerType._parse(e), r = (n) => (De(n) && (n.value = Object.freeze(n.value)), n);
    return Ye(t) ? t.then((n) => r(n)) : r(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
dt.create = (a, e) => new dt({
  innerType: a,
  typeName: T.ZodReadonly,
  ...S(e)
});
var T;
(function(a) {
  a.ZodString = "ZodString", a.ZodNumber = "ZodNumber", a.ZodNaN = "ZodNaN", a.ZodBigInt = "ZodBigInt", a.ZodBoolean = "ZodBoolean", a.ZodDate = "ZodDate", a.ZodSymbol = "ZodSymbol", a.ZodUndefined = "ZodUndefined", a.ZodNull = "ZodNull", a.ZodAny = "ZodAny", a.ZodUnknown = "ZodUnknown", a.ZodNever = "ZodNever", a.ZodVoid = "ZodVoid", a.ZodArray = "ZodArray", a.ZodObject = "ZodObject", a.ZodUnion = "ZodUnion", a.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", a.ZodIntersection = "ZodIntersection", a.ZodTuple = "ZodTuple", a.ZodRecord = "ZodRecord", a.ZodMap = "ZodMap", a.ZodSet = "ZodSet", a.ZodFunction = "ZodFunction", a.ZodLazy = "ZodLazy", a.ZodLiteral = "ZodLiteral", a.ZodEnum = "ZodEnum", a.ZodEffects = "ZodEffects", a.ZodNativeEnum = "ZodNativeEnum", a.ZodOptional = "ZodOptional", a.ZodNullable = "ZodNullable", a.ZodDefault = "ZodDefault", a.ZodCatch = "ZodCatch", a.ZodPromise = "ZodPromise", a.ZodBranded = "ZodBranded", a.ZodPipeline = "ZodPipeline", a.ZodReadonly = "ZodReadonly";
})(T || (T = {}));
const fe = be.create, Fe = Oe.create, La = st.create;
_e.create;
const He = ue.create, Za = B.create;
Ke.create;
Ge.create;
Ne.create;
je.create;
Xe.create;
ke.create;
Ze.create;
const Wt = "tasks", qt = "tasks-backup", Ht = "2.0.0", Pa = "TASK_COUNT_CHANGED", Yt = "sapwiki", Qe = `plugin-${Yt}`, et = "orbit-img:", Ma = 7 * 24 * 60 * 60 * 1e3, za = Za({
  id: fe(),
  title: fe().min(1, "Title is required"),
  requirement: fe().optional().default(""),
  steps: fe().optional().default(""),
  tCode: fe().optional().default(""),
  tCodes: He(fe()).optional().default([]),
  tags: He(fe()).optional().default([]),
  pinned: La().optional().default(!1),
  createdAt: Fe().default(() => Date.now()),
  updatedAt: Fe().optional(),
  archivedAt: Fe().nullable().optional(),
  deletedAt: Fe().nullable().optional(),
  imageData: fe().optional(),
  images: He(fe()).optional().default([])
}), mt = He(za), Dt = 240, Va = (a) => {
  try {
    const e = typeof a == "string" ? a : JSON.stringify(a);
    return e.length > Dt ? `${e.slice(0, Dt)}...` : e;
  } catch (e) {
    return `[unserializable ${String(e)}]`;
  }
}, Ot = (a) => {
  if (typeof a != "string") return a;
  try {
    return JSON.parse(a);
  } catch {
    return a;
  }
}, Ba = (a) => {
  const e = Ot(a);
  if (Array.isArray(e))
    return { candidate: e, source: "raw" };
  if (e && typeof e == "object") {
    const t = e, r = ["data", "value", "payload", "tasks", "cases"];
    for (const n of r) {
      const i = Ot(t[n]);
      if (Array.isArray(i))
        return { candidate: i, source: n };
    }
  }
  return { candidate: [], source: "raw" };
}, Ua = (a) => {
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
}, Fa = (a) => Array.isArray(a) ? a.map((e) => Ua(e)) : a, ft = (a) => {
  const { candidate: e, source: t } = Ba(a), r = Fa(e), n = mt.safeParse(r);
  return n.success ? { tasks: n.data, source: t, ok: !0 } : (console.error("[task-board] restore failed", n.error), { tasks: [], source: t, ok: !1 });
}, Wa = async (a) => {
  console.info("[task-board] restore start");
  try {
    const e = await a.storage.get(Wt), { tasks: t, source: r, ok: n } = ft(e);
    return console.info("[task-board] restore payload", {
      preview: Va(e),
      extractedPath: r
    }), n && console.info("[task-board] restore success", {
      count: t.length,
      source: r
    }), t;
  } catch (e) {
    return console.error("[task-board] restore failed", e), [];
  }
}, jt = async (a, e) => {
  console.info(`[task-board] save triggered (count=${e.length})`);
  const t = mt.safeParse(e);
  if (!t.success) {
    console.error("[task-board] save failed", t.error);
    return;
  }
  try {
    await a.storage.save(Wt, t.data, Ht);
  } catch (r) {
    console.error("[task-board] save failed", r);
  }
}, qa = async (a, e) => {
  try {
    await a.storage.save(qt, e, Ht);
  } catch (t) {
    console.error("[task-board] backup save failed", t);
  }
}, Ha = async (a) => {
  try {
    const e = await a.storage.get(qt), { tasks: t, ok: r } = ft(e);
    return r && t.length ? t : null;
  } catch (e) {
    return console.error("[task-board] backup load failed", e), null;
  }
}, Jt = "1.0.0", Lt = 1600, Zt = 0.82, Ya = 400 * 1024, ht = (a, e) => `orbitImage.${a}.${e}`, tt = (a) => a.startsWith(et), Kt = (a) => {
  if (!tt(a)) return null;
  const [e, t] = a.slice(et.length).split(":");
  return !e || !t ? null : { taskId: e, imageId: t };
}, Ja = (a) => new Promise((e, t) => {
  const r = new Image();
  r.onload = () => e(r), r.onerror = () => t(new Error("Could not decode image.")), r.src = a;
});
async function Ka(a) {
  if (!a.startsWith("data:image/") || /^data:image\/(svg|gif)/i.test(a) || a.length <= Ya) return a;
  try {
    const e = await Ja(a), t = Math.max(e.naturalWidth, e.naturalHeight), r = t > Lt ? Lt / t : 1, n = document.createElement("canvas");
    n.width = Math.max(1, Math.round(e.naturalWidth * r)), n.height = Math.max(1, Math.round(e.naturalHeight * r));
    const i = n.getContext("2d");
    if (!i) return a;
    i.drawImage(e, 0, 0, n.width, n.height);
    const l = [
      n.toDataURL("image/webp", Zt),
      n.toDataURL("image/jpeg", Zt)
    ].filter((d) => d.startsWith("data:image/")).reduce(
      (d, p) => p.length < d.length ? p : d,
      a
    );
    return l.length < a.length ? l : a;
  } catch (e) {
    return console.warn("[sapwiki] image compression failed, keeping original", e), a;
  }
}
async function ut(a, e, t) {
  const r = await Ka(t), n = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return await a.storage.save(ht(e, n), r, Jt), `${et}${e}:${n}`;
}
async function Gt(a, e) {
  const t = Kt(e);
  if (!t) return tt(e) ? null : e;
  try {
    return await a.storage.get(ht(t.taskId, t.imageId));
  } catch (r) {
    return console.warn("[sapwiki] image load failed", e, r), null;
  }
}
async function We(a, e) {
  const t = Kt(e);
  if (t)
    try {
      await a.storage.save(ht(t.taskId, t.imageId), "", Jt);
    } catch (r) {
      console.warn("[sapwiki] image delete failed", e, r);
    }
}
async function Pt(a, e) {
  let t = !1;
  const r = [];
  for (const n of e) {
    const i = [...n.images ?? []];
    n.imageData && !i.includes(n.imageData) && i.push(n.imageData);
    const o = [];
    for (const l of i)
      if (l) {
        if (tt(l)) {
          o.push(l);
          continue;
        }
        if (l.startsWith("data:")) {
          try {
            o.push(await ut(a, n.id, l)), t = !0;
          } catch (d) {
            console.warn("[sapwiki] legacy image migration failed", d), o.push(l);
          }
          continue;
        }
        o.push(l);
      }
    n.imageData !== void 0 && (t = !0), (n.images?.length ?? 0) !== o.length && (t = !0), r.push({ ...n, images: o, imageData: void 0 });
  }
  return { tasks: r, changed: t };
}
async function Ga(a, e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    for (const i of n.images ?? [])
      tt(i) && t.add(i);
  const r = /* @__PURE__ */ new Map();
  for (const n of t) {
    const i = await Gt(a, n);
    i && r.set(n, i);
  }
  return r;
}
const Xa = (a) => ({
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
}), Qa = (a) => {
  const [e, t] = I([]), [r, n] = I(!1), i = F(!1);
  H(() => {
    let y = !0;
    return (async () => {
      const x = await Wa(a), { tasks: g, changed: A } = await Pt(a, x), V = Date.now(), k = [];
      let _ = !1;
      for (const R of g) {
        if (R.deletedAt && V - R.deletedAt >= Ma) {
          _ = !0, await Promise.all((R.images ?? []).map((W) => We(a, W)));
          continue;
        }
        k.push(R);
      }
      y && (t(k), n(!0), (A || _) && jt(a, k));
    })(), () => {
      y = !1;
    };
  }, [a]), H(() => {
    if (r) {
      if (!i.current) {
        i.current = !0;
        return;
      }
      jt(a, e), a.eventBus.emit(Pa, {
        count: e.filter((y) => !y.deletedAt && !y.archivedAt).length
      });
    }
  }, [a, r, e]);
  const o = se(
    async (y) => {
      const x = Xa(y);
      try {
        const g = [];
        for (const A of y.images ?? [])
          g.push(await ut(a, x.id, A));
        x.images = g, x.imageData = void 0;
      } catch (g) {
        console.error("[sapwiki] failed to store images for new entry", g);
      }
      t((g) => [...g, x]);
    },
    [a]
  ), l = se((y, x) => {
    t(
      (g) => g.map(
        (A) => A.id === y ? { ...x(A), updatedAt: Date.now() } : A
      )
    );
  }, []), d = se((y) => {
    t(
      (x) => x.map(
        (g) => g.id === y ? { ...g, deletedAt: Date.now(), updatedAt: Date.now() } : g
      )
    );
  }, []), p = se((y) => {
    t(
      (x) => x.map(
        (g) => g.id === y ? { ...g, deletedAt: null, updatedAt: Date.now() } : g
      )
    );
  }, []), C = se(
    async (y) => {
      const x = e.find((g) => g.id === y);
      x && await Promise.all((x.images ?? []).map((g) => We(a, g))), t((g) => g.filter((A) => A.id !== y));
    },
    [a, e]
  ), z = se(async () => {
    const y = e.filter((x) => x.deletedAt);
    for (const x of y)
      await Promise.all((x.images ?? []).map((g) => We(a, g)));
    t((x) => x.filter((g) => !g.deletedAt));
  }, [a, e]), Y = se((y) => {
    t(
      (x) => x.map(
        (g) => g.id === y ? { ...g, pinned: !g.pinned, updatedAt: Date.now() } : g
      )
    );
  }, []), re = se((y) => {
    t(
      (x) => x.map(
        (g) => g.id === y ? {
          ...g,
          archivedAt: g.archivedAt ? null : Date.now(),
          updatedAt: Date.now()
        } : g
      )
    );
  }, []), Z = se(
    async (y, x) => {
      if (x.length)
        try {
          const g = [];
          for (const A of x)
            g.push(await ut(a, y, A));
          l(y, (A) => ({ ...A, images: [...A.images ?? [], ...g] }));
        } catch (g) {
          console.error("[sapwiki] failed to add images", g);
        }
    },
    [a, l]
  ), M = se(
    async (y, x) => {
      l(y, (g) => ({
        ...g,
        images: (g.images ?? []).filter((A) => A !== x)
      })), await We(a, x);
    },
    [a, l]
  ), J = se(
    async (y, x) => {
      const g = mt.safeParse(y);
      if (!g.success) return { added: 0, replaced: 0, total: 0 };
      const A = await Pt(a, g.data);
      let V;
      if (x === "replace")
        V = A.tasks;
      else {
        const k = new Map(e.map((_) => [_.id, _]));
        A.tasks.forEach((_) => k.set(_.id, _)), V = Array.from(k.values());
      }
      return t(V), {
        added: Math.max(0, V.length - e.length),
        replaced: A.tasks.length,
        total: V.length
      };
    },
    [a, e]
  ), D = $e(
    () => ({
      total: e.filter((y) => !y.deletedAt && !y.archivedAt).length,
      archived: e.filter((y) => !y.deletedAt && y.archivedAt).length,
      trash: e.filter((y) => y.deletedAt).length,
      tags: Array.from(
        new Set(
          e.filter((y) => !y.deletedAt && !y.archivedAt).flatMap((y) => y.tags ?? [])
        )
      ).sort((y, x) => y.localeCompare(x))
    }),
    [e]
  );
  return {
    tasks: e,
    hydrated: r,
    addTask: o,
    updateTask: l,
    removeTask: d,
    restoreTask: p,
    purgeTask: C,
    emptyTrash: z,
    togglePin: Y,
    toggleArchive: re,
    addImages: Z,
    removeImage: M,
    replaceTasks: J,
    stats: D
  };
};
function er(a, e) {
  const t = F(/* @__PURE__ */ new Map()), [, r] = I(0);
  return H(() => {
    let n = !0;
    const i = /* @__PURE__ */ new Set();
    e.forEach((l) => {
      (l.images ?? []).forEach((d) => {
        d.startsWith(et) && i.add(d);
      });
    });
    for (const l of Array.from(t.current.keys()))
      i.has(l) || t.current.delete(l);
    const o = Array.from(i).filter((l) => !t.current.has(l));
    if (o.length)
      return (async () => {
        let l = !1;
        for (const d of o) {
          const p = await Gt(a, d);
          if (!n) return;
          p && (t.current.set(d, p), l = !0);
        }
        n && l && r((d) => d + 1);
      })(), () => {
        n = !1;
      };
  }, [a, e]), (n) => t.current.get(n) ?? "";
}
const Mt = {
  updated: "Recently updated",
  created: "Newest first",
  title: "Title A–Z"
}, tr = ({ context: a }) => {
  const {
    tasks: e,
    hydrated: t,
    addTask: r,
    updateTask: n,
    removeTask: i,
    restoreTask: o,
    purgeTask: l,
    emptyTrash: d,
    togglePin: p,
    toggleArchive: C,
    addImages: z,
    removeImage: Y,
    replaceTasks: re,
    stats: Z
  } = Qa(a), [M, J] = I(""), [D, y] = I("active"), [x, g] = I("updated"), [A, V] = I(""), [k, _] = I(""), [R, W] = I(null), [q, K] = I(null), [ne, oe] = I(null), G = F(null), X = F(null), pe = F(null), Q = F(-1), le = er(a, e), ge = $e(
    () => e.filter((c) => D === "active" ? !c.deletedAt && !c.archivedAt : D === "archived" ? !c.deletedAt && !!c.archivedAt : !!c.deletedAt),
    [e, D]
  ), me = $e(
    () => A ? ge.filter((c) => (c.tags ?? []).includes(A)) : ge,
    [A, ge]
  ), ee = $e(() => {
    const c = M.trim().toLowerCase();
    return [...c ? me.filter(
      ($) => [
        $.title,
        $.requirement ?? "",
        $.steps ?? "",
        $.tCode ?? "",
        ($.tCodes ?? []).join(" "),
        ($.tags ?? []).join(" ")
      ].join(" ").toLowerCase().includes(c)
    ) : me].sort(($, U) => !!$.pinned != !!U.pinned ? $.pinned ? -1 : 1 : x === "title" ? $.title.localeCompare(U.title) : x === "created" ? U.createdAt - $.createdAt : (U.updatedAt ?? U.createdAt) - ($.updatedAt ?? $.createdAt));
  }, [A, M, x, me]), ce = $e(() => {
    const c = M.trim();
    return c ? ee.reduce((h, $) => h + Me($.title, c) + Me($.requirement ?? "", c) + Me($.steps ?? "", c) + Me(($.tags ?? []).join(" "), c) + Me([$.tCode ?? "", ($.tCodes ?? []).join(" ")].join(" "), c), 0) : 0;
  }, [M, ee]);
  H(() => {
    Q.current = -1;
  }, [M, D, A, x]), H(() => {
    if (!k) return;
    const c = window.setTimeout(() => _(""), 2400);
    return () => window.clearTimeout(c);
  }, [k]), H(() => {
    const c = (h) => {
      (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "f" && (h.preventDefault(), X.current?.focus(), X.current?.select());
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, []);
  const m = (c) => {
    const h = G.current?.querySelectorAll("mark.search-hit");
    !h || !h.length || (Q.current = (Q.current + c + h.length) % h.length, h[Q.current].scrollIntoView({ block: "center" }));
  }, E = async (c) => {
    const h = c.target.files?.[0];
    if (c.target.value = "", !!h)
      try {
        const $ = await h.text(), { tasks: U, ok: Ee, source: ve } = ft($);
        if (!Ee || !U.length) {
          _("Invalid backup file");
          return;
        }
        W({ tasks: U, source: ve });
      } catch ($) {
        console.error("[sapwiki] import failed", $), _("Import failed");
      }
  }, L = async (c) => {
    if (!R) return;
    await qa(a, e);
    const h = await re(R.tasks, c);
    W(null), y("active"), J(""), _(`Imported ${h.replaced} entries (${c})`);
  }, P = async () => {
    try {
      const c = await Ga(a, e), h = e.map((Ue) => ({
        ...Ue,
        imageData: void 0,
        images: (Ue.images ?? []).map((at) => at.startsWith("data:") ? at : c.get(at) ?? "").filter(Boolean)
      })), $ = new Blob([JSON.stringify(h, null, 2)], { type: "application/json" }), U = URL.createObjectURL($), Ee = document.createElement("a");
      Ee.href = U;
      const ve = /* @__PURE__ */ new Date(), Pe = (Ue) => Ue.toString().padStart(2, "0");
      Ee.download = `LocalWiki_Backup_${ve.getFullYear()}${Pe(ve.getMonth() + 1)}${Pe(
        ve.getDate()
      )}_${Pe(ve.getHours())}${Pe(ve.getMinutes())}${Pe(ve.getSeconds())}.json`, Ee.click(), URL.revokeObjectURL(U), _("JSON exported");
    } catch (c) {
      console.error("[sapwiki] export failed", c), _("Export failed");
    }
  }, Te = (c) => c.map((h) => {
    const $ = [
      h.tags?.length ? `Tags: ${h.tags.join(", ")}` : "",
      h.tCodes?.length ? `T-Codes: ${h.tCodes.join(", ")}` : h.tCode ? `T-Code: ${h.tCode}` : "",
      `Updated: ${new Date(h.updatedAt ?? h.createdAt).toLocaleString()}`
    ].filter(Boolean).join(`  
`);
    return [
      `# ${h.title}`,
      $,
      "",
      "## Description",
      h.requirement || "_No description_",
      "",
      "## Steps",
      h.steps || "_No steps_",
      h.images?.length ? `
_${h.images.length} image(s) attached in the app._` : ""
    ].join(`
`);
  }).join(`

---

`), Ae = () => {
    const c = e.filter((Ee) => !Ee.deletedAt);
    if (!c.length) {
      _("Nothing to export");
      return;
    }
    const h = new Blob([Te(c)], { type: "text/markdown;charset=utf-8" }), $ = URL.createObjectURL(h), U = document.createElement("a");
    U.href = $, U.download = "LocalWiki.md", U.click(), URL.revokeObjectURL($), _("Markdown exported");
  }, de = async () => {
    const c = await Ha(a);
    if (!c) {
      _("No backup found");
      return;
    }
    K(c);
  }, te = async () => {
    q && (await re(q, "replace"), K(null), y("active"), _("Backup restored"));
  }, b = (c, h, $, U) => {
    h.length && oe({ taskId: c, images: h, index: $, title: U });
  };
  return /* @__PURE__ */ s.createElement("div", { className: "app", "data-theme": a.theme, ref: G }, /* @__PURE__ */ s.createElement("header", { className: "hero card" }, /* @__PURE__ */ s.createElement("div", { className: "hero-copy" }, /* @__PURE__ */ s.createElement("h1", null, "Local wiki"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, "Persisted locally with host storage. Import legacy backups, add notes, and keep images with each entry."), /* @__PURE__ */ s.createElement("div", { className: "chips" }, /* @__PURE__ */ s.createElement("span", { className: `chip ${t ? "chip-ok" : "chip-warn"}` }, /* @__PURE__ */ s.createElement("span", { className: "dot" }), " ", t ? "Ready" : "Restoring data..."), /* @__PURE__ */ s.createElement("span", { className: "chip soft" }, Z.total, " entries"), Z.archived ? /* @__PURE__ */ s.createElement("span", { className: "chip soft" }, Z.archived, " archived") : null, Z.trash ? /* @__PURE__ */ s.createElement("span", { className: "chip soft" }, Z.trash, " in trash") : null)), /* @__PURE__ */ s.createElement("div", { className: "hero-actions" }, /* @__PURE__ */ s.createElement("button", { className: "ghost", onClick: () => pe.current?.click(), disabled: !t }, "Import"), /* @__PURE__ */ s.createElement("button", { onClick: P, disabled: !t || !e.length }, "Export JSON"), /* @__PURE__ */ s.createElement("button", { className: "ghost", onClick: Ae, disabled: !t || !e.length }, "Export MD"), /* @__PURE__ */ s.createElement(
    "input",
    {
      ref: pe,
      type: "file",
      accept: "application/json",
      hidden: !0,
      onChange: E
    }
  ), /* @__PURE__ */ s.createElement("div", { className: "header-search" }, /* @__PURE__ */ s.createElement(
    "input",
    {
      ref: X,
      "aria-label": "Search entries",
      className: "search-input",
      placeholder: "Search title, description, steps, tags, or T-code",
      value: M,
      onChange: (c) => J(c.target.value),
      onKeyDown: (c) => {
        c.key === "Enter" && (c.preventDefault(), m(c.shiftKey ? -1 : 1));
      }
    }
  ), M.trim() ? /* @__PURE__ */ s.createElement("span", { className: "search-meta" }, ce, " match", ce === 1 ? "" : "es", " · Enter / Shift+Enter") : null))), /* @__PURE__ */ s.createElement("section", { className: "toolbar card" }, /* @__PURE__ */ s.createElement("div", { className: "view-tabs", role: "tablist", "aria-label": "Views" }, /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": D === "active",
      className: D === "active" ? "active" : "",
      onClick: () => y("active")
    },
    "Notes ",
    /* @__PURE__ */ s.createElement("span", { className: "count" }, Z.total)
  ), /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": D === "archived",
      className: D === "archived" ? "active" : "",
      onClick: () => y("archived")
    },
    "Archived ",
    /* @__PURE__ */ s.createElement("span", { className: "count" }, Z.archived)
  ), /* @__PURE__ */ s.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": D === "trash",
      className: D === "trash" ? "active" : "",
      onClick: () => y("trash")
    },
    "Trash ",
    /* @__PURE__ */ s.createElement("span", { className: "count" }, Z.trash)
  )), /* @__PURE__ */ s.createElement("div", { className: "toolbar-right" }, /* @__PURE__ */ s.createElement("label", { className: "sort-label" }, "Sort", /* @__PURE__ */ s.createElement("select", { value: x, onChange: (c) => g(c.target.value) }, Object.keys(Mt).map((c) => /* @__PURE__ */ s.createElement("option", { key: c, value: c }, Mt[c])))), /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small", onClick: de }, "Restore backup"), D === "trash" && Z.trash > 0 ? /* @__PURE__ */ s.createElement("button", { type: "button", className: "ghost small danger-text", onClick: () => void d() }, "Empty trash") : null), Z.tags.length ? /* @__PURE__ */ s.createElement("div", { className: "tag-filter" }, /* @__PURE__ */ s.createElement("span", { className: "muted small-text" }, "Tags:"), A ? /* @__PURE__ */ s.createElement("button", { type: "button", className: "pill pill-tag active", onClick: () => V("") }, "#", A, " ×") : Z.tags.slice(0, 12).map((c) => /* @__PURE__ */ s.createElement(
    "button",
    {
      key: c,
      type: "button",
      className: "pill pill-tag",
      onClick: () => V(c)
    },
    "#",
    c
  ))) : null), /* @__PURE__ */ s.createElement("section", { className: "layout" }, /* @__PURE__ */ s.createElement("div", { className: "panel card" }, /* @__PURE__ */ s.createElement("div", { className: "panel-header" }, /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("h2", null, "Add an entry"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, "Quickly record SAP cases, solutions, and visuals for future reference."))), /* @__PURE__ */ s.createElement(ea, { onSubmit: r })), /* @__PURE__ */ s.createElement("div", { className: "panel card" }, /* @__PURE__ */ s.createElement("div", { className: "panel-header" }, /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("h2", null, D === "trash" ? "Trash" : D === "archived" ? "Archived" : "Notes"), /* @__PURE__ */ s.createElement("p", { className: "muted" }, M.trim() ? `${ce} match${ce === 1 ? "" : "es"} across ${ee.length} ${ee.length === 1 ? "entry" : "entries"}` : "Edit inline, keep evidence, and tidy up when complete."))), /* @__PURE__ */ s.createElement(
    la,
    {
      tasks: ee,
      mode: D,
      query: M.trim(),
      resolveImage: le,
      onUpdate: n,
      onDelete: i,
      onRestore: o,
      onPurge: l,
      onPin: p,
      onArchive: C,
      onTagClick: (c) => V((h) => h === c ? "" : c),
      onOpenViewer: b,
      onAddImages: z,
      onRemoveImage: Y
    }
  ))), /* @__PURE__ */ s.createElement(
    ca,
    {
      isOpen: !!ne,
      images: ne?.images ?? [],
      initialIndex: ne?.index ?? 0,
      title: ne?.title ?? "",
      onClose: () => oe(null),
      onSaveAnnotated: async (c) => {
        ne && (await z(ne.taskId, [c]), oe(null), _("Annotated image saved as a new image"));
      }
    }
  ), R ? /* @__PURE__ */ s.createElement(
    nt,
    {
      title: "Import backup",
      onClose: () => W(null),
      actions: [
        { label: "Cancel", variant: "ghost", onClick: () => W(null) },
        { label: "Merge", variant: "primary", onClick: () => L("merge") },
        { label: "Replace all", variant: "danger", onClick: () => L("replace") }
      ]
    },
    /* @__PURE__ */ s.createElement("p", null, "Incoming entries: ", /* @__PURE__ */ s.createElement("strong", null, R.tasks.length)),
    /* @__PURE__ */ s.createElement("p", null, "Existing entries: ", /* @__PURE__ */ s.createElement("strong", null, e.length), " · Current data will be backed up automatically."),
    /* @__PURE__ */ s.createElement("p", { className: "muted" }, "Merge keeps both sets (same id is overwritten). Replace removes current entries first.")
  ) : null, q ? /* @__PURE__ */ s.createElement(
    nt,
    {
      title: "Restore last backup",
      onClose: () => K(null),
      actions: [
        { label: "Cancel", variant: "ghost", onClick: () => K(null) },
        { label: "Restore", variant: "danger", onClick: te }
      ]
    },
    /* @__PURE__ */ s.createElement("p", null, "This will replace the current ", e.length, " entries with the backup (", q.length, " entries).")
  ) : null, k ? /* @__PURE__ */ s.createElement("div", { className: "toast" }, k) : null);
}, ar = "#plugin-sapwiki{--bg: #f4f6fb;--card: #ffffff;--card-strong: #0f172a;--border: #e2e8f0;--text: #0f172a;--muted: #5b6577;--primary: #0f52ba;--primary-strong: #0a3c87;--accent: #22c55e;--warn: #f59e0b;font-family:Segoe UI,system-ui,-apple-system,sans-serif;color:var(--text);background:radial-gradient(circle at 20% 20%,#e5edff,transparent 45%),radial-gradient(circle at 80% 0%,#e8fff4,transparent 35%),var(--bg);min-height:100vh;overflow-x:hidden}#plugin-sapwiki .app{box-sizing:border-box;padding:12px 20px 24px;width:calc(100% - 40px);max-width:none;margin:0;display:flex;flex-direction:column;gap:12px}#plugin-sapwiki *,#plugin-sapwiki *:before,#plugin-sapwiki *:after{box-sizing:inherit}#plugin-sapwiki .card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:18px 20px;box-shadow:0 14px 38px #0f172a14}#plugin-sapwiki .hero{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;background:linear-gradient(135deg,#0f172a,#153e75);color:#e2e8f0;border:none;box-shadow:0 20px 50px #0f172a47}#plugin-sapwiki .hero .muted{color:#e2e8f0d9}#plugin-sapwiki .hero h1{margin:6px 0 10px;color:#f8fafc}#plugin-sapwiki .hero-copy{max-width:640px}#plugin-sapwiki .hero-actions{display:flex;gap:10px;align-items:flex-start}#plugin-sapwiki .header-search{width:100%;margin-top:12px}#plugin-sapwiki .search-input{width:360px;max-width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:#fff;font:inherit}@media (min-width: 1000px){#plugin-sapwiki .hero-actions{align-items:center}#plugin-sapwiki .header-search{margin-left:12px;margin-top:0}}#plugin-sapwiki .eyebrow{text-transform:uppercase;letter-spacing:.08em;font-size:11px;color:inherit;margin:0 0 4px}#plugin-sapwiki .muted{color:var(--muted);margin:0}#plugin-sapwiki .chips{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}#plugin-sapwiki .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:#ffffff14;color:#f8fafc;border:1px solid rgba(255,255,255,.16);font-weight:600}#plugin-sapwiki .chip.soft{background:#e2e8f0;color:var(--text);border:1px solid transparent}#plugin-sapwiki .chip-ok{background:#22c55e29;color:#e8fff2;border-color:#22c55e52}#plugin-sapwiki .chip-warn{background:#f59e0b2e;color:#fef3c7;border-color:#f59e0b4d}#plugin-sapwiki .dot{width:10px;height:10px;border-radius:50%;display:inline-block;background:#f8fafc;box-shadow:0 0 0 4px #ffffff14}#plugin-sapwiki .layout{display:flex;gap:20px;align-items:flex-start}#plugin-sapwiki .layout>.panel:first-child{flex:0 0 30%}#plugin-sapwiki .layout>.panel:last-child{flex:1 1 70%}#plugin-sapwiki .panel{display:flex;flex-direction:column;gap:12px}#plugin-sapwiki .panel.card{border:none;box-shadow:0 10px 30px #0f172a0f}#plugin-sapwiki .panel-header h2{margin:4px 0 6px}#plugin-sapwiki .label{text-transform:uppercase;font-size:12px;letter-spacing:.06em;color:var(--muted);margin:0}#plugin-sapwiki .toolbar,#plugin-sapwiki .actions{display:flex;gap:10px;align-items:center}#plugin-sapwiki button{padding:11px 16px;border-radius:12px;border:1px solid var(--primary-strong);background:var(--primary);color:#fff;font-weight:650;cursor:pointer;transition:transform .12s ease,box-shadow .16s ease,background .16s ease;box-shadow:0 8px 20px #0f52ba40}#plugin-sapwiki button:disabled{opacity:.6;cursor:not-allowed;box-shadow:none}#plugin-sapwiki button:hover:not(:disabled){transform:translateY(-1px);background:var(--primary-strong)}#plugin-sapwiki button.ghost{background:transparent;color:var(--primary-strong);border-color:var(--border);box-shadow:none}#plugin-sapwiki .hero button.ghost{color:#f8fafc;border-color:#ffffff47}#plugin-sapwiki .task-form{display:grid;gap:12px}#plugin-sapwiki .layout>.panel:first-child .task-form{display:flex;flex-direction:column;gap:12px;flex:0 0 auto}#plugin-sapwiki .layout>.panel:first-child .task-form .steps-field{display:flex;flex-direction:column;min-height:220px}#plugin-sapwiki .layout>.panel:first-child .task-form .steps-field textarea.steps-input{min-height:220px;resize:vertical}#plugin-sapwiki .layout>.panel:last-child .task-grid{flex:1 1 auto;overflow:auto}#plugin-sapwiki .task-card{display:flex;flex-direction:column;gap:12px;min-height:220px}#plugin-sapwiki .task-card .notes-field{display:flex;flex-direction:column}#plugin-sapwiki .task-card .notes-field textarea.notes-input{min-height:270px;resize:vertical}#plugin-sapwiki .field{display:flex;flex-direction:column;gap:6px}#plugin-sapwiki .two-col{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}#plugin-sapwiki label{font-weight:600;color:var(--text)}#plugin-sapwiki input,#plugin-sapwiki textarea{width:100%;border-radius:12px;border:1px solid var(--border);padding:12px 14px;font:inherit;background:#f8fafc;transition:border .12s ease,box-shadow .12s ease}#plugin-sapwiki input:focus,#plugin-sapwiki textarea:focus{border-color:var(--primary);box-shadow:0 0 0 4px #0f52ba1f;outline:none}#plugin-sapwiki textarea{resize:vertical;min-height:100px}#plugin-sapwiki .task-grid{display:grid;grid-template-columns:repeat(2,minmax(260px,1fr));gap:12px}#plugin-sapwiki .task-card h3{margin:4px 0 8px}#plugin-sapwiki .task-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:8px}#plugin-sapwiki .tags{display:flex;flex-wrap:wrap;gap:6px}#plugin-sapwiki .tags .edit-tcodes-input{min-width:180px;max-width:420px;padding:8px 10px;border-radius:8px;border:1px solid var(--border);background:#fff;font:inherit}#plugin-sapwiki .tags .edit-actions{display:inline-flex;gap:8px;align-items:center}#plugin-sapwiki .tags button.small{padding:6px 8px;border-radius:8px;font-size:13px}#plugin-sapwiki .attach-field{border:2px dashed rgba(15,23,42,.08);background:linear-gradient(180deg,#f8fafc99,#f8fafc66);padding:12px;border-radius:12px;cursor:default}#plugin-sapwiki .attach-field.drag-over{border-color:#0f52ba99;box-shadow:0 6px 18px #0f52ba14}#plugin-sapwiki .attach-hint{color:var(--muted);padding:18px 10px}#plugin-sapwiki .attach-previews{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}#plugin-sapwiki .attach-preview{position:relative;width:96px;height:96px;border-radius:8px;overflow:hidden;border:1px solid var(--border);background:#fff}#plugin-sapwiki .attach-preview img{width:100%;height:100%;object-fit:contain;object-position:center top;display:block;background:#f8fafc}#plugin-sapwiki .attach-preview .remove{position:absolute;right:8px;top:8px;width:22px;height:22px;border-radius:50%;background:#ef4444;color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1;padding:0;cursor:pointer;box-shadow:0 2px 6px #0000001f}#plugin-sapwiki .attach-preview .remove:hover{background:#dc2626;transform:translateY(-1px)}#plugin-sapwiki .pill{background:#e2e8f0;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--text);border:1px solid transparent}#plugin-sapwiki .preview{width:100%;max-height:220px;object-fit:contain;border-radius:10px;border:1px solid var(--border);background:#f8fafc}#plugin-sapwiki .preview.clickable{cursor:pointer}#plugin-sapwiki .pv-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#0009;z-index:9999;padding:clamp(12px,2.2vw,24px)}#plugin-sapwiki .pv-dialog{width:min(96vw,1400px);height:calc((var(--pv-vh, 1vh) * 100) - 32px);max-height:calc((var(--pv-vh, 1vh) * 100) - 32px);border-radius:16px;background:#04243a;color:#fff;border:1px solid rgba(255,255,255,.08);padding:16px;box-shadow:0 30px 60px #02102899;display:grid;grid-template-rows:auto auto minmax(0,1fr);overflow:hidden}#plugin-sapwiki .pv-toolbar .pv-brush-group{margin:0 auto;display:flex;gap:8px;align-items:center}#plugin-sapwiki .pv-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}#plugin-sapwiki .pv-title{font-weight:700;color:#d1fae5}#plugin-sapwiki .pv-controls button{margin-left:8px}#plugin-sapwiki .pv-controls button.ghost{color:#fff;border-color:#ffffff0f}#plugin-sapwiki .pv-toolbar{position:relative;display:flex;gap:8px;align-items:center;margin-bottom:12px;--pv-toolbar-btn-h: 36px;justify-content:center}#plugin-sapwiki .pv-toolbar button,#plugin-sapwiki .pv-toolbar .primary,#plugin-sapwiki .pv-toolbar input[type=color]{height:var(--pv-toolbar-btn-h);min-height:var(--pv-toolbar-btn-h);display:inline-flex;align-items:center;justify-content:center;padding:0 12px;border-radius:10px}#plugin-sapwiki .pv-toolbar button{padding:0 12px}#plugin-sapwiki .pv-toolbar input[type=color]{width:var(--pv-toolbar-btn-h);padding:0;border-radius:8px}#plugin-sapwiki .pv-toolbar input[type=range]{height:28px;margin:0 8px;align-self:center;width:340px;max-width:40vw}#plugin-sapwiki .pv-toolbar .pv-brush-group{position:static;margin:0 12px;display:flex;gap:8px;align-items:center}#plugin-sapwiki .pv-toolbar input[type=color]{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:36px;height:36px;padding:0;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:transparent;cursor:pointer}#plugin-sapwiki .pv-toolbar input[type=color]::-webkit-color-swatch-wrapper{padding:0}#plugin-sapwiki .pv-toolbar input[type=color]::-webkit-color-swatch{border-radius:6px;border:none}#plugin-sapwiki .pv-toolbar input[type=color]::-moz-color-swatch{border-radius:6px;border:none}#plugin-sapwiki .pv-toolbar button.active{background:#22c55e29;color:#eafff0}#plugin-sapwiki .pv-toolbar .primary{background:#10b981;color:#fff}#plugin-sapwiki .pv-body{min-height:0;display:grid;place-items:center;overflow:hidden}#plugin-sapwiki .pv-image-wrap{position:relative;display:inline-block;max-width:100%;max-height:100%}#plugin-sapwiki .pv-image{display:block;width:auto;height:auto;object-fit:contain;object-position:center center;transform:none;max-width:100%;max-height:100%;border-radius:12px}#plugin-sapwiki .pv-canvas{position:absolute;left:0;top:0}#plugin-sapwiki .pv-canvas.disabled{pointer-events:none}#plugin-sapwiki .pv-canvas.draw{cursor:crosshair}#plugin-sapwiki .pv-canvas.erase{cursor:cell}@media (max-width: 860px){#plugin-sapwiki .pv-dialog{width:min(98vw,1400px);height:calc((var(--pv-vh, 1vh) * 100) - 24px);max-height:calc((var(--pv-vh, 1vh) * 100) - 24px);padding:12px;border-radius:12px}#plugin-sapwiki .pv-header{flex-direction:column;align-items:flex-start}#plugin-sapwiki .pv-controls{width:100%;display:flex;flex-wrap:wrap;gap:8px}#plugin-sapwiki .pv-controls button{margin-left:0}#plugin-sapwiki .pv-toolbar{flex-wrap:wrap}}#plugin-sapwiki .field.images .images-head{display:flex;align-items:center;gap:10px}#plugin-sapwiki .field.images .images-label{font-weight:600;font-size:.92rem}#plugin-sapwiki .field.images .image-row{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start}#plugin-sapwiki .field.images .image-row .attach-preview{width:140px;height:96px}#plugin-sapwiki .field.images .image-row .preview{width:100%;height:100%;max-height:none;object-fit:contain;object-position:center top}#plugin-sapwiki .empty{text-align:left;padding:16px;border-style:dashed;border-color:var(--border);background:linear-gradient(135deg,#f8fafc,#eef2ff)}@media (max-width: 900px){#plugin-sapwiki .layout{display:grid;grid-template-columns:1fr}#plugin-sapwiki .task-grid{grid-template-columns:1fr}#plugin-sapwiki .hero{align-items:flex-start}#plugin-sapwiki .hero-actions{width:100%;flex-wrap:wrap}#plugin-sapwiki button,#plugin-sapwiki button.ghost{width:auto}}#plugin-sapwiki mark.search-hit{background:#fde68a;color:inherit;padding:0 2px;border-radius:3px;box-decoration-break:clone;-webkit-box-decoration-break:clone}#plugin-sapwiki .notes-readonly{white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid var(--border);background:#f8fafc;border-radius:10px;padding:10px 12px;min-height:72px;max-height:280px;overflow:auto;line-height:1.5}#plugin-sapwiki .notes-readonly-tall{min-height:140px}#plugin-sapwiki .confirm-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:#0f172a8c;z-index:10000}#plugin-sapwiki .confirm-dialog{width:min(420px,92vw);background:var(--card);color:var(--text);border-radius:16px;border:1px solid var(--border);box-shadow:0 24px 60px #02102859;padding:20px}#plugin-sapwiki .confirm-dialog h3{margin:0 0 8px;font-size:1.05rem}#plugin-sapwiki .confirm-dialog p{margin:0;color:var(--muted);line-height:1.5}#plugin-sapwiki .confirm-thumb{display:block;max-width:100%;max-height:220px;margin:12px auto 0;border-radius:10px;border:1px solid var(--border);background:#fff}#plugin-sapwiki .confirm-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}#plugin-sapwiki .confirm-actions .danger{background:#dc2626;border-color:#dc2626;color:#fff}#plugin-sapwiki .confirm-actions .danger:hover{background:#b91c1c;border-color:#b91c1c}#plugin-sapwiki .toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:12px 16px}#plugin-sapwiki .view-tabs{display:flex;gap:6px;flex-wrap:wrap}#plugin-sapwiki .view-tabs button{background:#eef2f7;color:var(--text);border:1px solid var(--border);padding:8px 12px;border-radius:10px;font-weight:600}#plugin-sapwiki .view-tabs button.active{background:var(--primary);color:#fff;border-color:var(--primary)}#plugin-sapwiki .view-tabs .count{opacity:.75;font-weight:500;margin-left:4px}#plugin-sapwiki .toolbar-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#plugin-sapwiki .sort-label{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--muted)}#plugin-sapwiki .sort-label select{padding:7px 9px;border-radius:8px;border:1px solid var(--border);background:#fff;font:inherit}#plugin-sapwiki .tag-filter{display:flex;flex-wrap:wrap;gap:6px;align-items:center;width:100%}#plugin-sapwiki .pill-tag{border:1px solid var(--border);background:#eef2ff;color:#31427a;cursor:pointer}#plugin-sapwiki .pill-tag.active{background:var(--primary);color:#fff;border-color:var(--primary)}#plugin-sapwiki .danger-text{color:#dc2626}#plugin-sapwiki .small-text{font-size:12px}#plugin-sapwiki .search-meta{display:block;font-size:12px;color:var(--muted);margin-top:6px}#plugin-sapwiki .task-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}#plugin-sapwiki .task-card{content-visibility:auto;contain-intrinsic-size:320px}#plugin-sapwiki .task-card.is-pinned{border-color:#f59e0b;box-shadow:0 10px 30px #f59e0b26}#plugin-sapwiki .field-head{display:flex;justify-content:space-between;align-items:center;gap:8px}#plugin-sapwiki .card-foot{display:flex;justify-content:flex-end;gap:10px;min-height:18px;font-size:12px;color:var(--muted)}#plugin-sapwiki .save-status.pending{color:#b45309}#plugin-sapwiki .save-status.saved{color:#15803d}#plugin-sapwiki .notice{color:#0f52ba}#plugin-sapwiki .form-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}#plugin-sapwiki .attach-preview .image-actions{position:absolute;right:6px;bottom:6px;display:flex;gap:4px;opacity:0;transition:opacity .15s ease}#plugin-sapwiki .attach-preview:hover .image-actions,#plugin-sapwiki .attach-preview:focus-within .image-actions{opacity:1}#plugin-sapwiki .attach-preview .image-actions button{width:24px;height:24px;border-radius:50%;border:none;background:#0f172abf;color:#fff;cursor:pointer;font-size:13px;line-height:1;padding:0}#plugin-sapwiki .attach-preview .image-actions button:hover{background:#0f52ba}#plugin-sapwiki .field.images{border:1px dashed transparent;border-radius:12px;padding:4px}#plugin-sapwiki .field.images:focus-within{border-color:#0f52ba40}#plugin-sapwiki .markdown-body{font-size:14px;line-height:1.6}#plugin-sapwiki .markdown-body h1,#plugin-sapwiki .markdown-body h2,#plugin-sapwiki .markdown-body h3,#plugin-sapwiki .markdown-body h4{margin:10px 0 6px}#plugin-sapwiki .markdown-body p{margin:6px 0}#plugin-sapwiki .markdown-body ul,#plugin-sapwiki .markdown-body ol{margin:6px 0 6px 20px;padding:0}#plugin-sapwiki .markdown-body li{margin:2px 0}#plugin-sapwiki .markdown-body code{background:#eef2f7;padding:1px 5px;border-radius:4px;font-size:.92em}#plugin-sapwiki .markdown-body pre{background:#0f172a;color:#e2e8f0;padding:10px 12px;border-radius:8px;overflow:auto}#plugin-sapwiki .markdown-body pre code{background:transparent;color:inherit;padding:0}#plugin-sapwiki .markdown-body blockquote{margin:6px 0;padding:4px 10px;border-left:3px solid var(--border);color:var(--muted)}#plugin-sapwiki .markdown-body .md-task{list-style:none;margin-left:-16px}#plugin-sapwiki .markdown-body .md-checklist{list-style:none;margin-left:2px}#plugin-sapwiki .markdown-body a{color:var(--primary)}#plugin-sapwiki .toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%);background:#0f172a;color:#fff;padding:10px 16px;border-radius:999px;box-shadow:0 12px 30px #02102859;z-index:10001;font-size:13px}#plugin-sapwiki .confirm-body{display:flex;flex-direction:column;gap:8px}#plugin-sapwiki .app[data-theme=dark]{--bg: #0b1220;--card: #111a2c;--border: #24324a;--text: #e5edff;--muted: #93a4c3;color-scheme:dark}#plugin-sapwiki .app[data-theme=dark] .search-input,#plugin-sapwiki .app[data-theme=dark] input,#plugin-sapwiki .app[data-theme=dark] textarea,#plugin-sapwiki .app[data-theme=dark] select{background:#0f1a2c;color:var(--text);border-color:var(--border)}#plugin-sapwiki .app[data-theme=dark] .notes-readonly{background:#0f1a2c}#plugin-sapwiki .app[data-theme=dark] .view-tabs button,#plugin-sapwiki .app[data-theme=dark] .pill{background:#152238;color:var(--text)}#plugin-sapwiki .app[data-theme=dark] .markdown-body code{background:#152238}", rr = "2.0.0", nr = {
  version: rr
};
let Ce = null, qe = null, we = null;
const ir = (a) => {
  const e = a.querySelector(`#${Qe}`);
  if (e) return e;
  const t = document.createElement("div");
  return t.id = Qe, a.appendChild(t), t;
}, sr = () => {
  we || (we = document.createElement("style"), we.id = `${Qe}-style`, we.textContent = ar, document.head.appendChild(we));
}, cr = {
  id: Yt,
  name: "SAPWiki",
  version: nr?.version,
  mount(a, e) {
    document.body.style.removeProperty("overflow"), document.documentElement.style.removeProperty("--pv-vh"), sr();
    const t = ir(a);
    qe = t, Ce && Ce.unmount(), Ce = Xt(t), Ce.render(
      /* @__PURE__ */ s.createElement(s.StrictMode, null, /* @__PURE__ */ s.createElement(tr, { context: e }))
    );
  },
  unmount(a) {
    Ce && (Ce.unmount(), Ce = null), qe && (qe.replaceChildren(), qe = null);
    const e = a.querySelector(`#${Qe}`);
    e && e.replaceChildren(), we && (we.remove(), we = null), document.body.style.removeProperty("overflow"), document.documentElement.style.removeProperty("--pv-vh");
  }
};
export {
  cr as default
};
//# sourceMappingURL=plugin.js.map
