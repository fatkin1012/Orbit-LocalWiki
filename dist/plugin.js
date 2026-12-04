import o, { useState as Z, useRef as q, useEffect as H, useMemo as Ue, useCallback as _e } from "react";
import { createRoot as _t } from "react-dom/client";
const Et = ({ onSubmit: r }) => {
  const [e, t] = Z(""), [a, n] = Z(""), [s, i] = Z(""), [l, u] = Z(""), [d, y] = Z([]), R = (h) => new Promise((_, T) => {
    const $ = new FileReader();
    $.onload = () => {
      typeof $.result == "string" ? _($.result) : T(new Error("invalid file result"));
    }, $.onerror = () => T(new Error("file read error")), $.readAsDataURL(h);
  }), j = async (h) => {
    try {
      const _ = h.clipboardData?.items;
      if (!_) return;
      const T = [];
      for (let D = 0; D < _.length; D++) {
        const I = _[D];
        if (I.kind === "file" && I.type.startsWith("image/")) {
          const A = I.getAsFile();
          A && T.push(A);
        }
      }
      if (!T.length) return;
      h.preventDefault();
      const $ = await Promise.all(T.map((D) => R(D)));
      y((D) => [...D, ...$]);
    } catch (_) {
      console.error("failed to paste image", _);
    }
  }, M = q(0), [B, G] = Z(!1), Q = (h) => {
    h.preventDefault(), M.current++, G(!0);
  }, J = (h) => {
    h.preventDefault(), M.current--, M.current <= 0 && (M.current = 0, G(!1));
  }, m = async (h) => {
    h.preventDefault(), G(!1), M.current = 0;
    const _ = Array.from(h.dataTransfer.files).filter((T) => T.type.startsWith("image/"));
    if (_.length)
      try {
        const T = await Promise.all(_.map(($) => R($)));
        y(($) => [...$, ...T]);
      } catch (T) {
        console.error("failed to drop images", T);
      }
  }, k = (h) => y((_) => _.filter((T, $) => $ !== h)), C = (h) => {
    h.preventDefault();
    const _ = e.trim();
    if (!_) return;
    const T = a.split(",").map(($) => $.trim()).filter(Boolean);
    r({
      title: _,
      tCodes: T,
      requirement: s,
      steps: l,
      images: d
    }), t(""), n(""), i(""), u(""), y([]);
  };
  return /* @__PURE__ */ o.createElement("form", { className: "task-form", onSubmit: C }, /* @__PURE__ */ o.createElement("div", { className: "field" }, /* @__PURE__ */ o.createElement("label", null, "Title"), /* @__PURE__ */ o.createElement("input", { value: e, onChange: (h) => t(h.target.value), placeholder: "Entry title" })), /* @__PURE__ */ o.createElement("div", { className: "field" }, /* @__PURE__ */ o.createElement("label", null, "T-Codes / Tag"), /* @__PURE__ */ o.createElement(
    "input",
    {
      value: a,
      onChange: (h) => n(h.target.value),
      placeholder: "SE16, MM03"
    }
  )), /* @__PURE__ */ o.createElement("div", { className: "field" }, /* @__PURE__ */ o.createElement("label", null, "Description"), /* @__PURE__ */ o.createElement("textarea", { value: s, onChange: (h) => i(h.target.value), placeholder: "What are we solving?" })), /* @__PURE__ */ o.createElement("div", { className: "field steps-field" }, /* @__PURE__ */ o.createElement("label", null, "Steps"), /* @__PURE__ */ o.createElement(
    "textarea",
    {
      className: "steps-input",
      value: l,
      onChange: (h) => u(h.target.value),
      placeholder: "Step-by-step or reminders"
    }
  )), /* @__PURE__ */ o.createElement(
    "div",
    {
      className: `field attach-field ${B ? "drag-over" : ""}`,
      onPaste: j,
      onDragOver: (h) => h.preventDefault(),
      onDragEnter: Q,
      onDragLeave: J,
      onDrop: m,
      tabIndex: 0
    },
    /* @__PURE__ */ o.createElement("label", null, "Attach screenshots (optional)"),
    d && d.length ? /* @__PURE__ */ o.createElement("div", { className: "attach-previews" }, d.map((h, _) => /* @__PURE__ */ o.createElement("div", { className: "attach-preview", key: _ }, /* @__PURE__ */ o.createElement("img", { src: h, alt: `attachment-${_}` }), /* @__PURE__ */ o.createElement(
      "button",
      {
        type: "button",
        className: "remove",
        "aria-label": "Remove image",
        onClick: (T) => {
          T.stopPropagation(), k(_);
        }
      },
      "−"
    )))) : /* @__PURE__ */ o.createElement("div", { className: "attach-hint" }, "Drop or paste images here")
  ), /* @__PURE__ */ o.createElement("div", { className: "actions" }, /* @__PURE__ */ o.createElement("button", { type: "submit" }, "Save entry")));
};
function Ct(r) {
  let e = r ? r.parentElement : null;
  for (; e; ) {
    if (e instanceof HTMLElement) {
      const a = window.getComputedStyle(e), n = /(auto|scroll|overlay)/.test(a.overflowY) && e.scrollHeight > e.clientHeight + 1, s = /(auto|scroll|overlay)/.test(a.overflowX) && e.scrollWidth > e.clientWidth + 1;
      if (n || s)
        return e;
    }
    const t = e.getRootNode();
    e = t instanceof ShadowRoot ? t.host : e.parentNode;
  }
  return null;
}
function ft({ className: r, children: e, labelledBy: t, onBackdrop: a }) {
  const n = q(null);
  return H(() => {
    const s = n.current;
    if (!s) return;
    const i = Ct(s);
    if (!i || i === document.documentElement || i === document.body)
      return;
    const l = () => {
      s.style.position = "absolute", s.style.top = `${i.scrollTop}px`, s.style.left = `${i.scrollLeft}px`, s.style.width = `${i.clientWidth}px`, s.style.height = `${i.clientHeight}px`, s.style.right = "auto", s.style.bottom = "auto", s.style.setProperty("--pv-vh", `${i.clientHeight * 0.01}px`);
    };
    return l(), i.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("resize", l), () => {
      i.removeEventListener("scroll", l), window.removeEventListener("resize", l), s.style.removeProperty("--pv-vh");
    };
  }, []), /* @__PURE__ */ o.createElement(
    "div",
    {
      ref: n,
      className: r,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": t,
      onMouseDown: (s) => {
        s.target === s.currentTarget && a?.();
      }
    },
    e
  );
}
const Nt = (r) => r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ge = (r, e) => {
  const t = e.trim();
  if (!t || !r) return r;
  const a = new RegExp(`(${Nt(t)})`, "gi");
  return r.split(a).map(
    (n, s) => n.toLowerCase() === t.toLowerCase() ? /* @__PURE__ */ o.createElement("mark", { className: "search-hit", key: `hit-${s}` }, n) : /* @__PURE__ */ o.createElement(o.Fragment, { key: `text-${s}` }, n)
  );
}, je = (r) => {
  if (!r) return [];
  const e = r.images;
  return Array.isArray(e) && e.length ? e : r.imageData ? [r.imageData] : [];
}, Ce = ({ tasks: r, query: e = "", onDelete: t, onUpdate: a, onOpenViewer: n }) => {
  const [s, i] = Z(null), [l, u] = Z(""), [d, y] = Z(null), R = q({}), j = !!e.trim();
  H(() => {
    if (!d) return;
    const m = (k) => {
      k.key === "Escape" && y(null);
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [d]);
  const M = (m) => new Promise((k, C) => {
    const h = new FileReader();
    h.onload = () => {
      typeof h.result == "string" ? k(h.result) : C(new Error("invalid file result"));
    }, h.onerror = () => C(new Error("file read error")), h.readAsDataURL(m);
  }), B = async (m, k) => {
    if (k.length)
      try {
        const C = k.filter((T) => T.type.startsWith("image/"));
        if (!C.length) return;
        const h = await Promise.all(C.map((T) => M(T))), _ = r.find((T) => T.id === m);
        a(m, { images: [...je(_), ...h] });
      } catch (C) {
        console.error("failed to add images", C);
      }
  }, G = (m, k) => {
    const C = r.find((_) => _.id === m);
    if (!C) return;
    const h = je(C).filter((_, T) => T !== k);
    h.length ? a(m, { images: h }) : a(m, { images: [], imageData: void 0 });
  }, Q = () => {
    d && (d.kind === "task" ? t(d.taskId) : G(d.taskId, d.index), y(null));
  }, J = (m, k, C, h) => {
    if (typeof n == "function") {
      n(m, k, C, h);
      return;
    }
    typeof Ce.openViewerCallback == "function" && Ce.openViewerCallback(m, k, C, h);
    try {
      const _ = new CustomEvent("sapwiki:openViewer", { detail: { taskId: m, images: k, index: C, title: h } });
      window.dispatchEvent(_);
    } catch {
    }
  };
  return r.length ? /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement("div", { className: "task-grid" }, r.map((m) => /* @__PURE__ */ o.createElement("article", { className: "card task-card", key: m.id }, /* @__PURE__ */ o.createElement("header", { className: "task-header" }, /* @__PURE__ */ o.createElement("div", null, /* @__PURE__ */ o.createElement("div", { className: "eyebrow" }, new Date(m.createdAt).toLocaleString()), /* @__PURE__ */ o.createElement("h3", null, j ? ge(m.title, e) : m.title), /* @__PURE__ */ o.createElement("div", { className: "tags" }, s === m.id ? /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement(
    "input",
    {
      className: "edit-tcodes-input",
      value: l,
      onChange: (k) => u(k.target.value),
      placeholder: "SE16, MM03"
    }
  ), /* @__PURE__ */ o.createElement("div", { className: "edit-actions" }, /* @__PURE__ */ o.createElement(
    "button",
    {
      type: "button",
      className: "ghost small",
      onClick: () => {
        const k = l.split(",").map((C) => C.trim()).filter(Boolean);
        a(m.id, { tCodes: k, tCode: "" }), i(null);
      }
    },
    "Save"
  ), /* @__PURE__ */ o.createElement("button", { type: "button", className: "ghost small", onClick: () => i(null) }, "Cancel"))) : /* @__PURE__ */ o.createElement(o.Fragment, null, m.tCode ? /* @__PURE__ */ o.createElement("span", { className: "pill" }, j ? ge(m.tCode, e) : m.tCode) : null, m.tCodes?.map((k) => /* @__PURE__ */ o.createElement("span", { key: `${m.id}-${k}`, className: "pill" }, j ? ge(k, e) : k)), /* @__PURE__ */ o.createElement(
    "button",
    {
      type: "button",
      className: "ghost small",
      onClick: () => {
        const k = [...Array.isArray(m.tCodes) ? m.tCodes : []];
        m.tCode && !k.includes(m.tCode) && k.unshift(m.tCode), u(k.join(", ")), i(m.id);
      }
    },
    "Edit"
  )))), /* @__PURE__ */ o.createElement(
    "button",
    {
      className: "ghost",
      onClick: () => y({ kind: "task", taskId: m.id, title: m.title })
    },
    "Delete"
  )), j ? /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement("div", { className: "field" }, /* @__PURE__ */ o.createElement("label", null, "Description"), /* @__PURE__ */ o.createElement("div", { className: "notes-readonly" }, m.requirement?.trim() ? ge(m.requirement, e) : /* @__PURE__ */ o.createElement("span", { className: "muted" }, "(empty)"))), /* @__PURE__ */ o.createElement("div", { className: "field notes-field" }, /* @__PURE__ */ o.createElement("label", null, "Steps / Notes"), /* @__PURE__ */ o.createElement("div", { className: "notes-readonly notes-readonly-tall" }, m.steps?.trim() ? ge(m.steps, e) : /* @__PURE__ */ o.createElement("span", { className: "muted" }, "(empty)")))) : /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement("div", { className: "field" }, /* @__PURE__ */ o.createElement("label", null, "Description"), /* @__PURE__ */ o.createElement(
    "textarea",
    {
      defaultValue: m.requirement,
      onBlur: (k) => a(m.id, { requirement: k.target.value }),
      rows: 3
    }
  )), /* @__PURE__ */ o.createElement("div", { className: "field notes-field" }, /* @__PURE__ */ o.createElement("label", null, "Steps / Notes"), /* @__PURE__ */ o.createElement(
    "textarea",
    {
      className: "notes-input",
      defaultValue: m.steps,
      onBlur: (k) => a(m.id, { steps: k.target.value })
    }
  ))), (() => {
    const k = je(m);
    return /* @__PURE__ */ o.createElement("div", { className: "field images" }, /* @__PURE__ */ o.createElement("div", { className: "images-head" }, /* @__PURE__ */ o.createElement("span", { className: "images-label" }, "Image(s)"), /* @__PURE__ */ o.createElement(
      "button",
      {
        type: "button",
        className: "ghost small",
        onClick: () => R.current[m.id]?.click()
      },
      "Add Image"
    )), /* @__PURE__ */ o.createElement(
      "input",
      {
        ref: (C) => {
          R.current[m.id] = C;
        },
        type: "file",
        accept: "image/*",
        multiple: !0,
        style: { display: "none" },
        onChange: (C) => {
          const h = C.target.files ? Array.from(C.target.files) : [];
          C.target.value = "", B(m.id, h);
        }
      }
    ), k.length ? /* @__PURE__ */ o.createElement("div", { className: "image-row" }, k.map((C, h) => /* @__PURE__ */ o.createElement(
      "div",
      {
        className: "attach-preview",
        key: `${m.id}-img-${h}`,
        onClick: () => J(m.id, k, h, m.title),
        role: "button",
        tabIndex: 0,
        onKeyDown: (_) => {
          (_.key === "Enter" || _.key === " ") && J(m.id, k, h, m.title);
        }
      },
      /* @__PURE__ */ o.createElement(
        "img",
        {
          src: C,
          alt: `${m.title} ${h + 1}`,
          className: "preview clickable"
        }
      ),
      /* @__PURE__ */ o.createElement(
        "button",
        {
          type: "button",
          className: "remove",
          "aria-label": "Delete image",
          onClick: (_) => {
            _.stopPropagation(), y({
              kind: "image",
              taskId: m.id,
              index: h,
              src: C,
              title: m.title
            });
          }
        },
        "−"
      )
    ))) : null);
  })()))), d && /* @__PURE__ */ o.createElement(
    ft,
    {
      className: "confirm-overlay",
      labelledBy: "sapwiki-confirm-title",
      onBackdrop: () => y(null)
    },
    /* @__PURE__ */ o.createElement("div", { className: "confirm-dialog" }, /* @__PURE__ */ o.createElement("h3", { id: "sapwiki-confirm-title" }, d.kind === "task" ? "Delete this entry?" : "Delete this image?"), d.kind === "task" ? /* @__PURE__ */ o.createElement("p", null, "「", d.title, "」及其圖片將會被永久刪除，無法復原。") : /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement("p", null, "「", d.title, "」的第 ", d.index + 1, " 張圖片將會被永久刪除，無法復原。"), /* @__PURE__ */ o.createElement("img", { className: "confirm-thumb", src: d.src, alt: "Image pending deletion" })), /* @__PURE__ */ o.createElement("div", { className: "confirm-actions" }, /* @__PURE__ */ o.createElement("button", { type: "button", className: "ghost", onClick: () => y(null) }, "取消"), /* @__PURE__ */ o.createElement("button", { type: "button", className: "danger", onClick: Q }, "刪除")))
  )) : /* @__PURE__ */ o.createElement("div", { className: "empty card" }, /* @__PURE__ */ o.createElement("h3", null, "No entries yet"), /* @__PURE__ */ o.createElement("p", { className: "muted" }, "Add a new entry or import from your legacy backup."));
};
function Tt({
  isOpen: r,
  images: e,
  initialIndex: t,
  title: a = "",
  onClose: n,
  onSaveAnnotated: s
}) {
  const [i, l] = Z(t), [u, d] = Z(!1), [y, R] = Z(!1), [j, M] = Z("#ff3344"), [B, G] = Z(4), [Q, J] = Z(0), [m, k] = Z(!1), C = q(null), h = q(null), _ = q(!1), T = q(!1), $ = q(null), D = q([]), I = () => {
    const f = [
      window.visualViewport?.height ?? 0,
      window.innerHeight,
      document.documentElement?.clientHeight ?? 0
    ].filter((x) => Number.isFinite(x) && x > 0);
    return f.length ? Math.min(...f) : window.innerHeight;
  }, A = () => {
    const f = I() * 0.01;
    document.documentElement.style.setProperty("--pv-vh", `${f}px`);
  }, O = Ue(() => e[i], [e, i]);
  H(() => {
    r && (l(t), d(!1), R(!1));
  }, [t, r]), H(() => {
    if (!r) return;
    const f = (x) => {
      x.key === "Escape" && n(), x.key === "ArrowRight" && l((P) => (P + 1) % e.length), x.key === "ArrowLeft" && l((P) => (P - 1 + e.length) % e.length);
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, [e.length, r, n]);
  const z = () => {
    const f = h.current;
    if (!f) return;
    const x = f.toDataURL("image/png");
    D.current[D.current.length - 1] !== x && (D.current = [...D.current, x], J(D.current.length - 1));
  }, W = () => {
    const f = C.current, x = h.current;
    if (!f || !x) return;
    x.width = f.clientWidth, x.height = f.clientHeight;
    const P = x.getContext("2d");
    P && (P.clearRect(0, 0, x.width, x.height), D.current = [x.toDataURL("image/png")], J(0));
  };
  H(() => {
    if (!r) return;
    A();
    const f = () => {
      A(), W();
    }, x = window.visualViewport;
    window.addEventListener("resize", f), x?.addEventListener("resize", f);
    const P = window.requestAnimationFrame(f), V = window.setTimeout(f, 120);
    return () => {
      window.removeEventListener("resize", f), x?.removeEventListener("resize", f), window.cancelAnimationFrame(P), window.clearTimeout(V);
    };
  }, [r, i]), H(() => {
    if (!r) return;
    const f = C.current;
    if (!f || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      W();
    });
    return x.observe(f), () => x.disconnect();
  }, [r, i]), H(() => {
    if (r)
      return A(), () => {
        document.documentElement.style.removeProperty("--pv-vh");
      };
  }, [r]);
  const we = (f, x) => {
    const P = h.current;
    if (!P) return;
    const V = P.getContext("2d");
    V && (V.globalCompositeOperation = y ? "destination-out" : "source-over", V.strokeStyle = y ? "rgba(0,0,0,1)" : j, V.lineWidth = B, V.lineCap = "round", V.lineJoin = "round", V.beginPath(), V.moveTo(f.x, f.y), V.lineTo(x.x, x.y), V.stroke());
  }, be = (f) => {
    const x = h.current;
    if (!x) return { x: 0, y: 0 };
    const P = x.getBoundingClientRect();
    return { x: f.clientX - P.left, y: f.clientY - P.top };
  }, xt = (f) => {
    if (!u) return;
    const x = be(f);
    _.current = !0, T.current = !0, $.current = x, we(x, x), f.currentTarget.setPointerCapture(f.pointerId);
  }, wt = (f) => {
    if (!u || !_.current || !$.current) return;
    const x = be(f);
    we($.current, x), T.current = !0, $.current = x;
  }, We = (f) => {
    _.current && T.current && z(), _.current = !1, T.current = !1, $.current = null, f.currentTarget.hasPointerCapture(f.pointerId) && f.currentTarget.releasePointerCapture(f.pointerId);
  }, bt = () => {
    const f = h.current;
    if (!f || D.current.length <= 1) return;
    D.current = D.current.slice(0, -1);
    const x = D.current[D.current.length - 1];
    if (!x) return;
    const P = f.getContext("2d");
    if (!P) return;
    const V = new Image();
    V.onload = () => {
      P.clearRect(0, 0, f.width, f.height), P.drawImage(V, 0, 0, f.width, f.height), J(D.current.length - 1);
    }, V.src = x;
  }, qe = () => {
    const f = h.current;
    if (!f) return;
    const x = f.getContext("2d");
    x && (x.clearRect(0, 0, f.width, f.height), z());
  }, kt = async () => {
    const f = e[i], x = h.current, P = C.current;
    if (!(!f || !x || !P)) {
      k(!0);
      try {
        const V = await new Promise((He, Je) => {
          const ce = new Image();
          ce.onload = () => {
            const K = document.createElement("canvas");
            K.width = ce.naturalWidth, K.height = ce.naturalHeight;
            const Oe = K.getContext("2d");
            if (!Oe) {
              Je(new Error("Could not create drawing context."));
              return;
            }
            Oe.drawImage(ce, 0, 0, K.width, K.height);
            const ke = new Image();
            ke.onload = () => {
              Oe.drawImage(ke, 0, 0, K.width, K.height), He(K.toDataURL("image/png"));
            }, ke.onerror = () => He(K.toDataURL("image/png")), ke.src = x.toDataURL("image/png");
          }, ce.onerror = () => Je(new Error("Failed to load source image.")), ce.src = f;
        });
        s(V, i), qe(), d(!1), R(!1);
      } finally {
        k(!1);
      }
    }
  };
  return !r || e.length === 0 || !O ? null : /* @__PURE__ */ o.createElement(ft, { className: "pv-overlay" }, /* @__PURE__ */ o.createElement("div", { className: "pv-dialog" }, /* @__PURE__ */ o.createElement("div", { className: "pv-header" }, /* @__PURE__ */ o.createElement("p", { className: "pv-title" }, a, " - Image ", i + 1, " / ", e.length), /* @__PURE__ */ o.createElement("div", { className: "pv-controls" }, /* @__PURE__ */ o.createElement("button", { type: "button", onClick: () => l((f) => (f - 1 + e.length) % e.length) }, "Prev"), /* @__PURE__ */ o.createElement("button", { type: "button", onClick: () => l((f) => (f + 1) % e.length) }, "Next"), /* @__PURE__ */ o.createElement("button", { type: "button", onClick: n, className: "ghost" }, "Close"))), /* @__PURE__ */ o.createElement("div", { className: "pv-toolbar" }, /* @__PURE__ */ o.createElement("button", { type: "button", onClick: () => d((f) => !f), className: u ? "active" : "" }, u ? "Drawing On" : "Draw"), /* @__PURE__ */ o.createElement("button", { type: "button", onClick: () => {
    R((f) => !f), u || d(!0);
  }, className: y ? "active" : "" }, y ? "Eraser On" : "Eraser"), /* @__PURE__ */ o.createElement("div", { className: "pv-brush-group" }, /* @__PURE__ */ o.createElement("label", null, "Color"), /* @__PURE__ */ o.createElement("input", { type: "color", value: j, onChange: (f) => M(f.target.value), "aria-label": "Brush color" }), /* @__PURE__ */ o.createElement("label", { htmlFor: "brush-size" }, "Brush"), /* @__PURE__ */ o.createElement("input", { id: "brush-size", type: "range", min: 2, max: 18, value: B, onChange: (f) => G(Number(f.target.value)) })), /* @__PURE__ */ o.createElement("button", { type: "button", onClick: bt, disabled: Q === 0 }, "Undo"), /* @__PURE__ */ o.createElement("button", { type: "button", onClick: qe }, "Clear"), /* @__PURE__ */ o.createElement("button", { type: "button", onClick: kt, disabled: m, className: "primary" }, m ? "Saving..." : "Save")), /* @__PURE__ */ o.createElement("div", { className: "pv-body" }, /* @__PURE__ */ o.createElement("div", { className: "pv-image-wrap" }, /* @__PURE__ */ o.createElement(
    "img",
    {
      ref: C,
      src: O,
      alt: `Viewer image ${i + 1}`,
      className: "pv-image",
      onLoad: W
    }
  ), /* @__PURE__ */ o.createElement("canvas", { ref: h, className: `pv-canvas ${u ? y ? "erase" : "draw" : "disabled"}`, onPointerDown: xt, onPointerMove: wt, onPointerUp: We, onPointerLeave: We })))));
}
var S;
(function(r) {
  r.assertEqual = (n) => {
  };
  function e(n) {
  }
  r.assertIs = e;
  function t(n) {
    throw new Error();
  }
  r.assertNever = t, r.arrayToEnum = (n) => {
    const s = {};
    for (const i of n)
      s[i] = i;
    return s;
  }, r.getValidEnumValues = (n) => {
    const s = r.objectKeys(n).filter((l) => typeof n[n[l]] != "number"), i = {};
    for (const l of s)
      i[l] = n[l];
    return r.objectValues(i);
  }, r.objectValues = (n) => r.objectKeys(n).map(function(s) {
    return n[s];
  }), r.objectKeys = typeof Object.keys == "function" ? (n) => Object.keys(n) : (n) => {
    const s = [];
    for (const i in n)
      Object.prototype.hasOwnProperty.call(n, i) && s.push(i);
    return s;
  }, r.find = (n, s) => {
    for (const i of n)
      if (s(i))
        return i;
  }, r.isInteger = typeof Number.isInteger == "function" ? (n) => Number.isInteger(n) : (n) => typeof n == "number" && Number.isFinite(n) && Math.floor(n) === n;
  function a(n, s = " | ") {
    return n.map((i) => typeof i == "string" ? `'${i}'` : i).join(s);
  }
  r.joinValues = a, r.jsonStringifyReplacer = (n, s) => typeof s == "bigint" ? s.toString() : s;
})(S || (S = {}));
var Ye;
(function(r) {
  r.mergeShapes = (e, t) => ({
    ...e,
    ...t
    // second overwrites first
  });
})(Ye || (Ye = {}));
const g = S.arrayToEnum([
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
]), te = (r) => {
  switch (typeof r) {
    case "undefined":
      return g.undefined;
    case "string":
      return g.string;
    case "number":
      return Number.isNaN(r) ? g.nan : g.number;
    case "boolean":
      return g.boolean;
    case "function":
      return g.function;
    case "bigint":
      return g.bigint;
    case "symbol":
      return g.symbol;
    case "object":
      return Array.isArray(r) ? g.array : r === null ? g.null : r.then && typeof r.then == "function" && r.catch && typeof r.catch == "function" ? g.promise : typeof Map < "u" && r instanceof Map ? g.map : typeof Set < "u" && r instanceof Set ? g.set : typeof Date < "u" && r instanceof Date ? g.date : g.object;
    default:
      return g.unknown;
  }
}, c = S.arrayToEnum([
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
class X extends Error {
  get errors() {
    return this.issues;
  }
  constructor(e) {
    super(), this.issues = [], this.addIssue = (a) => {
      this.issues = [...this.issues, a];
    }, this.addIssues = (a = []) => {
      this.issues = [...this.issues, ...a];
    };
    const t = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e;
  }
  format(e) {
    const t = e || function(s) {
      return s.message;
    }, a = { _errors: [] }, n = (s) => {
      for (const i of s.issues)
        if (i.code === "invalid_union")
          i.unionErrors.map(n);
        else if (i.code === "invalid_return_type")
          n(i.returnTypeError);
        else if (i.code === "invalid_arguments")
          n(i.argumentsError);
        else if (i.path.length === 0)
          a._errors.push(t(i));
        else {
          let l = a, u = 0;
          for (; u < i.path.length; ) {
            const d = i.path[u];
            u === i.path.length - 1 ? (l[d] = l[d] || { _errors: [] }, l[d]._errors.push(t(i))) : l[d] = l[d] || { _errors: [] }, l = l[d], u++;
          }
        }
    };
    return n(this), a;
  }
  static assert(e) {
    if (!(e instanceof X))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, S.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(e = (t) => t.message) {
    const t = {}, a = [];
    for (const n of this.issues)
      if (n.path.length > 0) {
        const s = n.path[0];
        t[s] = t[s] || [], t[s].push(e(n));
      } else
        a.push(e(n));
    return { formErrors: a, fieldErrors: t };
  }
  get formErrors() {
    return this.flatten();
  }
}
X.create = (r) => new X(r);
const $e = (r, e) => {
  let t;
  switch (r.code) {
    case c.invalid_type:
      r.received === g.undefined ? t = "Required" : t = `Expected ${r.expected}, received ${r.received}`;
      break;
    case c.invalid_literal:
      t = `Invalid literal value, expected ${JSON.stringify(r.expected, S.jsonStringifyReplacer)}`;
      break;
    case c.unrecognized_keys:
      t = `Unrecognized key(s) in object: ${S.joinValues(r.keys, ", ")}`;
      break;
    case c.invalid_union:
      t = "Invalid input";
      break;
    case c.invalid_union_discriminator:
      t = `Invalid discriminator value. Expected ${S.joinValues(r.options)}`;
      break;
    case c.invalid_enum_value:
      t = `Invalid enum value. Expected ${S.joinValues(r.options)}, received '${r.received}'`;
      break;
    case c.invalid_arguments:
      t = "Invalid function arguments";
      break;
    case c.invalid_return_type:
      t = "Invalid function return type";
      break;
    case c.invalid_date:
      t = "Invalid date";
      break;
    case c.invalid_string:
      typeof r.validation == "object" ? "includes" in r.validation ? (t = `Invalid input: must include "${r.validation.includes}"`, typeof r.validation.position == "number" && (t = `${t} at one or more positions greater than or equal to ${r.validation.position}`)) : "startsWith" in r.validation ? t = `Invalid input: must start with "${r.validation.startsWith}"` : "endsWith" in r.validation ? t = `Invalid input: must end with "${r.validation.endsWith}"` : S.assertNever(r.validation) : r.validation !== "regex" ? t = `Invalid ${r.validation}` : t = "Invalid";
      break;
    case c.too_small:
      r.type === "array" ? t = `Array must contain ${r.exact ? "exactly" : r.inclusive ? "at least" : "more than"} ${r.minimum} element(s)` : r.type === "string" ? t = `String must contain ${r.exact ? "exactly" : r.inclusive ? "at least" : "over"} ${r.minimum} character(s)` : r.type === "number" ? t = `Number must be ${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}${r.minimum}` : r.type === "bigint" ? t = `Number must be ${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}${r.minimum}` : r.type === "date" ? t = `Date must be ${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(r.minimum))}` : t = "Invalid input";
      break;
    case c.too_big:
      r.type === "array" ? t = `Array must contain ${r.exact ? "exactly" : r.inclusive ? "at most" : "less than"} ${r.maximum} element(s)` : r.type === "string" ? t = `String must contain ${r.exact ? "exactly" : r.inclusive ? "at most" : "under"} ${r.maximum} character(s)` : r.type === "number" ? t = `Number must be ${r.exact ? "exactly" : r.inclusive ? "less than or equal to" : "less than"} ${r.maximum}` : r.type === "bigint" ? t = `BigInt must be ${r.exact ? "exactly" : r.inclusive ? "less than or equal to" : "less than"} ${r.maximum}` : r.type === "date" ? t = `Date must be ${r.exact ? "exactly" : r.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(r.maximum))}` : t = "Invalid input";
      break;
    case c.custom:
      t = "Invalid input";
      break;
    case c.invalid_intersection_types:
      t = "Intersection results could not be merged";
      break;
    case c.not_multiple_of:
      t = `Number must be a multiple of ${r.multipleOf}`;
      break;
    case c.not_finite:
      t = "Number must be finite";
      break;
    default:
      t = e.defaultError, S.assertNever(r);
  }
  return { message: t };
};
let St = $e;
function At() {
  return St;
}
const Rt = (r) => {
  const { data: e, path: t, errorMaps: a, issueData: n } = r, s = [...t, ...n.path || []], i = {
    ...n,
    path: s
  };
  if (n.message !== void 0)
    return {
      ...n,
      path: s,
      message: n.message
    };
  let l = "";
  const u = a.filter((d) => !!d).slice().reverse();
  for (const d of u)
    l = d(i, { data: e, defaultError: l }).message;
  return {
    ...n,
    path: s,
    message: l
  };
};
function p(r, e) {
  const t = At(), a = Rt({
    issueData: e,
    data: r.data,
    path: r.path,
    errorMaps: [
      r.common.contextualErrorMap,
      // contextual error map is first priority
      r.schemaErrorMap,
      // then schema-bound map if available
      t,
      // then global override map
      t === $e ? void 0 : $e
      // then global default map
    ].filter((n) => !!n)
  });
  r.common.issues.push(a);
}
class U {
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
    const a = [];
    for (const n of t) {
      if (n.status === "aborted")
        return w;
      n.status === "dirty" && e.dirty(), a.push(n.value);
    }
    return { status: e.value, value: a };
  }
  static async mergeObjectAsync(e, t) {
    const a = [];
    for (const n of t) {
      const s = await n.key, i = await n.value;
      a.push({
        key: s,
        value: i
      });
    }
    return U.mergeObjectSync(e, a);
  }
  static mergeObjectSync(e, t) {
    const a = {};
    for (const n of t) {
      const { key: s, value: i } = n;
      if (s.status === "aborted" || i.status === "aborted")
        return w;
      s.status === "dirty" && e.dirty(), i.status === "dirty" && e.dirty(), s.value !== "__proto__" && (typeof i.value < "u" || n.alwaysSet) && (a[s.value] = i.value);
    }
    return { status: e.value, value: a };
  }
}
const w = Object.freeze({
  status: "aborted"
}), ve = (r) => ({ status: "dirty", value: r }), F = (r) => ({ status: "valid", value: r }), Ge = (r) => r.status === "aborted", Ke = (r) => r.status === "dirty", ue = (r) => r.status === "valid", Ne = (r) => typeof Promise < "u" && r instanceof Promise;
var v;
(function(r) {
  r.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, r.toString = (e) => typeof e == "string" ? e : e?.message;
})(v || (v = {}));
class se {
  constructor(e, t, a, n) {
    this._cachedPath = [], this.parent = e, this.data = t, this._path = a, this._key = n;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Xe = (r, e) => {
  if (ue(e))
    return { success: !0, data: e.value };
  if (!r.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const t = new X(r.common.issues);
      return this._error = t, this._error;
    }
  };
};
function E(r) {
  if (!r)
    return {};
  const { errorMap: e, invalid_type_error: t, required_error: a, description: n } = r;
  if (e && (t || a))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: n } : { errorMap: (i, l) => {
    const { message: u } = r;
    return i.code === "invalid_enum_value" ? { message: u ?? l.defaultError } : typeof l.data > "u" ? { message: u ?? a ?? l.defaultError } : i.code !== "invalid_type" ? { message: l.defaultError } : { message: u ?? t ?? l.defaultError };
  }, description: n };
}
class N {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return te(e.data);
  }
  _getOrReturnCtx(e, t) {
    return t || {
      common: e.parent.common,
      data: e.data,
      parsedType: te(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new U(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: te(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const t = this._parse(e);
    if (Ne(t))
      throw new Error("Synchronous parse encountered promise.");
    return t;
  }
  _parseAsync(e) {
    const t = this._parse(e);
    return Promise.resolve(t);
  }
  parse(e, t) {
    const a = this.safeParse(e, t);
    if (a.success)
      return a.data;
    throw a.error;
  }
  safeParse(e, t) {
    const a = {
      common: {
        issues: [],
        async: t?.async ?? !1,
        contextualErrorMap: t?.errorMap
      },
      path: t?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: te(e)
    }, n = this._parseSync({ data: e, path: a.path, parent: a });
    return Xe(a, n);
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
      parsedType: te(e)
    };
    if (!this["~standard"].async)
      try {
        const a = this._parseSync({ data: e, path: [], parent: t });
        return ue(a) ? {
          value: a.value
        } : {
          issues: t.common.issues
        };
      } catch (a) {
        a?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), t.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: e, path: [], parent: t }).then((a) => ue(a) ? {
      value: a.value
    } : {
      issues: t.common.issues
    });
  }
  async parseAsync(e, t) {
    const a = await this.safeParseAsync(e, t);
    if (a.success)
      return a.data;
    throw a.error;
  }
  async safeParseAsync(e, t) {
    const a = {
      common: {
        issues: [],
        contextualErrorMap: t?.errorMap,
        async: !0
      },
      path: t?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: te(e)
    }, n = this._parse({ data: e, path: a.path, parent: a }), s = await (Ne(n) ? n : Promise.resolve(n));
    return Xe(a, s);
  }
  refine(e, t) {
    const a = (n) => typeof t == "string" || typeof t > "u" ? { message: t } : typeof t == "function" ? t(n) : t;
    return this._refinement((n, s) => {
      const i = e(n), l = () => s.addIssue({
        code: c.custom,
        ...a(n)
      });
      return typeof Promise < "u" && i instanceof Promise ? i.then((u) => u ? !0 : (l(), !1)) : i ? !0 : (l(), !1);
    });
  }
  refinement(e, t) {
    return this._refinement((a, n) => e(a) ? !0 : (n.addIssue(typeof t == "function" ? t(a, n) : t), !1));
  }
  _refinement(e) {
    return new me({
      schema: this,
      typeName: b.ZodEffects,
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
    return ne.create(this, this._def);
  }
  nullable() {
    return he.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Y.create(this);
  }
  promise() {
    return Re.create(this, this._def);
  }
  or(e) {
    return Se.create([this, e], this._def);
  }
  and(e) {
    return Ae.create(this, e, this._def);
  }
  transform(e) {
    return new me({
      ...E(this._def),
      schema: this,
      typeName: b.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const t = typeof e == "function" ? e : () => e;
    return new Pe({
      ...E(this._def),
      innerType: this,
      defaultValue: t,
      typeName: b.ZodDefault
    });
  }
  brand() {
    return new Qt({
      typeName: b.ZodBranded,
      type: this,
      ...E(this._def)
    });
  }
  catch(e) {
    const t = typeof e == "function" ? e : () => e;
    return new Le({
      ...E(this._def),
      innerType: this,
      catchValue: t,
      typeName: b.ZodCatch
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
    return Be.create(this, e);
  }
  readonly() {
    return ze.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const It = /^c[^\s-]{8,}$/i, Ot = /^[0-9a-z]+$/, jt = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Zt = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, $t = /^[a-z0-9_-]{21}$/i, Dt = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, Pt = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, Lt = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, zt = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Ze;
const Vt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Mt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Ut = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Bt = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ft = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Wt = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, mt = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", qt = new RegExp(`^${mt}$`);
function ht(r) {
  let e = "[0-5]\\d";
  r.precision ? e = `${e}\\.\\d{${r.precision}}` : r.precision == null && (e = `${e}(\\.\\d+)?`);
  const t = r.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`;
}
function Ht(r) {
  return new RegExp(`^${ht(r)}$`);
}
function Jt(r) {
  let e = `${mt}T${ht(r)}`;
  const t = [];
  return t.push(r.local ? "Z?" : "Z"), r.offset && t.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${t.join("|")})`, new RegExp(`^${e}$`);
}
function Yt(r, e) {
  return !!((e === "v4" || !e) && Vt.test(r) || (e === "v6" || !e) && Ut.test(r));
}
function Gt(r, e) {
  if (!Dt.test(r))
    return !1;
  try {
    const [t] = r.split(".");
    if (!t)
      return !1;
    const a = t.replace(/-/g, "+").replace(/_/g, "/").padEnd(t.length + (4 - t.length % 4) % 4, "="), n = JSON.parse(atob(a));
    return !(typeof n != "object" || n === null || "typ" in n && n?.typ !== "JWT" || !n.alg || e && n.alg !== e);
  } catch {
    return !1;
  }
}
function Kt(r, e) {
  return !!((e === "v4" || !e) && Mt.test(r) || (e === "v6" || !e) && Bt.test(r));
}
class ae extends N {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== g.string) {
      const s = this._getOrReturnCtx(e);
      return p(s, {
        code: c.invalid_type,
        expected: g.string,
        received: s.parsedType
      }), w;
    }
    const a = new U();
    let n;
    for (const s of this._def.checks)
      if (s.kind === "min")
        e.data.length < s.value && (n = this._getOrReturnCtx(e, n), p(n, {
          code: c.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), a.dirty());
      else if (s.kind === "max")
        e.data.length > s.value && (n = this._getOrReturnCtx(e, n), p(n, {
          code: c.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), a.dirty());
      else if (s.kind === "length") {
        const i = e.data.length > s.value, l = e.data.length < s.value;
        (i || l) && (n = this._getOrReturnCtx(e, n), i ? p(n, {
          code: c.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }) : l && p(n, {
          code: c.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }), a.dirty());
      } else if (s.kind === "email")
        Lt.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
          validation: "email",
          code: c.invalid_string,
          message: s.message
        }), a.dirty());
      else if (s.kind === "emoji")
        Ze || (Ze = new RegExp(zt, "u")), Ze.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
          validation: "emoji",
          code: c.invalid_string,
          message: s.message
        }), a.dirty());
      else if (s.kind === "uuid")
        Zt.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
          validation: "uuid",
          code: c.invalid_string,
          message: s.message
        }), a.dirty());
      else if (s.kind === "nanoid")
        $t.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
          validation: "nanoid",
          code: c.invalid_string,
          message: s.message
        }), a.dirty());
      else if (s.kind === "cuid")
        It.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
          validation: "cuid",
          code: c.invalid_string,
          message: s.message
        }), a.dirty());
      else if (s.kind === "cuid2")
        Ot.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
          validation: "cuid2",
          code: c.invalid_string,
          message: s.message
        }), a.dirty());
      else if (s.kind === "ulid")
        jt.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
          validation: "ulid",
          code: c.invalid_string,
          message: s.message
        }), a.dirty());
      else if (s.kind === "url")
        try {
          new URL(e.data);
        } catch {
          n = this._getOrReturnCtx(e, n), p(n, {
            validation: "url",
            code: c.invalid_string,
            message: s.message
          }), a.dirty();
        }
      else s.kind === "regex" ? (s.regex.lastIndex = 0, s.regex.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
        validation: "regex",
        code: c.invalid_string,
        message: s.message
      }), a.dirty())) : s.kind === "trim" ? e.data = e.data.trim() : s.kind === "includes" ? e.data.includes(s.value, s.position) || (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.invalid_string,
        validation: { includes: s.value, position: s.position },
        message: s.message
      }), a.dirty()) : s.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : s.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : s.kind === "startsWith" ? e.data.startsWith(s.value) || (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.invalid_string,
        validation: { startsWith: s.value },
        message: s.message
      }), a.dirty()) : s.kind === "endsWith" ? e.data.endsWith(s.value) || (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.invalid_string,
        validation: { endsWith: s.value },
        message: s.message
      }), a.dirty()) : s.kind === "datetime" ? Jt(s).test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.invalid_string,
        validation: "datetime",
        message: s.message
      }), a.dirty()) : s.kind === "date" ? qt.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.invalid_string,
        validation: "date",
        message: s.message
      }), a.dirty()) : s.kind === "time" ? Ht(s).test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.invalid_string,
        validation: "time",
        message: s.message
      }), a.dirty()) : s.kind === "duration" ? Pt.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
        validation: "duration",
        code: c.invalid_string,
        message: s.message
      }), a.dirty()) : s.kind === "ip" ? Yt(e.data, s.version) || (n = this._getOrReturnCtx(e, n), p(n, {
        validation: "ip",
        code: c.invalid_string,
        message: s.message
      }), a.dirty()) : s.kind === "jwt" ? Gt(e.data, s.alg) || (n = this._getOrReturnCtx(e, n), p(n, {
        validation: "jwt",
        code: c.invalid_string,
        message: s.message
      }), a.dirty()) : s.kind === "cidr" ? Kt(e.data, s.version) || (n = this._getOrReturnCtx(e, n), p(n, {
        validation: "cidr",
        code: c.invalid_string,
        message: s.message
      }), a.dirty()) : s.kind === "base64" ? Ft.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
        validation: "base64",
        code: c.invalid_string,
        message: s.message
      }), a.dirty()) : s.kind === "base64url" ? Wt.test(e.data) || (n = this._getOrReturnCtx(e, n), p(n, {
        validation: "base64url",
        code: c.invalid_string,
        message: s.message
      }), a.dirty()) : S.assertNever(s);
    return { status: a.value, value: e.data };
  }
  _regex(e, t, a) {
    return this.refinement((n) => e.test(n), {
      validation: t,
      code: c.invalid_string,
      ...v.errToObj(a)
    });
  }
  _addCheck(e) {
    return new ae({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...v.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...v.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...v.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...v.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...v.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...v.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...v.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...v.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...v.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...v.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...v.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...v.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...v.errToObj(e) });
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
      ...v.errToObj(e?.message)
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
      ...v.errToObj(e?.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...v.errToObj(e) });
  }
  regex(e, t) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...v.errToObj(t)
    });
  }
  includes(e, t) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: t?.position,
      ...v.errToObj(t?.message)
    });
  }
  startsWith(e, t) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...v.errToObj(t)
    });
  }
  endsWith(e, t) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...v.errToObj(t)
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...v.errToObj(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...v.errToObj(t)
    });
  }
  length(e, t) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...v.errToObj(t)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, v.errToObj(e));
  }
  trim() {
    return new ae({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new ae({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new ae({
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
ae.create = (r) => new ae({
  checks: [],
  typeName: b.ZodString,
  coerce: r?.coerce ?? !1,
  ...E(r)
});
function Xt(r, e) {
  const t = (r.toString().split(".")[1] || "").length, a = (e.toString().split(".")[1] || "").length, n = t > a ? t : a, s = Number.parseInt(r.toFixed(n).replace(".", "")), i = Number.parseInt(e.toFixed(n).replace(".", ""));
  return s % i / 10 ** n;
}
class pe extends N {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== g.number) {
      const s = this._getOrReturnCtx(e);
      return p(s, {
        code: c.invalid_type,
        expected: g.number,
        received: s.parsedType
      }), w;
    }
    let a;
    const n = new U();
    for (const s of this._def.checks)
      s.kind === "int" ? S.isInteger(e.data) || (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.invalid_type,
        expected: "integer",
        received: "float",
        message: s.message
      }), n.dirty()) : s.kind === "min" ? (s.inclusive ? e.data < s.value : e.data <= s.value) && (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.too_small,
        minimum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), n.dirty()) : s.kind === "max" ? (s.inclusive ? e.data > s.value : e.data >= s.value) && (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.too_big,
        maximum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), n.dirty()) : s.kind === "multipleOf" ? Xt(e.data, s.value) !== 0 && (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), n.dirty()) : s.kind === "finite" ? Number.isFinite(e.data) || (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.not_finite,
        message: s.message
      }), n.dirty()) : S.assertNever(s);
    return { status: n.value, value: e.data };
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, v.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, v.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, v.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, v.toString(t));
  }
  setLimit(e, t, a, n) {
    return new pe({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: a,
          message: v.toString(n)
        }
      ]
    });
  }
  _addCheck(e) {
    return new pe({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: v.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: v.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: v.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: v.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: v.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: v.toString(t)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: v.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: v.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: v.toString(e)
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
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && S.isInteger(e.value));
  }
  get isFinite() {
    let e = null, t = null;
    for (const a of this._def.checks) {
      if (a.kind === "finite" || a.kind === "int" || a.kind === "multipleOf")
        return !0;
      a.kind === "min" ? (t === null || a.value > t) && (t = a.value) : a.kind === "max" && (e === null || a.value < e) && (e = a.value);
    }
    return Number.isFinite(t) && Number.isFinite(e);
  }
}
pe.create = (r) => new pe({
  checks: [],
  typeName: b.ZodNumber,
  coerce: r?.coerce || !1,
  ...E(r)
});
class ye extends N {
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
    let a;
    const n = new U();
    for (const s of this._def.checks)
      s.kind === "min" ? (s.inclusive ? e.data < s.value : e.data <= s.value) && (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.too_small,
        type: "bigint",
        minimum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), n.dirty()) : s.kind === "max" ? (s.inclusive ? e.data > s.value : e.data >= s.value) && (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.too_big,
        type: "bigint",
        maximum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), n.dirty()) : s.kind === "multipleOf" ? e.data % s.value !== BigInt(0) && (a = this._getOrReturnCtx(e, a), p(a, {
        code: c.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), n.dirty()) : S.assertNever(s);
    return { status: n.value, value: e.data };
  }
  _getInvalidInput(e) {
    const t = this._getOrReturnCtx(e);
    return p(t, {
      code: c.invalid_type,
      expected: g.bigint,
      received: t.parsedType
    }), w;
  }
  gte(e, t) {
    return this.setLimit("min", e, !0, v.toString(t));
  }
  gt(e, t) {
    return this.setLimit("min", e, !1, v.toString(t));
  }
  lte(e, t) {
    return this.setLimit("max", e, !0, v.toString(t));
  }
  lt(e, t) {
    return this.setLimit("max", e, !1, v.toString(t));
  }
  setLimit(e, t, a, n) {
    return new ye({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: t,
          inclusive: a,
          message: v.toString(n)
        }
      ]
    });
  }
  _addCheck(e) {
    return new ye({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: v.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: v.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: v.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: v.toString(e)
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: v.toString(t)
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
ye.create = (r) => new ye({
  checks: [],
  typeName: b.ZodBigInt,
  coerce: r?.coerce ?? !1,
  ...E(r)
});
class Qe extends N {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== g.boolean) {
      const a = this._getOrReturnCtx(e);
      return p(a, {
        code: c.invalid_type,
        expected: g.boolean,
        received: a.parsedType
      }), w;
    }
    return F(e.data);
  }
}
Qe.create = (r) => new Qe({
  typeName: b.ZodBoolean,
  coerce: r?.coerce || !1,
  ...E(r)
});
class Te extends N {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== g.date) {
      const s = this._getOrReturnCtx(e);
      return p(s, {
        code: c.invalid_type,
        expected: g.date,
        received: s.parsedType
      }), w;
    }
    if (Number.isNaN(e.data.getTime())) {
      const s = this._getOrReturnCtx(e);
      return p(s, {
        code: c.invalid_date
      }), w;
    }
    const a = new U();
    let n;
    for (const s of this._def.checks)
      s.kind === "min" ? e.data.getTime() < s.value && (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.too_small,
        message: s.message,
        inclusive: !0,
        exact: !1,
        minimum: s.value,
        type: "date"
      }), a.dirty()) : s.kind === "max" ? e.data.getTime() > s.value && (n = this._getOrReturnCtx(e, n), p(n, {
        code: c.too_big,
        message: s.message,
        inclusive: !0,
        exact: !1,
        maximum: s.value,
        type: "date"
      }), a.dirty()) : S.assertNever(s);
    return {
      status: a.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new Te({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, t) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: v.toString(t)
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: v.toString(t)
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
Te.create = (r) => new Te({
  checks: [],
  coerce: r?.coerce || !1,
  typeName: b.ZodDate,
  ...E(r)
});
class et extends N {
  _parse(e) {
    if (this._getType(e) !== g.symbol) {
      const a = this._getOrReturnCtx(e);
      return p(a, {
        code: c.invalid_type,
        expected: g.symbol,
        received: a.parsedType
      }), w;
    }
    return F(e.data);
  }
}
et.create = (r) => new et({
  typeName: b.ZodSymbol,
  ...E(r)
});
class tt extends N {
  _parse(e) {
    if (this._getType(e) !== g.undefined) {
      const a = this._getOrReturnCtx(e);
      return p(a, {
        code: c.invalid_type,
        expected: g.undefined,
        received: a.parsedType
      }), w;
    }
    return F(e.data);
  }
}
tt.create = (r) => new tt({
  typeName: b.ZodUndefined,
  ...E(r)
});
class rt extends N {
  _parse(e) {
    if (this._getType(e) !== g.null) {
      const a = this._getOrReturnCtx(e);
      return p(a, {
        code: c.invalid_type,
        expected: g.null,
        received: a.parsedType
      }), w;
    }
    return F(e.data);
  }
}
rt.create = (r) => new rt({
  typeName: b.ZodNull,
  ...E(r)
});
class at extends N {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return F(e.data);
  }
}
at.create = (r) => new at({
  typeName: b.ZodAny,
  ...E(r)
});
class nt extends N {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return F(e.data);
  }
}
nt.create = (r) => new nt({
  typeName: b.ZodUnknown,
  ...E(r)
});
class ie extends N {
  _parse(e) {
    const t = this._getOrReturnCtx(e);
    return p(t, {
      code: c.invalid_type,
      expected: g.never,
      received: t.parsedType
    }), w;
  }
}
ie.create = (r) => new ie({
  typeName: b.ZodNever,
  ...E(r)
});
class st extends N {
  _parse(e) {
    if (this._getType(e) !== g.undefined) {
      const a = this._getOrReturnCtx(e);
      return p(a, {
        code: c.invalid_type,
        expected: g.void,
        received: a.parsedType
      }), w;
    }
    return F(e.data);
  }
}
st.create = (r) => new st({
  typeName: b.ZodVoid,
  ...E(r)
});
class Y extends N {
  _parse(e) {
    const { ctx: t, status: a } = this._processInputParams(e), n = this._def;
    if (t.parsedType !== g.array)
      return p(t, {
        code: c.invalid_type,
        expected: g.array,
        received: t.parsedType
      }), w;
    if (n.exactLength !== null) {
      const i = t.data.length > n.exactLength.value, l = t.data.length < n.exactLength.value;
      (i || l) && (p(t, {
        code: i ? c.too_big : c.too_small,
        minimum: l ? n.exactLength.value : void 0,
        maximum: i ? n.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: n.exactLength.message
      }), a.dirty());
    }
    if (n.minLength !== null && t.data.length < n.minLength.value && (p(t, {
      code: c.too_small,
      minimum: n.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: n.minLength.message
    }), a.dirty()), n.maxLength !== null && t.data.length > n.maxLength.value && (p(t, {
      code: c.too_big,
      maximum: n.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: n.maxLength.message
    }), a.dirty()), t.common.async)
      return Promise.all([...t.data].map((i, l) => n.type._parseAsync(new se(t, i, t.path, l)))).then((i) => U.mergeArray(a, i));
    const s = [...t.data].map((i, l) => n.type._parseSync(new se(t, i, t.path, l)));
    return U.mergeArray(a, s);
  }
  get element() {
    return this._def.type;
  }
  min(e, t) {
    return new Y({
      ...this._def,
      minLength: { value: e, message: v.toString(t) }
    });
  }
  max(e, t) {
    return new Y({
      ...this._def,
      maxLength: { value: e, message: v.toString(t) }
    });
  }
  length(e, t) {
    return new Y({
      ...this._def,
      exactLength: { value: e, message: v.toString(t) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
Y.create = (r, e) => new Y({
  type: r,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: b.ZodArray,
  ...E(e)
});
function de(r) {
  if (r instanceof L) {
    const e = {};
    for (const t in r.shape) {
      const a = r.shape[t];
      e[t] = ne.create(de(a));
    }
    return new L({
      ...r._def,
      shape: () => e
    });
  } else return r instanceof Y ? new Y({
    ...r._def,
    type: de(r.element)
  }) : r instanceof ne ? ne.create(de(r.unwrap())) : r instanceof he ? he.create(de(r.unwrap())) : r instanceof le ? le.create(r.items.map((e) => de(e))) : r;
}
class L extends N {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), t = S.objectKeys(e);
    return this._cached = { shape: e, keys: t }, this._cached;
  }
  _parse(e) {
    if (this._getType(e) !== g.object) {
      const d = this._getOrReturnCtx(e);
      return p(d, {
        code: c.invalid_type,
        expected: g.object,
        received: d.parsedType
      }), w;
    }
    const { status: a, ctx: n } = this._processInputParams(e), { shape: s, keys: i } = this._getCached(), l = [];
    if (!(this._def.catchall instanceof ie && this._def.unknownKeys === "strip"))
      for (const d in n.data)
        i.includes(d) || l.push(d);
    const u = [];
    for (const d of i) {
      const y = s[d], R = n.data[d];
      u.push({
        key: { status: "valid", value: d },
        value: y._parse(new se(n, R, n.path, d)),
        alwaysSet: d in n.data
      });
    }
    if (this._def.catchall instanceof ie) {
      const d = this._def.unknownKeys;
      if (d === "passthrough")
        for (const y of l)
          u.push({
            key: { status: "valid", value: y },
            value: { status: "valid", value: n.data[y] }
          });
      else if (d === "strict")
        l.length > 0 && (p(n, {
          code: c.unrecognized_keys,
          keys: l
        }), a.dirty());
      else if (d !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const d = this._def.catchall;
      for (const y of l) {
        const R = n.data[y];
        u.push({
          key: { status: "valid", value: y },
          value: d._parse(
            new se(n, R, n.path, y)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: y in n.data
        });
      }
    }
    return n.common.async ? Promise.resolve().then(async () => {
      const d = [];
      for (const y of u) {
        const R = await y.key, j = await y.value;
        d.push({
          key: R,
          value: j,
          alwaysSet: y.alwaysSet
        });
      }
      return d;
    }).then((d) => U.mergeObjectSync(a, d)) : U.mergeObjectSync(a, u);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return v.errToObj, new L({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (t, a) => {
          const n = this._def.errorMap?.(t, a).message ?? a.defaultError;
          return t.code === "unrecognized_keys" ? {
            message: v.errToObj(e).message ?? n
          } : {
            message: n
          };
        }
      } : {}
    });
  }
  strip() {
    return new L({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new L({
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
    return new L({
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
    return new L({
      unknownKeys: e._def.unknownKeys,
      catchall: e._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...e._def.shape()
      }),
      typeName: b.ZodObject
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
    return new L({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const t = {};
    for (const a of S.objectKeys(e))
      e[a] && this.shape[a] && (t[a] = this.shape[a]);
    return new L({
      ...this._def,
      shape: () => t
    });
  }
  omit(e) {
    const t = {};
    for (const a of S.objectKeys(this.shape))
      e[a] || (t[a] = this.shape[a]);
    return new L({
      ...this._def,
      shape: () => t
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return de(this);
  }
  partial(e) {
    const t = {};
    for (const a of S.objectKeys(this.shape)) {
      const n = this.shape[a];
      e && !e[a] ? t[a] = n : t[a] = n.optional();
    }
    return new L({
      ...this._def,
      shape: () => t
    });
  }
  required(e) {
    const t = {};
    for (const a of S.objectKeys(this.shape))
      if (e && !e[a])
        t[a] = this.shape[a];
      else {
        let s = this.shape[a];
        for (; s instanceof ne; )
          s = s._def.innerType;
        t[a] = s;
      }
    return new L({
      ...this._def,
      shape: () => t
    });
  }
  keyof() {
    return gt(S.objectKeys(this.shape));
  }
}
L.create = (r, e) => new L({
  shape: () => r,
  unknownKeys: "strip",
  catchall: ie.create(),
  typeName: b.ZodObject,
  ...E(e)
});
L.strictCreate = (r, e) => new L({
  shape: () => r,
  unknownKeys: "strict",
  catchall: ie.create(),
  typeName: b.ZodObject,
  ...E(e)
});
L.lazycreate = (r, e) => new L({
  shape: r,
  unknownKeys: "strip",
  catchall: ie.create(),
  typeName: b.ZodObject,
  ...E(e)
});
class Se extends N {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), a = this._def.options;
    function n(s) {
      for (const l of s)
        if (l.result.status === "valid")
          return l.result;
      for (const l of s)
        if (l.result.status === "dirty")
          return t.common.issues.push(...l.ctx.common.issues), l.result;
      const i = s.map((l) => new X(l.ctx.common.issues));
      return p(t, {
        code: c.invalid_union,
        unionErrors: i
      }), w;
    }
    if (t.common.async)
      return Promise.all(a.map(async (s) => {
        const i = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await s._parseAsync({
            data: t.data,
            path: t.path,
            parent: i
          }),
          ctx: i
        };
      })).then(n);
    {
      let s;
      const i = [];
      for (const u of a) {
        const d = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        }, y = u._parseSync({
          data: t.data,
          path: t.path,
          parent: d
        });
        if (y.status === "valid")
          return y;
        y.status === "dirty" && !s && (s = { result: y, ctx: d }), d.common.issues.length && i.push(d.common.issues);
      }
      if (s)
        return t.common.issues.push(...s.ctx.common.issues), s.result;
      const l = i.map((u) => new X(u));
      return p(t, {
        code: c.invalid_union,
        unionErrors: l
      }), w;
    }
  }
  get options() {
    return this._def.options;
  }
}
Se.create = (r, e) => new Se({
  options: r,
  typeName: b.ZodUnion,
  ...E(e)
});
function De(r, e) {
  const t = te(r), a = te(e);
  if (r === e)
    return { valid: !0, data: r };
  if (t === g.object && a === g.object) {
    const n = S.objectKeys(e), s = S.objectKeys(r).filter((l) => n.indexOf(l) !== -1), i = { ...r, ...e };
    for (const l of s) {
      const u = De(r[l], e[l]);
      if (!u.valid)
        return { valid: !1 };
      i[l] = u.data;
    }
    return { valid: !0, data: i };
  } else if (t === g.array && a === g.array) {
    if (r.length !== e.length)
      return { valid: !1 };
    const n = [];
    for (let s = 0; s < r.length; s++) {
      const i = r[s], l = e[s], u = De(i, l);
      if (!u.valid)
        return { valid: !1 };
      n.push(u.data);
    }
    return { valid: !0, data: n };
  } else return t === g.date && a === g.date && +r == +e ? { valid: !0, data: r } : { valid: !1 };
}
class Ae extends N {
  _parse(e) {
    const { status: t, ctx: a } = this._processInputParams(e), n = (s, i) => {
      if (Ge(s) || Ge(i))
        return w;
      const l = De(s.value, i.value);
      return l.valid ? ((Ke(s) || Ke(i)) && t.dirty(), { status: t.value, value: l.data }) : (p(a, {
        code: c.invalid_intersection_types
      }), w);
    };
    return a.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: a.data,
        path: a.path,
        parent: a
      }),
      this._def.right._parseAsync({
        data: a.data,
        path: a.path,
        parent: a
      })
    ]).then(([s, i]) => n(s, i)) : n(this._def.left._parseSync({
      data: a.data,
      path: a.path,
      parent: a
    }), this._def.right._parseSync({
      data: a.data,
      path: a.path,
      parent: a
    }));
  }
}
Ae.create = (r, e, t) => new Ae({
  left: r,
  right: e,
  typeName: b.ZodIntersection,
  ...E(t)
});
class le extends N {
  _parse(e) {
    const { status: t, ctx: a } = this._processInputParams(e);
    if (a.parsedType !== g.array)
      return p(a, {
        code: c.invalid_type,
        expected: g.array,
        received: a.parsedType
      }), w;
    if (a.data.length < this._def.items.length)
      return p(a, {
        code: c.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), w;
    !this._def.rest && a.data.length > this._def.items.length && (p(a, {
      code: c.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), t.dirty());
    const s = [...a.data].map((i, l) => {
      const u = this._def.items[l] || this._def.rest;
      return u ? u._parse(new se(a, i, a.path, l)) : null;
    }).filter((i) => !!i);
    return a.common.async ? Promise.all(s).then((i) => U.mergeArray(t, i)) : U.mergeArray(t, s);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new le({
      ...this._def,
      rest: e
    });
  }
}
le.create = (r, e) => {
  if (!Array.isArray(r))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new le({
    items: r,
    typeName: b.ZodTuple,
    rest: null,
    ...E(e)
  });
};
class it extends N {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: t, ctx: a } = this._processInputParams(e);
    if (a.parsedType !== g.map)
      return p(a, {
        code: c.invalid_type,
        expected: g.map,
        received: a.parsedType
      }), w;
    const n = this._def.keyType, s = this._def.valueType, i = [...a.data.entries()].map(([l, u], d) => ({
      key: n._parse(new se(a, l, a.path, [d, "key"])),
      value: s._parse(new se(a, u, a.path, [d, "value"]))
    }));
    if (a.common.async) {
      const l = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const u of i) {
          const d = await u.key, y = await u.value;
          if (d.status === "aborted" || y.status === "aborted")
            return w;
          (d.status === "dirty" || y.status === "dirty") && t.dirty(), l.set(d.value, y.value);
        }
        return { status: t.value, value: l };
      });
    } else {
      const l = /* @__PURE__ */ new Map();
      for (const u of i) {
        const d = u.key, y = u.value;
        if (d.status === "aborted" || y.status === "aborted")
          return w;
        (d.status === "dirty" || y.status === "dirty") && t.dirty(), l.set(d.value, y.value);
      }
      return { status: t.value, value: l };
    }
  }
}
it.create = (r, e, t) => new it({
  valueType: e,
  keyType: r,
  typeName: b.ZodMap,
  ...E(t)
});
class xe extends N {
  _parse(e) {
    const { status: t, ctx: a } = this._processInputParams(e);
    if (a.parsedType !== g.set)
      return p(a, {
        code: c.invalid_type,
        expected: g.set,
        received: a.parsedType
      }), w;
    const n = this._def;
    n.minSize !== null && a.data.size < n.minSize.value && (p(a, {
      code: c.too_small,
      minimum: n.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: n.minSize.message
    }), t.dirty()), n.maxSize !== null && a.data.size > n.maxSize.value && (p(a, {
      code: c.too_big,
      maximum: n.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: n.maxSize.message
    }), t.dirty());
    const s = this._def.valueType;
    function i(u) {
      const d = /* @__PURE__ */ new Set();
      for (const y of u) {
        if (y.status === "aborted")
          return w;
        y.status === "dirty" && t.dirty(), d.add(y.value);
      }
      return { status: t.value, value: d };
    }
    const l = [...a.data.values()].map((u, d) => s._parse(new se(a, u, a.path, d)));
    return a.common.async ? Promise.all(l).then((u) => i(u)) : i(l);
  }
  min(e, t) {
    return new xe({
      ...this._def,
      minSize: { value: e, message: v.toString(t) }
    });
  }
  max(e, t) {
    return new xe({
      ...this._def,
      maxSize: { value: e, message: v.toString(t) }
    });
  }
  size(e, t) {
    return this.min(e, t).max(e, t);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
xe.create = (r, e) => new xe({
  valueType: r,
  minSize: null,
  maxSize: null,
  typeName: b.ZodSet,
  ...E(e)
});
class ot extends N {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    return this._def.getter()._parse({ data: t.data, path: t.path, parent: t });
  }
}
ot.create = (r, e) => new ot({
  getter: r,
  typeName: b.ZodLazy,
  ...E(e)
});
class lt extends N {
  _parse(e) {
    if (e.data !== this._def.value) {
      const t = this._getOrReturnCtx(e);
      return p(t, {
        received: t.data,
        code: c.invalid_literal,
        expected: this._def.value
      }), w;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
lt.create = (r, e) => new lt({
  value: r,
  typeName: b.ZodLiteral,
  ...E(e)
});
function gt(r, e) {
  return new fe({
    values: r,
    typeName: b.ZodEnum,
    ...E(e)
  });
}
class fe extends N {
  _parse(e) {
    if (typeof e.data != "string") {
      const t = this._getOrReturnCtx(e), a = this._def.values;
      return p(t, {
        expected: S.joinValues(a),
        received: t.parsedType,
        code: c.invalid_type
      }), w;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
      const t = this._getOrReturnCtx(e), a = this._def.values;
      return p(t, {
        received: t.data,
        code: c.invalid_enum_value,
        options: a
      }), w;
    }
    return F(e.data);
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
    return fe.create(e, {
      ...this._def,
      ...t
    });
  }
  exclude(e, t = this._def) {
    return fe.create(this.options.filter((a) => !e.includes(a)), {
      ...this._def,
      ...t
    });
  }
}
fe.create = gt;
class ct extends N {
  _parse(e) {
    const t = S.getValidEnumValues(this._def.values), a = this._getOrReturnCtx(e);
    if (a.parsedType !== g.string && a.parsedType !== g.number) {
      const n = S.objectValues(t);
      return p(a, {
        expected: S.joinValues(n),
        received: a.parsedType,
        code: c.invalid_type
      }), w;
    }
    if (this._cache || (this._cache = new Set(S.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
      const n = S.objectValues(t);
      return p(a, {
        received: a.data,
        code: c.invalid_enum_value,
        options: n
      }), w;
    }
    return F(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
ct.create = (r, e) => new ct({
  values: r,
  typeName: b.ZodNativeEnum,
  ...E(e)
});
class Re extends N {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    if (t.parsedType !== g.promise && t.common.async === !1)
      return p(t, {
        code: c.invalid_type,
        expected: g.promise,
        received: t.parsedType
      }), w;
    const a = t.parsedType === g.promise ? t.data : Promise.resolve(t.data);
    return F(a.then((n) => this._def.type.parseAsync(n, {
      path: t.path,
      errorMap: t.common.contextualErrorMap
    })));
  }
}
Re.create = (r, e) => new Re({
  type: r,
  typeName: b.ZodPromise,
  ...E(e)
});
class me extends N {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === b.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: t, ctx: a } = this._processInputParams(e), n = this._def.effect || null, s = {
      addIssue: (i) => {
        p(a, i), i.fatal ? t.abort() : t.dirty();
      },
      get path() {
        return a.path;
      }
    };
    if (s.addIssue = s.addIssue.bind(s), n.type === "preprocess") {
      const i = n.transform(a.data, s);
      if (a.common.async)
        return Promise.resolve(i).then(async (l) => {
          if (t.value === "aborted")
            return w;
          const u = await this._def.schema._parseAsync({
            data: l,
            path: a.path,
            parent: a
          });
          return u.status === "aborted" ? w : u.status === "dirty" || t.value === "dirty" ? ve(u.value) : u;
        });
      {
        if (t.value === "aborted")
          return w;
        const l = this._def.schema._parseSync({
          data: i,
          path: a.path,
          parent: a
        });
        return l.status === "aborted" ? w : l.status === "dirty" || t.value === "dirty" ? ve(l.value) : l;
      }
    }
    if (n.type === "refinement") {
      const i = (l) => {
        const u = n.refinement(l, s);
        if (a.common.async)
          return Promise.resolve(u);
        if (u instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return l;
      };
      if (a.common.async === !1) {
        const l = this._def.schema._parseSync({
          data: a.data,
          path: a.path,
          parent: a
        });
        return l.status === "aborted" ? w : (l.status === "dirty" && t.dirty(), i(l.value), { status: t.value, value: l.value });
      } else
        return this._def.schema._parseAsync({ data: a.data, path: a.path, parent: a }).then((l) => l.status === "aborted" ? w : (l.status === "dirty" && t.dirty(), i(l.value).then(() => ({ status: t.value, value: l.value }))));
    }
    if (n.type === "transform")
      if (a.common.async === !1) {
        const i = this._def.schema._parseSync({
          data: a.data,
          path: a.path,
          parent: a
        });
        if (!ue(i))
          return w;
        const l = n.transform(i.value, s);
        if (l instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: t.value, value: l };
      } else
        return this._def.schema._parseAsync({ data: a.data, path: a.path, parent: a }).then((i) => ue(i) ? Promise.resolve(n.transform(i.value, s)).then((l) => ({
          status: t.value,
          value: l
        })) : w);
    S.assertNever(n);
  }
}
me.create = (r, e, t) => new me({
  schema: r,
  typeName: b.ZodEffects,
  effect: e,
  ...E(t)
});
me.createWithPreprocess = (r, e, t) => new me({
  schema: e,
  effect: { type: "preprocess", transform: r },
  typeName: b.ZodEffects,
  ...E(t)
});
class ne extends N {
  _parse(e) {
    return this._getType(e) === g.undefined ? F(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ne.create = (r, e) => new ne({
  innerType: r,
  typeName: b.ZodOptional,
  ...E(e)
});
class he extends N {
  _parse(e) {
    return this._getType(e) === g.null ? F(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
he.create = (r, e) => new he({
  innerType: r,
  typeName: b.ZodNullable,
  ...E(e)
});
class Pe extends N {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e);
    let a = t.data;
    return t.parsedType === g.undefined && (a = this._def.defaultValue()), this._def.innerType._parse({
      data: a,
      path: t.path,
      parent: t
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Pe.create = (r, e) => new Pe({
  innerType: r,
  typeName: b.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...E(e)
});
class Le extends N {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), a = {
      ...t,
      common: {
        ...t.common,
        issues: []
      }
    }, n = this._def.innerType._parse({
      data: a.data,
      path: a.path,
      parent: {
        ...a
      }
    });
    return Ne(n) ? n.then((s) => ({
      status: "valid",
      value: s.status === "valid" ? s.value : this._def.catchValue({
        get error() {
          return new X(a.common.issues);
        },
        input: a.data
      })
    })) : {
      status: "valid",
      value: n.status === "valid" ? n.value : this._def.catchValue({
        get error() {
          return new X(a.common.issues);
        },
        input: a.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Le.create = (r, e) => new Le({
  innerType: r,
  typeName: b.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...E(e)
});
class dt extends N {
  _parse(e) {
    if (this._getType(e) !== g.nan) {
      const a = this._getOrReturnCtx(e);
      return p(a, {
        code: c.invalid_type,
        expected: g.nan,
        received: a.parsedType
      }), w;
    }
    return { status: "valid", value: e.data };
  }
}
dt.create = (r) => new dt({
  typeName: b.ZodNaN,
  ...E(r)
});
class Qt extends N {
  _parse(e) {
    const { ctx: t } = this._processInputParams(e), a = t.data;
    return this._def.type._parse({
      data: a,
      path: t.path,
      parent: t
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class Be extends N {
  _parse(e) {
    const { status: t, ctx: a } = this._processInputParams(e);
    if (a.common.async)
      return (async () => {
        const s = await this._def.in._parseAsync({
          data: a.data,
          path: a.path,
          parent: a
        });
        return s.status === "aborted" ? w : s.status === "dirty" ? (t.dirty(), ve(s.value)) : this._def.out._parseAsync({
          data: s.value,
          path: a.path,
          parent: a
        });
      })();
    {
      const n = this._def.in._parseSync({
        data: a.data,
        path: a.path,
        parent: a
      });
      return n.status === "aborted" ? w : n.status === "dirty" ? (t.dirty(), {
        status: "dirty",
        value: n.value
      }) : this._def.out._parseSync({
        data: n.value,
        path: a.path,
        parent: a
      });
    }
  }
  static create(e, t) {
    return new Be({
      in: e,
      out: t,
      typeName: b.ZodPipeline
    });
  }
}
class ze extends N {
  _parse(e) {
    const t = this._def.innerType._parse(e), a = (n) => (ue(n) && (n.value = Object.freeze(n.value)), n);
    return Ne(t) ? t.then((n) => a(n)) : a(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ze.create = (r, e) => new ze({
  innerType: r,
  typeName: b.ZodReadonly,
  ...E(e)
});
var b;
(function(r) {
  r.ZodString = "ZodString", r.ZodNumber = "ZodNumber", r.ZodNaN = "ZodNaN", r.ZodBigInt = "ZodBigInt", r.ZodBoolean = "ZodBoolean", r.ZodDate = "ZodDate", r.ZodSymbol = "ZodSymbol", r.ZodUndefined = "ZodUndefined", r.ZodNull = "ZodNull", r.ZodAny = "ZodAny", r.ZodUnknown = "ZodUnknown", r.ZodNever = "ZodNever", r.ZodVoid = "ZodVoid", r.ZodArray = "ZodArray", r.ZodObject = "ZodObject", r.ZodUnion = "ZodUnion", r.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", r.ZodIntersection = "ZodIntersection", r.ZodTuple = "ZodTuple", r.ZodRecord = "ZodRecord", r.ZodMap = "ZodMap", r.ZodSet = "ZodSet", r.ZodFunction = "ZodFunction", r.ZodLazy = "ZodLazy", r.ZodLiteral = "ZodLiteral", r.ZodEnum = "ZodEnum", r.ZodEffects = "ZodEffects", r.ZodNativeEnum = "ZodNativeEnum", r.ZodOptional = "ZodOptional", r.ZodNullable = "ZodNullable", r.ZodDefault = "ZodDefault", r.ZodCatch = "ZodCatch", r.ZodPromise = "ZodPromise", r.ZodBranded = "ZodBranded", r.ZodPipeline = "ZodPipeline", r.ZodReadonly = "ZodReadonly";
})(b || (b = {}));
const ee = ae.create, er = pe.create;
ie.create;
const Ve = Y.create, tr = L.create;
Se.create;
Ae.create;
le.create;
fe.create;
Re.create;
ne.create;
he.create;
const vt = "tasks", rr = "1.0.0", ar = "TASK_COUNT_CHANGED", yt = "sapwiki", Ie = `plugin-${yt}`, nr = tr({
  id: ee(),
  title: ee().min(1, "Title is required"),
  requirement: ee().optional().default(""),
  steps: ee().optional().default(""),
  tCode: ee().optional().default(""),
  tCodes: Ve(ee()).optional().default([]),
  createdAt: er().default(() => Date.now()),
  imageData: ee().optional(),
  images: Ve(ee()).optional().default([])
}), Fe = Ve(nr), ut = 240, sr = (r) => {
  try {
    const e = typeof r == "string" ? r : JSON.stringify(r);
    return e.length > ut ? `${e.slice(0, ut)}...` : e;
  } catch (e) {
    return `[unserializable ${String(e)}]`;
  }
}, pt = (r) => {
  if (typeof r != "string") return r;
  try {
    return JSON.parse(r);
  } catch {
    return r;
  }
}, ir = (r) => {
  const e = pt(r);
  if (Array.isArray(e))
    return { candidate: e, source: "raw" };
  if (e && typeof e == "object") {
    const t = e, a = ["data", "value", "payload", "tasks", "cases"];
    for (const n of a) {
      const s = pt(t[n]);
      if (Array.isArray(s))
        return { candidate: s, source: n };
    }
  }
  return { candidate: [], source: "raw" };
}, or = (r) => {
  if (!r || typeof r != "object") return r;
  const e = { ...r }, t = Array.isArray(e.images) ? e.images.slice() : [], a = [
    e.imageData,
    e.image,
    e.imageBase64,
    e.screenshot,
    ...Array.isArray(e.screenshots) ? e.screenshots : [],
    e.imageUri,
    e.photo
  ];
  Array.isArray(e.images) && a.push(...e.images);
  for (const n of a)
    typeof n == "string" && n && !t.includes(n) && t.push(n);
  return t.length && (e.images = t, e.imageData || (e.imageData = t[0])), !e.tCode && typeof e.tcode == "string" && (e.tCode = e.tcode), !e.tCodes && Array.isArray(e.tcodes) && (e.tCodes = e.tcodes), e;
}, lr = (r) => Array.isArray(r) ? r.map((e) => or(e)) : r, Me = (r) => {
  const { candidate: e, source: t } = ir(r), a = lr(e), n = Fe.safeParse(a);
  return n.success ? { tasks: n.data, source: t, ok: !0 } : (console.error("[task-board] restore failed", n.error), { tasks: [], source: t, ok: !1 });
}, cr = async (r) => {
  console.info("[task-board] restore start");
  try {
    const e = await r.storage.get(vt), { tasks: t, source: a, ok: n } = Me(e);
    return console.info("[task-board] restore payload", {
      preview: sr(e),
      extractedPath: a
    }), n && console.info("[task-board] restore success", {
      count: t.length,
      source: a
    }), t;
  } catch (e) {
    return console.error("[task-board] restore failed", e), [];
  }
}, dr = async (r, e) => {
  console.info(`[task-board] save triggered (count=${e.length})`);
  const t = Fe.safeParse(e);
  if (!t.success) {
    console.error("[task-board] save failed", t.error);
    return;
  }
  try {
    await r.storage.save(vt, t.data, rr);
  } catch (a) {
    console.error("[task-board] save failed", a);
  }
}, ur = (r) => ({
  id: crypto.randomUUID ? crypto.randomUUID() : `task-${Date.now()}`,
  title: r.title.trim(),
  requirement: r.requirement ?? "",
  steps: r.steps ?? "",
  tCode: r.tCode ?? "",
  tCodes: r.tCodes ?? [],
  createdAt: Date.now(),
  images: r.images ?? [],
  imageData: r.imageData ?? (Array.isArray(r.images) && r.images.length ? r.images[0] : void 0)
}), pr = (r) => {
  const [e, t] = Z([]), [a, n] = Z(!1), s = q(!1);
  H(() => {
    let R = !0;
    return (async () => {
      const j = await cr(r);
      R && (t(j), n(!0));
    })(), () => {
      R = !1;
    };
  }, [r]), H(() => {
    if (a) {
      if (!s.current) {
        s.current = !0;
        return;
      }
      dr(r, e), r.eventBus.emit(ar, { count: e.length });
    }
  }, [r, a, e]);
  const i = _e((R) => {
    t((j) => [...j, ur(R)]);
  }, []), l = _e((R, j) => {
    t((M) => M.map((B) => B.id === R ? j(B) : B));
  }, []), u = _e((R) => {
    t((j) => j.filter((M) => M.id !== R));
  }, []), d = _e((R) => {
    const j = Fe.safeParse(R);
    j.success && t(j.data);
  }, []), y = Ue(
    () => ({
      total: e.length
    }),
    [e]
  );
  return {
    tasks: e,
    hydrated: a,
    addTask: i,
    updateTask: l,
    removeTask: u,
    replaceTasks: d,
    stats: y
  };
}, fr = ({ context: r }) => {
  const { tasks: e, hydrated: t, addTask: a, removeTask: n, updateTask: s, replaceTasks: i, stats: l } = pr(r), [u, d] = Z(!1), [y, R] = Z([]), [j, M] = Z(0), [B, G] = Z(""), [Q, J] = Z(null), m = (I, A, O, z) => {
    !A || !A.length || (J(I), R(A), M(O || 0), G(z || ""), d(!0));
  };
  Ce.openViewerCallback = m, H(() => {
    const I = (A) => {
      const O = A?.detail;
      !O || !O.images || m(O.taskId || "", O.images, O.index || 0, O.title || "");
    };
    return window.addEventListener("sapwiki:openViewer", I), () => window.removeEventListener("sapwiki:openViewer", I);
  }, [m]);
  const [k, C] = Z(""), h = q(null);
  H(() => {
    const I = (A) => {
      const { tasks: O, ok: z } = Me(A);
      z && O.length && i(O);
    };
    return r.eventBus.on("SAPWIKI_IMPORT", I), () => {
      r.eventBus.off("SAPWIKI_IMPORT", I);
    };
  }, [r, i]);
  const _ = (I, A) => {
    s(I, (O) => ({ ...O, ...A }));
  }, T = async (I) => {
    const A = I.target.files?.[0];
    if (I.target.value = "", !A) return;
    const O = await A.text(), { tasks: z, ok: W } = Me(O);
    W && i(z);
  }, $ = () => h.current?.click(), D = () => {
    const I = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), A = URL.createObjectURL(I), O = document.createElement("a");
    O.href = A;
    const z = /* @__PURE__ */ new Date(), W = (be) => be.toString().padStart(2, "0"), we = `LocalWiki_Backup_${z.getFullYear()}${W(z.getMonth() + 1)}${W(z.getDate())}_${W(
      z.getHours()
    )}${W(z.getMinutes())}${W(z.getSeconds())}.json`;
    O.download = we, O.click(), URL.revokeObjectURL(A);
  };
  return /* @__PURE__ */ o.createElement("div", { className: "app", "data-theme": r.theme }, /* @__PURE__ */ o.createElement("header", { className: "hero card" }, /* @__PURE__ */ o.createElement("div", { className: "hero-copy" }, /* @__PURE__ */ o.createElement("h1", null, "Local wiki"), /* @__PURE__ */ o.createElement("p", { className: "muted" }, "Persisted locally with host storage. Import legacy backups, add notes, and keep images with each entry."), /* @__PURE__ */ o.createElement("div", { className: "chips" }, /* @__PURE__ */ o.createElement("span", { className: `chip ${t ? "chip-ok" : "chip-warn"}` }, /* @__PURE__ */ o.createElement("span", { className: "dot" }), " ", t ? "Ready" : "Restoring data..."), /* @__PURE__ */ o.createElement("span", { className: "chip soft" }, l.total, " entries"))), /* @__PURE__ */ o.createElement("div", { className: "hero-actions" }, /* @__PURE__ */ o.createElement("button", { className: "ghost", onClick: $, disabled: !t }, "Import"), /* @__PURE__ */ o.createElement("button", { onClick: D, disabled: !t || !e.length }, "Export"), /* @__PURE__ */ o.createElement("input", { ref: h, type: "file", accept: "application/json", hidden: !0, onChange: T }), /* @__PURE__ */ o.createElement("div", { className: "header-search" }, /* @__PURE__ */ o.createElement(
    "input",
    {
      "aria-label": "Search entries",
      className: "search-input",
      placeholder: "Search title, description, steps, or T-code",
      value: k,
      onChange: (I) => C(I.target.value)
    }
  )))), /* @__PURE__ */ o.createElement("section", { className: "layout" }, /* @__PURE__ */ o.createElement("div", { className: "panel card" }, /* @__PURE__ */ o.createElement("div", { className: "panel-header" }, /* @__PURE__ */ o.createElement("div", null, /* @__PURE__ */ o.createElement("h2", null, "Add an entry"), /* @__PURE__ */ o.createElement("p", { className: "muted" }, "Quickly record SAP cases, solutions, and visuals for future reference."))), /* @__PURE__ */ o.createElement(Et, { onSubmit: a })), /* @__PURE__ */ o.createElement("div", { className: "panel card" }, /* @__PURE__ */ o.createElement("div", { className: "panel-header" }, /* @__PURE__ */ o.createElement("div", null, /* @__PURE__ */ o.createElement("h2", null, "Notes"), /* @__PURE__ */ o.createElement("p", { className: "muted" }, "Edit inline, keep evidence, and tidy up when complete."))), /* @__PURE__ */ o.createElement(
    Ce,
    {
      query: k.trim(),
      tasks: Ue(() => {
        const I = k.trim().toLowerCase();
        return I ? e.filter((A) => [A.title, A.requirement || "", A.steps || "", A.tCode || "", (A.tCodes || []).join(" ")].join(" ").toLowerCase().includes(I)) : e;
      }, [e, k]),
      onDelete: n,
      onUpdate: _
    }
  ))), /* @__PURE__ */ o.createElement(
    Tt,
    {
      isOpen: u,
      images: y,
      initialIndex: j,
      title: B,
      onClose: () => d(!1),
      onSaveAnnotated: (I, A) => {
        Q && (s(Q, (O) => {
          const z = Array.isArray(O.images) ? O.images.slice() : [];
          return z[A] = I, { ...O, images: z, imageData: z[0] };
        }), d(!1));
      }
    }
  ));
}, mr = "#plugin-sapwiki{--bg: #f4f6fb;--card: #ffffff;--card-strong: #0f172a;--border: #e2e8f0;--text: #0f172a;--muted: #5b6577;--primary: #0f52ba;--primary-strong: #0a3c87;--accent: #22c55e;--warn: #f59e0b;font-family:Segoe UI,system-ui,-apple-system,sans-serif;color:var(--text);background:radial-gradient(circle at 20% 20%,#e5edff,transparent 45%),radial-gradient(circle at 80% 0%,#e8fff4,transparent 35%),var(--bg);min-height:100vh;overflow-x:hidden}#plugin-sapwiki .app{box-sizing:border-box;padding:12px 20px 24px;width:calc(100% - 40px);max-width:none;margin:0;display:flex;flex-direction:column;gap:12px}#plugin-sapwiki *,#plugin-sapwiki *:before,#plugin-sapwiki *:after{box-sizing:inherit}#plugin-sapwiki .card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:18px 20px;box-shadow:0 14px 38px #0f172a14}#plugin-sapwiki .hero{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;background:linear-gradient(135deg,#0f172a,#153e75);color:#e2e8f0;border:none;box-shadow:0 20px 50px #0f172a47}#plugin-sapwiki .hero .muted{color:#e2e8f0d9}#plugin-sapwiki .hero h1{margin:6px 0 10px;color:#f8fafc}#plugin-sapwiki .hero-copy{max-width:640px}#plugin-sapwiki .hero-actions{display:flex;gap:10px;align-items:flex-start}#plugin-sapwiki .header-search{width:100%;margin-top:12px}#plugin-sapwiki .search-input{width:360px;max-width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:#fff;font:inherit}@media (min-width: 1000px){#plugin-sapwiki .hero-actions{align-items:center}#plugin-sapwiki .header-search{margin-left:12px;margin-top:0}}#plugin-sapwiki .eyebrow{text-transform:uppercase;letter-spacing:.08em;font-size:11px;color:inherit;margin:0 0 4px}#plugin-sapwiki .muted{color:var(--muted);margin:0}#plugin-sapwiki .chips{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}#plugin-sapwiki .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:#ffffff14;color:#f8fafc;border:1px solid rgba(255,255,255,.16);font-weight:600}#plugin-sapwiki .chip.soft{background:#e2e8f0;color:var(--text);border:1px solid transparent}#plugin-sapwiki .chip-ok{background:#22c55e29;color:#e8fff2;border-color:#22c55e52}#plugin-sapwiki .chip-warn{background:#f59e0b2e;color:#fef3c7;border-color:#f59e0b4d}#plugin-sapwiki .dot{width:10px;height:10px;border-radius:50%;display:inline-block;background:#f8fafc;box-shadow:0 0 0 4px #ffffff14}#plugin-sapwiki .layout{display:flex;gap:20px;align-items:flex-start}#plugin-sapwiki .layout>.panel:first-child{flex:0 0 30%}#plugin-sapwiki .layout>.panel:last-child{flex:1 1 70%}#plugin-sapwiki .panel{display:flex;flex-direction:column;gap:12px}#plugin-sapwiki .panel.card{border:none;box-shadow:0 10px 30px #0f172a0f}#plugin-sapwiki .panel-header h2{margin:4px 0 6px}#plugin-sapwiki .label{text-transform:uppercase;font-size:12px;letter-spacing:.06em;color:var(--muted);margin:0}#plugin-sapwiki .toolbar,#plugin-sapwiki .actions{display:flex;gap:10px;align-items:center}#plugin-sapwiki button{padding:11px 16px;border-radius:12px;border:1px solid var(--primary-strong);background:var(--primary);color:#fff;font-weight:650;cursor:pointer;transition:transform .12s ease,box-shadow .16s ease,background .16s ease;box-shadow:0 8px 20px #0f52ba40}#plugin-sapwiki button:disabled{opacity:.6;cursor:not-allowed;box-shadow:none}#plugin-sapwiki button:hover:not(:disabled){transform:translateY(-1px);background:var(--primary-strong)}#plugin-sapwiki button.ghost{background:transparent;color:var(--primary-strong);border-color:var(--border);box-shadow:none}#plugin-sapwiki .hero button.ghost{color:#f8fafc;border-color:#ffffff47}#plugin-sapwiki .task-form{display:grid;gap:12px}#plugin-sapwiki .layout>.panel:first-child .task-form{display:flex;flex-direction:column;gap:12px;flex:0 0 auto}#plugin-sapwiki .layout>.panel:first-child .task-form .steps-field{display:flex;flex-direction:column;min-height:220px}#plugin-sapwiki .layout>.panel:first-child .task-form .steps-field textarea.steps-input{min-height:220px;resize:vertical}#plugin-sapwiki .layout>.panel:last-child .task-grid{flex:1 1 auto;overflow:auto}#plugin-sapwiki .task-card{display:flex;flex-direction:column;gap:12px;min-height:220px}#plugin-sapwiki .task-card .notes-field{display:flex;flex-direction:column}#plugin-sapwiki .task-card .notes-field textarea.notes-input{min-height:270px;resize:vertical}#plugin-sapwiki .field{display:flex;flex-direction:column;gap:6px}#plugin-sapwiki .two-col{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}#plugin-sapwiki label{font-weight:600;color:var(--text)}#plugin-sapwiki input,#plugin-sapwiki textarea{width:100%;border-radius:12px;border:1px solid var(--border);padding:12px 14px;font:inherit;background:#f8fafc;transition:border .12s ease,box-shadow .12s ease}#plugin-sapwiki input:focus,#plugin-sapwiki textarea:focus{border-color:var(--primary);box-shadow:0 0 0 4px #0f52ba1f;outline:none}#plugin-sapwiki textarea{resize:vertical;min-height:100px}#plugin-sapwiki .task-grid{display:grid;grid-template-columns:repeat(2,minmax(260px,1fr));gap:12px}#plugin-sapwiki .task-card h3{margin:4px 0 8px}#plugin-sapwiki .task-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:8px}#plugin-sapwiki .tags{display:flex;flex-wrap:wrap;gap:6px}#plugin-sapwiki .tags .edit-tcodes-input{min-width:180px;max-width:420px;padding:8px 10px;border-radius:8px;border:1px solid var(--border);background:#fff;font:inherit}#plugin-sapwiki .tags .edit-actions{display:inline-flex;gap:8px;align-items:center}#plugin-sapwiki .tags button.small{padding:6px 8px;border-radius:8px;font-size:13px}#plugin-sapwiki .attach-field{border:2px dashed rgba(15,23,42,.08);background:linear-gradient(180deg,#f8fafc99,#f8fafc66);padding:12px;border-radius:12px;cursor:default}#plugin-sapwiki .attach-field.drag-over{border-color:#0f52ba99;box-shadow:0 6px 18px #0f52ba14}#plugin-sapwiki .attach-hint{color:var(--muted);padding:18px 10px}#plugin-sapwiki .attach-previews{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}#plugin-sapwiki .attach-preview{position:relative;width:96px;height:96px;border-radius:8px;overflow:hidden;border:1px solid var(--border);background:#fff}#plugin-sapwiki .attach-preview img{width:100%;height:100%;object-fit:contain;object-position:center top;display:block;background:#f8fafc}#plugin-sapwiki .attach-preview .remove{position:absolute;right:8px;top:8px;width:22px;height:22px;border-radius:50%;background:#ef4444;color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1;padding:0;cursor:pointer;box-shadow:0 2px 6px #0000001f}#plugin-sapwiki .attach-preview .remove:hover{background:#dc2626;transform:translateY(-1px)}#plugin-sapwiki .pill{background:#e2e8f0;border-radius:999px;padding:4px 10px;font-size:12px;color:var(--text);border:1px solid transparent}#plugin-sapwiki .preview{width:100%;max-height:220px;object-fit:contain;border-radius:10px;border:1px solid var(--border);background:#f8fafc}#plugin-sapwiki .preview.clickable{cursor:pointer}#plugin-sapwiki .pv-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#0009;z-index:9999;padding:clamp(12px,2.2vw,24px)}#plugin-sapwiki .pv-dialog{width:min(96vw,1400px);height:calc((var(--pv-vh, 1vh) * 100) - 32px);max-height:calc((var(--pv-vh, 1vh) * 100) - 32px);border-radius:16px;background:#04243a;color:#fff;border:1px solid rgba(255,255,255,.08);padding:16px;box-shadow:0 30px 60px #02102899;display:grid;grid-template-rows:auto auto minmax(0,1fr);overflow:hidden}#plugin-sapwiki .pv-toolbar .pv-brush-group{margin:0 auto;display:flex;gap:8px;align-items:center}#plugin-sapwiki .pv-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}#plugin-sapwiki .pv-title{font-weight:700;color:#d1fae5}#plugin-sapwiki .pv-controls button{margin-left:8px}#plugin-sapwiki .pv-controls button.ghost{color:#fff;border-color:#ffffff0f}#plugin-sapwiki .pv-toolbar{position:relative;display:flex;gap:8px;align-items:center;margin-bottom:12px;--pv-toolbar-btn-h: 36px;justify-content:center}#plugin-sapwiki .pv-toolbar button,#plugin-sapwiki .pv-toolbar .primary,#plugin-sapwiki .pv-toolbar input[type=color]{height:var(--pv-toolbar-btn-h);min-height:var(--pv-toolbar-btn-h);display:inline-flex;align-items:center;justify-content:center;padding:0 12px;border-radius:10px}#plugin-sapwiki .pv-toolbar button{padding:0 12px}#plugin-sapwiki .pv-toolbar input[type=color]{width:var(--pv-toolbar-btn-h);padding:0;border-radius:8px}#plugin-sapwiki .pv-toolbar input[type=range]{height:28px;margin:0 8px;align-self:center;width:340px;max-width:40vw}#plugin-sapwiki .pv-toolbar .pv-brush-group{position:static;margin:0 12px;display:flex;gap:8px;align-items:center}#plugin-sapwiki .pv-toolbar input[type=color]{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:36px;height:36px;padding:0;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:transparent;cursor:pointer}#plugin-sapwiki .pv-toolbar input[type=color]::-webkit-color-swatch-wrapper{padding:0}#plugin-sapwiki .pv-toolbar input[type=color]::-webkit-color-swatch{border-radius:6px;border:none}#plugin-sapwiki .pv-toolbar input[type=color]::-moz-color-swatch{border-radius:6px;border:none}#plugin-sapwiki .pv-toolbar button.active{background:#22c55e29;color:#eafff0}#plugin-sapwiki .pv-toolbar .primary{background:#10b981;color:#fff}#plugin-sapwiki .pv-body{min-height:0;display:grid;place-items:center;overflow:hidden}#plugin-sapwiki .pv-image-wrap{position:relative;display:inline-block;max-width:100%;max-height:100%}#plugin-sapwiki .pv-image{display:block;width:auto;height:auto;object-fit:contain;object-position:center center;transform:none;max-width:100%;max-height:100%;border-radius:12px}#plugin-sapwiki .pv-canvas{position:absolute;left:0;top:0}#plugin-sapwiki .pv-canvas.disabled{pointer-events:none}#plugin-sapwiki .pv-canvas.draw{cursor:crosshair}#plugin-sapwiki .pv-canvas.erase{cursor:cell}@media (max-width: 860px){#plugin-sapwiki .pv-dialog{width:min(98vw,1400px);height:calc((var(--pv-vh, 1vh) * 100) - 24px);max-height:calc((var(--pv-vh, 1vh) * 100) - 24px);padding:12px;border-radius:12px}#plugin-sapwiki .pv-header{flex-direction:column;align-items:flex-start}#plugin-sapwiki .pv-controls{width:100%;display:flex;flex-wrap:wrap;gap:8px}#plugin-sapwiki .pv-controls button{margin-left:0}#plugin-sapwiki .pv-toolbar{flex-wrap:wrap}}#plugin-sapwiki .field.images .images-head{display:flex;align-items:center;gap:10px}#plugin-sapwiki .field.images .images-label{font-weight:600;font-size:.92rem}#plugin-sapwiki .field.images .image-row{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start}#plugin-sapwiki .field.images .image-row .attach-preview{width:140px;height:96px}#plugin-sapwiki .field.images .image-row .preview{width:100%;height:100%;max-height:none;object-fit:contain;object-position:center top}#plugin-sapwiki .empty{text-align:left;padding:16px;border-style:dashed;border-color:var(--border);background:linear-gradient(135deg,#f8fafc,#eef2ff)}@media (max-width: 900px){#plugin-sapwiki .layout{display:grid;grid-template-columns:1fr}#plugin-sapwiki .task-grid{grid-template-columns:1fr}#plugin-sapwiki .hero{align-items:flex-start}#plugin-sapwiki .hero-actions{width:100%;flex-wrap:wrap}#plugin-sapwiki button,#plugin-sapwiki button.ghost{width:auto}}#plugin-sapwiki mark.search-hit{background:#fde68a;color:inherit;padding:0 2px;border-radius:3px;box-decoration-break:clone;-webkit-box-decoration-break:clone}#plugin-sapwiki .notes-readonly{white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid var(--border);background:#f8fafc;border-radius:10px;padding:10px 12px;min-height:72px;max-height:280px;overflow:auto;line-height:1.5}#plugin-sapwiki .notes-readonly-tall{min-height:140px}#plugin-sapwiki .confirm-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:#0f172a8c;z-index:10000}#plugin-sapwiki .confirm-dialog{width:min(420px,92vw);background:var(--card);color:var(--text);border-radius:16px;border:1px solid var(--border);box-shadow:0 24px 60px #02102859;padding:20px}#plugin-sapwiki .confirm-dialog h3{margin:0 0 8px;font-size:1.05rem}#plugin-sapwiki .confirm-dialog p{margin:0;color:var(--muted);line-height:1.5}#plugin-sapwiki .confirm-thumb{display:block;max-width:100%;max-height:220px;margin:12px auto 0;border-radius:10px;border:1px solid var(--border);background:#fff}#plugin-sapwiki .confirm-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}#plugin-sapwiki .confirm-actions .danger{background:#dc2626;border-color:#dc2626;color:#fff}#plugin-sapwiki .confirm-actions .danger:hover{background:#b91c1c;border-color:#b91c1c}", hr = "1.2.0", gr = {
  version: hr
};
let oe = null, Ee = null, re = null;
const vr = (r) => {
  const e = r.querySelector(`#${Ie}`);
  if (e) return e;
  const t = document.createElement("div");
  return t.id = Ie, r.appendChild(t), t;
}, yr = () => {
  re || (re = document.createElement("style"), re.id = `${Ie}-style`, re.textContent = mr, document.head.appendChild(re));
}, br = {
  id: yt,
  name: "SAPWiki",
  version: gr?.version,
  mount(r, e) {
    document.body.style.removeProperty("overflow"), document.documentElement.style.removeProperty("--pv-vh"), yr();
    const t = vr(r);
    Ee = t, oe && oe.unmount(), oe = _t(t), oe.render(
      /* @__PURE__ */ o.createElement(o.StrictMode, null, /* @__PURE__ */ o.createElement(fr, { context: e }))
    );
  },
  unmount(r) {
    oe && (oe.unmount(), oe = null), Ee && (Ee.replaceChildren(), Ee = null);
    const e = r.querySelector(`#${Ie}`);
    e && e.replaceChildren(), re && (re.remove(), re = null), document.body.style.removeProperty("overflow"), document.documentElement.style.removeProperty("--pv-vh");
  }
};
export {
  br as default
};
//# sourceMappingURL=plugin.js.map
