const ss = () => Promise.resolve().then(() => rs), { Fragment: Ce, jsx: e, jsxs: s } = globalThis.__GLOBALS__.ReactJSXRuntime;
"use" in globalThis.__GLOBALS__.React || (globalThis.__GLOBALS__.React.use = () => {
  throw new Error("`use` is not available in this version of React. Make currently only supports React 18, but `use` is only available in React 19+.");
});
const h = globalThis.__GLOBALS__.React, { Children: je, cloneElement: Pt, Component: ns, createContext: et, createElement: cr, createFactory: os, createRef: is, forwardRef: De, Fragment: dr, isValidElement: He, lazy: ls, memo: mr, Profiler: cs, PureComponent: ds, startTransition: ms, StrictMode: us, Suspense: hs, use: ps, useCallback: gs, useContext: Tt, useDebugValue: fs, useDeferredValue: bs, useEffect: ur, useId: xs, useImperativeHandle: ys, useInsertionEffect: vs, useLayoutEffect: ws, useMemo: tt, useReducer: Ns, useRef: hr, useState: ae, useSyncExternalStore: ks, useTransition: Ss, version: Ms } = globalThis.__GLOBALS__.React;
function yt(t, a) {
  if (typeof t == "function")
    return t(a);
  t != null && (t.current = a);
}
function pr(...t) {
  return (a) => {
    let r = !1;
    const n = t.map((l) => {
      const c = yt(l, a);
      return !r && typeof c == "function" && (r = !0), c;
    });
    if (r)
      return () => {
        for (let l = 0; l < n.length; l++) {
          const c = n[l];
          typeof c == "function" ? c() : yt(t[l], null);
        }
      };
  };
}
var Ye = De((t, a) => {
  const { children: r, ...n } = t, l = je.toArray(r), c = l.find(fr);
  if (c) {
    const i = c.props.children, u = l.map((d) => d === c ? je.count(i) > 1 ? je.only(null) : He(i) ? i.props.children : null : d);
    return /* @__PURE__ */ e(rt, { ...n, ref: a, children: He(i) ? Pt(i, void 0, u) : null });
  }
  return /* @__PURE__ */ e(rt, { ...n, ref: a, children: r });
});
Ye.displayName = "Slot";
var rt = De((t, a) => {
  const { children: r, ...n } = t;
  if (He(r)) {
    const l = xr(r), c = br(n, r.props);
    return r.type !== dr && (c.ref = a ? pr(a, l) : l), Pt(r, c);
  }
  return je.count(r) > 1 ? je.only(null) : null;
});
rt.displayName = "SlotClone";
var gr = ({ children: t }) => /* @__PURE__ */ e(Ce, { children: t });
function fr(t) {
  return He(t) && t.type === gr;
}
function br(t, a) {
  const r = { ...a };
  for (const n in a) {
    const l = t[n], c = a[n];
    /^on[A-Z]/.test(n) ? l && c ? r[n] = (...u) => {
      c(...u), l(...u);
    } : l && (r[n] = l) : n === "style" ? r[n] = { ...l, ...c } : n === "className" && (r[n] = [l, c].filter(Boolean).join(" "));
  }
  return { ...t, ...r };
}
function xr(t) {
  let a = Object.getOwnPropertyDescriptor(t.props, "ref")?.get, r = a && "isReactWarning" in a && a.isReactWarning;
  return r ? t.ref : (a = Object.getOwnPropertyDescriptor(t, "ref")?.get, r = a && "isReactWarning" in a && a.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
function zt(t) {
  var a, r, n = "";
  if (typeof t == "string" || typeof t == "number") n += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var l = t.length;
    for (a = 0; a < l; a++) t[a] && (r = zt(t[a])) && (n && (n += " "), n += r);
  } else for (r in t) t[r] && (n && (n += " "), n += r);
  return n;
}
function It() {
  for (var t, a, r = 0, n = "", l = arguments.length; r < l; r++) (t = arguments[r]) && (a = zt(t)) && (n && (n += " "), n += a);
  return n;
}
const vt = (t) => typeof t == "boolean" ? `${t}` : t === 0 ? "0" : t, wt = It, Rt = (t, a) => (r) => {
  var n;
  if (a?.variants == null) return wt(t, r?.class, r?.className);
  const { variants: l, defaultVariants: c } = a, i = Object.keys(l).map((m) => {
    const f = r?.[m], o = c?.[m];
    if (f === null) return null;
    const L = vt(f) || vt(o);
    return l[m][L];
  }), u = r && Object.entries(r).reduce((m, f) => {
    let [o, L] = f;
    return L === void 0 || (m[o] = L), m;
  }, {}), d = a == null || (n = a.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((m, f) => {
    let { class: o, className: L, ...A } = f;
    return Object.entries(A).every((v) => {
      let [C, y] = v;
      return Array.isArray(y) ? y.includes({
        ...c,
        ...u
      }[C]) : {
        ...c,
        ...u
      }[C] === y;
    }) ? [
      ...m,
      o,
      L
    ] : m;
  }, []);
  return wt(t, i, d, r?.class, r?.className);
}, it = "-", yr = (t) => {
  const a = wr(t), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = t;
  return {
    getClassGroupId: (i) => {
      const u = i.split(it);
      return u[0] === "" && u.length !== 1 && u.shift(), Bt(u, a) || vr(i);
    },
    getConflictingClassGroupIds: (i, u) => {
      const d = r[i] || [];
      return u && n[i] ? [...d, ...n[i]] : d;
    }
  };
}, Bt = (t, a) => {
  if (t.length === 0)
    return a.classGroupId;
  const r = t[0], n = a.nextPart.get(r), l = n ? Bt(t.slice(1), n) : void 0;
  if (l)
    return l;
  if (a.validators.length === 0)
    return;
  const c = t.join(it);
  return a.validators.find(({
    validator: i
  }) => i(c))?.classGroupId;
}, Nt = /^\[(.+)\]$/, vr = (t) => {
  if (Nt.test(t)) {
    const a = Nt.exec(t)[1], r = a?.substring(0, a.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, wr = (t) => {
  const {
    theme: a,
    classGroups: r
  } = t, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  for (const l in r)
    at(r[l], n, l, a);
  return n;
}, at = (t, a, r, n) => {
  t.forEach((l) => {
    if (typeof l == "string") {
      const c = l === "" ? a : kt(a, l);
      c.classGroupId = r;
      return;
    }
    if (typeof l == "function") {
      if (Nr(l)) {
        at(l(n), a, r, n);
        return;
      }
      a.validators.push({
        validator: l,
        classGroupId: r
      });
      return;
    }
    Object.entries(l).forEach(([c, i]) => {
      at(i, kt(a, c), r, n);
    });
  });
}, kt = (t, a) => {
  let r = t;
  return a.split(it).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, Nr = (t) => t.isThemeGetter, kr = (t) => {
  if (t < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let a = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const l = (c, i) => {
    r.set(c, i), a++, a > t && (a = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(c) {
      let i = r.get(c);
      if (i !== void 0)
        return i;
      if ((i = n.get(c)) !== void 0)
        return l(c, i), i;
    },
    set(c, i) {
      r.has(c) ? r.set(c, i) : l(c, i);
    }
  };
}, st = "!", nt = ":", Sr = nt.length, Mr = (t) => {
  const {
    prefix: a,
    experimentalParseClassName: r
  } = t;
  let n = (l) => {
    const c = [];
    let i = 0, u = 0, d = 0, m;
    for (let v = 0; v < l.length; v++) {
      let C = l[v];
      if (i === 0 && u === 0) {
        if (C === nt) {
          c.push(l.slice(d, v)), d = v + Sr;
          continue;
        }
        if (C === "/") {
          m = v;
          continue;
        }
      }
      C === "[" ? i++ : C === "]" ? i-- : C === "(" ? u++ : C === ")" && u--;
    }
    const f = c.length === 0 ? l : l.substring(d), o = Cr(f), L = o !== f, A = m && m > d ? m - d : void 0;
    return {
      modifiers: c,
      hasImportantModifier: L,
      baseClassName: o,
      maybePostfixModifierPosition: A
    };
  };
  if (a) {
    const l = a + nt, c = n;
    n = (i) => i.startsWith(l) ? c(i.substring(l.length)) : {
      isExternal: !0,
      modifiers: [],
      hasImportantModifier: !1,
      baseClassName: i,
      maybePostfixModifierPosition: void 0
    };
  }
  if (r) {
    const l = n;
    n = (c) => r({
      className: c,
      parseClassName: l
    });
  }
  return n;
}, Cr = (t) => t.endsWith(st) ? t.substring(0, t.length - 1) : t.startsWith(st) ? t.substring(1) : t, Gr = (t) => {
  const a = Object.fromEntries(t.orderSensitiveModifiers.map((n) => [n, !0]));
  return (n) => {
    if (n.length <= 1)
      return n;
    const l = [];
    let c = [];
    return n.forEach((i) => {
      i[0] === "[" || a[i] ? (l.push(...c.sort(), i), c = []) : c.push(i);
    }), l.push(...c.sort()), l;
  };
}, Ar = (t) => ({
  cache: kr(t.cacheSize),
  parseClassName: Mr(t),
  sortModifiers: Gr(t),
  ...yr(t)
}), Er = /\s+/, Lr = (t, a) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: l,
    sortModifiers: c
  } = a, i = [], u = t.trim().split(Er);
  let d = "";
  for (let m = u.length - 1; m >= 0; m -= 1) {
    const f = u[m], {
      isExternal: o,
      modifiers: L,
      hasImportantModifier: A,
      baseClassName: v,
      maybePostfixModifierPosition: C
    } = r(f);
    if (o) {
      d = f + (d.length > 0 ? " " + d : d);
      continue;
    }
    let y = !!C, R = n(y ? v.substring(0, C) : v);
    if (!R) {
      if (!y) {
        d = f + (d.length > 0 ? " " + d : d);
        continue;
      }
      if (R = n(v), !R) {
        d = f + (d.length > 0 ? " " + d : d);
        continue;
      }
      y = !1;
    }
    const X = c(L).join(":"), Q = A ? X + st : X, k = Q + R;
    if (i.includes(k))
      continue;
    i.push(k);
    const _ = l(R, y);
    for (let N = 0; N < _.length; ++N) {
      const ee = _[N];
      i.push(Q + ee);
    }
    d = f + (d.length > 0 ? " " + d : d);
  }
  return d;
};
function Pr() {
  let t = 0, a, r, n = "";
  for (; t < arguments.length; )
    (a = arguments[t++]) && (r = _t(a)) && (n && (n += " "), n += r);
  return n;
}
const _t = (t) => {
  if (typeof t == "string")
    return t;
  let a, r = "";
  for (let n = 0; n < t.length; n++)
    t[n] && (a = _t(t[n])) && (r && (r += " "), r += a);
  return r;
};
function Tr(t, ...a) {
  let r, n, l, c = i;
  function i(d) {
    const m = a.reduce((f, o) => o(f), t());
    return r = Ar(m), n = r.cache.get, l = r.cache.set, c = u, u(d);
  }
  function u(d) {
    const m = n(d);
    if (m)
      return m;
    const f = Lr(d, r);
    return l(d, f), f;
  }
  return function() {
    return c(Pr.apply(null, arguments));
  };
}
const D = (t) => {
  const a = (r) => r[t] || [];
  return a.isThemeGetter = !0, a;
}, jt = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Dt = /^\((?:(\w[\w-]*):)?(.+)\)$/i, zr = /^\d+\/\d+$/, Ir = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Rr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Br = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/, _r = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, jr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Pe = (t) => zr.test(t), G = (t) => !!t && !Number.isNaN(Number(t)), we = (t) => !!t && Number.isInteger(Number(t)), Je = (t) => t.endsWith("%") && G(t.slice(0, -1)), be = (t) => Ir.test(t), Dr = () => !0, $r = (t) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Rr.test(t) && !Br.test(t)
), $t = () => !1, Or = (t) => _r.test(t), Ur = (t) => jr.test(t), Vr = (t) => !p(t) && !g(t), Wr = (t) => Te(t, Vt, $t), p = (t) => jt.test(t), Me = (t) => Te(t, Wt, $r), Ze = (t) => Te(t, Xr, G), St = (t) => Te(t, Ot, $t), Fr = (t) => Te(t, Ut, Ur), Ve = (t) => Te(t, Ft, Or), g = (t) => Dt.test(t), Be = (t) => ze(t, Wt), Hr = (t) => ze(t, Qr), Mt = (t) => ze(t, Ot), qr = (t) => ze(t, Vt), Yr = (t) => ze(t, Ut), We = (t) => ze(t, Ft, !0), Te = (t, a, r) => {
  const n = jt.exec(t);
  return n ? n[1] ? a(n[1]) : r(n[2]) : !1;
}, ze = (t, a, r = !1) => {
  const n = Dt.exec(t);
  return n ? n[1] ? a(n[1]) : r : !1;
}, Ot = (t) => t === "position" || t === "percentage", Ut = (t) => t === "image" || t === "url", Vt = (t) => t === "length" || t === "size" || t === "bg-size", Wt = (t) => t === "length", Xr = (t) => t === "number", Qr = (t) => t === "family-name", Ft = (t) => t === "shadow", Kr = () => {
  const t = D("color"), a = D("font"), r = D("text"), n = D("font-weight"), l = D("tracking"), c = D("leading"), i = D("breakpoint"), u = D("container"), d = D("spacing"), m = D("radius"), f = D("shadow"), o = D("inset-shadow"), L = D("text-shadow"), A = D("drop-shadow"), v = D("blur"), C = D("perspective"), y = D("aspect"), R = D("ease"), X = D("animate"), Q = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], k = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], _ = () => [...k(), g, p], N = () => ["auto", "hidden", "clip", "visible", "scroll"], ee = () => ["auto", "contain", "none"], b = () => [g, p, d], $ = () => [Pe, "full", "auto", ...b()], he = () => [we, "none", "subgrid", g, p], H = () => ["auto", {
    span: ["full", we, g, p]
  }, we, g, p], K = () => [we, "auto", g, p], oe = () => ["auto", "min", "max", "fr", g, p], pe = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], j = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], w = () => ["auto", ...b()], E = () => [Pe, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...b()], x = () => [t, g, p], q = () => [...k(), Mt, St, {
    position: [g, p]
  }], ye = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], P = () => ["auto", "cover", "contain", qr, Wr, {
    size: [g, p]
  }], T = () => [Je, Be, Me], S = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    m,
    g,
    p
  ], z = () => ["", G, Be, Me], te = () => ["solid", "dashed", "dotted", "double"], I = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], B = () => [G, Je, Mt, St], ge = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    v,
    g,
    p
  ], ie = () => ["none", G, g, p], le = () => ["none", G, g, p], Ie = () => [G, g, p], ke = () => [Pe, "full", ...b()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [be],
      breakpoint: [be],
      color: [Dr],
      container: [be],
      "drop-shadow": [be],
      ease: ["in", "out", "in-out"],
      font: [Vr],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [be],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [be],
      shadow: [be],
      spacing: ["px", G],
      text: [be],
      "text-shadow": [be],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", Pe, p, g, y]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [G, p, g, u]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Q()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Q()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: _()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: N()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": N()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": N()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: ee()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": ee()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": ee()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: $()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": $()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": $()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: $()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: $()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: $()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: $()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: $()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: $()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [we, "auto", g, p]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Pe, "full", "auto", u, ...b()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [G, Pe, "auto", "initial", "none", p]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", G, g, p]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", G, g, p]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [we, "first", "last", "none", g, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": he()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: H()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": K()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": K()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": he()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: H()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": K()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": K()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": oe()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": oe()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: b()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": b()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": b()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...pe(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...j(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...j()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...pe()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...j(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...j(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": pe()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...j(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...j()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: b()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: b()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: b()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: b()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: b()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: b()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: b()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: b()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: b()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: w()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: w()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: w()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: w()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: w()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: w()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: w()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: w()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: w()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": b()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": b()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: E()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [u, "screen", ...E()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          u,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...E()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          u,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [i]
          },
          ...E()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", ...E()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "none", ...E()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", ...E()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, Be, Me]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [n, g, Ze]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Je, p]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Hr, p, a]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [l, g, p]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [G, "none", g, Ze]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          c,
          ...b()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", g, p]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", g, p]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: x()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: x()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...te(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [G, "from-font", "auto", g, Me]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: x()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [G, "auto", g, p]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: b()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", g, p]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", g, p]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: q()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ye()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: P()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, we, g, p],
          radial: ["", g, p],
          conic: [we, g, p]
        }, Yr, Fr]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: x()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: T()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: T()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: T()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: x()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: x()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: x()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: S()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": S()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": S()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": S()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": S()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": S()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": S()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": S()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": S()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": S()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": S()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": S()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": S()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": S()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": S()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: z()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": z()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": z()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": z()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": z()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": z()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": z()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": z()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": z()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": z()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": z()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...te(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...te(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: x()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": x()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": x()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": x()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": x()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": x()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": x()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": x()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": x()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: x()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...te(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [G, g, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", G, Be, Me]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: x()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          f,
          We,
          Ve
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: x()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", o, We, Ve]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": x()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: z()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: x()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [G, Me]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": x()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": z()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": x()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", L, We, Ve]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": x()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [G, g, p]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...I(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": I()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [G]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": B()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": B()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": x()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": x()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": B()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": B()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": x()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": x()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": B()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": B()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": x()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": x()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": B()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": B()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": x()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": x()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": B()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": B()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": x()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": x()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": B()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": B()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": x()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": x()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": B()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": B()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": x()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": x()
      }],
      "mask-image-radial": [{
        "mask-radial": [g, p]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": B()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": B()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": x()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": x()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": k()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [G]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": B()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": B()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": x()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": x()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: q()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ye()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: P()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", g, p]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          g,
          p
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: ge()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [G, g, p]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [G, g, p]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          A,
          We,
          Ve
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": x()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", G, g, p]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [G, g, p]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", G, g, p]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [G, g, p]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", G, g, p]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          g,
          p
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": ge()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [G, g, p]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [G, g, p]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", G, g, p]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [G, g, p]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", G, g, p]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [G, g, p]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [G, g, p]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", G, g, p]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": b()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": b()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": b()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", g, p]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [G, "initial", g, p]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", R, g, p]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [G, g, p]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", X, g, p]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [C, g, p]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": _()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: ie()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": ie()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": ie()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": ie()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: le()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": le()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": le()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": le()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: Ie()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": Ie()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": Ie()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [g, p, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: _()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: ke()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": ke()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": ke()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": ke()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: x()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: x()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", g, p]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": b()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": b()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": b()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": b()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": b()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": b()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": b()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": b()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": b()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": b()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": b()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": b()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": b()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": b()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": b()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": b()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": b()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": b()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", g, p]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...x()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [G, Be, Me, Ze]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...x()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, Jr = /* @__PURE__ */ Tr(Kr);
function Ge(...t) {
  return Jr(It(t));
}
const Zr = Rt(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9 rounded-md"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function xe({
  className: t,
  variant: a,
  size: r,
  asChild: n = !1,
  ...l
}) {
  return /* @__PURE__ */ e(
    n ? Ye : "button",
    {
      "data-slot": "button",
      className: Ge(Zr({ variant: a, size: r, className: t })),
      ...l
    }
  );
}
function W({ className: t, ...a }) {
  return /* @__PURE__ */ e(
    "div",
    {
      "data-slot": "card",
      className: Ge(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border",
        t
      ),
      ...a
    }
  );
}
function de({ className: t, ...a }) {
  return /* @__PURE__ */ e(
    "div",
    {
      "data-slot": "card-header",
      className: Ge(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        t
      ),
      ...a
    }
  );
}
function me({ className: t, ...a }) {
  return /* @__PURE__ */ e(
    "h4",
    {
      "data-slot": "card-title",
      className: Ge("leading-none", t),
      ...a
    }
  );
}
function F({ className: t, ...a }) {
  return /* @__PURE__ */ e(
    "div",
    {
      "data-slot": "card-content",
      className: Ge("px-6 [&:last-child]:pb-6", t),
      ...a
    }
  );
}
function ea({ onStart: t }) {
  return /* @__PURE__ */ e("div", { className: "min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50", children: /* @__PURE__ */ s("div", { className: "max-w-7xl mx-auto px-4 py-12", children: [
    /* @__PURE__ */ s("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ e("div", { className: "flex items-center justify-center mb-6", children: /* @__PURE__ */ e("div", { className: "w-16 h-16 bg-green-600 rounded-full flex items-center justify-center", children: /* @__PURE__ */ e("svg", { className: "w-10 h-10 text-white", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }) }) }) }),
      /* @__PURE__ */ e("h1", { className: "text-6xl text-gray-900 mb-4", children: "MoongGrade" }),
      /* @__PURE__ */ e("p", { className: "text-2xl text-green-600 mb-6", children: "Sort, Grade, Trade, Upgrade." }),
      /* @__PURE__ */ e("p", { className: "text-xl text-gray-600 max-w-3xl mx-auto", children: "AI-Powered Image-Based Quality Classification for Green Gram Export and Local Retail Markets" })
    ] }),
    /* @__PURE__ */ s("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12", children: [
      /* @__PURE__ */ e(W, { className: "border-2 border-green-200 hover:border-green-400 transition-colors", children: /* @__PURE__ */ s(F, { className: "pt-6", children: [
        /* @__PURE__ */ e("div", { className: "w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4", children: /* @__PURE__ */ s("svg", { className: "w-6 h-6 text-green-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" }),
          /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 13a3 3 0 11-6 0 3 3 0 016 0z" })
        ] }) }),
        /* @__PURE__ */ e("h3", { className: "text-gray-900 mb-2", children: "Image Analysis" }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Capture and analyze grain samples with AI-powered computer vision" })
      ] }) }),
      /* @__PURE__ */ e(W, { className: "border-2 border-blue-200 hover:border-blue-400 transition-colors", children: /* @__PURE__ */ s(F, { className: "pt-6", children: [
        /* @__PURE__ */ e("div", { className: "w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4", children: /* @__PURE__ */ e("svg", { className: "w-6 h-6 text-blue-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" }) }) }),
        /* @__PURE__ */ e("h3", { className: "text-gray-900 mb-2", children: "Smart Grading" }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Automatic classification into G1-G4 export and commercial grades" })
      ] }) }),
      /* @__PURE__ */ e(W, { className: "border-2 border-purple-200 hover:border-purple-400 transition-colors", children: /* @__PURE__ */ s(F, { className: "pt-6", children: [
        /* @__PURE__ */ e("div", { className: "w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4", children: /* @__PURE__ */ e("svg", { className: "w-6 h-6 text-purple-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" }) }) }),
        /* @__PURE__ */ e("h3", { className: "text-gray-900 mb-2", children: "Lot Consolidation" }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Multi-sample analysis with AI weighting and worst-case rules" })
      ] }) }),
      /* @__PURE__ */ e(W, { className: "border-2 border-orange-200 hover:border-orange-400 transition-colors", children: /* @__PURE__ */ s(F, { className: "pt-6", children: [
        /* @__PURE__ */ e("div", { className: "w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4", children: /* @__PURE__ */ e("svg", { className: "w-6 h-6 text-orange-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" }) }) }),
        /* @__PURE__ */ e("h3", { className: "text-gray-900 mb-2", children: "Buyer Reports" }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Professional PDF reports with complete quality documentation" })
      ] }) })
    ] }),
    /* @__PURE__ */ s("div", { className: "bg-white rounded-lg shadow-lg p-8 mb-12", children: [
      /* @__PURE__ */ e("h2", { className: "text-2xl text-gray-900 mb-6 text-center", children: "Core Principles" }),
      /* @__PURE__ */ s("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ s("div", { className: "text-center", children: [
          /* @__PURE__ */ e("div", { className: "w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ e("span", { className: "text-2xl text-green-600", children: "✓" }) }),
          /* @__PURE__ */ e("h3", { className: "text-gray-900 mb-2", children: "Never Reject" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Always classify into one grade. No sample is rejected." })
        ] }),
        /* @__PURE__ */ s("div", { className: "text-center", children: [
          /* @__PURE__ */ e("div", { className: "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ e("span", { className: "text-2xl text-blue-600", children: "⚖" }) }),
          /* @__PURE__ */ e("h3", { className: "text-gray-900 mb-2", children: "Transparent Scoring" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Clear criteria with confidence scores and explanations." })
        ] }),
        /* @__PURE__ */ s("div", { className: "text-center", children: [
          /* @__PURE__ */ e("div", { className: "w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ e("span", { className: "text-2xl text-purple-600", children: "🛡" }) }),
          /* @__PURE__ */ e("h3", { className: "text-gray-900 mb-2", children: "Buyer Protection" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Worst-case rules ensure quality consistency and trust." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: "text-center", children: [
      /* @__PURE__ */ s(
        xe,
        {
          onClick: t,
          className: "bg-green-600 hover:bg-green-700 text-white px-12 py-6 text-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105",
          children: [
            /* @__PURE__ */ e("svg", { className: "w-6 h-6 mr-3", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 10V3L4 14h7v7l9-11h-7z" }) }),
            "Start Quality Analysis"
          ]
        }
      ),
      /* @__PURE__ */ e("p", { className: "text-sm text-gray-500 mt-4", children: "Upload a single sample image for instant AI-powered grading" })
    ] }),
    /* @__PURE__ */ s("div", { className: "mt-16 bg-white rounded-lg shadow-lg p-8", children: [
      /* @__PURE__ */ e("h2", { className: "text-2xl text-gray-900 mb-6 text-center", children: "By The Numbers" }),
      /* @__PURE__ */ s("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: [
        /* @__PURE__ */ s("div", { className: "text-center", children: [
          /* @__PURE__ */ e("div", { className: "text-4xl text-green-600 mb-2", children: "4" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Grade Classifications" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: "G1 to G4" })
        ] }),
        /* @__PURE__ */ s("div", { className: "text-center", children: [
          /* @__PURE__ */ e("div", { className: "text-4xl text-blue-600 mb-2", children: "5" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Quality Parameters" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: "Comprehensive Analysis" })
        ] }),
        /* @__PURE__ */ s("div", { className: "text-center", children: [
          /* @__PURE__ */ e("div", { className: "text-4xl text-purple-600 mb-2", children: "94%+" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "AI Confidence" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: "Typical Accuracy" })
        ] }),
        /* @__PURE__ */ s("div", { className: "text-center", children: [
          /* @__PURE__ */ e("div", { className: "text-4xl text-orange-600 mb-2", children: "<30s" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Analysis Time" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: "Fast Results" })
        ] })
      ] })
    ] })
  ] }) });
}
const ta = Rt(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function ue({
  className: t,
  variant: a,
  asChild: r = !1,
  ...n
}) {
  return /* @__PURE__ */ e(
    r ? Ye : "span",
    {
      "data-slot": "badge",
      className: Ge(ta({ variant: a }), t),
      ...n
    }
  );
}
const ra = globalThis.__GLOBALS__.ReactDOM, { createPortal: Cs, findDOMNode: Gs, flushSync: As, hydrate: Es, render: Ls, unmountComponentAtNode: Ps, unstable_batchedUpdates: Ts, unstable_renderSubtreeIntoContainer: zs, version: Is } = globalThis.__GLOBALS__.ReactDOM;
function aa(t) {
  if (typeof document > "u") return;
  let a = document.head || document.getElementsByTagName("head")[0], r = document.createElement("style");
  r.type = "text/css", a.appendChild(r), r.styleSheet ? r.styleSheet.cssText = t : r.appendChild(document.createTextNode(t));
}
const sa = (t) => {
  switch (t) {
    case "success":
      return ia;
    case "info":
      return ca;
    case "warning":
      return la;
    case "error":
      return da;
    default:
      return null;
  }
}, na = Array(12).fill(0), oa = ({ visible: t, className: a }) => /* @__PURE__ */ h.createElement("div", {
  className: [
    "sonner-loading-wrapper",
    a
  ].filter(Boolean).join(" "),
  "data-visible": t
}, /* @__PURE__ */ h.createElement("div", {
  className: "sonner-spinner"
}, na.map((r, n) => /* @__PURE__ */ h.createElement("div", {
  className: "sonner-loading-bar",
  key: `spinner-bar-${n}`
})))), ia = /* @__PURE__ */ h.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ h.createElement("path", {
  fillRule: "evenodd",
  d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
  clipRule: "evenodd"
})), la = /* @__PURE__ */ h.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ h.createElement("path", {
  fillRule: "evenodd",
  d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
  clipRule: "evenodd"
})), ca = /* @__PURE__ */ h.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ h.createElement("path", {
  fillRule: "evenodd",
  d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
  clipRule: "evenodd"
})), da = /* @__PURE__ */ h.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ h.createElement("path", {
  fillRule: "evenodd",
  d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
  clipRule: "evenodd"
})), ma = /* @__PURE__ */ h.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: "12",
  height: "12",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /* @__PURE__ */ h.createElement("line", {
  x1: "18",
  y1: "6",
  x2: "6",
  y2: "18"
}), /* @__PURE__ */ h.createElement("line", {
  x1: "6",
  y1: "6",
  x2: "18",
  y2: "18"
})), ua = () => {
  const [t, a] = h.useState(document.hidden);
  return h.useEffect(() => {
    const r = () => {
      a(document.hidden);
    };
    return document.addEventListener("visibilitychange", r), () => window.removeEventListener("visibilitychange", r);
  }, []), t;
};
let ot = 1;
class ha {
  constructor() {
    this.subscribe = (a) => (this.subscribers.push(a), () => {
      const r = this.subscribers.indexOf(a);
      this.subscribers.splice(r, 1);
    }), this.publish = (a) => {
      this.subscribers.forEach((r) => r(a));
    }, this.addToast = (a) => {
      this.publish(a), this.toasts = [
        ...this.toasts,
        a
      ];
    }, this.create = (a) => {
      var r;
      const { message: n, ...l } = a, c = typeof a?.id == "number" || ((r = a.id) == null ? void 0 : r.length) > 0 ? a.id : ot++, i = this.toasts.find((d) => d.id === c), u = a.dismissible === void 0 ? !0 : a.dismissible;
      return this.dismissedToasts.has(c) && this.dismissedToasts.delete(c), i ? this.toasts = this.toasts.map((d) => d.id === c ? (this.publish({
        ...d,
        ...a,
        id: c,
        title: n
      }), {
        ...d,
        ...a,
        id: c,
        dismissible: u,
        title: n
      }) : d) : this.addToast({
        title: n,
        ...l,
        dismissible: u,
        id: c
      }), c;
    }, this.dismiss = (a) => (a ? (this.dismissedToasts.add(a), requestAnimationFrame(() => this.subscribers.forEach((r) => r({
      id: a,
      dismiss: !0
    })))) : this.toasts.forEach((r) => {
      this.subscribers.forEach((n) => n({
        id: r.id,
        dismiss: !0
      }));
    }), a), this.message = (a, r) => this.create({
      ...r,
      message: a
    }), this.error = (a, r) => this.create({
      ...r,
      message: a,
      type: "error"
    }), this.success = (a, r) => this.create({
      ...r,
      type: "success",
      message: a
    }), this.info = (a, r) => this.create({
      ...r,
      type: "info",
      message: a
    }), this.warning = (a, r) => this.create({
      ...r,
      type: "warning",
      message: a
    }), this.loading = (a, r) => this.create({
      ...r,
      type: "loading",
      message: a
    }), this.promise = (a, r) => {
      if (!r)
        return;
      let n;
      r.loading !== void 0 && (n = this.create({
        ...r,
        promise: a,
        type: "loading",
        message: r.loading,
        description: typeof r.description != "function" ? r.description : void 0
      }));
      const l = Promise.resolve(a instanceof Function ? a() : a);
      let c = n !== void 0, i;
      const u = l.then(async (m) => {
        if (i = [
          "resolve",
          m
        ], h.isValidElement(m))
          c = !1, this.create({
            id: n,
            type: "default",
            message: m
          });
        else if (ga(m) && !m.ok) {
          c = !1;
          const o = typeof r.error == "function" ? await r.error(`HTTP error! status: ${m.status}`) : r.error, L = typeof r.description == "function" ? await r.description(`HTTP error! status: ${m.status}`) : r.description, v = typeof o == "object" && !h.isValidElement(o) ? o : {
            message: o
          };
          this.create({
            id: n,
            type: "error",
            description: L,
            ...v
          });
        } else if (m instanceof Error) {
          c = !1;
          const o = typeof r.error == "function" ? await r.error(m) : r.error, L = typeof r.description == "function" ? await r.description(m) : r.description, v = typeof o == "object" && !h.isValidElement(o) ? o : {
            message: o
          };
          this.create({
            id: n,
            type: "error",
            description: L,
            ...v
          });
        } else if (r.success !== void 0) {
          c = !1;
          const o = typeof r.success == "function" ? await r.success(m) : r.success, L = typeof r.description == "function" ? await r.description(m) : r.description, v = typeof o == "object" && !h.isValidElement(o) ? o : {
            message: o
          };
          this.create({
            id: n,
            type: "success",
            description: L,
            ...v
          });
        }
      }).catch(async (m) => {
        if (i = [
          "reject",
          m
        ], r.error !== void 0) {
          c = !1;
          const f = typeof r.error == "function" ? await r.error(m) : r.error, o = typeof r.description == "function" ? await r.description(m) : r.description, A = typeof f == "object" && !h.isValidElement(f) ? f : {
            message: f
          };
          this.create({
            id: n,
            type: "error",
            description: o,
            ...A
          });
        }
      }).finally(() => {
        c && (this.dismiss(n), n = void 0), r.finally == null || r.finally.call(r);
      }), d = () => new Promise((m, f) => u.then(() => i[0] === "reject" ? f(i[1]) : m(i[1])).catch(f));
      return typeof n != "string" && typeof n != "number" ? {
        unwrap: d
      } : Object.assign(n, {
        unwrap: d
      });
    }, this.custom = (a, r) => {
      const n = r?.id || ot++;
      return this.create({
        jsx: a(n),
        id: n,
        ...r
      }), n;
    }, this.getActiveToasts = () => this.toasts.filter((a) => !this.dismissedToasts.has(a.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
  }
}
const Y = new ha(), pa = (t, a) => {
  const r = a?.id || ot++;
  return Y.addToast({
    title: t,
    ...a,
    id: r
  }), r;
}, ga = (t) => t && typeof t == "object" && "ok" in t && typeof t.ok == "boolean" && "status" in t && typeof t.status == "number", fa = pa, ba = () => Y.toasts, xa = () => Y.getActiveToasts(), Ct = Object.assign(fa, {
  success: Y.success,
  info: Y.info,
  warning: Y.warning,
  error: Y.error,
  custom: Y.custom,
  message: Y.message,
  promise: Y.promise,
  dismiss: Y.dismiss,
  loading: Y.loading
}, {
  getHistory: ba,
  getToasts: xa
});
aa("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}[data-sonner-toaster][data-lifted=true]{transform:translateY(-8px)}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function Fe(t) {
  return t.label !== void 0;
}
const ya = 3, va = "24px", wa = "16px", Gt = 4e3, Na = 356, ka = 14, Sa = 45, Ma = 200;
function ce(...t) {
  return t.filter(Boolean).join(" ");
}
function Ca(t) {
  const [a, r] = t.split("-"), n = [];
  return a && n.push(a), r && n.push(r), n;
}
const Ga = (t) => {
  var a, r, n, l, c, i, u, d, m;
  const { invert: f, toast: o, unstyled: L, interacting: A, setHeights: v, visibleToasts: C, heights: y, index: R, toasts: X, expanded: Q, removeToast: k, defaultRichColors: _, closeButton: N, style: ee, cancelButtonStyle: b, actionButtonStyle: $, className: he = "", descriptionClassName: H = "", duration: K, position: oe, gap: pe, expandByDefault: j, classNames: w, icons: E, closeButtonAriaLabel: x = "Close toast" } = t, [q, ye] = h.useState(null), [P, T] = h.useState(null), [S, z] = h.useState(!1), [te, I] = h.useState(!1), [B, ge] = h.useState(!1), [ie, le] = h.useState(!1), [Ie, ke] = h.useState(!1), [Kt, Xe] = h.useState(0), [Jt, dt] = h.useState(0), Re = h.useRef(o.duration || K || Gt), mt = h.useRef(null), fe = h.useRef(null), Zt = R === 0, er = R + 1 <= C, J = o.type, Ae = o.dismissible !== !1, tr = o.className || "", rr = o.descriptionClassName || "", $e = h.useMemo(() => y.findIndex((M) => M.toastId === o.id) || 0, [
    y,
    o.id
  ]), ar = h.useMemo(() => {
    var M;
    return (M = o.closeButton) != null ? M : N;
  }, [
    o.closeButton,
    N
  ]), ut = h.useMemo(() => o.duration || K || Gt, [
    o.duration,
    K
  ]), Qe = h.useRef(0), Ee = h.useRef(0), ht = h.useRef(0), Le = h.useRef(null), [sr, nr] = oe.split("-"), pt = h.useMemo(() => y.reduce((M, O, V) => V >= $e ? M : M + O.height, 0), [
    y,
    $e
  ]), gt = ua(), or = o.invert || f, Ke = J === "loading";
  Ee.current = h.useMemo(() => $e * pe + pt, [
    $e,
    pt
  ]), h.useEffect(() => {
    Re.current = ut;
  }, [
    ut
  ]), h.useEffect(() => {
    z(!0);
  }, []), h.useEffect(() => {
    const M = fe.current;
    if (M) {
      const O = M.getBoundingClientRect().height;
      return dt(O), v((V) => [
        {
          toastId: o.id,
          height: O,
          position: o.position
        },
        ...V
      ]), () => v((V) => V.filter((Z) => Z.toastId !== o.id));
    }
  }, [
    v,
    o.id
  ]), h.useLayoutEffect(() => {
    if (!S) return;
    const M = fe.current, O = M.style.height;
    M.style.height = "auto";
    const V = M.getBoundingClientRect().height;
    M.style.height = O, dt(V), v((Z) => Z.find((U) => U.toastId === o.id) ? Z.map((U) => U.toastId === o.id ? {
      ...U,
      height: V
    } : U) : [
      {
        toastId: o.id,
        height: V,
        position: o.position
      },
      ...Z
    ]);
  }, [
    S,
    o.title,
    o.description,
    v,
    o.id
  ]);
  const ve = h.useCallback(() => {
    I(!0), Xe(Ee.current), v((M) => M.filter((O) => O.toastId !== o.id)), setTimeout(() => {
      k(o);
    }, Ma);
  }, [
    o,
    k,
    v,
    Ee
  ]);
  h.useEffect(() => {
    if (o.promise && J === "loading" || o.duration === 1 / 0 || o.type === "loading") return;
    let M;
    return Q || A || gt ? (() => {
      if (ht.current < Qe.current) {
        const Z = (/* @__PURE__ */ new Date()).getTime() - Qe.current;
        Re.current = Re.current - Z;
      }
      ht.current = (/* @__PURE__ */ new Date()).getTime();
    })() : (() => {
      Re.current !== 1 / 0 && (Qe.current = (/* @__PURE__ */ new Date()).getTime(), M = setTimeout(() => {
        o.onAutoClose == null || o.onAutoClose.call(o, o), ve();
      }, Re.current));
    })(), () => clearTimeout(M);
  }, [
    Q,
    A,
    o,
    J,
    gt,
    ve
  ]), h.useEffect(() => {
    o.delete && ve();
  }, [
    ve,
    o.delete
  ]);
  function ir() {
    var M;
    if (E?.loading) {
      var O;
      return /* @__PURE__ */ h.createElement("div", {
        className: ce(w?.loader, o == null || (O = o.classNames) == null ? void 0 : O.loader, "sonner-loader"),
        "data-visible": J === "loading"
      }, E.loading);
    }
    return /* @__PURE__ */ h.createElement(oa, {
      className: ce(w?.loader, o == null || (M = o.classNames) == null ? void 0 : M.loader),
      visible: J === "loading"
    });
  }
  const lr = o.icon || E?.[J] || sa(J);
  var ft, bt;
  return /* @__PURE__ */ h.createElement("li", {
    tabIndex: 0,
    ref: fe,
    className: ce(he, tr, w?.toast, o == null || (a = o.classNames) == null ? void 0 : a.toast, w?.default, w?.[J], o == null || (r = o.classNames) == null ? void 0 : r[J]),
    "data-sonner-toast": "",
    "data-rich-colors": (ft = o.richColors) != null ? ft : _,
    "data-styled": !(o.jsx || o.unstyled || L),
    "data-mounted": S,
    "data-promise": !!o.promise,
    "data-swiped": Ie,
    "data-removed": te,
    "data-visible": er,
    "data-y-position": sr,
    "data-x-position": nr,
    "data-index": R,
    "data-front": Zt,
    "data-swiping": B,
    "data-dismissible": Ae,
    "data-type": J,
    "data-invert": or,
    "data-swipe-out": ie,
    "data-swipe-direction": P,
    "data-expanded": !!(Q || j && S),
    style: {
      "--index": R,
      "--toasts-before": R,
      "--z-index": X.length - R,
      "--offset": `${te ? Kt : Ee.current}px`,
      "--initial-height": j ? "auto" : `${Jt}px`,
      ...ee,
      ...o.style
    },
    onDragEnd: () => {
      ge(!1), ye(null), Le.current = null;
    },
    onPointerDown: (M) => {
      Ke || !Ae || (mt.current = /* @__PURE__ */ new Date(), Xe(Ee.current), M.target.setPointerCapture(M.pointerId), M.target.tagName !== "BUTTON" && (ge(!0), Le.current = {
        x: M.clientX,
        y: M.clientY
      }));
    },
    onPointerUp: () => {
      var M, O, V;
      if (ie || !Ae) return;
      Le.current = null;
      const Z = Number(((M = fe.current) == null ? void 0 : M.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0), Oe = Number(((O = fe.current) == null ? void 0 : O.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0), U = (/* @__PURE__ */ new Date()).getTime() - ((V = mt.current) == null ? void 0 : V.getTime()), re = q === "x" ? Z : Oe, Ue = Math.abs(re) / U;
      if (Math.abs(re) >= Sa || Ue > 0.11) {
        Xe(Ee.current), o.onDismiss == null || o.onDismiss.call(o, o), T(q === "x" ? Z > 0 ? "right" : "left" : Oe > 0 ? "down" : "up"), ve(), le(!0);
        return;
      } else {
        var se, ne;
        (se = fe.current) == null || se.style.setProperty("--swipe-amount-x", "0px"), (ne = fe.current) == null || ne.style.setProperty("--swipe-amount-y", "0px");
      }
      ke(!1), ge(!1), ye(null);
    },
    onPointerMove: (M) => {
      var O, V, Z;
      if (!Le.current || !Ae || ((O = window.getSelection()) == null ? void 0 : O.toString().length) > 0) return;
      const U = M.clientY - Le.current.y, re = M.clientX - Le.current.x;
      var Ue;
      const se = (Ue = t.swipeDirections) != null ? Ue : Ca(oe);
      !q && (Math.abs(re) > 1 || Math.abs(U) > 1) && ye(Math.abs(re) > Math.abs(U) ? "x" : "y");
      let ne = {
        x: 0,
        y: 0
      };
      const xt = (Se) => 1 / (1.5 + Math.abs(Se) / 20);
      if (q === "y") {
        if (se.includes("top") || se.includes("bottom"))
          if (se.includes("top") && U < 0 || se.includes("bottom") && U > 0)
            ne.y = U;
          else {
            const Se = U * xt(U);
            ne.y = Math.abs(Se) < Math.abs(U) ? Se : U;
          }
      } else if (q === "x" && (se.includes("left") || se.includes("right")))
        if (se.includes("left") && re < 0 || se.includes("right") && re > 0)
          ne.x = re;
        else {
          const Se = re * xt(re);
          ne.x = Math.abs(Se) < Math.abs(re) ? Se : re;
        }
      (Math.abs(ne.x) > 0 || Math.abs(ne.y) > 0) && ke(!0), (V = fe.current) == null || V.style.setProperty("--swipe-amount-x", `${ne.x}px`), (Z = fe.current) == null || Z.style.setProperty("--swipe-amount-y", `${ne.y}px`);
    }
  }, ar && !o.jsx && J !== "loading" ? /* @__PURE__ */ h.createElement("button", {
    "aria-label": x,
    "data-disabled": Ke,
    "data-close-button": !0,
    onClick: Ke || !Ae ? () => {
    } : () => {
      ve(), o.onDismiss == null || o.onDismiss.call(o, o);
    },
    className: ce(w?.closeButton, o == null || (n = o.classNames) == null ? void 0 : n.closeButton)
  }, (bt = E?.close) != null ? bt : ma) : null, (J || o.icon || o.promise) && o.icon !== null && (E?.[J] !== null || o.icon) ? /* @__PURE__ */ h.createElement("div", {
    "data-icon": "",
    className: ce(w?.icon, o == null || (l = o.classNames) == null ? void 0 : l.icon)
  }, o.promise || o.type === "loading" && !o.icon ? o.icon || ir() : null, o.type !== "loading" ? lr : null) : null, /* @__PURE__ */ h.createElement("div", {
    "data-content": "",
    className: ce(w?.content, o == null || (c = o.classNames) == null ? void 0 : c.content)
  }, /* @__PURE__ */ h.createElement("div", {
    "data-title": "",
    className: ce(w?.title, o == null || (i = o.classNames) == null ? void 0 : i.title)
  }, o.jsx ? o.jsx : typeof o.title == "function" ? o.title() : o.title), o.description ? /* @__PURE__ */ h.createElement("div", {
    "data-description": "",
    className: ce(H, rr, w?.description, o == null || (u = o.classNames) == null ? void 0 : u.description)
  }, typeof o.description == "function" ? o.description() : o.description) : null), /* @__PURE__ */ h.isValidElement(o.cancel) ? o.cancel : o.cancel && Fe(o.cancel) ? /* @__PURE__ */ h.createElement("button", {
    "data-button": !0,
    "data-cancel": !0,
    style: o.cancelButtonStyle || b,
    onClick: (M) => {
      Fe(o.cancel) && Ae && (o.cancel.onClick == null || o.cancel.onClick.call(o.cancel, M), ve());
    },
    className: ce(w?.cancelButton, o == null || (d = o.classNames) == null ? void 0 : d.cancelButton)
  }, o.cancel.label) : null, /* @__PURE__ */ h.isValidElement(o.action) ? o.action : o.action && Fe(o.action) ? /* @__PURE__ */ h.createElement("button", {
    "data-button": !0,
    "data-action": !0,
    style: o.actionButtonStyle || $,
    onClick: (M) => {
      Fe(o.action) && (o.action.onClick == null || o.action.onClick.call(o.action, M), !M.defaultPrevented && ve());
    },
    className: ce(w?.actionButton, o == null || (m = o.classNames) == null ? void 0 : m.actionButton)
  }, o.action.label) : null);
};
function At() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const t = document.documentElement.getAttribute("dir");
  return t === "auto" || !t ? window.getComputedStyle(document.documentElement).direction : t;
}
function Aa(t, a) {
  const r = {};
  return [
    t,
    a
  ].forEach((n, l) => {
    const c = l === 1, i = c ? "--mobile-offset" : "--offset", u = c ? wa : va;
    function d(m) {
      [
        "top",
        "right",
        "bottom",
        "left"
      ].forEach((f) => {
        r[`${i}-${f}`] = typeof m == "number" ? `${m}px` : m;
      });
    }
    typeof n == "number" || typeof n == "string" ? d(n) : typeof n == "object" ? [
      "top",
      "right",
      "bottom",
      "left"
    ].forEach((m) => {
      n[m] === void 0 ? r[`${i}-${m}`] = u : r[`${i}-${m}`] = typeof n[m] == "number" ? `${n[m]}px` : n[m];
    }) : d(u);
  }), r;
}
const Ea = /* @__PURE__ */ h.forwardRef(function(a, r) {
  const { invert: n, position: l = "bottom-right", hotkey: c = [
    "altKey",
    "KeyT"
  ], expand: i, closeButton: u, className: d, offset: m, mobileOffset: f, theme: o = "light", richColors: L, duration: A, style: v, visibleToasts: C = ya, toastOptions: y, dir: R = At(), gap: X = ka, icons: Q, containerAriaLabel: k = "Notifications" } = a, [_, N] = h.useState([]), ee = h.useMemo(() => Array.from(new Set([
    l
  ].concat(_.filter((P) => P.position).map((P) => P.position)))), [
    _,
    l
  ]), [b, $] = h.useState([]), [he, H] = h.useState(!1), [K, oe] = h.useState(!1), [pe, j] = h.useState(o !== "system" ? o : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), w = h.useRef(null), E = c.join("+").replace(/Key/g, "").replace(/Digit/g, ""), x = h.useRef(null), q = h.useRef(!1), ye = h.useCallback((P) => {
    N((T) => {
      var S;
      return (S = T.find((z) => z.id === P.id)) != null && S.delete || Y.dismiss(P.id), T.filter(({ id: z }) => z !== P.id);
    });
  }, []);
  return h.useEffect(() => Y.subscribe((P) => {
    if (P.dismiss) {
      requestAnimationFrame(() => {
        N((T) => T.map((S) => S.id === P.id ? {
          ...S,
          delete: !0
        } : S));
      });
      return;
    }
    setTimeout(() => {
      ra.flushSync(() => {
        N((T) => {
          const S = T.findIndex((z) => z.id === P.id);
          return S !== -1 ? [
            ...T.slice(0, S),
            {
              ...T[S],
              ...P
            },
            ...T.slice(S + 1)
          ] : [
            P,
            ...T
          ];
        });
      });
    });
  }), [
    _
  ]), h.useEffect(() => {
    if (o !== "system") {
      j(o);
      return;
    }
    if (o === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? j("dark") : j("light")), typeof window > "u") return;
    const P = window.matchMedia("(prefers-color-scheme: dark)");
    try {
      P.addEventListener("change", ({ matches: T }) => {
        j(T ? "dark" : "light");
      });
    } catch {
      P.addListener(({ matches: S }) => {
        try {
          j(S ? "dark" : "light");
        } catch (z) {
          console.error(z);
        }
      });
    }
  }, [
    o
  ]), h.useEffect(() => {
    _.length <= 1 && H(!1);
  }, [
    _
  ]), h.useEffect(() => {
    const P = (T) => {
      var S;
      if (c.every((I) => T[I] || T.code === I)) {
        var te;
        H(!0), (te = w.current) == null || te.focus();
      }
      T.code === "Escape" && (document.activeElement === w.current || (S = w.current) != null && S.contains(document.activeElement)) && H(!1);
    };
    return document.addEventListener("keydown", P), () => document.removeEventListener("keydown", P);
  }, [
    c
  ]), h.useEffect(() => {
    if (w.current)
      return () => {
        x.current && (x.current.focus({
          preventScroll: !0
        }), x.current = null, q.current = !1);
      };
  }, [
    w.current
  ]), // Remove item from normal navigation flow, only available via hotkey
  /* @__PURE__ */ h.createElement("section", {
    ref: r,
    "aria-label": `${k} ${E}`,
    tabIndex: -1,
    "aria-live": "polite",
    "aria-relevant": "additions text",
    "aria-atomic": "false",
    suppressHydrationWarning: !0
  }, ee.map((P, T) => {
    var S;
    const [z, te] = P.split("-");
    return _.length ? /* @__PURE__ */ h.createElement("ol", {
      key: P,
      dir: R === "auto" ? At() : R,
      tabIndex: -1,
      ref: w,
      className: d,
      "data-sonner-toaster": !0,
      "data-sonner-theme": pe,
      "data-y-position": z,
      "data-lifted": he && _.length > 1 && !i,
      "data-x-position": te,
      style: {
        "--front-toast-height": `${((S = b[0]) == null ? void 0 : S.height) || 0}px`,
        "--width": `${Na}px`,
        "--gap": `${X}px`,
        ...v,
        ...Aa(m, f)
      },
      onBlur: (I) => {
        q.current && !I.currentTarget.contains(I.relatedTarget) && (q.current = !1, x.current && (x.current.focus({
          preventScroll: !0
        }), x.current = null));
      },
      onFocus: (I) => {
        I.target instanceof HTMLElement && I.target.dataset.dismissible === "false" || q.current || (q.current = !0, x.current = I.relatedTarget);
      },
      onMouseEnter: () => H(!0),
      onMouseMove: () => H(!0),
      onMouseLeave: () => {
        K || H(!1);
      },
      onDragEnd: () => H(!1),
      onPointerDown: (I) => {
        I.target instanceof HTMLElement && I.target.dataset.dismissible === "false" || oe(!0);
      },
      onPointerUp: () => oe(!1)
    }, _.filter((I) => !I.position && T === 0 || I.position === P).map((I, B) => {
      var ge, ie;
      return /* @__PURE__ */ h.createElement(Ga, {
        key: I.id,
        icons: Q,
        index: B,
        toast: I,
        defaultRichColors: L,
        duration: (ge = y?.duration) != null ? ge : A,
        className: y?.className,
        descriptionClassName: y?.descriptionClassName,
        invert: n,
        visibleToasts: C,
        closeButton: (ie = y?.closeButton) != null ? ie : u,
        interacting: K,
        position: P,
        style: y?.style,
        unstyled: y?.unstyled,
        classNames: y?.classNames,
        cancelButtonStyle: y?.cancelButtonStyle,
        actionButtonStyle: y?.actionButtonStyle,
        closeButtonAriaLabel: y?.closeButtonAriaLabel,
        removeToast: ye,
        toasts: _.filter((le) => le.position == I.position),
        heights: b.filter((le) => le.position == I.position),
        setHeights: $,
        expandByDefault: i,
        gap: X,
        expanded: he,
        swipeDirections: a.swipeDirections
      });
    })) : null;
  }));
});
function La({ onComplete: t, onBack: a }) {
  const [r, n] = ae(null), [l, c] = ae(!1), i = hr(null), u = (C) => {
    if (!C) return;
    if (!C.type.startsWith("image/")) {
      Ct.error("Please upload a valid image file (JPG, PNG, JPEG)");
      return;
    }
    if (C.size > 10 * 1024 * 1024) {
      Ct.error("File size too large. Please upload an image under 10MB.");
      return;
    }
    const R = {
      position: "Single Sample",
      imageUrl: URL.createObjectURL(C),
      fileName: C.name,
      uploadTime: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    };
    n(R);
  }, d = (C) => {
    const y = C.target.files?.[0];
    y && u(y), C.target.value = "";
  }, m = () => {
    i.current?.click();
  }, f = (C) => {
    C.preventDefault(), c(!1);
    const y = C.dataTransfer.files?.[0];
    y && y.type.startsWith("image/") && u(y);
  }, o = (C) => {
    C.preventDefault(), c(!0);
  }, L = () => {
    c(!1);
  }, A = () => {
    r?.imageUrl && URL.revokeObjectURL(r.imageUrl), n(null);
  }, v = () => {
    r && t([r]);
  };
  return /* @__PURE__ */ e("div", { className: "min-h-screen bg-gray-50 py-8", children: /* @__PURE__ */ s("div", { className: "max-w-4xl mx-auto px-4", children: [
    /* @__PURE__ */ s("div", { className: "mb-8", children: [
      /* @__PURE__ */ s(
        xe,
        {
          variant: "outline",
          onClick: a,
          className: "mb-4",
          children: [
            /* @__PURE__ */ e("svg", { className: "w-4 h-4 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 19l-7-7 7-7" }) }),
            "Back to Home"
          ]
        }
      ),
      /* @__PURE__ */ e("h1", { className: "text-4xl text-gray-900 mb-2", children: "Capture Sample Image" }),
      /* @__PURE__ */ e("p", { className: "text-gray-600", children: "Upload a single sample image of Moong Dal for quality analysis" })
    ] }),
    /* @__PURE__ */ s(W, { className: "mb-8", children: [
      /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Sample Upload" }) }),
      /* @__PURE__ */ e(F, { children: r ? /* @__PURE__ */ s("div", { className: "space-y-4", children: [
        /* @__PURE__ */ s("div", { className: "relative rounded-lg overflow-hidden bg-gray-100", children: [
          /* @__PURE__ */ e(
            "img",
            {
              src: r.imageUrl,
              alt: "Sample",
              className: "w-full h-auto max-h-96 object-contain mx-auto"
            }
          ),
          /* @__PURE__ */ e("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ s(ue, { className: "bg-green-600 text-white", children: [
            /* @__PURE__ */ e("svg", { className: "w-3 h-3 mr-1", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 13l4 4L19 7" }) }),
            "Image Uploaded"
          ] }) })
        ] }),
        /* @__PURE__ */ e("div", { className: "bg-gray-50 rounded-lg p-4", children: /* @__PURE__ */ s("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ s("div", { children: [
            /* @__PURE__ */ e("p", { className: "text-sm text-gray-900 truncate max-w-md", children: r.fileName }),
            /* @__PURE__ */ s("p", { className: "text-xs text-gray-500", children: [
              "Uploaded at ",
              r.uploadTime
            ] })
          ] }),
          /* @__PURE__ */ s(
            xe,
            {
              variant: "outline",
              size: "sm",
              onClick: A,
              className: "text-red-600 hover:text-red-700",
              children: [
                /* @__PURE__ */ e("svg", { className: "w-4 h-4 mr-1", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" }) }),
                "Remove"
              ]
            }
          )
        ] }) })
      ] }) : /* @__PURE__ */ e(
        "div",
        {
          onDrop: f,
          onDragOver: o,
          onDragLeave: L,
          className: `border-2 border-dashed rounded-lg p-12 text-center transition-all ${l ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-gray-400"}`,
          children: /* @__PURE__ */ s("div", { className: "flex flex-col items-center space-y-4", children: [
            /* @__PURE__ */ e("div", { className: "w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center", children: /* @__PURE__ */ s("svg", { className: "w-10 h-10 text-gray-400", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" }),
              /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 13a3 3 0 11-6 0 3 3 0 016 0z" })
            ] }) }),
            /* @__PURE__ */ s("div", { children: [
              /* @__PURE__ */ e("h3", { className: "text-xl text-gray-900 mb-2", children: l ? "Drop image here" : "Upload Sample Image" }),
              /* @__PURE__ */ e("p", { className: "text-sm text-gray-500 mb-4", children: "Drag and drop or click to browse" })
            ] }),
            /* @__PURE__ */ s("label", { className: "cursor-pointer", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  onChange: d,
                  className: "hidden",
                  ref: i
                }
              ),
              /* @__PURE__ */ s(xe, { className: "bg-green-600 hover:bg-green-700 text-white", onClick: m, children: [
                /* @__PURE__ */ e("svg", { className: "w-5 h-5 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" }) }),
                "Browse Files"
              ] })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-xs text-gray-400", children: "Supported formats: JPG, PNG, JPEG" })
          ] })
        }
      ) })
    ] }),
    /* @__PURE__ */ s(W, { className: "mb-8 border-blue-200 bg-blue-50", children: [
      /* @__PURE__ */ e(de, { children: /* @__PURE__ */ s(me, { className: "flex items-center text-blue-900", children: [
        /* @__PURE__ */ e("svg", { className: "w-5 h-5 mr-2 text-blue-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }) }),
        "Sample Preparation Guidelines"
      ] }) }),
      /* @__PURE__ */ e(F, { children: /* @__PURE__ */ s("ul", { className: "space-y-2 text-sm text-blue-900", children: [
        /* @__PURE__ */ s("li", { className: "flex items-start", children: [
          /* @__PURE__ */ e("span", { className: "text-blue-600 mr-2", children: "•" }),
          "Capture only ONE complete sample, centered in the frame"
        ] }),
        /* @__PURE__ */ s("li", { className: "flex items-start", children: [
          /* @__PURE__ */ e("span", { className: "text-blue-600 mr-2", children: "•" }),
          "Spread grains in a single layer with no overlapping"
        ] }),
        /* @__PURE__ */ s("li", { className: "flex items-start", children: [
          /* @__PURE__ */ e("span", { className: "text-blue-600 mr-2", children: "•" }),
          "Use clean, uniform background (white or light color)"
        ] }),
        /* @__PURE__ */ s("li", { className: "flex items-start", children: [
          /* @__PURE__ */ e("span", { className: "text-blue-600 mr-2", children: "•" }),
          "Ensure consistent lighting without shadows or reflections"
        ] }),
        /* @__PURE__ */ s("li", { className: "flex items-start", children: [
          /* @__PURE__ */ e("span", { className: "text-blue-600 mr-2", children: "•" }),
          "Sample size: 200-300 grams per image"
        ] }),
        /* @__PURE__ */ s("li", { className: "flex items-start", children: [
          /* @__PURE__ */ e("span", { className: "text-blue-600 mr-2", children: "•" }),
          "No top view, middle layer, or bottom view - just one centered sample"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ s("div", { className: "text-center", children: [
      /* @__PURE__ */ s(
        xe,
        {
          onClick: v,
          disabled: !r,
          className: `px-12 py-6 text-xl shadow-lg ${r ? "bg-green-600 hover:bg-green-700" : "bg-gray-300 cursor-not-allowed"}`,
          children: [
            /* @__PURE__ */ e("svg", { className: "w-6 h-6 mr-3", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" }) }),
            "Analyze Sample"
          ]
        }
      ),
      !r && /* @__PURE__ */ e("p", { className: "text-sm text-gray-500 mt-4", children: "Please upload a sample image to proceed with analysis" })
    ] })
  ] }) });
}
function Pa(t, a = []) {
  let r = [];
  function n(c, i) {
    const u = et(i), d = r.length;
    r = [...r, i];
    const m = (o) => {
      const { scope: L, children: A, ...v } = o, C = L?.[t]?.[d] || u, y = tt(() => v, Object.values(v));
      return /* @__PURE__ */ e(C.Provider, { value: y, children: A });
    };
    m.displayName = c + "Provider";
    function f(o, L) {
      const A = L?.[t]?.[d] || u, v = Tt(A);
      if (v) return v;
      if (i !== void 0) return i;
      throw new Error(`\`${o}\` must be used within \`${c}\``);
    }
    return [m, f];
  }
  const l = () => {
    const c = r.map((i) => et(i));
    return function(u) {
      const d = u?.[t] || c;
      return tt(
        () => ({ [`__scope${t}`]: { ...u, [t]: d } }),
        [u, d]
      );
    };
  };
  return l.scopeName = t, [n, Ta(l, ...a)];
}
function Ta(...t) {
  const a = t[0];
  if (t.length === 1) return a;
  const r = () => {
    const n = t.map((l) => ({
      useScope: l(),
      scopeName: l.scopeName
    }));
    return function(c) {
      const i = n.reduce((u, { useScope: d, scopeName: m }) => {
        const o = d(c)[`__scope${m}`];
        return { ...u, ...o };
      }, {});
      return tt(() => ({ [`__scope${a.scopeName}`]: i }), [i]);
    };
  };
  return r.scopeName = a.scopeName, r;
}
var za = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "span",
  "svg",
  "ul"
], Ht = za.reduce((t, a) => {
  const r = De((n, l) => {
    const { asChild: c, ...i } = n, u = c ? Ye : a;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ e(u, { ...i, ref: l });
  });
  return r.displayName = `Primitive.${a}`, { ...t, [a]: r };
}, {}), lt = "Progress", ct = 100, [Ia] = Pa(lt), [Ra, Ba] = Ia(lt), qt = De(
  (t, a) => {
    const {
      __scopeProgress: r,
      value: n = null,
      max: l,
      getValueLabel: c = _a,
      ...i
    } = t;
    (l || l === 0) && !Et(l) && console.error(ja(`${l}`, "Progress"));
    const u = Et(l) ? l : ct;
    n !== null && !Lt(n, u) && console.error(Da(`${n}`, "Progress"));
    const d = Lt(n, u) ? n : null, m = qe(d) ? c(d, u) : void 0;
    return /* @__PURE__ */ e(Ra, { scope: r, value: d, max: u, children: /* @__PURE__ */ e(
      Ht.div,
      {
        "aria-valuemax": u,
        "aria-valuemin": 0,
        "aria-valuenow": qe(d) ? d : void 0,
        "aria-valuetext": m,
        role: "progressbar",
        "data-state": Qt(d, u),
        "data-value": d ?? void 0,
        "data-max": u,
        ...i,
        ref: a
      }
    ) });
  }
);
qt.displayName = lt;
var Yt = "ProgressIndicator", Xt = De(
  (t, a) => {
    const { __scopeProgress: r, ...n } = t, l = Ba(Yt, r);
    return /* @__PURE__ */ e(
      Ht.div,
      {
        "data-state": Qt(l.value, l.max),
        "data-value": l.value ?? void 0,
        "data-max": l.max,
        ...n,
        ref: a
      }
    );
  }
);
Xt.displayName = Yt;
function _a(t, a) {
  return `${Math.round(t / a * 100)}%`;
}
function Qt(t, a) {
  return t == null ? "indeterminate" : t === a ? "complete" : "loading";
}
function qe(t) {
  return typeof t == "number";
}
function Et(t) {
  return qe(t) && !isNaN(t) && t > 0;
}
function Lt(t, a) {
  return qe(t) && !isNaN(t) && t <= a && t >= 0;
}
function ja(t, a) {
  return `Invalid prop \`max\` of value \`${t}\` supplied to \`${a}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${ct}\`.`;
}
function Da(t, a) {
  return `Invalid prop \`value\` of value \`${t}\` supplied to \`${a}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${ct} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var $a = qt, Oa = Xt;
function Ne({
  className: t,
  value: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    $a,
    {
      "data-slot": "progress",
      className: Ge(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        t
      ),
      ...r,
      children: /* @__PURE__ */ e(
        Oa,
        {
          "data-slot": "progress-indicator",
          className: "bg-primary h-full w-full flex-1 transition-all",
          style: { transform: `translateX(-${100 - (a || 0)}%)` }
        }
      )
    }
  );
}
function Ua({ onComplete: t }) {
  const [a, r] = ae(0), [n, l] = ae(0), c = [
    { name: "Image Validation", duration: 1e3 },
    { name: "Grain Identification", duration: 1500 },
    { name: "Feature Measurement", duration: 2e3 },
    { name: "Color Analysis", duration: 1500 },
    { name: "Defect Detection", duration: 1800 },
    { name: "Grade Calculation", duration: 1200 }
  ];
  ur(() => {
    if (a < c.length) {
      const d = 100 / c[a].duration * 50, m = setInterval(() => {
        l((f) => {
          const o = f + d;
          return o >= 100 ? (clearInterval(m), setTimeout(() => {
            l(0), r(a + 1);
          }, 200), 100) : o;
        });
      }, 50);
      return () => clearInterval(m);
    } else
      setTimeout(() => {
        t();
      }, 500);
  }, [a]);
  const i = a / c.length * 100;
  return /* @__PURE__ */ e("div", { className: "min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-8", children: /* @__PURE__ */ e(W, { className: "max-w-2xl w-full shadow-2xl", children: /* @__PURE__ */ s(F, { className: "pt-12 pb-12", children: [
    /* @__PURE__ */ s("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ e("div", { className: "w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse", children: /* @__PURE__ */ e("svg", { className: "w-12 h-12 text-white", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" }) }) }),
      /* @__PURE__ */ e("h2", { className: "text-3xl text-gray-900 mb-2", children: "Analyzing Samples" }),
      /* @__PURE__ */ e("p", { className: "text-gray-600", children: "AI-powered quality assessment in progress..." })
    ] }),
    /* @__PURE__ */ s("div", { className: "mb-8", children: [
      /* @__PURE__ */ s("div", { className: "flex justify-between items-center mb-2", children: [
        /* @__PURE__ */ e("span", { className: "text-sm text-gray-600", children: "Overall Progress" }),
        /* @__PURE__ */ s("span", { className: "text-sm text-gray-900", children: [
          Math.round(i),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ e(Ne, { value: i, className: "h-3" })
    ] }),
    /* @__PURE__ */ e("div", { className: "space-y-4", children: c.map((u, d) => {
      const m = d < a, f = d === a;
      return /* @__PURE__ */ s(
        "div",
        {
          className: `flex items-center space-x-4 p-4 rounded-lg transition-all ${f ? "bg-green-50 border-2 border-green-300" : m ? "bg-gray-50" : "bg-white opacity-50"}`,
          children: [
            /* @__PURE__ */ e("div", { className: `w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${m ? "bg-green-600" : f ? "bg-green-500 animate-pulse" : "bg-gray-300"}`, children: m ? /* @__PURE__ */ e("svg", { className: "w-6 h-6 text-white", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 13l4 4L19 7" }) }) : /* @__PURE__ */ e("span", { className: "text-white", children: d + 1 }) }),
            /* @__PURE__ */ s("div", { className: "flex-1", children: [
              /* @__PURE__ */ e("p", { className: `${f ? "text-green-900" : "text-gray-700"}`, children: u.name }),
              f && /* @__PURE__ */ e(Ne, { value: n, className: "h-1 mt-2" })
            ] }),
            f && /* @__PURE__ */ s("div", { className: "flex space-x-1", children: [
              /* @__PURE__ */ e("div", { className: "w-2 h-2 bg-green-600 rounded-full animate-bounce", style: { animationDelay: "0ms" } }),
              /* @__PURE__ */ e("div", { className: "w-2 h-2 bg-green-600 rounded-full animate-bounce", style: { animationDelay: "150ms" } }),
              /* @__PURE__ */ e("div", { className: "w-2 h-2 bg-green-600 rounded-full animate-bounce", style: { animationDelay: "300ms" } })
            ] })
          ]
        },
        d
      );
    }) }),
    /* @__PURE__ */ e("div", { className: "mt-8 text-center text-sm text-gray-500", children: /* @__PURE__ */ e("p", { children: "Processing single sample with AI-powered analysis..." }) })
  ] }) }) });
}
function Va({ samples: t, results: a, onContinueToLotGrade: r, onBack: n }) {
  const l = (o) => {
    switch (o) {
      case "G1":
        return "bg-green-600";
      case "G2":
        return "bg-blue-600";
      case "G3":
        return "bg-yellow-600";
      case "G4":
        return "bg-orange-600";
      default:
        return "bg-gray-600";
    }
  }, c = (o) => {
    switch (o) {
      case "G1":
        return "Export Prime";
      case "G2":
        return "Export Select";
      case "G3":
        return "Market Standard";
      case "G4":
        return "Processing Grade";
      default:
        return "";
    }
  }, i = a[0], [u, d] = ae(!1), [m, f] = ae("overview");
  return /* @__PURE__ */ e("div", { className: "min-h-screen bg-gray-50 py-8", children: /* @__PURE__ */ s("div", { className: "max-w-5xl mx-auto px-4", children: [
    /* @__PURE__ */ s("div", { className: "mb-8", children: [
      /* @__PURE__ */ s(
        xe,
        {
          variant: "outline",
          onClick: n,
          className: "mb-4",
          children: [
            /* @__PURE__ */ e("svg", { className: "w-4 h-4 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 19l-7-7 7-7" }) }),
            "New Analysis"
          ]
        }
      ),
      /* @__PURE__ */ e("h1", { className: "text-4xl text-gray-900 mb-2", children: "Sample Analysis Results" }),
      /* @__PURE__ */ e("p", { className: "text-gray-600", children: "Detailed quality assessment and grading results" })
    ] }),
    /* @__PURE__ */ s(W, { className: "mb-8 border-2 border-green-200", children: [
      /* @__PURE__ */ e(de, { children: /* @__PURE__ */ s(me, { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ e("span", { children: "Quality Analysis Complete" }),
        /* @__PURE__ */ s(ue, { className: `${l(i.grade)} text-white text-lg px-4 py-2`, children: [
          i.grade,
          " - ",
          c(i.grade)
        ] })
      ] }) }),
      /* @__PURE__ */ e(F, { className: "space-y-6", children: /* @__PURE__ */ s("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("h3", { className: "text-sm text-gray-600 mb-3", children: "Sample Image" }),
          /* @__PURE__ */ s("div", { className: "relative aspect-video bg-gray-100 rounded-lg overflow-hidden", children: [
            /* @__PURE__ */ e(
              "img",
              {
                src: i.imageUrl,
                alt: "Sample analysis",
                className: "w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ s("div", { className: "absolute top-2 right-2 bg-white rounded-full px-3 py-1 text-xs shadow", children: [
              i.grainCount,
              " grains detected"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ s("div", { className: "space-y-4", children: [
          /* @__PURE__ */ e("h3", { className: "text-sm text-gray-600 mb-3", children: "Classification Summary" }),
          /* @__PURE__ */ s("div", { className: "bg-gray-50 rounded-lg p-4 space-y-3", children: [
            /* @__PURE__ */ s("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ e("span", { className: "text-sm text-gray-600", children: "Final Grade" }),
              /* @__PURE__ */ e(ue, { className: `${l(i.grade)} text-white`, children: i.grade })
            ] }),
            /* @__PURE__ */ s("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ e("span", { className: "text-sm text-gray-600", children: "Export Classification" }),
              /* @__PURE__ */ e("span", { className: "text-sm text-gray-900", children: c(i.grade) })
            ] }),
            /* @__PURE__ */ s("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ e("span", { className: "text-sm text-gray-600", children: "AI Confidence" }),
              /* @__PURE__ */ s("span", { className: "text-sm text-green-600", children: [
                i.confidence,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ s("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ e("span", { className: "text-sm text-gray-600", children: "Grains Analyzed" }),
              /* @__PURE__ */ e("span", { className: "text-sm text-gray-900", children: i.grainCount })
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: "bg-blue-50 border border-blue-200 rounded-lg p-4", children: [
            /* @__PURE__ */ e("p", { className: "text-xs text-blue-600 mb-1", children: "Key Observations" }),
            /* @__PURE__ */ e("p", { className: "text-sm text-blue-900", children: i.observations })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ s(W, { className: "mb-8", children: [
      /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Quality Parameters Breakdown" }) }),
      /* @__PURE__ */ e(F, { className: "space-y-4", children: /* @__PURE__ */ s("div", { className: "space-y-4", children: [
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ s("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ e("span", { className: "text-sm text-gray-700", children: "Grain Size Uniformity" }),
            /* @__PURE__ */ s("span", { className: "text-sm text-gray-900", children: [
              i.parameters.sizeUniformity,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ e(Ne, { value: i.parameters.sizeUniformity, className: "h-2" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: i.parameters.sizeUniformity >= 85 ? "✓ Meets standard" : "⚠ Below standard" })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ s("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ e("span", { className: "text-sm text-gray-700", children: "Color Uniformity" }),
            /* @__PURE__ */ s("span", { className: "text-sm text-gray-900", children: [
              i.parameters.colorUniformity,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ e(Ne, { value: i.parameters.colorUniformity, className: "h-2" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: i.parameters.colorUniformity >= 85 ? "✓ Meets standard" : "⚠ Below standard" })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ s("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ e("span", { className: "text-sm text-gray-700", children: "Broken Grains" }),
            /* @__PURE__ */ s("span", { className: `text-sm ${i.parameters.brokenGrains <= 5 ? "text-green-600" : "text-red-600"}`, children: [
              i.parameters.brokenGrains,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ e(Ne, { value: i.parameters.brokenGrains, className: "h-2" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: i.parameters.brokenGrains <= 5 ? "✓ Within acceptable range" : "⚠ Above threshold" })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ s("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ e("span", { className: "text-sm text-gray-700", children: "Immature Grains" }),
            /* @__PURE__ */ s("span", { className: `text-sm ${i.parameters.immatureGrains <= 3 ? "text-green-600" : "text-red-600"}`, children: [
              i.parameters.immatureGrains,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ e(Ne, { value: i.parameters.immatureGrains, className: "h-2" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: i.parameters.immatureGrains <= 3 ? "✓ Within acceptable range" : "⚠ Above threshold" })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ s("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ e("span", { className: "text-sm text-gray-700", children: "Foreign Matter" }),
            /* @__PURE__ */ s("span", { className: `text-sm ${i.parameters.foreignMatter <= 1 ? "text-green-600" : "text-red-600"}`, children: [
              i.parameters.foreignMatter,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ e(Ne, { value: i.parameters.foreignMatter, className: "h-2" }),
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-500 mt-1", children: i.parameters.foreignMatter <= 1 ? "✓ Within acceptable range" : "⚠ Above threshold" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ e(W, { className: "border-2 border-green-200 bg-green-50", children: /* @__PURE__ */ e(F, { className: "pt-6", children: /* @__PURE__ */ s("div", { className: "text-center", children: [
      /* @__PURE__ */ e("h3", { className: "text-xl text-green-900 mb-2", children: "Analysis Complete" }),
      /* @__PURE__ */ e("p", { className: "text-sm text-green-800 mb-6", children: "Generate a comprehensive buyer-ready report with all quality parameters and export recommendations." }),
      /* @__PURE__ */ s(
        xe,
        {
          onClick: r,
          className: "bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg",
          children: [
            /* @__PURE__ */ e("svg", { className: "w-5 h-5 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" }) }),
            "Generate Quality Report"
          ]
        }
      )
    ] }) }) })
  ] }) });
}
function Wa({ lotId: t, dateOfAnalysis: a, finalGrade: r, exportGradeName: n }) {
  return /* @__PURE__ */ e("div", { className: "min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 p-8 page-break", children: /* @__PURE__ */ s("div", { className: "text-center space-y-6 max-w-2xl", children: [
    /* @__PURE__ */ e("div", { className: "mb-8", children: /* @__PURE__ */ e("div", { className: "w-24 h-24 mx-auto mb-4 bg-green-600 rounded-full flex items-center justify-center", children: /* @__PURE__ */ e("svg", { className: "w-14 h-14 text-white", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }) }) }) }),
    /* @__PURE__ */ e("h1", { className: "text-5xl text-gray-900 mb-4", children: "Quality Grading Report" }),
    /* @__PURE__ */ e("p", { className: "text-2xl text-gray-700 mb-6", children: "Moong Dal (Green Gram)" }),
    /* @__PURE__ */ s("div", { className: "bg-white rounded-lg shadow-lg p-8 space-y-4", children: [
      /* @__PURE__ */ s("div", { className: "flex justify-between items-center border-b pb-4", children: [
        /* @__PURE__ */ e("span", { className: "text-gray-600", children: "Lot ID:" }),
        /* @__PURE__ */ e("span", { className: "text-gray-900", children: t })
      ] }),
      /* @__PURE__ */ s("div", { className: "flex justify-between items-center border-b pb-4", children: [
        /* @__PURE__ */ e("span", { className: "text-gray-600", children: "Analysis Date:" }),
        /* @__PURE__ */ e("span", { className: "text-gray-900", children: a })
      ] }),
      /* @__PURE__ */ s("div", { className: "flex justify-between items-center", children: [
        /* @__PURE__ */ e("span", { className: "text-gray-600", children: "Final Grade:" }),
        /* @__PURE__ */ s(ue, { className: `${((c) => {
          switch (c) {
            case "G1":
              return "bg-green-600";
            case "G2":
              return "bg-blue-600";
            case "G3":
              return "bg-yellow-600";
            case "G4":
              return "bg-orange-600";
            default:
              return "bg-gray-600";
          }
        })(r)} text-white px-4 py-2 text-lg`, children: [
          r,
          " - ",
          n
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: "mt-12 text-sm text-gray-500", children: [
      /* @__PURE__ */ e("p", { children: "Confidential - For Buyer Use Only" }),
      /* @__PURE__ */ e("p", { className: "mt-2", children: "Generated by AI-Powered Agricultural Quality Inspection System" })
    ] })
  ] }) });
}
function Fa({
  lotId: t,
  dateOfAnalysis: a,
  totalSamples: r,
  samplePositions: n,
  finalGrade: l,
  exportGradeName: c,
  confidenceScore: i,
  riskProfile: u,
  worstCaseApplied: d
}) {
  const m = (f) => {
    switch (f) {
      case "G1":
        return "bg-green-600";
      case "G2":
        return "bg-blue-600";
      case "G3":
        return "bg-yellow-600";
      case "G4":
        return "bg-orange-600";
      default:
        return "bg-gray-600";
    }
  };
  return /* @__PURE__ */ e("div", { className: "page-break-inside-avoid", children: /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Lot Summary" }) }),
    /* @__PURE__ */ s(F, { className: "space-y-4", children: [
      /* @__PURE__ */ s("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Lot/Batch ID" }),
          /* @__PURE__ */ e("p", { className: "text-gray-900", children: t })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Date of Analysis" }),
          /* @__PURE__ */ e("p", { className: "text-gray-900", children: a })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Total Samples Analyzed" }),
          /* @__PURE__ */ e("p", { className: "text-gray-900", children: r })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600", children: "Sample Positions" }),
          /* @__PURE__ */ e("p", { className: "text-gray-900", children: n.join(", ") })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "border-t pt-4 mt-4", children: /* @__PURE__ */ s("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "Final Lot Grade" }),
          /* @__PURE__ */ e(ue, { className: `${m(l)} text-white px-3 py-1`, children: l })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "Export Grade Name" }),
          /* @__PURE__ */ e("p", { className: "text-gray-900", children: c })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "Confidence Score" }),
          /* @__PURE__ */ s("p", { className: "text-gray-900", children: [
            i,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "AI Risk Profile" }),
          /* @__PURE__ */ e(ue, { variant: "outline", children: u })
        ] })
      ] }) }),
      /* @__PURE__ */ s("div", { className: "bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4", children: [
        /* @__PURE__ */ s("p", { className: "text-sm text-gray-700", children: [
          /* @__PURE__ */ e("span", { className: "font-semibold", children: "Worst Case Rule Applied:" }),
          " ",
          d
        ] }),
        /* @__PURE__ */ e("p", { className: "text-xs text-gray-600 mt-2", children: "When samples show varying grades, the lowest grade is assigned to ensure buyer confidence and quality consistency." })
      ] })
    ] })
  ] }) });
}
function Ha({ samples: t }) {
  const a = (r) => {
    switch (r) {
      case "G1":
        return "bg-green-600";
      case "G2":
        return "bg-blue-600";
      case "G3":
        return "bg-yellow-600";
      case "G4":
        return "bg-orange-600";
      default:
        return "bg-gray-600";
    }
  };
  return /* @__PURE__ */ e("div", { className: "page-break-inside-avoid", children: /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Sample-wise Analysis" }) }),
    /* @__PURE__ */ s(F, { className: "space-y-4", children: [
      /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-4", children: "Each sample was analyzed individually from different positions within the lot to ensure comprehensive quality assessment." }),
      /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: t.map((r, n) => /* @__PURE__ */ s("div", { className: "border rounded-lg p-4 bg-gray-50", children: [
        /* @__PURE__ */ s("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ s("h4", { className: "text-gray-900", children: [
            r.position,
            " Sample"
          ] }),
          /* @__PURE__ */ e(ue, { className: `${a(r.grade)} text-white`, children: r.grade })
        ] }),
        /* @__PURE__ */ e("div", { className: "bg-gray-200 rounded-lg h-32 mb-3 flex items-center justify-center", children: /* @__PURE__ */ e("svg", { className: "w-12 h-12 text-gray-400", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" }) }) }),
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ e("p", { className: "text-xs text-gray-600 mb-1", children: "Key Observations:" }),
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-800", children: r.observations })
        ] })
      ] }, n)) })
    ] })
  ] }) });
}
function qa({ parameters: t }) {
  const a = (r, n, l = !1) => l ? r <= n * 0.5 ? "text-green-600" : r <= n ? "text-yellow-600" : "text-red-600" : r >= n ? "text-green-600" : r >= n * 0.8 ? "text-yellow-600" : "text-red-600";
  return /* @__PURE__ */ e("div", { className: "page-break-inside-avoid", children: /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Parameter-wise Results" }) }),
    /* @__PURE__ */ s(F, { children: [
      /* @__PURE__ */ e("div", { className: "space-y-6", children: t.map((r, n) => {
        const l = r.name.includes("Broken") || r.name.includes("Foreign") || r.name.includes("Immature");
        return /* @__PURE__ */ s("div", { className: "space-y-2", children: [
          /* @__PURE__ */ s("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ e("span", { className: "text-sm text-gray-700", children: r.name }),
            /* @__PURE__ */ s("span", { className: `${a(r.value, r.threshold, l)}`, children: [
              r.value,
              r.unit
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: "relative", children: [
            /* @__PURE__ */ e(Ne, { value: r.value, className: "h-2" }),
            /* @__PURE__ */ e(
              "div",
              {
                className: "absolute top-0 w-0.5 h-4 bg-gray-400",
                style: { left: `${r.threshold}%` },
                title: `Threshold: ${r.threshold}${r.unit}`
              }
            )
          ] }),
          /* @__PURE__ */ s("div", { className: "flex justify-between text-xs text-gray-500", children: [
            /* @__PURE__ */ s("span", { children: [
              "0",
              r.unit
            ] }),
            /* @__PURE__ */ s("span", { children: [
              "Threshold: ",
              r.threshold,
              r.unit
            ] }),
            /* @__PURE__ */ s("span", { children: [
              "100",
              r.unit
            ] })
          ] })
        ] }, n);
      }) }),
      /* @__PURE__ */ s("div", { className: "mt-6 bg-gray-50 border rounded-lg p-4", children: [
        /* @__PURE__ */ e("h4", { className: "text-sm mb-3 text-gray-900", children: "Parameter Summary Table" }),
        /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ s("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ e("thead", { className: "bg-gray-100", children: /* @__PURE__ */ s("tr", { children: [
            /* @__PURE__ */ e("th", { className: "text-left p-2 text-gray-700", children: "Parameter" }),
            /* @__PURE__ */ e("th", { className: "text-right p-2 text-gray-700", children: "Measured Value" }),
            /* @__PURE__ */ e("th", { className: "text-right p-2 text-gray-700", children: "Standard Threshold" }),
            /* @__PURE__ */ e("th", { className: "text-center p-2 text-gray-700", children: "Status" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { children: t.map((r, n) => {
            const c = r.name.includes("Broken") || r.name.includes("Foreign") || r.name.includes("Immature") ? r.value <= r.threshold : r.value >= r.threshold;
            return /* @__PURE__ */ s("tr", { className: "border-t", children: [
              /* @__PURE__ */ e("td", { className: "p-2 text-gray-800", children: r.name }),
              /* @__PURE__ */ s("td", { className: "text-right p-2 text-gray-800", children: [
                r.value,
                r.unit
              ] }),
              /* @__PURE__ */ s("td", { className: "text-right p-2 text-gray-800", children: [
                r.threshold,
                r.unit
              ] }),
              /* @__PURE__ */ e("td", { className: "text-center p-2", children: c ? /* @__PURE__ */ e("span", { className: "text-green-600", children: "✓ Pass" }) : /* @__PURE__ */ e("span", { className: "text-yellow-600", children: "⚠ Below Standard" }) })
            ] }, n);
          }) })
        ] }) })
      ] })
    ] })
  ] }) });
}
function Ya({
  finalGrade: t,
  exportGradeName: a,
  confidenceScore: r,
  strengths: n,
  downgradeFactors: l,
  aiSummary: c
}) {
  const i = (d) => {
    switch (d) {
      case "G1":
        return "bg-green-600";
      case "G2":
        return "bg-blue-600";
      case "G3":
        return "bg-yellow-600";
      case "G4":
        return "bg-orange-600";
      default:
        return "bg-gray-600";
    }
  }, u = (d) => {
    switch (d) {
      case "G1":
        return "Premium quality with excellent uniformity and minimal defects";
      case "G2":
        return "High quality with good uniformity and low defect levels";
      case "G3":
        return "Standard quality with acceptable uniformity and moderate defects";
      case "G4":
        return "Processing grade with visible defects, suitable for industrial use";
      default:
        return "";
    }
  };
  return /* @__PURE__ */ e("div", { className: "page-break-inside-avoid", children: /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Final Grade & Confidence Assessment" }) }),
    /* @__PURE__ */ s(F, { className: "space-y-6", children: [
      /* @__PURE__ */ s("div", { className: "bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-6", children: [
        /* @__PURE__ */ s("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ s("div", { children: [
            /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "Final Assigned Grade" }),
            /* @__PURE__ */ e(ue, { className: `${i(t)} text-white px-4 py-2 text-xl`, children: t }),
            /* @__PURE__ */ e("p", { className: "text-gray-900 mt-2", children: a })
          ] }),
          /* @__PURE__ */ s("div", { className: "text-right", children: [
            /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "AI Confidence" }),
            /* @__PURE__ */ s("p", { className: "text-3xl text-green-600", children: [
              r,
              "%"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-700 italic", children: u(t) })
      ] }),
      /* @__PURE__ */ s("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ s("div", { className: "border rounded-lg p-4 bg-green-50", children: [
          /* @__PURE__ */ s("h4", { className: "text-gray-900 mb-3 flex items-center", children: [
            /* @__PURE__ */ e("svg", { className: "w-5 h-5 text-green-600 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }) }),
            "Primary Strengths"
          ] }),
          /* @__PURE__ */ e("ul", { className: "space-y-2", children: n.map((d, m) => /* @__PURE__ */ s("li", { className: "text-sm text-gray-700 flex items-start", children: [
            /* @__PURE__ */ e("span", { className: "text-green-600 mr-2", children: "•" }),
            d
          ] }, m)) })
        ] }),
        /* @__PURE__ */ s("div", { className: "border rounded-lg p-4 bg-yellow-50", children: [
          /* @__PURE__ */ s("h4", { className: "text-gray-900 mb-3 flex items-center", children: [
            /* @__PURE__ */ e("svg", { className: "w-5 h-5 text-yellow-600 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" }) }),
            "Downgrade Factors"
          ] }),
          /* @__PURE__ */ e("ul", { className: "space-y-2", children: l.length > 0 ? l.map((d, m) => /* @__PURE__ */ s("li", { className: "text-sm text-gray-700 flex items-start", children: [
            /* @__PURE__ */ e("span", { className: "text-yellow-600 mr-2", children: "•" }),
            d
          ] }, m)) : /* @__PURE__ */ e("li", { className: "text-sm text-gray-600 italic", children: "No significant downgrade factors identified" }) })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: "border-l-4 border-blue-500 bg-blue-50 p-4 rounded", children: [
        /* @__PURE__ */ e("h4", { className: "text-gray-900 mb-2", children: "AI Decision Summary" }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-700 leading-relaxed", children: c })
      ] })
    ] })
  ] }) });
}
function Xa({
  exportEligible: t,
  recommendedUse: a,
  buyerRiskLevel: r
}) {
  const n = (c) => {
    switch (c.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-700 border-green-300";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "high":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };
  return /* @__PURE__ */ e("div", { className: "page-break-inside-avoid", children: /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Export Suitability Assessment" }) }),
    /* @__PURE__ */ s(F, { className: "space-y-6", children: [
      /* @__PURE__ */ s("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
        /* @__PURE__ */ s("div", { className: "border rounded-lg p-4 bg-gray-50", children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "Export Eligible" }),
          /* @__PURE__ */ e(ue, { className: t === "Yes" ? "bg-green-600 text-white" : "bg-red-600 text-white", children: t })
        ] }),
        /* @__PURE__ */ s("div", { className: "border rounded-lg p-4 bg-gray-50", children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "Recommended Use" }),
          /* @__PURE__ */ e("p", { className: "text-gray-900", children: a })
        ] }),
        /* @__PURE__ */ s("div", { className: "border rounded-lg p-4 bg-gray-50", children: [
          /* @__PURE__ */ e("p", { className: "text-sm text-gray-600 mb-2", children: "Buyer Risk Level" }),
          /* @__PURE__ */ s("div", { className: "flex items-center gap-2", children: [
            ((c) => {
              switch (c.toLowerCase()) {
                case "low":
                  return /* @__PURE__ */ e("svg", { className: "w-6 h-6 text-green-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" }) });
                case "medium":
                  return /* @__PURE__ */ e("svg", { className: "w-6 h-6 text-yellow-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" }) });
                case "high":
                  return /* @__PURE__ */ e("svg", { className: "w-6 h-6 text-red-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }) });
                default:
                  return null;
              }
            })(r),
            /* @__PURE__ */ e(ue, { variant: "outline", className: n(r), children: r })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: "border-l-4 border-purple-500 bg-purple-50 p-4 rounded", children: [
        /* @__PURE__ */ s("h4", { className: "text-gray-900 mb-2 flex items-center", children: [
          /* @__PURE__ */ e("svg", { className: "w-5 h-5 text-purple-600 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }) }),
          "Recommendation Summary"
        ] }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-700 leading-relaxed", children: t === "Yes" ? /* @__PURE__ */ s(Ce, { children: [
          "This lot has been classified as suitable for ",
          /* @__PURE__ */ e("strong", { children: a }),
          ". The quality parameters meet the minimum standards for international trade.",
          r.toLowerCase() === "low" && " Buyers can proceed with confidence based on this assessment.",
          r.toLowerCase() === "medium" && " Buyers should review the parameter details and consider additional verification if needed.",
          r.toLowerCase() === "high" && " Buyers are advised to conduct additional laboratory testing before finalizing the purchase."
        ] }) : /* @__PURE__ */ s(Ce, { children: [
          "This lot does not currently meet export standards and is recommended for ",
          /* @__PURE__ */ e("strong", { children: a }),
          ". Further processing or quality improvement may be required for export eligibility."
        ] }) })
      ] }),
      /* @__PURE__ */ s("div", { className: "bg-gray-50 border rounded-lg p-4", children: [
        /* @__PURE__ */ e("h4", { className: "text-sm mb-3 text-gray-900", children: "Market Guidance" }),
        /* @__PURE__ */ s("div", { className: "space-y-2 text-sm text-gray-700", children: [
          /* @__PURE__ */ s("p", { children: [
            "• ",
            /* @__PURE__ */ e("strong", { children: "Direct Export:" }),
            " Premium lots (G1-G2) suitable for immediate international shipment"
          ] }),
          /* @__PURE__ */ s("p", { children: [
            "• ",
            /* @__PURE__ */ e("strong", { children: "Domestic Sale:" }),
            " Standard lots (G2-G3) ideal for local markets and regional distribution"
          ] }),
          /* @__PURE__ */ s("p", { children: [
            "• ",
            /* @__PURE__ */ e("strong", { children: "Further Processing:" }),
            " Processing grade lots (G3-G4) suitable for value-added products and industrial use"
          ] })
        ] })
      ] })
    ] })
  ] }) });
}
function Qa({ limitations: t }) {
  return /* @__PURE__ */ e("div", { className: "page-break-inside-avoid", children: /* @__PURE__ */ s(W, { children: [
    /* @__PURE__ */ e(de, { children: /* @__PURE__ */ e(me, { children: "Important Disclaimers & Limitations" }) }),
    /* @__PURE__ */ s(F, { className: "space-y-6", children: [
      /* @__PURE__ */ s("div", { className: "bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4", children: [
        /* @__PURE__ */ s("h4", { className: "text-gray-900 mb-3 flex items-center", children: [
          /* @__PURE__ */ e("svg", { className: "w-5 h-5 text-yellow-600 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" }) }),
          "Analysis Limitations"
        ] }),
        /* @__PURE__ */ e("ul", { className: "space-y-2", children: t.map((a, r) => /* @__PURE__ */ s("li", { className: "text-sm text-gray-700 flex items-start", children: [
          /* @__PURE__ */ e("span", { className: "text-yellow-600 mr-2 mt-0.5", children: "⚠" }),
          /* @__PURE__ */ e("span", { children: a })
        ] }, r)) })
      ] }),
      /* @__PURE__ */ s("div", { className: "border-l-4 border-blue-500 bg-blue-50 p-4 rounded", children: [
        /* @__PURE__ */ e("h4", { className: "text-gray-900 mb-2", children: "Laboratory Testing Required" }),
        /* @__PURE__ */ e("p", { className: "text-sm text-gray-700 leading-relaxed", children: "This report is based on AI-powered image analysis and provides a preliminary quality assessment. For export clearance and final quality certification, comprehensive laboratory testing is mandatory, including:" }),
        /* @__PURE__ */ s("ul", { className: "mt-3 space-y-1 text-sm text-gray-700", children: [
          /* @__PURE__ */ e("li", { children: "• Moisture content analysis" }),
          /* @__PURE__ */ e("li", { children: "• Aflatoxin and mycotoxin testing" }),
          /* @__PURE__ */ e("li", { children: "• Pesticide residue screening" }),
          /* @__PURE__ */ e("li", { children: "• Microbiological examination" }),
          /* @__PURE__ */ e("li", { children: "• Heavy metals testing" })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: "bg-gray-50 border rounded-lg p-4", children: [
        /* @__PURE__ */ e("h4", { className: "text-sm mb-3 text-gray-900", children: "Terms of Use" }),
        /* @__PURE__ */ s("div", { className: "space-y-2 text-xs text-gray-600", children: [
          /* @__PURE__ */ s("p", { children: [
            /* @__PURE__ */ e("strong", { children: "1. Purpose:" }),
            " This report is intended for preliminary quality assessment and buyer decision support only. It does not constitute an official quality certificate or guarantee of product specifications."
          ] }),
          /* @__PURE__ */ s("p", { children: [
            /* @__PURE__ */ e("strong", { children: "2. Accuracy:" }),
            " While our AI system is trained on extensive datasets, results may vary based on image quality, lighting conditions, and sample representation. Always verify critical parameters through laboratory testing."
          ] }),
          /* @__PURE__ */ s("p", { children: [
            /* @__PURE__ */ e("strong", { children: "3. Liability:" }),
            " The report provider assumes no liability for decisions made based solely on this assessment. Buyers and sellers should conduct due diligence and follow standard industry practices."
          ] }),
          /* @__PURE__ */ s("p", { children: [
            /* @__PURE__ */ e("strong", { children: "4. Regulatory Compliance:" }),
            " This report does not replace mandatory regulatory inspections, certifications, or compliance requirements for international trade. Consult with relevant authorities for export documentation."
          ] }),
          /* @__PURE__ */ s("p", { children: [
            /* @__PURE__ */ e("strong", { children: "5. Data Privacy:" }),
            " Sample images and data are processed securely and stored in compliance with applicable data protection regulations. Contact us for data retention and deletion policies."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: "border-t pt-4 text-center text-xs text-gray-500", children: [
        /* @__PURE__ */ s("p", { children: [
          "Report generated on ",
          (/* @__PURE__ */ new Date()).toLocaleDateString(),
          " at ",
          (/* @__PURE__ */ new Date()).toLocaleTimeString()
        ] }),
        /* @__PURE__ */ e("p", { className: "mt-1", children: "AI-Powered Agricultural Quality Inspection System v2.0" }),
        /* @__PURE__ */ e("p", { className: "mt-2", children: "For queries or support, contact: support@agri-quality.example.com" })
      ] })
    ] })
  ] }) });
}
var Ka = (t, a, r, n, l, c, i, u) => {
  let d = document.documentElement, m = ["light", "dark"];
  function f(A) {
    (Array.isArray(t) ? t : [t]).forEach((v) => {
      let C = v === "class", y = C && c ? l.map((R) => c[R] || R) : l;
      C ? (d.classList.remove(...y), d.classList.add(c && c[A] ? c[A] : A)) : d.setAttribute(v, A);
    }), o(A);
  }
  function o(A) {
    u && m.includes(A) && (d.style.colorScheme = A);
  }
  function L() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  if (n) f(n);
  else try {
    let A = localStorage.getItem(a) || r, v = i && A === "system" ? L() : A;
    f(v);
  } catch {
  }
}, Ja = et(void 0), Za = { setTheme: (t) => {
}, themes: [] }, es = () => {
  var t;
  return (t = Tt(Ja)) != null ? t : Za;
};
mr(({ forcedTheme: t, storageKey: a, attribute: r, enableSystem: n, enableColorScheme: l, defaultTheme: c, value: i, themes: u, nonce: d, scriptProps: m }) => {
  let f = JSON.stringify([r, a, c, t, u, i, n, l]).slice(1, -1);
  return cr("script", { ...m, suppressHydrationWarning: !0, nonce: typeof window > "u" ? d : "", dangerouslySetInnerHTML: { __html: `(${Ka.toString()})(${f})` } });
});
const _e = ({ ...t }) => {
  const { theme: a = "system" } = es();
  return /* @__PURE__ */ e(
    Ea,
    {
      theme: a,
      className: "toaster group",
      style: {
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)"
      },
      ...t
    }
  );
};
function ts() {
  const [t, a] = ae("landing"), [r, n] = ae([]), [l, c] = ae([]), [i, u] = ae("G2"), [d, m] = ae("Export Select"), [f, o] = ae("Medium Risk"), L = (k) => {
    const N = ["G1", "G2", "G3", "G4"][Math.floor(Math.random() * 2) + 1], b = {
      G1: {
        grainCount: Math.floor(Math.random() * 30) + 240,
        parameters: {
          sizeUniformity: Math.floor(Math.random() * 5) + 95,
          colorUniformity: Math.floor(Math.random() * 5) + 95,
          brokenGrains: Math.random() * 1.5,
          immatureGrains: Math.random() * 1,
          foreignMatter: Math.random() * 0.3
        },
        observations: "Exceptional quality with uniform size, bright green color, minimal defects. Premium export grade.",
        confidence: Math.floor(Math.random() * 3) + 97
      },
      G2: {
        grainCount: Math.floor(Math.random() * 30) + 235,
        parameters: {
          sizeUniformity: Math.floor(Math.random() * 5) + 85,
          colorUniformity: Math.floor(Math.random() * 5) + 88,
          brokenGrains: Math.random() * 2 + 2.5,
          immatureGrains: Math.random() * 1.5 + 1,
          foreignMatter: Math.random() * 0.5 + 0.3
        },
        observations: "Good color uniformity, minimal broken grains, excellent size consistency with well-formed grains",
        confidence: Math.floor(Math.random() * 4) + 92
      },
      G3: {
        grainCount: Math.floor(Math.random() * 30) + 230,
        parameters: {
          sizeUniformity: Math.floor(Math.random() * 5) + 75,
          colorUniformity: Math.floor(Math.random() * 5) + 78,
          brokenGrains: Math.random() * 2 + 4.5,
          immatureGrains: Math.random() * 1.5 + 2.5,
          foreignMatter: Math.random() * 0.8 + 0.8
        },
        observations: "Moderate quality with some color variation and elevated broken grain percentage. Suitable for domestic markets.",
        confidence: Math.floor(Math.random() * 5) + 85
      },
      G4: {
        grainCount: Math.floor(Math.random() * 30) + 220,
        parameters: {
          sizeUniformity: Math.floor(Math.random() * 10) + 60,
          colorUniformity: Math.floor(Math.random() * 10) + 65,
          brokenGrains: Math.random() * 3 + 7,
          immatureGrains: Math.random() * 2 + 4,
          foreignMatter: Math.random() * 1 + 1.5
        },
        observations: "Significant defects present including broken grains, color inconsistency, and foreign matter. Processing grade.",
        confidence: Math.floor(Math.random() * 8) + 78
      }
    }[N];
    return k.map(($) => ({
      position: $.position,
      grade: N,
      confidence: b.confidence,
      grainCount: b.grainCount,
      parameters: {
        sizeUniformity: Math.round(b.parameters.sizeUniformity),
        colorUniformity: Math.round(b.parameters.colorUniformity),
        brokenGrains: Math.round(b.parameters.brokenGrains * 10) / 10,
        immatureGrains: Math.round(b.parameters.immatureGrains * 10) / 10,
        foreignMatter: Math.round(b.parameters.foreignMatter * 10) / 10
      },
      observations: b.observations,
      imageUrl: $.imageUrl
    }));
  }, A = () => {
    a("upload");
  }, v = (k) => {
    n(k), a("analyzing");
  }, C = () => {
    const k = L(r);
    c(k), a("results");
  }, y = () => {
    const k = l[0].grade, _ = R(k);
    u(k), m(_), a("report");
  }, R = (k) => {
    switch (k) {
      case "G1":
        return "Export Prime";
      case "G2":
        return "Export Select";
      case "G3":
        return "Market Standard";
      case "G4":
        return "Processing Grade";
      default:
        return "Market Standard";
    }
  }, X = () => {
    a("landing"), n([]), c([]);
  }, Q = () => {
    window.print();
  };
  if (t === "landing")
    return /* @__PURE__ */ s(Ce, { children: [
      /* @__PURE__ */ e(ea, { onStart: A }),
      /* @__PURE__ */ e(_e, {})
    ] });
  if (t === "upload")
    return /* @__PURE__ */ s(Ce, { children: [
      /* @__PURE__ */ e(La, { onComplete: v, onBack: X }),
      /* @__PURE__ */ e(_e, {})
    ] });
  if (t === "analyzing")
    return /* @__PURE__ */ s(Ce, { children: [
      /* @__PURE__ */ e(Ua, { onComplete: C }),
      /* @__PURE__ */ e(_e, {})
    ] });
  if (t === "results")
    return /* @__PURE__ */ s(Ce, { children: [
      /* @__PURE__ */ e(
        Va,
        {
          samples: r,
          results: l,
          onContinueToLotGrade: y,
          onBack: X
        }
      ),
      /* @__PURE__ */ e(_e, {})
    ] });
  if (t === "report") {
    const k = {
      lotId: `MG-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(Math.random() * 1e4).toString().padStart(5, "0")}`,
      dateOfAnalysis: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB").replace(/\//g, "-"),
      totalSamples: 1,
      samplePositions: ["Single Sample"],
      finalGrade: i,
      exportGradeName: d,
      confidenceScore: l.length > 0 ? l[0].confidence.toString() : "94",
      riskProfile: "Single Sample Analysis",
      worstCaseApplied: "N/A"
    }, _ = l.map((E) => ({
      position: E.position,
      grade: E.grade,
      observations: E.observations
    })), N = l[0], ee = [
      { name: "Grain Size Uniformity", value: N?.parameters.sizeUniformity || 88, threshold: 85, unit: "%" },
      { name: "Color Uniformity", value: N?.parameters.colorUniformity || 91, threshold: 85, unit: "%" },
      { name: "Broken Grains", value: N?.parameters.brokenGrains || 3.2, threshold: 5, unit: "%" },
      { name: "Immature Grains", value: N?.parameters.immatureGrains || 1.8, threshold: 3, unit: "%" },
      { name: "Foreign Matter", value: N?.parameters.foreignMatter || 0.5, threshold: 1, unit: "%" }
    ], b = () => {
      const E = [];
      return N?.parameters.colorUniformity >= 85 && E.push(`High color uniformity at ${N.parameters.colorUniformity}%, exceeding industry standards`), N?.parameters.foreignMatter <= 1 && E.push(`Foreign matter content well below threshold at ${N.parameters.foreignMatter}%`), N?.parameters.sizeUniformity >= 85 && E.push(`Excellent grain size consistency at ${N.parameters.sizeUniformity}%`), N?.parameters.brokenGrains <= 3 && E.push(`Very low broken grain percentage at ${N.parameters.brokenGrains}%`), E.length > 0 ? E : ["Sample meets basic quality standards for classification"];
    }, $ = () => {
      const E = [];
      return N?.parameters.brokenGrains > 5 && E.push(`Elevated broken grain percentage at ${N.parameters.brokenGrains}%`), N?.parameters.colorUniformity < 85 && E.push(`Color uniformity below standard at ${N.parameters.colorUniformity}%`), N?.parameters.immatureGrains > 3 && E.push(`Higher immature grain content at ${N.parameters.immatureGrains}%`), N?.parameters.foreignMatter > 1 && E.push(`Foreign matter content above threshold at ${N.parameters.foreignMatter}%`), N?.parameters.sizeUniformity < 80 && E.push(`Significant size variation detected at ${N.parameters.sizeUniformity}%`), E;
    }, he = b(), H = $(), K = `The sample was assigned Grade ${i} (${d}) based on comprehensive AI-powered image analysis. The system analyzed ${l.length > 0 ? l[0].grainCount : 245} individual grains, measuring size uniformity, color consistency, defect levels, and foreign matter content. With a confidence score of ${k.confidenceScore}%, this classification reflects the overall quality characteristics observed in the sample. ` + (i === "G1" || i === "G2" ? "The sample meets export standards and is suitable for international trade." : "The sample is suitable for domestic markets or further processing."), oe = [
      "Moisture content not detected by image analysis - requires hygrometer testing",
      "Aflatoxin and chemical residue testing not included in visual inspection",
      "Lab testing required for final export clearance and regulatory compliance",
      "Image quality and lighting may affect accuracy of some measurements"
    ], pe = i === "G1" || i === "G2" ? "Yes" : "No", j = i === "G1" || i === "G2" ? "Direct Export" : i === "G3" ? "Domestic Sale" : "Further Processing", w = i === "G1" || i === "G2" ? "Low" : i === "G3" ? "Medium" : "High";
    return /* @__PURE__ */ s("div", { className: "min-h-screen bg-gray-50", children: [
      /* @__PURE__ */ s("div", { className: "fixed top-4 right-4 z-50 print:hidden flex gap-3", children: [
        /* @__PURE__ */ s(
          xe,
          {
            onClick: X,
            variant: "outline",
            className: "bg-white shadow-lg",
            children: [
              /* @__PURE__ */ e("svg", { className: "w-5 h-5 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" }) }),
              "New Analysis"
            ]
          }
        ),
        /* @__PURE__ */ s(xe, { onClick: Q, className: "bg-green-600 hover:bg-green-700 text-white shadow-lg", children: [
          /* @__PURE__ */ e("svg", { className: "w-5 h-5 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" }) }),
          "Print Report"
        ] })
      ] }),
      /* @__PURE__ */ e(
        Wa,
        {
          lotId: k.lotId,
          dateOfAnalysis: k.dateOfAnalysis,
          finalGrade: k.finalGrade,
          exportGradeName: k.exportGradeName
        }
      ),
      /* @__PURE__ */ s("div", { className: "max-w-7xl mx-auto p-8 space-y-8", children: [
        /* @__PURE__ */ e(
          Fa,
          {
            lotId: k.lotId,
            dateOfAnalysis: k.dateOfAnalysis,
            totalSamples: k.totalSamples,
            samplePositions: k.samplePositions,
            finalGrade: k.finalGrade,
            exportGradeName: k.exportGradeName,
            confidenceScore: k.confidenceScore,
            riskProfile: k.riskProfile,
            worstCaseApplied: k.worstCaseApplied
          }
        ),
        /* @__PURE__ */ e(Ha, { samples: _ }),
        /* @__PURE__ */ e(qa, { parameters: ee }),
        /* @__PURE__ */ e(
          Ya,
          {
            finalGrade: k.finalGrade,
            exportGradeName: k.exportGradeName,
            confidenceScore: k.confidenceScore,
            strengths: he,
            downgradeFactors: H,
            aiSummary: K
          }
        ),
        /* @__PURE__ */ e(
          Xa,
          {
            exportEligible: pe,
            recommendedUse: j,
            buyerRiskLevel: w
          }
        ),
        /* @__PURE__ */ e(Qa, { limitations: oe })
      ] }),
      /* @__PURE__ */ s("div", { className: "text-center py-8 text-sm text-gray-500 border-t print:hidden", children: [
        /* @__PURE__ */ e("p", { children: "© 2024 MoongGrade - AI-Powered Agricultural Quality Inspection System" }),
        /* @__PURE__ */ e("p", { className: "mt-1", children: "Sort, Grade, Trade, Upgrade." })
      ] }),
      /* @__PURE__ */ e("style", { children: `
          @media print {
            .page-break {
              page-break-after: always;
            }
            .page-break-inside-avoid {
              page-break-inside: avoid;
            }
          }
        ` })
    ] });
  }
  return /* @__PURE__ */ e(_e, {});
}
const rs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ts
}, Symbol.toStringTag, { value: "Module" }));
export {
  ss as Code0_8
};
