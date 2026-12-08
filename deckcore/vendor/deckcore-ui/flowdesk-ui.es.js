import { defineComponent as fe, computed as y, openBlock as l, createBlock as L, resolveDynamicComponent as Le, normalizeClass as X, unref as s, useId as tn, createElementBlock as m, createElementVNode as h, useAttrs as Re, mergeProps as Ve, renderSlot as ae, createVNode as z, createCommentVNode as I, useModel as Pe, useTemplateRef as da, shallowRef as ce, withModifiers as $e, toDisplayString as A, mergeModels as he, useSlots as an, withCtx as $, createTextVNode as _, inject as ua, watch as Ee, onBeforeUnmount as jt, provide as Ja, normalizeStyle as ie, Fragment as te, renderList as ue, ref as Te, nextTick as vt, withDirectives as it, vModelText as ft, withKeys as bt, Teleport as Qa, resolveComponent as rn, Transition as nn, isRef as ln, onMounted as on, vShow as sn, createSlots as dn, h as za, createApp as un, readonly as Ht, getCurrentInstance as cn } from "vue";
import { X as Ae, Minus as ca, Check as gt, ChevronDown as Vt, Loader2 as Et, Search as _a, ChevronRight as fa, Calendar as fn, ChevronLeft as er, HelpCircle as mn, Info as tr, CircleAlert as ar, AlertTriangle as rr, CircleCheck as nr, GripVertical as vn, GripHorizontal as bn, CheckSquare as gn, Inbox as hn, TrendingDown as pn, TrendingUp as yn, Copy as xn } from "lucide-vue-next";
import { SwitchRoot as kn, SwitchThumb as wn, CheckboxRoot as $n, CheckboxIndicator as Cn, SelectRoot as Sn, SelectTrigger as zn, SelectValue as Tn, SelectPortal as Mn, SelectContent as Dn, SelectViewport as Fn, SelectGroup as Pn, SelectLabel as An, SelectItem as Ta, SelectItemText as Ma, SelectItemIndicator as Da, PopoverRoot as Wt, PopoverTrigger as Yt, PopoverPortal as Gt, PopoverContent as Kt, RadioGroupRoot as Vn, RadioGroupItem as Fa, RadioGroupIndicator as En, DialogRoot as lr, DialogTrigger as or, DialogPortal as sr, DialogOverlay as ir, DialogContent as dr, VisuallyHidden as We, DialogTitle as tt, DialogDescription as at, DialogClose as ur, PopoverArrow as Bn, useForwardExpose as Rn, TooltipProvider as Nn, TooltipRoot as In, TooltipTrigger as On, TooltipPortal as Ln, TooltipContent as Un, TooltipArrow as jn, DropdownMenuRoot as Hn, DropdownMenuTrigger as Wn, DropdownMenuPortal as Yn, DropdownMenuContent as Gn, DropdownMenuSeparator as Kn, DropdownMenuLabel as Zn, DropdownMenuItem as qn, ContextMenuRoot as Xn, ContextMenuTrigger as Jn, ContextMenuPortal as Qn, ContextMenuContent as _n, ContextMenuSeparator as el, ContextMenuLabel as tl, ContextMenuItem as al, TabsRoot as rl, TabsList as nl, TabsTrigger as ll, TabsContent as ol, AlertDialogRoot as sl, AlertDialogPortal as il, AlertDialogOverlay as dl, AlertDialogContent as ul, AlertDialogTitle as Pa, AlertDialogDescription as Aa, AlertDialogCancel as cl, SplitterGroup as fl, SplitterPanel as Va, SplitterResizeHandle as ml, StepperRoot as vl, StepperItem as bl, StepperTrigger as gl, StepperIndicator as hl, StepperTitle as pl, StepperDescription as yl, StepperSeparator as xl, TagsInputRoot as kl, TagsInputItem as wl, TagsInputItemText as $l, TagsInputItemDelete as Cl, TagsInputInput as Sl, TagsInputClear as zl } from "reka-ui";
import { useVirtualizer as ma } from "@tanstack/vue-virtual";
function cr(e) {
  var a, t, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (a = 0; a < n; a++) e[a] && (t = cr(e[a])) && (r && (r += " "), r += t);
  } else for (t in e) e[t] && (r && (r += " "), r += t);
  return r;
}
function fr() {
  for (var e, a, t = 0, r = "", n = arguments.length; t < n; t++) (e = arguments[t]) && (a = cr(e)) && (r && (r += " "), r += a);
  return r;
}
const Tl = (e, a) => {
  const t = new Array(e.length + a.length);
  for (let r = 0; r < e.length; r++)
    t[r] = e[r];
  for (let r = 0; r < a.length; r++)
    t[e.length + r] = a[r];
  return t;
}, Ml = (e, a) => ({
  classGroupId: e,
  validator: a
}), mr = (e = /* @__PURE__ */ new Map(), a = null, t) => ({
  nextPart: e,
  validators: a,
  classGroupId: t
}), Bt = "-", Ea = [], Dl = "arbitrary..", Fl = (e) => {
  const a = Al(e), {
    conflictingClassGroups: t,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (d) => {
      if (d.startsWith("[") && d.endsWith("]"))
        return Pl(d);
      const u = d.split(Bt), i = u[0] === "" && u.length > 1 ? 1 : 0;
      return vr(u, i, a);
    },
    getConflictingClassGroupIds: (d, u) => {
      if (u) {
        const i = r[d], c = t[d];
        return i ? c ? Tl(c, i) : i : c || Ea;
      }
      return t[d] || Ea;
    }
  };
}, vr = (e, a, t) => {
  if (e.length - a === 0)
    return t.classGroupId;
  const n = e[a], o = t.nextPart.get(n);
  if (o) {
    const c = vr(e, a + 1, o);
    if (c) return c;
  }
  const d = t.validators;
  if (d === null)
    return;
  const u = a === 0 ? e.join(Bt) : e.slice(a).join(Bt), i = d.length;
  for (let c = 0; c < i; c++) {
    const v = d[c];
    if (v.validator(u))
      return v.classGroupId;
  }
}, Pl = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const a = e.slice(1, -1), t = a.indexOf(":"), r = a.slice(0, t);
  return r ? Dl + r : void 0;
})(), Al = (e) => {
  const {
    theme: a,
    classGroups: t
  } = e;
  return Vl(t, a);
}, Vl = (e, a) => {
  const t = mr();
  for (const r in e) {
    const n = e[r];
    va(n, t, r, a);
  }
  return t;
}, va = (e, a, t, r) => {
  const n = e.length;
  for (let o = 0; o < n; o++) {
    const d = e[o];
    El(d, a, t, r);
  }
}, El = (e, a, t, r) => {
  if (typeof e == "string") {
    Bl(e, a, t);
    return;
  }
  if (typeof e == "function") {
    Rl(e, a, t, r);
    return;
  }
  Nl(e, a, t, r);
}, Bl = (e, a, t) => {
  const r = e === "" ? a : br(a, e);
  r.classGroupId = t;
}, Rl = (e, a, t, r) => {
  if (Il(e)) {
    va(e(r), a, t, r);
    return;
  }
  a.validators === null && (a.validators = []), a.validators.push(Ml(t, e));
}, Nl = (e, a, t, r) => {
  const n = Object.entries(e), o = n.length;
  for (let d = 0; d < o; d++) {
    const [u, i] = n[d];
    va(i, br(a, u), t, r);
  }
}, br = (e, a) => {
  let t = e;
  const r = a.split(Bt), n = r.length;
  for (let o = 0; o < n; o++) {
    const d = r[o];
    let u = t.nextPart.get(d);
    u || (u = mr(), t.nextPart.set(d, u)), t = u;
  }
  return t;
}, Il = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Ol = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let a = 0, t = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const n = (o, d) => {
    t[o] = d, a++, a > e && (a = 0, r = t, t = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(o) {
      let d = t[o];
      if (d !== void 0)
        return d;
      if ((d = r[o]) !== void 0)
        return n(o, d), d;
    },
    set(o, d) {
      o in t ? t[o] = d : n(o, d);
    }
  };
}, pt = "!", Ba = ":", Ll = [], Ra = (e, a, t, r, n) => ({
  modifiers: e,
  hasImportantModifier: a,
  baseClassName: t,
  maybePostfixModifierPosition: r,
  isExternal: n
}), Ul = (e) => {
  const {
    prefix: a,
    experimentalParseClassName: t
  } = e;
  let r = (n) => {
    const o = [];
    let d = 0, u = 0, i = 0, c;
    const v = n.length;
    for (let M = 0; M < v; M++) {
      const S = n[M];
      if (d === 0 && u === 0) {
        if (S === Ba) {
          o.push(n.slice(i, M)), i = M + 1;
          continue;
        }
        if (S === "/") {
          c = M;
          continue;
        }
      }
      if (S === "[") d++;
      else if (S === "]") d--;
      else if (S === "(") u++;
      else if (S === ")") u--;
      else if (S === "\\") M++;
      else if (S === '"' || S === "'")
        for (; ++M < v; ) {
          const f = n[M];
          if (f === "\\") M++;
          else if (f === S) break;
        }
    }
    const g = o.length === 0 ? n : n.slice(i);
    let b = g, V = !1;
    g.endsWith(pt) ? (b = g.slice(0, -1), V = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith(pt) && (b = g.slice(1), V = !0)
    );
    const D = V && g.startsWith(pt) ? pt.length : 0, F = c && c > i ? c - i - D : void 0;
    return Ra(o, V, b, F);
  };
  if (a) {
    const n = a + Ba, o = r;
    r = (d) => d.startsWith(n) ? o(d.slice(n.length)) : Ra(Ll, !1, d, void 0, !0);
  }
  if (t) {
    const n = r;
    r = (o) => t({
      className: o,
      parseClassName: n
    });
  }
  return r;
}, jl = (e) => {
  const a = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((t, r) => {
    a.set(t, 1e6 + r);
  }), (t) => {
    const r = [];
    let n = [];
    for (let o = 0; o < t.length; o++) {
      const d = t[o], u = d[0] === "[", i = a.has(d);
      u || i ? (n.length > 0 && (n.sort(), r.push(...n), n = []), r.push(d)) : n.push(d);
    }
    return n.length > 0 && (n.sort(), r.push(...n)), r;
  };
}, Hl = (e) => ({
  cache: Ol(e.cacheSize),
  parseClassName: Ul(e),
  sortModifiers: jl(e),
  postfixLookupClassGroupIds: Wl(e),
  ...Fl(e)
}), Wl = (e) => {
  const a = /* @__PURE__ */ Object.create(null), t = e.postfixLookupClassGroups;
  if (t)
    for (let r = 0; r < t.length; r++)
      a[t[r]] = !0;
  return a;
}, Yl = /\s+/, Gl = (e, a) => {
  const {
    parseClassName: t,
    getClassGroupId: r,
    getConflictingClassGroupIds: n,
    sortModifiers: o,
    postfixLookupClassGroupIds: d
  } = a, u = [], i = e.trim().split(Yl);
  let c = "";
  for (let v = i.length - 1; v >= 0; v -= 1) {
    const g = i[v], {
      isExternal: b,
      modifiers: V,
      hasImportantModifier: D,
      baseClassName: F,
      maybePostfixModifierPosition: M
    } = t(g);
    if (b) {
      c = g + (c.length > 0 ? " " + c : c);
      continue;
    }
    let S = !!M, f;
    if (S) {
      const E = F.substring(0, M);
      f = r(E);
      const T = f && d[f] ? r(F) : void 0;
      T && T !== f && (f = T, S = !1);
    } else
      f = r(F);
    if (!f) {
      if (!S) {
        c = g + (c.length > 0 ? " " + c : c);
        continue;
      }
      if (f = r(F), !f) {
        c = g + (c.length > 0 ? " " + c : c);
        continue;
      }
      S = !1;
    }
    const p = V.length === 0 ? "" : V.length === 1 ? V[0] : o(V).join(":"), x = D ? p + pt : p, B = x + f;
    if (u.indexOf(B) > -1)
      continue;
    u.push(B);
    const P = n(f, S);
    for (let E = 0; E < P.length; ++E) {
      const T = P[E];
      u.push(x + T);
    }
    c = g + (c.length > 0 ? " " + c : c);
  }
  return c;
}, Kl = (...e) => {
  let a = 0, t, r, n = "";
  for (; a < e.length; )
    (t = e[a++]) && (r = gr(t)) && (n && (n += " "), n += r);
  return n;
}, gr = (e) => {
  if (typeof e == "string")
    return e;
  let a, t = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (a = gr(e[r])) && (t && (t += " "), t += a);
  return t;
}, Zl = (e, ...a) => {
  let t, r, n, o;
  const d = (i) => {
    const c = a.reduce((v, g) => g(v), e());
    return t = Hl(c), r = t.cache.get, n = t.cache.set, o = u, u(i);
  }, u = (i) => {
    const c = r(i);
    if (c)
      return c;
    const v = Gl(i, t);
    return n(i, v), v;
  };
  return o = d, (...i) => o(Kl(...i));
}, ql = [], Se = (e) => {
  const a = (t) => t[e] || ql;
  return a.isThemeGetter = !0, a.themeKey = e, a;
}, hr = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, pr = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Xl = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Jl = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ql = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, _l = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, yr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, eo = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, to = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ao = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, _e = (e) => Xl.test(e), se = (e) => !!e && !Number.isNaN(Number(e)), je = (e) => !!e && Number.isInteger(Number(e)), _t = (e) => e.endsWith("%") && se(e.slice(0, -1)), Ye = (e) => Jl.test(e), xr = () => !0, ro = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (Ql.test(e) || _l.test(e)) && !yr.test(e)
), no = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  eo.test(e) && !yr.test(e)
), ba = () => !1, lo = (e) => to.test(e), oo = (e) => ao.test(e), so = (e) => !W(e) && !Y(e), io = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), uo = (e) => Je(e, $r, ba), W = (e) => hr.test(e), ot = (e) => Je(e, Cr, ro), co = (e) => Je(e, Sr, no), fo = (e) => Je(e, wo, se), mo = (e) => Je(e, Tr, xr), vo = (e) => Je(e, zr, ba), bo = (e) => Je(e, kr, ba), go = (e) => Je(e, wr, oo), Mt = (e) => Je(e, Mr, lo), Y = (e) => pr.test(e), dt = (e) => nt(e, Cr), ho = (e) => nt(e, Sr, !0), po = (e) => nt(e, zr), Na = (e) => nt(e, kr), yo = (e) => nt(e, $r), xo = (e) => nt(e, wr), Dt = (e) => nt(e, Mr, !0), ko = (e) => nt(e, Tr, !0), Je = (e, a, t) => {
  const r = hr.exec(e);
  return r ? r[1] ? a(r[1]) : t(r[2]) : !1;
}, nt = (e, a, t = !1) => {
  const r = pr.exec(e);
  return r ? r[1] ? a(r[1]) : t : !1;
}, kr = (e) => e === "position" || e === "percentage", wr = (e) => e === "image" || e === "url", $r = (e) => e === "length" || e === "size" || e === "bg-size", Cr = (e) => e === "length", Sr = (e) => e !== "color", wo = (e) => e === "number", zr = (e) => e === "family-name", Tr = (e) => e === "number" || e === "weight", Mr = (e) => e === "shadow", $o = () => {
  const e = Se("color"), a = Se("font"), t = Se("text"), r = Se("font-weight"), n = Se("tracking"), o = Se("leading"), d = Se("breakpoint"), u = Se("container"), i = Se("spacing"), c = Se("radius"), v = Se("shadow"), g = Se("inset-shadow"), b = Se("text-shadow"), V = Se("drop-shadow"), D = Se("blur"), F = Se("perspective"), M = Se("aspect"), S = Se("ease"), f = Se("animate"), p = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], x = () => [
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
  ], B = () => [...x(), Y, W], P = () => ["auto", "hidden", "clip", "visible", "scroll"], E = () => ["auto", "contain", "none"], T = () => [Y, W, i], k = () => [_e, "full", "auto", ...T()], C = () => [je, "none", "subgrid", Y, W], K = () => ["auto", {
    span: ["full", je, Y, W]
  }, je, Y, W], w = () => [je, "auto", Y, W], j = () => ["auto", "min", "max", "fr", se, Y, W], Q = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], de = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], ve = () => ["auto", ...T()], we = () => [_e, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...T()], De = () => [u, _e, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...T()], ke = () => [_e, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...T()], Z = () => [e, Y, W], Ce = () => [...x(), Na, bo, {
    position: [Y, W]
  }], R = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], J = () => ["auto", "cover", "contain", yo, uo, {
    size: [Y, W]
  }], re = () => [_t, dt, ot], oe = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    c,
    Y,
    W
  ], be = () => ["", se, dt, ot], xe = () => ["solid", "dashed", "dotted", "double"], U = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], q = () => [se, _t, ho, co], G = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    D,
    Y,
    W
  ], le = () => ["none", se, Y, W], ge = () => ["none", se, Y, W], pe = () => [se, Y, W], N = () => [_e, "full", ...T()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Ye],
      breakpoint: [Ye],
      color: [xr],
      container: [Ye],
      "drop-shadow": [Ye],
      ease: ["in", "out", "in-out"],
      font: [so],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Ye],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Ye],
      shadow: [Ye],
      spacing: ["px", se],
      text: [Ye],
      "text-shadow": [Ye],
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
        aspect: ["auto", "square", _e, W, Y, M]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", Y, W]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [io],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [se, "auto", W, Y, u]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": p()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": p()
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
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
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
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", Y, W]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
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
        object: B()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: P()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": P()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": P()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: E()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": E()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": E()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: k()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": k()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": k()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": k(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: k()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": k(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: k()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": k()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": k()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: k()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: k()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: k()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: k()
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
        z: [je, "auto", Y, W]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [_e, "full", "auto", u, ...T()]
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
        flex: [se, _e, "auto", "initial", "none", Y, W]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", se, Y, W]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", se, Y, W]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [je, "first", "last", "none", Y, W]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": C()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: K()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": w()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": w()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": C()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: K()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": w()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": w()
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
        "auto-cols": j()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": j()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: T()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": T()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": T()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...Q(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...de(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...de()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...Q()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...de(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...de(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": Q()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...de(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...de()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: T()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: T()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: T()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: T()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: T()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: T()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: T()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: T()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: T()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: T()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: T()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: ve()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: ve()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: ve()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: ve()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: ve()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: ve()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: ve()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: ve()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: ve()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: ve()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: ve()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": T()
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
        "space-y": T()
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
        size: we()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...De()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...De()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...De()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...ke()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...ke()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...ke()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [u, "screen", ...we()]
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
          ...we()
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
            screen: [d]
          },
          ...we()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...we()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...we()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...we()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", t, dt, ot]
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
        font: [r, ko, mo]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", _t, Y, W]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [po, vo, a]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [Y, W]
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
        tracking: [n, Y, W]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [se, "none", Y, W]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          o,
          ...T()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", Y, W]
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
        list: ["disc", "decimal", "none", Y, W]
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
        placeholder: Z()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: Z()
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
        decoration: [...xe(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [se, "from-font", "auto", dt, Na, ot]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: Z()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [se, "auto", Y, W]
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
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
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
        indent: T()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [je, Y, W]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Y, W]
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
        content: ["none", Y, W]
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
        bg: Ce()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: R()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: J()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, je, Y, W],
          radial: ["", Y, W],
          conic: ["", je, Y, W]
        }, xo, go]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: Z()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: re()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: re()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: re()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: Z()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: Z()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: Z()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: oe()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": oe()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": oe()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": oe()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": oe()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": oe()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": oe()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": oe()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": oe()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": oe()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": oe()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": oe()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": oe()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": oe()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": oe()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: be()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": be()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": be()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": be()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": be()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": be()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": be()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": be()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": be()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": be()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": be()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": be()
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
        "divide-y": be()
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
        border: [...xe(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...xe(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: Z()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": Z()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": Z()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": Z()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": Z()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": Z()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": Z()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": Z()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": Z()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": Z()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": Z()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: Z()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...xe(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [se, Y, W]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", se, dt, ot]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: Z()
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
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          v,
          Dt,
          Mt
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: Z()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", g, Dt, Mt]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": Z()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: be()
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
        ring: Z()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [se, ot]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": Z()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": be()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": Z()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", b, Dt, Mt]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": Z()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [se, Y, W]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...U(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": U()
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
        "mask-linear": [se, Y, W]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": q()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": q()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": Z()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": Z()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": q()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": q()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": Z()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": Z()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": q()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": q()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": Z()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": Z()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": q()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": q()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": Z()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": Z()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": q()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": q()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": Z()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": Z()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": q()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": q()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": Z()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": Z()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": q()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": q()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": Z()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": Z()
      }],
      "mask-image-radial": [{
        "mask-radial": [Y, W]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": q()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": q()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": Z()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": Z()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": B()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [se, Y, W]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": q()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": q()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": Z()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": Z()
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
        mask: Ce()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: R()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: J()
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
        mask: ["none", Y, W]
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
          Y,
          W
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: G()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [se, Y, W]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [se, Y, W]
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
          V,
          Dt,
          Mt
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": Z()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", se, Y, W]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [se, Y, W]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", se, Y, W]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [se, Y, W]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", se, Y, W]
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
          Y,
          W
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": G()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [se, Y, W]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [se, Y, W]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", se, Y, W]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [se, Y, W]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", se, Y, W]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [se, Y, W]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [se, Y, W]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", se, Y, W]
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
        "border-spacing": T()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": T()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": T()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Y, W]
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
        duration: [se, "initial", Y, W]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", S, Y, W]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [se, Y, W]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", f, Y, W]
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
        perspective: [F, Y, W]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": B()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: le()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": le()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": le()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": le()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ge()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ge()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ge()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ge()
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
        skew: pe()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": pe()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": pe()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [Y, W, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: B()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: N()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": N()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": N()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": N()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [je, Y, W]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: Z()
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
        caret: Z()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Y, W]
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
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": Z()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": Z()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": T()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": T()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": T()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": T()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": T()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": T()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": T()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": T()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": T()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": T()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": T()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": T()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": T()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": T()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": T()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": T()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": T()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": T()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": T()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": T()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": T()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": T()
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
        "will-change": ["auto", "scroll", "contents", "transform", Y, W]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...Z()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [se, dt, ot, fo]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...Z()]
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
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, Co = /* @__PURE__ */ Zl($o);
function ee(...e) {
  return Co(fr(e));
}
const gc = /* @__PURE__ */ fe({
  name: "FdIcon",
  __name: "FdIcon",
  props: {
    icon: {},
    size: { default: "sm" },
    spin: { type: Boolean, default: !1 },
    class: { default: "" }
  },
  setup(e) {
    const a = {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 20
    }, t = y(() => typeof e.size == "number" ? e.size : a[e.size]);
    return (r, n) => (l(), L(Le(e.icon), {
      size: t.value,
      class: X(s(ee)("inline-block shrink-0 align-middle", e.spin && "animate-spin", e.class)),
      "aria-hidden": "true"
    }, null, 8, ["size", "class"]));
  }
}), So = ["width", "height"], zo = ["stroke-width"], To = ["stroke", "stroke-width"], Mo = ["r"], Do = /* @__PURE__ */ fe({
  name: "FdSpinner",
  __name: "FdSpinner",
  props: {
    size: { default: "md" },
    class: { default: "" }
  },
  setup(e) {
    const a = `fd-spin-${tn().replace(/[^a-zA-Z0-9_-]/g, "")}`, t = y(() => e.size === "xs" ? 13 : e.size === "sm" ? 15 : e.size === "lg" ? 28 : 20), r = y(() => e.size === "xs" || e.size === "sm" ? 2.4 : e.size === "lg" ? 2.2 : 2.3);
    return (n, o) => (l(), m("svg", {
      width: t.value,
      height: t.value,
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      class: X(s(ee)("fd-ui-spinner shrink-0", e.class))
    }, [
      h("defs", null, [
        h("linearGradient", {
          id: a,
          x1: "0%",
          y1: "0%",
          x2: "100%",
          y2: "100%"
        }, [...o[0] || (o[0] = [
          h("stop", {
            offset: "0%",
            "stop-color": "currentColor",
            "stop-opacity": "1"
          }, null, -1),
          h("stop", {
            offset: "65%",
            "stop-color": "currentColor",
            "stop-opacity": "0.45"
          }, null, -1),
          h("stop", {
            offset: "100%",
            "stop-color": "currentColor",
            "stop-opacity": "0.06"
          }, null, -1)
        ])])
      ]),
      h("circle", {
        cx: "12",
        cy: "12",
        r: "9",
        stroke: "currentColor",
        "stroke-width": r.value,
        "stroke-opacity": "0.16"
      }, null, 8, zo),
      h("path", {
        d: "M12 3a9 9 0 0 1 8.485 6",
        stroke: `url(#${a})`,
        "stroke-width": r.value,
        "stroke-linecap": "round"
      }, null, 8, To),
      h("circle", {
        cx: "12",
        cy: "3",
        r: r.value / 2,
        fill: "currentColor"
      }, null, 8, Mo)
    ], 10, So));
  }
}), Oe = (e, a) => {
  const t = e.__vccOpts || e;
  for (const [r, n] of a)
    t[r] = n;
  return t;
}, Dr = /* @__PURE__ */ Oe(Do, [["__scopeId", "data-v-da358654"]]), Ia = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Oa = fr, Zt = (e, a) => (t) => {
  var r;
  if (a?.variants == null) return Oa(e, t?.class, t?.className);
  const { variants: n, defaultVariants: o } = a, d = Object.keys(n).map((c) => {
    const v = t?.[c], g = o?.[c];
    if (v === null) return null;
    const b = Ia(v) || Ia(g);
    return n[c][b];
  }), u = t && Object.entries(t).reduce((c, v) => {
    let [g, b] = v;
    return b === void 0 || (c[g] = b), c;
  }, {}), i = a == null || (r = a.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((c, v) => {
    let { class: g, className: b, ...V } = v;
    return Object.entries(V).every((D) => {
      let [F, M] = D;
      return Array.isArray(M) ? M.includes({
        ...o,
        ...u
      }[F]) : {
        ...o,
        ...u
      }[F] === M;
    }) ? [
      ...c,
      g,
      b
    ] : c;
  }, []);
  return Oa(e, d, i, t?.class, t?.className);
}, Fo = ["type", "disabled", "aria-busy", "data-fd-button-variant"], Po = {
  key: 0,
  class: "pointer-events-none absolute inset-0 inline-flex items-center justify-center",
  "aria-hidden": "true"
}, Xe = /* @__PURE__ */ fe({
  name: "FdButton",
  inheritAttrs: !1,
  __name: "FdButton",
  props: {
    variant: { default: "default" },
    size: { default: "md" },
    block: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    nativeType: { default: "button" }
  },
  emits: ["click"],
  setup(e, { emit: a }) {
    const t = Zt(
      [
        "fd-ui-button relative box-border m-0 inline-flex items-center justify-center gap-1.5",
        "whitespace-nowrap select-none font-sans font-medium leading-none",
        "border border-solid transition-colors duration-150 cursor-pointer",
        "focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
        "disabled:pointer-events-none disabled:opacity-50"
      ],
      {
        variants: {
          variant: {
            default: [
              "bg-[var(--fd-bg-surface)] dark:bg-[var(--fd-bg-elevated)] text-[var(--fd-text-secondary)] dark:text-[var(--fd-text-primary)] font-normal border-[var(--fd-border-default)]",
              "hover:bg-[var(--fd-bg-subtle)] dark:hover:bg-[var(--fd-tab-hover-bg)] hover:border-[var(--fd-border-strong)] hover:text-[var(--fd-text-primary)]",
              "active:bg-[var(--fd-border-subtle)]"
            ],
            primary: [
              "bg-[var(--fd-primary)] text-[var(--fd-primary-foreground)] border-transparent",
              "hover:bg-[var(--fd-primary-hover)] active:bg-[var(--fd-primary-active)]"
            ],
            secondary: [
              "bg-[var(--fd-primary-soft)] text-[var(--accent-foreground)] border-transparent",
              "hover:bg-[var(--fd-primary)] hover:text-[var(--fd-primary-foreground)]"
            ],
            ghost: [
              "bg-transparent text-[var(--fd-text-secondary)] border-transparent",
              "hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)]"
            ],
            danger: [
              "bg-[var(--fd-danger)] text-[var(--fd-danger-foreground)] border-transparent",
              "hover:bg-[var(--fd-danger-hover)] active:bg-[var(--fd-danger-active)]"
            ],
            link: [
              "bg-transparent text-[var(--accent-foreground)] border-transparent px-1 h-auto",
              "hover:text-[var(--accent-foreground-hover)] hover:underline"
            ]
          },
          size: {
            xs: "h-[var(--fd-control-height-sm)] px-2 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-sm)]",
            sm: "h-[var(--fd-control-height)] px-[var(--fd-control-px)] text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]",
            md: "h-[var(--fd-control-height)] px-[var(--fd-control-px)] text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]",
            lg: "h-[var(--fd-control-height-lg)] px-4 text-[length:var(--fd-font-size-md)] rounded-[var(--fd-radius-md)]",
            icon: "h-[var(--fd-control-height)] w-[var(--fd-control-height)] p-0 text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]"
          },
          block: {
            true: "w-full",
            false: ""
          }
        },
        defaultVariants: {
          variant: "default",
          size: "md",
          block: !1
        }
      }
    ), r = a, n = Re(), o = y(
      () => ee(t({ variant: e.variant, size: e.size, block: e.block }), e.loading && "relative cursor-wait", n.class)
    ), d = y(() => {
      const { class: i, ...c } = n;
      return c;
    });
    function u(i) {
      if (e.disabled || e.loading) {
        i.preventDefault();
        return;
      }
      r("click", i);
    }
    return (i, c) => (l(), m("button", Ve(d.value, {
      type: e.nativeType,
      disabled: e.disabled || e.loading,
      "aria-busy": e.loading || void 0,
      "data-fd-button-variant": e.variant,
      class: o.value,
      onClick: u
    }), [
      h("span", {
        class: X(["inline-flex items-center justify-center gap-1.5", e.loading ? "invisible" : ""])
      }, [
        ae(i.$slots, "default")
      ], 2),
      e.loading ? (l(), m("span", Po, [
        z(Dr, { size: "sm" })
      ])) : I("", !0)
    ], 16, Fo));
  }
}), Ao = {
  key: 0,
  class: "inline-flex shrink-0 items-center text-[var(--fd-text-muted)]"
}, Vo = ["aria-invalid", "type", "value", "placeholder", "disabled", "readonly", "maxlength", "autocomplete"], Eo = {
  key: 2,
  class: "shrink-0 text-[11px] tabular-nums text-[var(--fd-text-muted)]"
}, Bo = {
  key: 3,
  class: "inline-flex shrink-0 items-center text-[var(--fd-text-muted)]"
}, Fr = /* @__PURE__ */ fe({
  name: "FdInput",
  inheritAttrs: !1,
  __name: "FdInput",
  props: /* @__PURE__ */ he({
    size: { default: "md" },
    type: { default: "text" },
    placeholder: { default: "" },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !1 },
    invalid: { type: Boolean, default: !1 },
    maxlength: {},
    showCount: { type: Boolean, default: !1 },
    autocomplete: { default: "off" }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["clear", "focus", "blur", "keydown"], ["update:modelValue"]),
  setup(e, { expose: a, emit: t }) {
    const r = Zt(
      [
        "fd-ui-input box-border inline-flex items-center gap-1.5 w-full min-w-0",
        "bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)] font-sans",
        "border border-solid transition-[color,background-color,border-color,box-shadow,opacity] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      ],
      {
        variants: {
          size: {
            sm: "h-[var(--fd-control-height-sm)] px-2 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-md)]",
            md: "h-[var(--fd-control-height)] px-[var(--fd-control-px)] text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]",
            lg: "h-[var(--fd-control-height-lg)] px-3 text-[length:var(--fd-font-size-md)] rounded-[var(--fd-radius-md)]"
          },
          invalid: {
            true: "border-[var(--fd-danger)] hover:border-[var(--fd-danger)]",
            false: ""
          },
          disabled: {
            true: "opacity-60 cursor-not-allowed bg-[var(--fd-bg-subtle)]",
            false: ""
          }
        },
        defaultVariants: {
          size: "md",
          invalid: !1,
          disabled: !1
        }
      }
    ), n = Pe(e, "modelValue"), o = t, d = Re(), u = da("inputEl"), i = ce(!1);
    let c = !1;
    const v = y(() => n.value === void 0 || n.value === null ? "" : String(n.value)), g = y(() => e.clearable && !e.disabled && !e.readonly && v.value.length > 0), b = y(
      () => ee(
        r({ size: e.size, invalid: e.invalid, disabled: e.disabled }),
        !e.invalid && (i.value ? "border-[var(--fd-primary)] shadow-[var(--fd-focus-ring)]" : "border-[var(--fd-border-default)] hover:border-[var(--fd-border-strong)]"),
        i.value && e.invalid && "shadow-[0_0_0_2px_rgba(220,38,38,0.2)]",
        d.class
      )
    ), V = y(() => "aria-invalid" in d ? d["aria-invalid"] : e.invalid ? "true" : void 0), D = y(() => {
      const { class: T, "aria-invalid": k, ...C } = d;
      return C;
    });
    function F(T) {
      if (c || T.isComposing) return;
      const k = T.target;
      n.value = k.value;
    }
    function M() {
      c = !0;
    }
    function S(T) {
      c = !1;
      const k = T.target;
      n.value = k.value;
    }
    function f() {
      n.value = "", o("clear"), u.value?.focus();
    }
    function p(T) {
      i.value = !0, o("focus", T);
    }
    function x(T) {
      i.value = !1, o("blur", T);
    }
    function B() {
      u.value?.focus();
    }
    function P() {
      u.value?.blur();
    }
    function E() {
      u.value?.select();
    }
    return a({ focus: B, blur: P, select: E, el: u }), (T, k) => (l(), m("div", {
      class: X(b.value)
    }, [
      T.$slots.prefix ? (l(), m("span", Ao, [
        ae(T.$slots, "prefix")
      ])) : I("", !0),
      h("input", Ve({
        ref_key: "inputEl",
        ref: u
      }, D.value, {
        "aria-invalid": V.value,
        type: e.type,
        value: v.value,
        placeholder: e.placeholder,
        disabled: e.disabled,
        readonly: e.readonly,
        maxlength: e.maxlength,
        autocomplete: e.autocomplete,
        class: "box-border m-0 p-0 w-full min-w-0 flex-1 border-0 bg-transparent font-sans [font-size:inherit] leading-[1.3] text-[var(--fd-text-secondary)] placeholder:text-[var(--fd-text-placeholder)] outline-none disabled:cursor-not-allowed",
        onCompositionstart: M,
        onCompositionend: S,
        onInput: F,
        onFocus: p,
        onBlur: x,
        onKeydown: k[0] || (k[0] = (C) => o("keydown", C))
      }), null, 16, Vo),
      g.value ? (l(), m("button", {
        key: 1,
        type: "button",
        tabindex: "-1",
        "aria-label": "清空输入",
        class: "box-border m-0 p-0.5 inline-flex shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-[var(--fd-text-muted)] hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)] cursor-pointer",
        onMousedown: k[1] || (k[1] = $e(() => {
        }, ["prevent"])),
        onClick: f
      }, [
        z(s(Ae), {
          size: 12,
          "aria-hidden": "true"
        })
      ], 32)) : I("", !0),
      e.showCount && e.maxlength ? (l(), m("span", Eo, A(v.value.length) + "/" + A(e.maxlength), 1)) : I("", !0),
      T.$slots.suffix ? (l(), m("span", Bo, [
        ae(T.$slots, "suffix")
      ])) : I("", !0)
    ], 2));
  }
}), ga = /* @__PURE__ */ fe({
  name: "FdTag",
  inheritAttrs: !1,
  __name: "FdTag",
  props: {
    variant: {},
    tone: {},
    size: { default: "md" },
    closable: { type: Boolean, default: !1 }
  },
  emits: ["close"],
  setup(e, { emit: a }) {
    const t = Zt(
      "fd-ui-tag box-border inline-flex items-center gap-1 font-sans font-medium leading-none whitespace-nowrap border border-solid",
      {
        variants: {
          variant: {
            default: "bg-[var(--fd-bg-subtle)] text-[var(--fd-text-secondary)] border-[var(--fd-border-default)]",
            primary: "bg-[var(--fd-primary-soft)] text-[var(--fd-tag-text)] border-transparent",
            success: "bg-[var(--fd-success-soft)] text-[var(--fd-success-text)] border-transparent",
            warning: "bg-[var(--fd-warning-soft)] text-[var(--fd-warning-text)] border-transparent",
            danger: "bg-[var(--fd-danger-soft)] text-[var(--fd-danger-text)] border-transparent",
            info: "bg-[var(--fd-info-soft)] text-[var(--fd-info-text)] border-transparent",
            outline: "bg-transparent text-[var(--fd-text-primary)] border-[var(--fd-border-default)]"
          },
          size: {
            sm: "h-[20px] px-1.5 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-xs)]",
            md: "h-[24px] px-2 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-sm)]"
          }
        },
        defaultVariants: {
          variant: "default",
          size: "md"
        }
      }
    ), r = a, n = Re(), o = y(() => e.variant ? e.variant : e.tone === "neutral" ? "default" : e.tone ?? "default"), d = y(
      () => ee(t({ variant: o.value, size: e.size }), n.class)
    ), u = y(() => {
      const { class: i, ...c } = n;
      return c;
    });
    return (i, c) => (l(), m("span", Ve(u.value, { class: d.value }), [
      ae(i.$slots, "default"),
      e.closable ? (l(), m("button", {
        key: 0,
        type: "button",
        "aria-label": "移除标签",
        class: "box-border m-0 p-0.5 inline-flex items-center justify-center rounded-full border-0 bg-transparent text-current opacity-70 hover:opacity-100 cursor-pointer",
        onClick: c[0] || (c[0] = $e((v) => r("close", v), ["stop"]))
      }, [
        z(s(Ae), {
          size: 11,
          "aria-hidden": "true"
        })
      ])) : I("", !0)
    ], 16));
  }
}), hc = /* @__PURE__ */ fe({
  name: "FdBadge",
  inheritAttrs: !1,
  __name: "FdBadge",
  props: {
    value: {},
    max: { default: 99 },
    dot: { type: Boolean, default: !1 },
    hidden: { type: Boolean, default: !1 },
    variant: { default: "danger" }
  },
  setup(e) {
    const a = Zt(
      "fd-ui-badge box-border inline-flex items-center justify-center font-sans font-semibold leading-none whitespace-nowrap rounded-full",
      {
        variants: {
          variant: {
            default: "bg-[var(--fd-bg-subtle)] text-[var(--fd-text-secondary)] border border-solid border-[var(--fd-border-default)]",
            primary: "bg-[var(--fd-primary)] text-[var(--fd-primary-foreground)]",
            success: "bg-[var(--fd-success)] text-[var(--fd-success-foreground)]",
            warning: "bg-[var(--fd-warning)] text-[var(--fd-warning-foreground)]",
            danger: "bg-[var(--fd-danger)] text-[var(--fd-danger-foreground)]",
            info: "bg-[var(--fd-info)] text-[var(--fd-info-foreground)]"
          }
        },
        defaultVariants: {
          variant: "danger"
        }
      }
    ), t = Re(), r = an(), n = y(() => !!r.default), o = y(() => e.dot ? "" : typeof e.value == "number" && typeof e.max == "number" && e.value > e.max ? `${e.max}+` : e.value !== void 0 && e.value !== null ? String(e.value) : ""), d = y(() => !e.hidden && (e.dot || o.value !== ""));
    return (u, i) => n.value ? (l(), m("span", Ve({ key: 0 }, s(t), {
      class: s(ee)("relative inline-flex align-middle", s(t).class)
    }), [
      ae(u.$slots, "default"),
      d.value ? (l(), m("sup", {
        key: 0,
        class: X(s(ee)(
          s(a)({ variant: e.variant }),
          "pointer-events-none absolute -top-1 -right-1 z-[1] translate-x-1/4 -translate-y-1/4 ring-2 ring-[var(--fd-bg-surface)]",
          e.dot ? "h-2 w-2 p-0" : "min-w-[16px] h-4 px-1 text-[10px] tabular-nums"
        ))
      }, A(o.value), 3)) : I("", !0)
    ], 16)) : d.value ? (l(), m("span", Ve({ key: 1 }, s(t), {
      class: s(ee)(
        s(a)({ variant: e.variant }),
        e.dot ? "h-2 w-2 p-0" : "min-w-[18px] h-[18px] px-1.5 text-[11px] tabular-nums",
        s(t).class
      )
    }), A(o.value), 17)) : I("", !0);
  }
}), Ro = {
  key: 0,
  class: "text-[length:var(--fd-font-size-sm)] text-[var(--fd-text-primary)] select-none"
}, pc = /* @__PURE__ */ fe({
  name: "FdSwitch",
  inheritAttrs: !1,
  __name: "FdSwitch",
  props: /* @__PURE__ */ he({
    activeValue: { type: [Boolean, String, Number], default: !0 },
    inactiveValue: { type: [Boolean, String, Number], default: !1 },
    activeText: { default: "" },
    inactiveText: { default: "" },
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    ariaLabel: {}
  }, {
    modelValue: { type: [Boolean, String, Number], default: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = a, n = Re(), o = y(() => {
      const { class: v, ...g } = n;
      return g;
    }), d = y(() => t.value === e.activeValue);
    function u(v) {
      const g = v ? e.activeValue : e.inactiveValue;
      t.value = g, r("change", g);
    }
    const i = y(() => d.value ? e.activeText : e.inactiveText), c = y(() => e.ariaLabel ?? n["aria-label"] ?? (i.value || void 0));
    return (v, g) => (l(), m("span", {
      class: X(s(ee)("fd-ui-switch inline-flex items-center gap-1.5 align-middle", s(n).class))
    }, [
      z(s(kn), Ve(o.value, {
        "model-value": d.value,
        disabled: e.disabled,
        "aria-label": c.value,
        class: s(ee)(
          "box-border m-0 p-0.5 relative inline-flex shrink-0 items-center rounded-full border-0 transition-colors duration-150 cursor-pointer",
          "focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          e.size === "sm" ? "h-4 w-7" : "h-5 w-9",
          d.value ? "bg-[var(--fd-primary)]" : "bg-[var(--fd-border-strong)]"
        ),
        "onUpdate:modelValue": u
      }), {
        default: $(() => [
          z(s(wn), {
            class: X(s(ee)(
              "pointer-events-none block rounded-full bg-white shadow-sm transition-transform duration-150",
              e.size === "sm" ? d.value ? "h-3 w-3 translate-x-3" : "h-3 w-3 translate-x-0" : d.value ? "h-4 w-4 translate-x-4" : "h-4 w-4 translate-x-0"
            ))
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 16, ["model-value", "disabled", "aria-label", "class"]),
      i.value || v.$slots.default ? (l(), m("span", Ro, [
        ae(v.$slots, "default", {}, () => [
          _(A(i.value), 1)
        ])
      ])) : I("", !0)
    ], 2));
  }
}), No = {
  key: 0,
  class: "leading-snug"
}, yc = /* @__PURE__ */ fe({
  name: "FdCheckbox",
  inheritAttrs: !1,
  __name: "FdCheckbox",
  props: /* @__PURE__ */ he({
    label: { default: "" },
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" }
  }, {
    modelValue: { type: [Boolean, String], default: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = a, n = Re(), o = y(() => {
      const { class: i, ...c } = n;
      return c;
    }), d = y(() => t.value === !0 || t.value === "indeterminate");
    function u(i) {
      t.value = i, r("change", i);
    }
    return (i, c) => (l(), m("label", {
      class: X(s(ee)(
        "fd-ui-checkbox inline-flex items-center gap-1.5 font-sans text-[length:var(--fd-font-size-sm)] text-[var(--fd-text-secondary)] select-none",
        e.disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer",
        s(n).class
      ))
    }, [
      z(s($n), Ve(o.value, {
        "model-value": t.value,
        disabled: e.disabled,
        class: s(ee)(
          "box-border m-0 p-0 inline-flex shrink-0 items-center justify-center rounded-[var(--fd-radius-xs)]",
          "border border-solid transition-colors duration-150",
          "focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
          (e.size === "sm", "h-3.5 w-3.5"),
          d.value ? "bg-[var(--fd-primary)] border-[var(--fd-primary)] text-[var(--fd-primary-foreground)]" : "bg-[var(--fd-bg-surface)] border-[var(--fd-border-default)] hover:border-[var(--fd-primary)]"
        ),
        "onUpdate:modelValue": u
      }), {
        default: $(() => [
          z(s(Cn), { class: "inline-flex items-center justify-center text-current" }, {
            default: $(() => [
              t.value === "indeterminate" ? (l(), L(s(ca), {
                key: 0,
                size: e.size === "sm" ? 10 : 12,
                "stroke-width": 2.5,
                "aria-hidden": "true"
              }, null, 8, ["size"])) : (l(), L(s(gt), {
                key: 1,
                size: e.size === "sm" ? 10 : 12,
                "stroke-width": 2.5,
                "aria-hidden": "true"
              }, null, 8, ["size"]))
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 16, ["model-value", "disabled", "class"]),
      e.label || i.$slots.default ? (l(), m("span", No, [
        ae(i.$slots, "default", {}, () => [
          _(A(e.label), 1)
        ])
      ])) : I("", !0)
    ], 2));
  }
}), na = /* @__PURE__ */ Symbol("fd-modal-overlay-layer"), Io = 2100, Oo = 2200, Lo = 2300, La = 2500, kt = [];
function Uo(e) {
  kt.push(e);
}
function Ua(e) {
  const a = kt.indexOf(e);
  a !== -1 && kt.splice(a, 1);
}
function Pr() {
  return kt.length === 0 ? 0 : Math.max(...kt);
}
function ha(e, a) {
  const t = ua(na, null), r = y(() => t ? t.modalZIndex.value + 20 : Lo);
  let n = null;
  return Ee(
    [e, r],
    ([o, d]) => {
      n !== null && (!o || n !== d) && (Ua(n), n = null), o && n === null && (Uo(d), n = d);
    },
    { immediate: !0 }
  ), jt(() => {
    n !== null && (Ua(n), n = null);
  }), Ja(na, {
    modalZIndex: r,
    portalTarget: a
  }), { modalZIndex: r };
}
function jo(e) {
  const a = e?.closest("[data-fd-theme-mode], [data-fd-theme]"), t = e?.ownerDocument;
  return a && a !== t?.documentElement && a !== t?.body ? a : "body";
}
function Qe(e, a, t) {
  const r = ua(na, null), n = y(() => {
    const d = a?.();
    return d !== void 0 ? d : r?.portalTarget.value || jo(t?.());
  }), o = y(() => {
    const d = r?.modalZIndex.value ?? 0;
    return e === "tooltip" ? d > 0 ? Math.max(La, d + 15) : La : e === "popover" ? d > 0 ? d + 12 : Oo : d > 0 ? d + 10 : Io;
  });
  return { portalTarget: n, zIndex: o };
}
const Ho = { class: "inline-flex shrink-0 items-center gap-0.5 text-[var(--fd-text-muted)]" }, Wo = { class: "min-w-0 flex-1 inline-flex items-center gap-1.5" }, Yo = {
  key: 0,
  class: "shrink-0 px-1 py-0.5 rounded-[var(--fd-radius-xs)] bg-[var(--fd-primary-soft)] text-[var(--fd-tag-text)] text-[10px] leading-none font-medium"
}, Go = { class: "min-w-0 flex-1 inline-flex items-center gap-1.5" }, Ko = {
  key: 0,
  class: "shrink-0 px-1 py-0.5 rounded-[var(--fd-radius-xs)] bg-[var(--fd-primary-soft)] text-[var(--fd-tag-text)] text-[10px] leading-none font-medium"
}, Ft = "__FD_SELECT_EMPTY__", yt = /* @__PURE__ */ fe({
  name: "FdSelect",
  inheritAttrs: !1,
  __name: "FdSelect",
  props: /* @__PURE__ */ he({
    options: { default: () => [] },
    groups: { default: () => [] },
    placeholder: { default: "请选择" },
    disabled: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !1 },
    size: { default: "md" },
    to: {},
    contentClass: { default: "" }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change", "clear"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = a, n = Re(), { portalTarget: o, zIndex: d } = Qe("dropdown", () => e.to), u = y(() => {
      const { class: S, ...f } = n;
      return f;
    }), i = y(
      () => e.groups.length > 0 ? e.groups.flatMap((S) => S.options) : e.options
    );
    function c(S) {
      return S == null ? "" : S === "" ? i.value.some((f) => f.value === "") ? Ft : "" : String(S);
    }
    function v(S) {
      if (S === Ft) return "";
      const f = i.value.find((p) => String(p.value) === S);
      return f ? f.value : S;
    }
    const g = y(() => c(t.value)), b = y(() => !e.clearable || e.disabled ? !1 : t.value !== void 0 && t.value !== null && t.value !== ""), V = y(() => i.value.find((f) => c(f.value) === g.value)?.label ?? ""), D = y(() => e.size === "sm" ? "h-[var(--fd-control-height-sm)] px-1.5 gap-1 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-sm)]" : e.size === "lg" ? "h-[var(--fd-control-height-lg)] px-3 text-[length:var(--fd-font-size-md)] rounded-[var(--fd-radius-md)]" : "h-[var(--fd-control-height)] px-[var(--fd-control-px)] text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]");
    function F(S) {
      const f = v(S);
      t.value = f, r("change", f);
    }
    function M(S) {
      S.preventDefault(), S.stopPropagation(), t.value = "", r("clear"), r("change", "");
    }
    return (S, f) => (l(), L(s(Sn), {
      "model-value": g.value,
      disabled: e.disabled,
      "onUpdate:modelValue": F
    }, {
      default: $(() => [
        z(s(zn), Ve(u.value, {
          class: s(ee)(
            "fd-ui-select-trigger box-border m-0 inline-flex items-center justify-between gap-1.5 w-full min-w-0",
            "bg-[var(--fd-bg-surface)] text-[var(--fd-text-secondary)] font-sans leading-none",
            "border border-solid border-[var(--fd-border-default)] transition-[color,background-color,border-color,box-shadow,opacity] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer",
            "hover:border-[var(--fd-border-strong)] focus-visible:outline-none focus-visible:border-[var(--fd-primary)] focus-visible:shadow-[var(--fd-focus-ring)]",
            "data-[state=open]:border-[var(--fd-primary)] data-[state=open]:shadow-[var(--fd-focus-ring)]",
            "disabled:cursor-not-allowed disabled:opacity-55 disabled:bg-[var(--fd-bg-subtle)]",
            "data-[placeholder]:text-[var(--fd-text-placeholder)]",
            D.value,
            s(n).class
          )
        }), {
          default: $(() => [
            z(s(Tn), {
              placeholder: e.placeholder,
              class: "truncate text-left"
            }, {
              default: $(() => [
                _(A(V.value), 1)
              ]),
              _: 1
            }, 8, ["placeholder"]),
            h("span", Ho, [
              b.value ? (l(), m("span", {
                key: 0,
                role: "button",
                tabindex: "-1",
                "aria-label": "清空选择",
                class: "inline-flex items-center justify-center rounded-full p-0.5 hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)]",
                onPointerdown: f[0] || (f[0] = $e(() => {
                }, ["stop", "prevent"])),
                onClick: M
              }, [
                z(s(Ae), {
                  size: 12,
                  "aria-hidden": "true"
                })
              ], 32)) : I("", !0),
              z(s(Vt), {
                size: e.size === "sm" ? 12 : 14,
                class: "shrink-0 opacity-75",
                "aria-hidden": "true"
              }, null, 8, ["size"])
            ])
          ]),
          _: 1
        }, 16, ["class"]),
        z(s(Mn), { to: s(o) }, {
          default: $(() => [
            z(s(Dn), {
              position: "popper",
              "side-offset": 4,
              "collision-padding": 8,
              style: ie({ zIndex: s(d) }),
              class: X(s(ee)(
                "fd-ui-select-content box-border min-w-[var(--reka-select-trigger-width)] max-h-[260px] overflow-hidden",
                "bg-[var(--fd-bg-elevated)] text-[var(--fd-text-primary)] font-sans text-[length:var(--fd-font-size-sm)]",
                "border border-solid border-[var(--fd-border-subtle)] rounded-[var(--fd-radius-md)] shadow-[var(--fd-shadow-popover)]",
                e.contentClass
              ))
            }, {
              default: $(() => [
                z(s(Fn), { class: "p-1 max-h-[256px] overflow-y-auto" }, {
                  default: $(() => [
                    e.groups.length > 0 ? (l(!0), m(te, { key: 0 }, ue(e.groups, (p) => (l(), L(s(Pn), {
                      key: p.label,
                      class: "mb-1 last:mb-0"
                    }, {
                      default: $(() => [
                        z(s(An), { class: "px-2.5 py-1 text-[length:var(--fd-font-size-xs)] font-medium text-[var(--fd-text-muted)]" }, {
                          default: $(() => [
                            _(A(p.label), 1)
                          ]),
                          _: 2
                        }, 1024),
                        (l(!0), m(te, null, ue(p.options, (x) => (l(), L(s(Ta), {
                          key: String(x.value),
                          value: x.value === "" ? Ft : String(x.value),
                          disabled: x.disabled,
                          class: "box-border relative flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[var(--fd-radius-sm)] outline-none select-none cursor-pointer text-[var(--fd-text-primary)] data-[highlighted]:bg-[var(--fd-primary-soft)] data-[highlighted]:text-[var(--accent-foreground)] data-[state=checked]:font-medium data-[disabled]:pointer-events-none data-[disabled]:opacity-45"
                        }, {
                          default: $(() => [
                            h("span", Wo, [
                              z(s(Ma), { class: "truncate" }, {
                                default: $(() => [
                                  _(A(x.label), 1)
                                ]),
                                _: 2
                              }, 1024),
                              x.badge ? (l(), m("span", Yo, A(x.badge), 1)) : I("", !0)
                            ]),
                            z(s(Da), { class: "inline-flex shrink-0 items-center text-[var(--accent-foreground)]" }, {
                              default: $(() => [
                                z(s(gt), {
                                  size: 13,
                                  "aria-hidden": "true"
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 2
                        }, 1032, ["value", "disabled"]))), 128))
                      ]),
                      _: 2
                    }, 1024))), 128)) : (l(!0), m(te, { key: 1 }, ue(e.options, (p) => (l(), L(s(Ta), {
                      key: String(p.value),
                      value: p.value === "" ? Ft : String(p.value),
                      disabled: p.disabled,
                      class: "box-border relative flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[var(--fd-radius-sm)] outline-none select-none cursor-pointer text-[var(--fd-text-primary)] data-[highlighted]:bg-[var(--fd-primary-soft)] data-[highlighted]:text-[var(--accent-foreground)] data-[state=checked]:font-medium data-[disabled]:pointer-events-none data-[disabled]:opacity-45"
                    }, {
                      default: $(() => [
                        h("span", Go, [
                          z(s(Ma), { class: "truncate" }, {
                            default: $(() => [
                              _(A(p.label), 1)
                            ]),
                            _: 2
                          }, 1024),
                          p.badge ? (l(), m("span", Ko, A(p.badge), 1)) : I("", !0)
                        ]),
                        z(s(Da), { class: "inline-flex shrink-0 items-center text-[var(--accent-foreground)]" }, {
                          default: $(() => [
                            z(s(gt), {
                              size: 13,
                              "aria-hidden": "true"
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 2
                    }, 1032, ["value", "disabled"]))), 128))
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["style", "class"])
          ]),
          _: 1
        }, 8, ["to"])
      ]),
      _: 1
    }, 8, ["model-value", "disabled"]));
  }
}), Zo = ["id", "name", "disabled", "aria-expanded"], qo = { class: "flex flex-1 flex-wrap items-center gap-1 min-w-0 overflow-hidden" }, Xo = { class: "truncate" }, Jo = ["onClick"], Qo = {
  key: 0,
  class: "inline-flex items-center h-[18px] px-1.5 rounded-[var(--fd-radius-xs)] bg-[var(--fd-primary-soft)] text-[var(--fd-tag-text)] text-[11px] font-medium leading-none"
}, _o = {
  key: 2,
  class: "truncate text-[var(--fd-text-primary)]"
}, es = {
  key: 3,
  class: "truncate text-[var(--fd-text-placeholder)]"
}, ts = { class: "inline-flex shrink-0 items-center gap-0.5 text-[var(--fd-text-muted)]" }, as = {
  key: 1,
  class: "flex items-center gap-1.5 px-2 py-1.5 border-0 border-b border-solid border-[var(--fd-border-subtle)]"
}, rs = ["value"], ns = {
  key: 2,
  class: "flex items-center justify-center gap-1.5 py-6 text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-muted)]"
}, ls = {
  key: 3,
  class: "py-6 text-center text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-muted)]"
}, os = ["aria-multiselectable"], ss = {
  key: 0,
  class: "flex items-center h-full px-2 text-[11px] font-semibold text-[var(--fd-text-muted)] select-none"
}, is = ["aria-selected", "aria-disabled", "onClick", "onMouseenter"], ds = { class: "flex-1 min-w-0 truncate" }, xc = /* @__PURE__ */ fe({
  name: "FdVirtualSelect",
  inheritAttrs: !1,
  __name: "FdVirtualSelect",
  props: {
    modelValue: {},
    options: { default: () => [] },
    multiple: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !1 },
    filterable: { type: Boolean, default: !1 },
    filterMethod: {},
    remote: { type: Boolean, default: !1 },
    remoteMethod: {},
    loading: { type: Boolean, default: !1 },
    collapseTags: { type: Boolean, default: !1 },
    maxCollapseTags: { default: 1 },
    allowCreate: { type: Boolean },
    itemHeight: { default: 30 },
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "请选择" },
    emptyText: { default: "暂无匹配选项" },
    size: { default: "md" },
    popperClass: {},
    popperStyle: {},
    id: {},
    name: {},
    to: {}
  },
  emits: ["update:modelValue", "change", "visible-change", "clear"],
  setup(e, { expose: a, emit: t }) {
    const r = e, n = t, o = Re(), { portalTarget: d, zIndex: u } = Qe("dropdown", () => r.to), i = Te(!1), c = Te(""), v = Te(-1), g = Te(null), b = Te(null), V = Te(null), D = Te(null), F = Te(0), M = y(() => {
      const R = [], J = (re) => {
        for (const oe of re) {
          const be = Array.isArray(oe.options) ? oe.options : Array.isArray(oe.children) && oe.children.length > 0 ? oe.children : null;
          be ? J(be) : R.push(oe);
        }
      };
      return J(r.options || []), R;
    }), S = y(() => {
      const R = /* @__PURE__ */ new Map();
      for (const J of M.value)
        J.value !== void 0 && J.value !== null && R.set(String(J.value), String(J.label ?? J.value));
      return R;
    }), f = y(() => {
      const R = c.value.trim(), J = !r.filterMethod && !r.remoteMethod && r.filterable ? R.toLowerCase() : "", re = [];
      let oe = 0, be = !1;
      for (const xe of r.options || []) {
        const U = Array.isArray(xe.options) ? xe.options : Array.isArray(xe.children) && xe.children.length > 0 ? xe.children : null;
        if (U) {
          const q = U.filter((G) => (R && (String(G.value ?? "") === R || String(G.label ?? "") === R) && (be = !0), J ? `${G.label ?? ""} ${G.value ?? ""}`.toLowerCase().includes(J) : !0));
          if (q.length > 0) {
            re.push({
              kind: "group",
              key: `g:${oe++}:${String(xe.label ?? "")}`,
              label: String(xe.label ?? "")
            });
            for (const G of q)
              re.push({
                kind: "option",
                key: `o:${oe++}:${String(G.value ?? "")}`,
                label: String(G.label ?? G.value ?? ""),
                option: G
              });
          }
        } else {
          if (R && (String(xe.value ?? "") === R || String(xe.label ?? "") === R) && (be = !0), J && !`${xe.label ?? ""} ${xe.value ?? ""}`.toLowerCase().includes(J))
            continue;
          re.push({
            kind: "option",
            key: `o:${oe++}:${String(xe.value ?? "")}`,
            label: String(xe.label ?? xe.value ?? ""),
            option: xe
          });
        }
      }
      return r.allowCreate && R && !be && re.unshift({
        kind: "option",
        key: `create:${R}`,
        label: R,
        option: { label: R, value: R }
      }), re;
    }), p = y(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === void 0 || r.modelValue === null || r.modelValue === "" ? [] : [r.modelValue]), x = y(() => new Set(p.value.map((R) => String(R)))), B = y(() => p.value.length > 0), P = y(() => {
      if (r.multiple || !B.value) return "";
      const R = String(p.value[0]);
      return S.value.get(R) ?? R;
    }), E = y(() => {
      const R = r.collapseTags ? Math.max(1, r.maxCollapseTags) : p.value.length;
      return p.value.slice(0, R).map((J) => ({
        value: J,
        label: S.value.get(String(J)) ?? String(J)
      }));
    }), T = y(() => r.collapseTags ? Math.max(0, p.value.length - Math.max(1, r.maxCollapseTags)) : 0), k = ma(
      y(() => ({
        count: f.value.length,
        getScrollElement: () => g.value,
        estimateSize: () => Math.max(24, r.itemHeight),
        overscan: 8
      }))
    ), C = y(() => k.value.getVirtualItems()), K = y(() => k.value.getTotalSize());
    function w(R) {
      r.disabled && R || (i.value = R, n("visible-change", R), R ? (D.value && (F.value = D.value.getBoundingClientRect().width), vt(() => {
        k.value.measure(), b.value ? b.value.focus() : V.value?.querySelector("input")?.focus();
      })) : (c.value && (c.value = "", r.remote && r.remoteMethod ? r.remoteMethod("") : r.filterMethod && r.filterMethod("")), v.value = -1));
    }
    function j(R) {
      const J = R.target.value;
      c.value = J, r.remote && r.remoteMethod ? r.remoteMethod(J) : r.filterMethod && r.filterMethod(J);
    }
    function Q(R) {
      return R.value === void 0 || R.value === null ? !1 : x.value.has(String(R.value));
    }
    function de(R) {
      if (!(R.disabled || R.value === void 0))
        if (r.multiple) {
          const J = String(R.value), oe = x.value.has(J) ? p.value.filter((be) => String(be) !== J) : [...p.value, R.value];
          n("update:modelValue", oe), n("change", oe);
        } else
          n("update:modelValue", R.value), n("change", R.value), w(!1);
    }
    function ve(R) {
      if (r.disabled) return;
      const J = String(R), re = p.value.filter((oe) => String(oe) !== J);
      n("update:modelValue", re), n("change", re);
    }
    function we() {
      if (r.disabled) return;
      const R = r.multiple ? [] : "";
      n("update:modelValue", R), n("change", R), n("clear");
    }
    function De(R) {
      if (!i.value) {
        (R.key === "Enter" || R.key === "ArrowDown" || R.key === " ") && (R.preventDefault(), w(!0));
        return;
      }
      if (R.key === "Escape") {
        R.preventDefault(), w(!1);
        return;
      }
      if (R.key === "ArrowDown") {
        R.preventDefault();
        let J = v.value + 1;
        for (; J < f.value.length && f.value[J].kind !== "option"; ) J++;
        J < f.value.length && (v.value = J, k.value.scrollToIndex(J, { align: "auto" }));
      } else if (R.key === "ArrowUp") {
        R.preventDefault();
        let J = v.value - 1;
        for (; J >= 0 && f.value[J].kind !== "option"; ) J--;
        J >= 0 && (v.value = J, k.value.scrollToIndex(J, { align: "auto" }));
      } else if (R.key === "Enter" && v.value >= 0) {
        const J = f.value[v.value];
        J?.kind === "option" && J.option && (R.preventDefault(), de(J.option));
      }
    }
    Ee(() => f.value.length, () => {
      i.value && vt(() => k.value.measure());
    });
    const ke = y(
      () => ee(
        "fd-ui-vselect box-border inline-flex items-center justify-between gap-1 w-full min-w-0",
        "bg-[var(--fd-bg-surface)] text-[var(--fd-text-secondary)] font-sans text-left",
        "border border-solid transition-all duration-150 focus:outline-none",
        i.value ? "border-[var(--fd-primary)] shadow-[var(--fd-focus-ring)]" : "border-[var(--fd-border-default)] hover:border-[var(--fd-border-strong)] focus:border-[var(--fd-primary)] focus:shadow-[var(--fd-focus-ring)]",
        r.size === "sm" ? r.collapseTags || !r.multiple ? "h-[var(--fd-control-height-sm)] px-2 py-0 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-md)]" : "min-h-[var(--fd-control-height-sm)] px-2 py-0.5 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-md)]" : r.collapseTags || !r.multiple ? "h-[var(--fd-control-height)] px-2.5 py-0 text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]" : "min-h-[var(--fd-control-height)] px-2.5 py-0.5 text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]",
        r.disabled ? "opacity-60 cursor-not-allowed bg-[var(--fd-bg-subtle)]" : "cursor-pointer",
        o.class
      )
    ), Z = y(() => {
      const { class: R, style: J, ...re } = o;
      return re;
    }), Ce = y(() => {
      const R = {
        zIndex: u.value,
        minWidth: F.value > 0 ? `${Math.max(F.value, 180)}px` : "180px"
      };
      return r.popperStyle && typeof r.popperStyle == "object" ? { ...R, ...r.popperStyle } : R;
    });
    return a({
      open: () => w(!0),
      close: () => w(!1),
      focus: () => D.value?.focus()
    }), (R, J) => (l(), L(s(Wt), {
      open: i.value,
      "onUpdate:open": w
    }, {
      default: $(() => [
        z(s(Yt), { "as-child": "" }, {
          default: $(() => [
            h("button", Ve({
              ref_key: "triggerRef",
              ref: D,
              type: "button",
              id: e.id,
              name: e.name,
              disabled: e.disabled,
              class: ke.value,
              style: s(o).style,
              role: "combobox",
              "aria-expanded": i.value,
              "data-fd-virtualized": "true"
            }, Z.value, { onKeydown: De }), [
              h("span", qo, [
                e.multiple && B.value && R.$slots.tag ? ae(R.$slots, "tag", { key: 0 }) : e.multiple && B.value ? (l(), m(te, { key: 1 }, [
                  (l(!0), m(te, null, ue(E.value, (re) => (l(), m("span", {
                    key: String(re.value),
                    class: "inline-flex items-center gap-0.5 max-w-[140px] h-[18px] px-1.5 rounded-[var(--fd-radius-xs)] bg-[var(--fd-bg-subtle)] text-[var(--fd-text-primary)] text-[11px] leading-none"
                  }, [
                    h("span", Xo, A(re.label), 1),
                    e.disabled ? I("", !0) : (l(), m("span", {
                      key: 0,
                      role: "button",
                      "aria-label": "移除",
                      class: "inline-flex items-center justify-center rounded-full opacity-60 hover:opacity-100 cursor-pointer",
                      onClick: $e((oe) => ve(re.value), ["stop"])
                    }, [
                      z(s(Ae), {
                        size: 10,
                        "aria-hidden": "true"
                      })
                    ], 8, Jo))
                  ]))), 128)),
                  T.value > 0 ? (l(), m("span", Qo, " +" + A(T.value), 1)) : I("", !0)
                ], 64)) : !e.multiple && B.value ? (l(), m("span", _o, A(P.value), 1)) : (l(), m("span", es, A(e.placeholder), 1))
              ]),
              h("span", ts, [
                e.loading ? (l(), L(s(Et), {
                  key: 0,
                  size: 12,
                  class: "animate-spin",
                  "aria-hidden": "true"
                })) : e.clearable && B.value && !e.disabled ? (l(), m("span", {
                  key: 1,
                  role: "button",
                  "aria-label": "清空",
                  class: "inline-flex items-center justify-center p-0.5 rounded-full hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)]",
                  onClick: $e(we, ["stop"])
                }, [
                  z(s(Ae), {
                    size: 12,
                    "aria-hidden": "true"
                  })
                ])) : I("", !0),
                z(s(Vt), {
                  size: 13,
                  "aria-hidden": "true",
                  class: X(["transition-transform duration-150", { "rotate-180": i.value }])
                }, null, 8, ["class"])
              ])
            ], 16, Zo)
          ]),
          _: 3
        }),
        z(s(Gt), { to: s(d) }, {
          default: $(() => [
            z(s(Kt), {
              side: "bottom",
              align: "start",
              "side-offset": 4,
              "collision-padding": 8,
              class: X(s(ee)(
                "fd-ui-vselect-content box-border overflow-hidden rounded-[var(--fd-radius-lg)]",
                "bg-[var(--fd-bg-elevated)] text-[var(--fd-text-primary)]",
                "border border-solid border-[var(--fd-border-subtle)] shadow-[var(--fd-shadow-popover)]",
                e.popperClass
              )),
              style: ie(Ce.value),
              onKeydown: De
            }, {
              default: $(() => [
                R.$slots.header ? (l(), m("div", {
                  key: 0,
                  ref_key: "contentHeaderRef",
                  ref: V,
                  class: "border-0 border-b border-solid border-[var(--fd-border-subtle)] px-3 py-0.5"
                }, [
                  ae(R.$slots, "header")
                ], 512)) : e.filterable ? (l(), m("div", as, [
                  z(s(_a), {
                    size: 13,
                    class: "shrink-0 text-[var(--fd-text-muted)]",
                    "aria-hidden": "true"
                  }),
                  h("input", {
                    ref_key: "searchInputRef",
                    ref: b,
                    value: c.value,
                    type: "text",
                    placeholder: "搜索选项...",
                    class: "w-full min-w-0 border-0 bg-transparent text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-primary)] placeholder:text-[var(--fd-text-muted)] outline-none",
                    onInput: j
                  }, null, 40, rs),
                  c.value ? (l(), m("button", {
                    key: 0,
                    type: "button",
                    "aria-label": "清空搜索",
                    class: "inline-flex items-center justify-center border-0 bg-transparent p-0.5 text-[var(--fd-text-muted)] hover:text-[var(--fd-text-primary)] cursor-pointer",
                    onClick: J[0] || (J[0] = (re) => {
                      c.value = "", e.remote && e.remoteMethod ? e.remoteMethod("") : e.filterMethod?.("");
                    })
                  }, [
                    z(s(Ae), {
                      size: 12,
                      "aria-hidden": "true"
                    })
                  ])) : I("", !0)
                ])) : I("", !0),
                e.loading && f.value.length === 0 ? (l(), m("div", ns, [
                  z(s(Et), {
                    size: 14,
                    class: "animate-spin",
                    "aria-hidden": "true"
                  }),
                  J[2] || (J[2] = h("span", null, "加载中…", -1))
                ])) : f.value.length === 0 ? (l(), m("div", ls, A(e.emptyText), 1)) : (l(), m("div", {
                  key: 4,
                  ref_key: "listContainerRef",
                  ref: g,
                  class: "max-h-[260px] overflow-y-auto p-1",
                  role: "listbox",
                  "aria-multiselectable": e.multiple || void 0,
                  onMouseleave: J[1] || (J[1] = (re) => v.value = -1)
                }, [
                  h("div", {
                    style: ie({ height: `${K.value}px`, width: "100%", position: "relative" })
                  }, [
                    (l(!0), m(te, null, ue(C.value, (re) => (l(), m("div", {
                      key: f.value[re.index].key,
                      style: ie({
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: `${re.size}px`,
                        transform: `translateY(${re.start}px)`
                      })
                    }, [
                      f.value[re.index].kind === "group" ? (l(), m("div", ss, A(f.value[re.index].label), 1)) : (l(), m("div", {
                        key: 1,
                        role: "option",
                        "aria-selected": Q(f.value[re.index].option),
                        "aria-disabled": f.value[re.index].option.disabled || void 0,
                        class: X(s(ee)(
                          "flex items-center justify-between gap-2 h-full px-2 rounded-[var(--fd-radius-xs)] text-[length:var(--fd-font-size-xs)] select-none",
                          f.value[re.index].option.disabled ? "opacity-45 cursor-not-allowed" : "cursor-pointer",
                          !Q(f.value[re.index].option) && v.value === re.index && "bg-[var(--fd-bg-subtle)]",
                          Q(f.value[re.index].option) && "text-[var(--fd-primary)] font-medium bg-[var(--fd-primary-soft)]"
                        )),
                        onClick: (oe) => {
                          v.value = -1, de(f.value[re.index].option);
                        },
                        onMouseenter: (oe) => v.value = re.index
                      }, [
                        h("span", ds, [
                          ae(R.$slots, "default", {
                            item: f.value[re.index].option
                          }, () => [
                            _(A(f.value[re.index].label), 1)
                          ])
                        ]),
                        Q(f.value[re.index].option) ? (l(), L(s(gt), {
                          key: 0,
                          size: 13,
                          class: "shrink-0 text-[var(--fd-primary)]",
                          "aria-hidden": "true"
                        })) : I("", !0)
                      ], 42, is))
                    ], 4))), 128))
                  ], 4)
                ], 40, os))
              ]),
              _: 3
            }, 8, ["class", "style"])
          ]),
          _: 3
        }, 8, ["to"])
      ]),
      _: 3
    }, 8, ["open"]));
  }
}), us = ["id", "name", "disabled", "aria-expanded"], cs = { class: "flex flex-1 flex-wrap items-center gap-1 min-w-0 overflow-hidden" }, fs = { class: "truncate" }, ms = ["onClick"], vs = {
  key: 0,
  class: "inline-flex items-center h-[18px] px-1.5 rounded-[var(--fd-radius-xs)] bg-[var(--fd-primary-soft)] text-[var(--fd-tag-text)] text-[11px] font-medium leading-none"
}, bs = {
  key: 2,
  class: "truncate text-[var(--fd-text-primary)]"
}, gs = {
  key: 3,
  class: "truncate text-[var(--fd-text-placeholder)]"
}, hs = { class: "inline-flex shrink-0 items-center gap-0.5 text-[var(--fd-text-muted)]" }, ps = {
  key: 1,
  class: "flex items-center gap-1.5 px-2 py-1.5 border-0 border-b border-solid border-[var(--fd-border-subtle)]"
}, ys = {
  key: 2,
  class: "py-6 text-center text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-muted)]"
}, xs = ["onClick"], ks = ["onClick"], ws = {
  key: 1,
  class: "inline-block w-4 shrink-0"
}, $s = ["onClick"], Cs = { class: "flex-1 min-w-0 truncate" }, kc = /* @__PURE__ */ fe({
  name: "FdVirtualTreeSelect",
  inheritAttrs: !1,
  __name: "FdVirtualTreeSelect",
  props: {
    modelValue: {},
    data: { default: () => [] },
    props: {},
    nodeKey: { default: "value" },
    multiple: { type: Boolean, default: !1 },
    showCheckbox: { type: Boolean, default: !1 },
    checkStrictly: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !1 },
    filterable: { type: Boolean, default: !1 },
    collapseTags: { type: Boolean, default: !1 },
    maxCollapseTags: { default: 1 },
    defaultExpandAll: { type: Boolean, default: !1 },
    defaultExpandedKeys: {},
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "请选择" },
    emptyText: { default: "暂无匹配项" },
    itemHeight: { default: 30 },
    size: { default: "md" },
    popperClass: {},
    popperStyle: {},
    id: {},
    name: {},
    to: {}
  },
  emits: ["update:modelValue", "change", "visible-change", "clear"],
  setup(e, { emit: a }) {
    const t = e, r = a, n = Re(), { portalTarget: o, zIndex: d } = Qe("dropdown", () => t.to), u = Te(!1), i = Te(""), c = Te(new Set((t.defaultExpandedKeys || []).map((U) => String(U)))), v = Te(/* @__PURE__ */ new Set()), g = Te(null), b = Te(null), V = Te(null), D = Te(null), F = Te(0);
    Ee(
      () => t.defaultExpandedKeys,
      (U) => {
        Array.isArray(U) && (c.value = new Set(U.map((q) => String(q))), v.value = /* @__PURE__ */ new Set());
      },
      { deep: !1 }
    );
    const M = y(() => t.props?.value || t.nodeKey || "value"), S = y(() => t.props?.label || "label"), f = y(() => t.props?.children || "children"), p = y(() => t.props?.disabled || "disabled");
    function x(U) {
      const q = U[f.value];
      if (Array.isArray(q) && q.length > 0) {
        const ge = [];
        for (const pe of q)
          ge.push(...x(pe));
        return ge;
      }
      if (!!U[p.value]) return [];
      const le = U[M.value];
      return le != null ? [le] : [];
    }
    const B = y(() => {
      const U = /* @__PURE__ */ new Map(), q = (G) => {
        for (const le of G) {
          const ge = le[M.value];
          ge != null && U.set(String(ge), String(le[S.value] ?? ge));
          const pe = le[f.value];
          Array.isArray(pe) && pe.length > 0 && q(pe);
        }
      };
      return q(t.data || []), U;
    });
    function P(U, q) {
      if (!q) return [...U];
      const G = [];
      for (const le of U) {
        const ge = String(le[S.value] ?? "").toLowerCase(), pe = String(le[M.value] ?? "").toLowerCase(), N = Array.isArray(le[f.value]) ? le[f.value] : [], O = P(N, q);
        (ge.includes(q) || pe.includes(q) || O.length > 0) && G.push(
          O.length > 0 && !ge.includes(q) && !pe.includes(q) ? { ...le, [f.value]: O } : le
        );
      }
      return G;
    }
    const E = y(() => {
      const U = /* @__PURE__ */ new Map(), q = (G) => {
        for (const le of G) {
          const ge = le[M.value];
          ge != null && U.set(String(ge), x(le));
          const pe = le[f.value];
          Array.isArray(pe) && pe.length > 0 && q(pe);
        }
      };
      return q(t.data || []), U;
    });
    function T(U) {
      return i.value.trim() ? !0 : t.defaultExpandAll ? !v.value.has(U) : c.value.has(U);
    }
    const k = y(() => {
      const U = i.value.trim().toLowerCase(), q = P(t.data || [], U), G = [], le = (ge, pe) => {
        for (const N of ge) {
          const O = N[M.value], H = String(O ?? ""), ne = Array.isArray(N[f.value]) ? N[f.value] : [], me = ne.length > 0;
          G.push({
            key: H,
            value: O,
            label: String(N[S.value] ?? O ?? ""),
            level: pe,
            disabled: !!N[p.value],
            hasChildren: me,
            isLeaf: !me,
            raw: N,
            leafValues: E.value.get(H) ?? x(N)
          }), me && T(H) && le(ne, pe + 1);
        }
      };
      return le(q, 0), G;
    }), C = y(() => t.multiple ? Array.isArray(t.modelValue) ? t.modelValue : [] : t.modelValue === void 0 || t.modelValue === null || t.modelValue === "" ? [] : [t.modelValue]), K = y(() => new Set(C.value.map((U) => String(U)))), w = y(() => C.value.length > 0), j = y(() => {
      if (t.multiple || !w.value) return "";
      const U = String(C.value[0]);
      return B.value.get(U) ?? U;
    }), Q = y(() => {
      const U = t.collapseTags ? Math.max(1, t.maxCollapseTags) : C.value.length;
      return C.value.slice(0, U).map((q) => ({
        value: q,
        label: B.value.get(String(q)) ?? String(q)
      }));
    }), de = y(() => t.collapseTags ? Math.max(0, C.value.length - Math.max(1, t.maxCollapseTags)) : 0), ve = ma(
      y(() => ({
        count: k.value.length,
        getScrollElement: () => g.value,
        estimateSize: () => Math.max(24, t.itemHeight),
        overscan: 8
      }))
    ), we = y(() => ve.value.getVirtualItems()), De = y(() => ve.value.getTotalSize());
    function ke(U) {
      if (!t.multiple || t.checkStrictly || U.isLeaf)
        return K.value.has(U.key) ? "checked" : "unchecked";
      if (U.leafValues.length === 0) return "unchecked";
      let q = 0;
      for (const G of U.leafValues)
        K.value.has(String(G)) && q++;
      return q === 0 ? "unchecked" : q === U.leafValues.length ? "checked" : "indeterminate";
    }
    function Z(U) {
      if (t.defaultExpandAll) {
        const G = new Set(v.value);
        G.has(U) ? G.delete(U) : G.add(U), v.value = G;
        return;
      }
      const q = new Set(c.value);
      q.has(U) ? q.delete(U) : q.add(U), c.value = q;
    }
    function Ce(U) {
      if (U.disabled) return;
      if (!t.multiple) {
        if (U.hasChildren && !t.checkStrictly) {
          Z(U.key);
          return;
        }
        r("update:modelValue", U.value), r("change", U.value), re(!1);
        return;
      }
      if (t.checkStrictly || U.isLeaf) {
        const pe = K.value.has(U.key) ? C.value.filter((N) => String(N) !== U.key) : [...C.value, U.value];
        r("update:modelValue", pe), r("change", pe);
        return;
      }
      const q = ke(U), G = new Set(U.leafValues.map((ge) => String(ge)));
      let le;
      if (q === "checked")
        le = C.value.filter((ge) => !G.has(String(ge)));
      else {
        const ge = new Set(C.value.map((pe) => String(pe)));
        le = [...C.value];
        for (const pe of U.leafValues)
          ge.has(String(pe)) || le.push(pe);
      }
      r("update:modelValue", le), r("change", le);
    }
    function R(U) {
      if (t.disabled) return;
      const q = String(U), G = C.value.filter((le) => String(le) !== q);
      r("update:modelValue", G), r("change", G);
    }
    function J() {
      if (t.disabled) return;
      const U = t.multiple ? [] : "";
      r("update:modelValue", U), r("change", U), r("clear");
    }
    function re(U) {
      t.disabled && U || (u.value = U, r("visible-change", U), U ? (D.value && (F.value = D.value.getBoundingClientRect().width), vt(() => {
        ve.value.measure(), b.value ? b.value.focus() : V.value?.querySelector("input")?.focus();
      })) : i.value = "");
    }
    Ee(() => k.value.length, () => {
      u.value && vt(() => ve.value.measure());
    });
    const oe = y(
      () => ee(
        "fd-ui-vtree box-border inline-flex items-center justify-between gap-1 w-full min-w-0",
        "bg-[var(--fd-bg-surface)] text-[var(--fd-text-secondary)] font-sans text-left",
        "border border-solid transition-all duration-150 focus:outline-none",
        u.value ? "border-[var(--fd-primary)] shadow-[var(--fd-focus-ring)]" : "border-[var(--fd-border-default)] hover:border-[var(--fd-border-strong)] focus:border-[var(--fd-primary)] focus:shadow-[var(--fd-focus-ring)]",
        t.size === "sm" ? t.collapseTags || !t.multiple ? "h-[var(--fd-control-height-sm)] px-2 py-0 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-md)]" : "min-h-[var(--fd-control-height-sm)] px-2 py-0.5 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-md)]" : t.collapseTags || !t.multiple ? "h-[var(--fd-control-height)] px-2.5 py-0 text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]" : "min-h-[var(--fd-control-height)] px-2.5 py-0.5 text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]",
        t.disabled ? "opacity-60 cursor-not-allowed bg-[var(--fd-bg-subtle)]" : "cursor-pointer",
        n.class
      )
    ), be = y(() => {
      const { class: U, style: q, ...G } = n;
      return G;
    }), xe = y(() => {
      const U = {
        zIndex: d.value,
        minWidth: F.value > 0 ? `${Math.max(F.value, 220)}px` : "220px"
      };
      return t.popperStyle && typeof t.popperStyle == "object" ? { ...U, ...t.popperStyle } : U;
    });
    return (U, q) => (l(), L(s(Wt), {
      open: u.value,
      "onUpdate:open": re
    }, {
      default: $(() => [
        z(s(Yt), { "as-child": "" }, {
          default: $(() => [
            h("button", Ve({
              ref_key: "triggerRef",
              ref: D,
              type: "button",
              id: e.id,
              name: e.name,
              disabled: e.disabled,
              class: oe.value,
              style: s(n).style,
              role: "combobox",
              "aria-expanded": u.value,
              "data-fd-virtualized": "true"
            }, be.value), [
              h("span", cs, [
                e.multiple && w.value && U.$slots.tag ? ae(U.$slots, "tag", { key: 0 }) : e.multiple && w.value ? (l(), m(te, { key: 1 }, [
                  (l(!0), m(te, null, ue(Q.value, (G) => (l(), m("span", {
                    key: String(G.value),
                    class: "inline-flex items-center gap-0.5 max-w-[140px] h-[18px] px-1.5 rounded-[var(--fd-radius-xs)] bg-[var(--fd-bg-subtle)] text-[var(--fd-text-primary)] text-[11px] leading-none"
                  }, [
                    h("span", fs, A(G.label), 1),
                    e.disabled ? I("", !0) : (l(), m("span", {
                      key: 0,
                      role: "button",
                      "aria-label": "移除",
                      class: "inline-flex items-center justify-center rounded-full opacity-60 hover:opacity-100 cursor-pointer",
                      onClick: $e((le) => R(G.value), ["stop"])
                    }, [
                      z(s(Ae), {
                        size: 10,
                        "aria-hidden": "true"
                      })
                    ], 8, ms))
                  ]))), 128)),
                  de.value > 0 ? (l(), m("span", vs, " +" + A(de.value), 1)) : I("", !0)
                ], 64)) : !e.multiple && w.value ? (l(), m("span", bs, A(j.value), 1)) : (l(), m("span", gs, A(e.placeholder), 1))
              ]),
              h("span", hs, [
                e.clearable && w.value && !e.disabled ? (l(), m("span", {
                  key: 0,
                  role: "button",
                  "aria-label": "清空",
                  class: "inline-flex items-center justify-center p-0.5 rounded-full hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)]",
                  onClick: $e(J, ["stop"])
                }, [
                  z(s(Ae), {
                    size: 12,
                    "aria-hidden": "true"
                  })
                ])) : I("", !0),
                z(s(Vt), {
                  size: 13,
                  "aria-hidden": "true",
                  class: X(["transition-transform duration-150", { "rotate-180": u.value }])
                }, null, 8, ["class"])
              ])
            ], 16, us)
          ]),
          _: 3
        }),
        z(s(Gt), { to: s(o) }, {
          default: $(() => [
            z(s(Kt), {
              side: "bottom",
              align: "start",
              "side-offset": 4,
              "collision-padding": 8,
              class: X(s(ee)(
                "fd-ui-vtree-content box-border overflow-hidden rounded-[var(--fd-radius-lg)]",
                "bg-[var(--fd-bg-elevated)] text-[var(--fd-text-primary)]",
                "border border-solid border-[var(--fd-border-subtle)] shadow-[var(--fd-shadow-popover)]",
                e.popperClass
              )),
              style: ie(xe.value)
            }, {
              default: $(() => [
                U.$slots.header ? (l(), m("div", {
                  key: 0,
                  ref_key: "contentHeaderRef",
                  ref: V,
                  class: "border-0 border-b border-solid border-[var(--fd-border-subtle)] px-3 py-0.5"
                }, [
                  ae(U.$slots, "header")
                ], 512)) : e.filterable ? (l(), m("div", ps, [
                  z(s(_a), {
                    size: 13,
                    class: "shrink-0 text-[var(--fd-text-muted)]",
                    "aria-hidden": "true"
                  }),
                  it(h("input", {
                    ref_key: "searchInputRef",
                    ref: b,
                    "onUpdate:modelValue": q[0] || (q[0] = (G) => i.value = G),
                    type: "text",
                    placeholder: "搜索节点...",
                    class: "w-full min-w-0 border-0 bg-transparent text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-primary)] placeholder:text-[var(--fd-text-muted)] outline-none"
                  }, null, 512), [
                    [ft, i.value]
                  ]),
                  i.value ? (l(), m("button", {
                    key: 0,
                    type: "button",
                    "aria-label": "清空搜索",
                    class: "inline-flex items-center justify-center border-0 bg-transparent p-0.5 text-[var(--fd-text-muted)] hover:text-[var(--fd-text-primary)] cursor-pointer",
                    onClick: q[1] || (q[1] = (G) => i.value = "")
                  }, [
                    z(s(Ae), {
                      size: 12,
                      "aria-hidden": "true"
                    })
                  ])) : I("", !0)
                ])) : I("", !0),
                k.value.length === 0 ? (l(), m("div", ys, A(e.emptyText), 1)) : (l(), m("div", {
                  key: 3,
                  ref_key: "listContainerRef",
                  ref: g,
                  class: "max-h-[280px] overflow-y-auto p-1",
                  role: "tree"
                }, [
                  h("div", {
                    style: ie({ height: `${De.value}px`, width: "100%", position: "relative" })
                  }, [
                    (l(!0), m(te, null, ue(we.value, (G) => (l(), m("div", {
                      key: `${k.value[G.index].level}:${k.value[G.index].key}`,
                      style: ie({
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: `${G.size}px`,
                        transform: `translateY(${G.start}px)`
                      })
                    }, [
                      h("div", {
                        class: X(["flex items-center gap-1 h-full pr-2 rounded-[var(--fd-radius-xs)] text-[length:var(--fd-font-size-xs)] select-none hover:bg-[var(--fd-bg-subtle)]", {
                          "opacity-45 cursor-not-allowed": k.value[G.index].disabled,
                          "cursor-pointer": !k.value[G.index].disabled
                        }]),
                        style: ie({ paddingLeft: `${k.value[G.index].level * 16 + 6}px` }),
                        onClick: (le) => k.value[G.index].hasChildren && !e.showCheckbox && !e.checkStrictly ? Z(k.value[G.index].key) : Ce(k.value[G.index])
                      }, [
                        k.value[G.index].hasChildren ? (l(), m("button", {
                          key: 0,
                          type: "button",
                          "aria-label": "展开或收起",
                          class: "inline-flex shrink-0 items-center justify-center w-4 h-4 border-0 bg-transparent p-0 text-[var(--fd-text-muted)] hover:text-[var(--fd-text-primary)] cursor-pointer",
                          onClick: $e((le) => Z(k.value[G.index].key), ["stop"])
                        }, [
                          T(k.value[G.index].key) ? (l(), L(s(Vt), {
                            key: 0,
                            size: 12,
                            "aria-hidden": "true"
                          })) : (l(), L(s(fa), {
                            key: 1,
                            size: 12,
                            "aria-hidden": "true"
                          }))
                        ], 8, ks)) : (l(), m("span", ws)),
                        e.multiple || e.showCheckbox ? (l(), m("span", {
                          key: 2,
                          class: X(["inline-flex shrink-0 items-center justify-center w-3.5 h-3.5 rounded-[3px] border border-solid transition-colors", ke(k.value[G.index]) !== "unchecked" ? "bg-[var(--fd-primary)] border-[var(--fd-primary)] text-white" : "bg-[var(--fd-bg-surface)] border-[var(--fd-border-strong)]"]),
                          onClick: $e((le) => Ce(k.value[G.index]), ["stop"])
                        }, [
                          ke(k.value[G.index]) === "checked" ? (l(), L(s(gt), {
                            key: 0,
                            size: 10,
                            "aria-hidden": "true"
                          })) : ke(k.value[G.index]) === "indeterminate" ? (l(), L(s(ca), {
                            key: 1,
                            size: 10,
                            "aria-hidden": "true"
                          })) : I("", !0)
                        ], 10, $s)) : I("", !0),
                        h("span", Cs, [
                          ae(U.$slots, "default", {
                            node: {
                              level: k.value[G.index].level + 1,
                              isLeaf: k.value[G.index].isLeaf,
                              label: k.value[G.index].label,
                              data: k.value[G.index].raw
                            },
                            data: k.value[G.index].raw
                          }, () => [
                            _(A(k.value[G.index].label), 1)
                          ])
                        ])
                      ], 14, xs)
                    ], 4))), 128))
                  ], 4)
                ], 512))
              ]),
              _: 3
            }, 8, ["class", "style"])
          ]),
          _: 3
        }, 8, ["to"])
      ]),
      _: 3
    }, 8, ["open"]));
  }
}), ja = {
  today: "今天",
  yesterday: "昨天",
  last7d: "近7天",
  last30d: "近30天",
  thisMonth: "本月",
  lastMonth: "上月"
};
function Ha(e, a, t) {
  const r = (o) => String(o).padStart(2, "0"), n = `${e.getFullYear()}-${r(e.getMonth() + 1)}-${r(e.getDate())}`;
  return a === "date" ? n : `${n} ${t ? "23:59:59" : "00:00:00"}`;
}
function Ss(e, a = /* @__PURE__ */ new Date(), t = "date") {
  if (!Number.isFinite(a.getTime())) throw new RangeError("无效的日期");
  const r = new Date(a.getFullYear(), a.getMonth(), a.getDate()), n = new Date(r);
  switch (e) {
    case "today":
      break;
    case "yesterday":
      r.setDate(r.getDate() - 1), n.setDate(n.getDate() - 1);
      break;
    case "last7d":
      r.setDate(r.getDate() - 6);
      break;
    case "last30d":
      r.setDate(r.getDate() - 29);
      break;
    case "thisMonth":
      r.setDate(1);
      break;
    case "lastMonth":
      r.setDate(1), r.setMonth(r.getMonth() - 1), n.setDate(0);
      break;
  }
  return [Ha(r, t, !1), Ha(n, t, !0)];
}
function zs(e = /* @__PURE__ */ new Date(), a = "date") {
  return Object.keys(ja).map((t) => ({
    key: t,
    label: ja[t],
    range: Ss(t, e, a)
  }));
}
const Ts = ["id", "name", "placeholder", "disabled", "readonly", "onKeydown"], Ms = {
  key: 0,
  class: "fd-date-range-shortcuts",
  "aria-label": "快捷日期范围"
}, Ds = ["data-preset", "onClick"], Fs = {
  key: 1,
  class: "fd-date-single-shortcuts"
}, Ps = ["onClick"], As = { class: "flex items-center justify-between mb-2" }, Vs = { class: "text-[length:var(--fd-font-size-xs)] font-semibold" }, Es = {
  key: 2,
  class: "grid grid-cols-3 gap-1.5"
}, Bs = ["onClick"], Rs = { key: 0 }, Ns = { class: "flex flex-col gap-0.5" }, Is = {
  key: 0,
  class: "text-center text-[10px] text-[var(--fd-text-muted)]"
}, Os = ["aria-selected", "onClick"], Ls = {
  key: 0,
  class: "flex items-center justify-between gap-1 mt-2 pt-2 border-0 border-t border-solid border-[var(--fd-border-subtle)]"
}, Us = { class: "inline-flex items-center gap-1 text-[12px]" }, js = { class: "flex items-center justify-between mt-2 pt-1.5 border-0 border-t border-solid border-[var(--fd-border-subtle)]" }, Hs = /* @__PURE__ */ fe({
  name: "FdDatePicker",
  inheritAttrs: !1,
  __name: "FdDatePicker",
  props: {
    modelValue: {},
    type: { default: "date" },
    range: { type: Boolean },
    rangeShortcuts: { type: Boolean },
    showShortcuts: { type: Boolean, default: void 0 },
    shortcuts: { default: () => ["today", "yesterday", "last7d", "last30d", "thisMonth", "lastMonth"] },
    format: {},
    valueFormat: {},
    placeholder: { default: "选择日期" },
    clearable: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    editable: { type: Boolean, default: !0 },
    showWeekNumber: { type: Boolean, default: !1 },
    hideIcon: { type: Boolean, default: !1 },
    defaultValue: {},
    size: { default: "md" },
    id: {},
    name: {},
    to: {}
  },
  emits: ["update:modelValue", "change", "select-range", "visible-change", "blur"],
  setup(e, { emit: a }) {
    const t = e, r = a, n = Re(), { portalTarget: o, zIndex: d } = Qe("popover", () => t.to), u = ce(!1), i = y(() => t.range || t.type === "daterange" || t.type === "datetimerange"), c = y(() => t.type === "datetime" || t.type === "datetimerange"), v = y(() => t.showShortcuts ?? i.value), g = y(() => (i.value || t.rangeShortcuts === !0) && v.value), b = ce(null), V = y(() => zs(/* @__PURE__ */ new Date(), c.value ? "datetime" : "date").filter((N) => t.shortcuts.includes(N.key))), D = [
      { label: "今天", days: 0 },
      { label: "昨天", days: 1 },
      { label: "7天前", days: 7 },
      { label: "30天前", days: 30 }
    ], F = (N) => String(N).padStart(2, "0");
    function M(N, O) {
      const H = [], ne = O.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/YYYY|MM|DD|HH|mm|ss/g, (Ue) => (H.push(Ue), Ue === "YYYY" ? "(\\d{4})" : "(\\d{1,2})")), me = N.match(new RegExp(`^${ne}$`));
      if (!me) return null;
      const ye = {
        YYYY: (t.defaultValue || /* @__PURE__ */ new Date()).getFullYear(),
        MM: 1,
        DD: 1,
        HH: 0,
        mm: 0,
        ss: 0
      };
      H.forEach((Ue, lt) => {
        ye[Ue] = Number(me[lt + 1]);
      });
      const Be = new Date(ye.YYYY, ye.MM - 1, ye.DD, ye.HH, ye.mm, ye.ss);
      return Number.isNaN(Be.getTime()) ? null : Be;
    }
    function S(N, O) {
      if (N == null || N === "") return null;
      if (N instanceof Date) return Number.isNaN(N.getTime()) ? null : N;
      if (typeof N == "number" && Number.isFinite(N)) {
        const ye = new Date(N);
        return Number.isNaN(ye.getTime()) ? null : ye;
      }
      const H = String(N).trim();
      if (!H) return null;
      if (O) {
        const ye = M(H, O);
        if (ye) return ye;
      }
      if (t.valueFormat && t.valueFormat !== O) {
        const ye = M(H, t.valueFormat);
        if (ye) return ye;
      }
      const ne = H.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
      if (ne) {
        const ye = Number(ne[1]), Be = Number(ne[2]) - 1, Ue = ne[3] ? Number(ne[3]) : 1, lt = ne[4] ? Number(ne[4]) : 0, St = ne[5] ? Number(ne[5]) : 0, ht = ne[6] ? Number(ne[6]) : 0, Me = new Date(ye, Be, Ue, lt, St, ht);
        return Number.isNaN(Me.getTime()) ? null : Me;
      }
      const me = new Date(H);
      return Number.isNaN(me.getTime()) ? null : me;
    }
    function f(N, O) {
      const H = String(N.getFullYear()), ne = F(N.getMonth() + 1), me = F(N.getDate()), ye = F(N.getHours()), Be = F(N.getMinutes()), Ue = F(N.getSeconds());
      return O.replace(/YYYY/g, H).replace(/MM/g, ne).replace(/DD/g, me).replace(/HH/g, ye).replace(/mm/g, Be).replace(/ss/g, Ue);
    }
    const p = y(() => t.valueFormat ? t.valueFormat : c.value ? "YYYY-MM-DD HH:mm:ss" : t.type === "month" ? "YYYY-MM" : t.type === "year" ? "YYYY" : "YYYY-MM-DD"), x = y(() => t.format || p.value), B = y(() => Array.isArray(t.modelValue) ? t.modelValue.map((N) => S(N)) : [null, null]), P = y(() => i.value ? B.value[0] : S(t.modelValue)), E = ce((P.value || t.defaultValue || /* @__PURE__ */ new Date()).getFullYear()), T = ce((P.value || t.defaultValue || /* @__PURE__ */ new Date()).getMonth()), k = ce(P.value ? P.value.getHours() : 0), C = ce(P.value ? P.value.getMinutes() : 0), K = ce(P.value ? P.value.getSeconds() : 0), w = ce(""), j = ce(!1);
    function Q() {
      if (j.value = !1, i.value) {
        const [N, O] = B.value;
        w.value = N && O ? `${f(N, x.value)} ~ ${f(O, x.value)}` : "", N && (E.value = N.getFullYear(), T.value = N.getMonth()), b.value = null;
        return;
      }
      P.value ? (w.value = f(P.value, x.value), E.value = P.value.getFullYear(), T.value = P.value.getMonth(), k.value = P.value.getHours(), C.value = P.value.getMinutes(), K.value = P.value.getSeconds()) : w.value = typeof t.modelValue == "string" ? t.modelValue : "";
    }
    Ee(() => [t.modelValue, t.format, t.valueFormat, t.type, t.range], Q, { immediate: !0 });
    const de = ["一", "二", "三", "四", "五", "六", "日"], ve = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
    function we(N) {
      const O = new Date(Date.UTC(N.getFullYear(), N.getMonth(), N.getDate())), H = O.getUTCDay() || 7;
      O.setUTCDate(O.getUTCDate() + 4 - H);
      const ne = new Date(Date.UTC(O.getUTCFullYear(), 0, 1));
      return Math.ceil(((O.getTime() - ne.getTime()) / 864e5 + 1) / 7);
    }
    const De = y(() => {
      const N = E.value, O = T.value, ne = (new Date(N, O, 1).getDay() + 6) % 7, me = new Date(N, O, 1 - ne), ye = /* @__PURE__ */ new Date(), Be = b.value || P.value, Ue = [];
      for (let lt = 0; lt < 6; lt++) {
        const St = [];
        for (let ht = 0; ht < 7; ht++) {
          const Me = new Date(me.getFullYear(), me.getMonth(), me.getDate() + lt * 7 + ht), Jr = !!(Be && Be.getFullYear() === Me.getFullYear() && Be.getMonth() === Me.getMonth() && Be.getDate() === Me.getDate()), Qr = t.type === "week" && !!(Be && we(Be) === we(Me) && Be.getFullYear() === Me.getFullYear()), [zt, Tt] = B.value, _r = i.value && !b.value && Tt && f(Me, "YYYY-MM-DD") === f(Tt, "YYYY-MM-DD"), en = i.value && !b.value && zt && Tt && Me.getTime() >= new Date(zt.getFullYear(), zt.getMonth(), zt.getDate()).getTime() && Me.getTime() <= Tt.getTime();
          St.push({
            date: Me,
            day: Me.getDate(),
            inMonth: Me.getMonth() === O,
            isToday: ye.getFullYear() === Me.getFullYear() && ye.getMonth() === Me.getMonth() && ye.getDate() === Me.getDate(),
            isSelected: Jr || Qr || !!_r,
            inRange: !!en,
            weekNumber: we(Me)
          });
        }
        Ue.push(St);
      }
      return Ue;
    });
    function ke(N, O = !0) {
      const H = t.type === "datetime" ? new Date(N.getFullYear(), N.getMonth(), N.getDate(), k.value, C.value, K.value) : N, ne = f(H, p.value);
      r("update:modelValue", ne), r("change", ne), O && J(!1);
    }
    function Z(N) {
      if (i.value) {
        b.value ? be(b.value, N.date) : (b.value = N.date, w.value = `${f(N.date, x.value)} ~ …`);
        return;
      }
      let O = N.date;
      if (t.type === "week") {
        const H = (O.getDay() + 6) % 7;
        O = new Date(O.getFullYear(), O.getMonth(), O.getDate() - H);
      }
      ke(O, t.type !== "datetime");
    }
    function Ce(N) {
      T.value = N, ke(new Date(E.value, N, 1), !0);
    }
    function R(N) {
      const O = new Date(E.value, T.value + N, 1);
      E.value = O.getFullYear(), T.value = O.getMonth();
    }
    function J(N) {
      (t.disabled || t.readonly) && N || (u.value = N, !N && b.value && Q(), r("visible-change", N));
    }
    function re(N) {
      if (!j.value) {
        r("blur", N);
        return;
      }
      j.value = !1;
      const O = w.value.trim();
      if (i.value) {
        if (!O && t.clearable) oe();
        else {
          const H = O.split(/\s*~\s*/), ne = H.length === 2 ? S(H[0], x.value) : null, me = H.length === 2 ? S(H[1], x.value) : null;
          ne && me ? be(ne, me, !1, !1) : Q();
        }
        r("blur", N);
        return;
      }
      if (!O)
        t.clearable && t.modelValue && (r("update:modelValue", ""), r("change", ""));
      else {
        const H = S(O, x.value);
        if (H) {
          const ne = f(H, p.value);
          ne !== t.modelValue && (r("update:modelValue", ne), r("change", ne));
        } else
          r("update:modelValue", O), r("change", O);
      }
      r("blur", N);
    }
    function oe() {
      if (t.disabled || t.readonly) return;
      w.value = "", b.value = null;
      const N = i.value ? ["", ""] : "";
      r("update:modelValue", N), r("change", N);
    }
    function be(N, O, H = !0, ne = !0) {
      if (t.disabled || t.readonly) return;
      const me = N <= O ? [new Date(N), new Date(O)] : [new Date(O), new Date(N)];
      c.value && ne && (me[0].setHours(0, 0, 0, 0), me[1].setHours(23, 59, 59, 0));
      const ye = [
        f(me[0], p.value),
        f(me[1], p.value)
      ];
      w.value = `${f(me[0], x.value)} ~ ${f(me[1], x.value)}`, b.value = null, r("update:modelValue", ye), r("change", ye), H && J(!1);
    }
    function xe(N) {
      const O = S(N[0]), H = S(N[1]);
      if (!(!O || !H)) {
        if (!i.value && t.rangeShortcuts) {
          const ne = O <= H ? [new Date(O), new Date(H)] : [new Date(H), new Date(O)];
          c.value && (ne[0].setHours(0, 0, 0, 0), ne[1].setHours(23, 59, 59, 0)), r("select-range", [
            f(ne[0], p.value),
            f(ne[1], p.value)
          ]), J(!1);
          return;
        }
        be(O, H);
      }
    }
    function U(N) {
      const O = /* @__PURE__ */ new Date();
      O.setDate(O.getDate() - N), ke(O, !0);
    }
    function q() {
      i.value ? be(/* @__PURE__ */ new Date(), /* @__PURE__ */ new Date()) : ke(/* @__PURE__ */ new Date(), !0);
    }
    function G(N) {
      re(N), J(!1);
    }
    function le() {
      oe(), J(!1);
    }
    const ge = y(
      () => ee(
        "fd-ui-datepicker box-border inline-flex items-center gap-1.5 w-full min-w-0",
        "bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)] font-sans",
        "border border-solid transition-all duration-150",
        u.value ? "border-[var(--fd-primary)] shadow-[var(--fd-focus-ring)]" : "border-[var(--fd-border-default)] hover:border-[var(--fd-border-strong)] focus-within:border-[var(--fd-primary)] focus-within:shadow-[var(--fd-focus-ring)]",
        t.size === "sm" ? "h-[var(--fd-control-height-sm)] px-2 text-[length:var(--fd-font-size-xs)] rounded-[var(--fd-radius-md)]" : t.hideIcon ? "h-[var(--fd-control-height)] px-2 text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]" : "h-[var(--fd-control-height)] px-2.5 text-[length:var(--fd-font-size-sm)] rounded-[var(--fd-radius-md)]",
        t.disabled ? "opacity-60 cursor-not-allowed bg-[var(--fd-bg-subtle)]" : "",
        n.class
      )
    ), pe = y(() => {
      const { class: N, style: O, ...H } = n;
      return H;
    });
    return (N, O) => (l(), L(s(Wt), {
      open: u.value,
      "onUpdate:open": J
    }, {
      default: $(() => [
        z(s(Yt), { "as-child": "" }, {
          default: $(() => [
            h("div", {
              class: X(ge.value),
              style: ie(s(n).style)
            }, [
              e.hideIcon ? I("", !0) : (l(), L(s(fn), {
                key: 0,
                size: 13,
                class: "shrink-0 text-[var(--fd-text-muted)]",
                "aria-hidden": "true"
              })),
              it(h("input", Ve({
                id: e.id,
                name: e.name,
                "onUpdate:modelValue": O[0] || (O[0] = (H) => w.value = H),
                type: "text",
                placeholder: e.placeholder,
                disabled: e.disabled,
                readonly: e.readonly || !e.editable,
                class: "w-full min-w-0 flex-1 border-0 bg-transparent text-[length:inherit] text-[var(--fd-text-secondary)] placeholder:text-[var(--fd-text-placeholder)] outline-none"
              }, pe.value, {
                onInput: O[1] || (O[1] = (H) => j.value = !0),
                onBlur: re,
                onKeydown: bt($e(G, ["prevent"]), ["enter"])
              }), null, 16, Ts), [
                [ft, w.value]
              ]),
              e.clearable && w.value && !e.disabled && !e.readonly ? (l(), m("button", {
                key: 1,
                type: "button",
                "aria-label": "清空日期",
                class: "inline-flex shrink-0 items-center justify-center border-0 bg-transparent p-0.5 rounded-full text-[var(--fd-text-muted)] hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)] cursor-pointer",
                onClick: $e(oe, ["stop"])
              }, [
                z(s(Ae), {
                  size: 12,
                  "aria-hidden": "true"
                })
              ])) : I("", !0)
            ], 6)
          ]),
          _: 1
        }),
        z(s(Gt), { to: s(o) }, {
          default: $(() => [
            z(s(Kt), {
              side: "bottom",
              align: "start",
              "side-offset": 4,
              "collision-padding": 8,
              class: "fd-ui-datepicker-content box-border w-[256px] p-2.5 rounded-[var(--fd-radius-md)] bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)] border border-solid border-[var(--fd-border-default)] shadow-[var(--fd-shadow-md)]",
              style: ie({
                zIndex: s(d),
                ...g.value ? { width: "380px", paddingLeft: "116px", position: "relative" } : {}
              })
            }, {
              default: $(() => [
                g.value ? (l(), m("aside", Ms, [
                  (l(!0), m(te, null, ue(V.value, (H) => (l(), m("button", {
                    key: H.key,
                    type: "button",
                    "data-preset": H.key,
                    onClick: (ne) => xe(H.range)
                  }, A(H.label), 9, Ds))), 128))
                ])) : v.value ? (l(), m("div", Fs, [
                  (l(), m(te, null, ue(D, (H) => h("button", {
                    key: H.days,
                    type: "button",
                    onClick: (ne) => U(H.days)
                  }, A(H.label), 9, Ps)), 64))
                ])) : I("", !0),
                h("div", As, [
                  h("button", {
                    type: "button",
                    "aria-label": "上一年",
                    class: "inline-flex items-center justify-center w-6 h-6 rounded-[var(--fd-radius-xs)] border-0 bg-transparent text-[var(--fd-text-secondary)] hover:bg-[var(--fd-bg-subtle)] cursor-pointer",
                    onClick: O[2] || (O[2] = (H) => E.value -= 1)
                  }, " « "),
                  e.type !== "month" && e.type !== "year" ? (l(), m("button", {
                    key: 0,
                    type: "button",
                    "aria-label": "上一月",
                    class: "inline-flex items-center justify-center w-6 h-6 rounded-[var(--fd-radius-xs)] border-0 bg-transparent text-[var(--fd-text-secondary)] hover:bg-[var(--fd-bg-subtle)] cursor-pointer",
                    onClick: O[3] || (O[3] = (H) => R(-1))
                  }, [
                    z(s(er), { size: 14 })
                  ])) : I("", !0),
                  h("span", Vs, A(e.type === "month" || e.type === "year" ? `${E.value} 年` : `${E.value} 年 ${T.value + 1} 月`), 1),
                  e.type !== "month" && e.type !== "year" ? (l(), m("button", {
                    key: 1,
                    type: "button",
                    "aria-label": "下一月",
                    class: "inline-flex items-center justify-center w-6 h-6 rounded-[var(--fd-radius-xs)] border-0 bg-transparent text-[var(--fd-text-secondary)] hover:bg-[var(--fd-bg-subtle)] cursor-pointer",
                    onClick: O[4] || (O[4] = (H) => R(1))
                  }, [
                    z(s(fa), { size: 14 })
                  ])) : I("", !0),
                  h("button", {
                    type: "button",
                    "aria-label": "下一年",
                    class: "inline-flex items-center justify-center w-6 h-6 rounded-[var(--fd-radius-xs)] border-0 bg-transparent text-[var(--fd-text-secondary)] hover:bg-[var(--fd-bg-subtle)] cursor-pointer",
                    onClick: O[5] || (O[5] = (H) => E.value += 1)
                  }, " » ")
                ]),
                e.type === "month" ? (l(), m("div", Es, [
                  (l(), m(te, null, ue(ve, (H, ne) => h("button", {
                    key: H,
                    type: "button",
                    class: X(["h-8 rounded-[var(--fd-radius-xs)] border-0 text-[length:var(--fd-font-size-xs)] cursor-pointer", P.value && P.value.getFullYear() === E.value && P.value.getMonth() === ne ? "bg-[var(--fd-primary)] text-white font-medium" : "bg-transparent text-[var(--fd-text-primary)] hover:bg-[var(--fd-bg-subtle)]"]),
                    onClick: (me) => Ce(ne)
                  }, A(H), 11, Bs)), 64))
                ])) : (l(), m(te, { key: 3 }, [
                  h("div", {
                    class: "grid gap-0.5 text-center text-[11px] text-[var(--fd-text-muted)] mb-1",
                    style: ie({ gridTemplateColumns: e.showWeekNumber ? "24px repeat(7, 1fr)" : "repeat(7, 1fr)" })
                  }, [
                    e.showWeekNumber ? (l(), m("span", Rs, "周")) : I("", !0),
                    (l(), m(te, null, ue(de, (H) => h("span", { key: H }, A(H), 1)), 64))
                  ], 4),
                  h("div", Ns, [
                    (l(!0), m(te, null, ue(De.value, (H, ne) => (l(), m("div", {
                      key: ne,
                      class: "grid gap-0.5 items-center",
                      style: ie({ gridTemplateColumns: e.showWeekNumber ? "24px repeat(7, 1fr)" : "repeat(7, 1fr)" })
                    }, [
                      e.showWeekNumber ? (l(), m("span", Is, A(H[0].weekNumber), 1)) : I("", !0),
                      (l(!0), m(te, null, ue(H, (me, ye) => (l(), m("button", {
                        key: ye,
                        type: "button",
                        class: X(["h-7 rounded-[var(--fd-radius-xs)] border-0 text-[12px] cursor-pointer transition-colors", [
                          me.isSelected ? "bg-[var(--fd-primary)] text-white font-semibold" : me.inRange ? "bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]" : me.isToday ? "bg-[var(--fd-primary-soft)] text-[var(--fd-primary)] font-semibold" : me.inMonth ? "bg-transparent text-[var(--fd-text-primary)] hover:bg-[var(--fd-bg-subtle)]" : "bg-transparent text-[var(--fd-text-muted)] opacity-55 hover:bg-[var(--fd-bg-subtle)]"
                        ]]),
                        "aria-selected": i.value ? me.isSelected || me.inRange : void 0,
                        onClick: (Be) => Z(me)
                      }, A(me.day), 11, Os))), 128))
                    ], 4))), 128))
                  ]),
                  e.type === "datetime" ? (l(), m("div", Ls, [
                    h("div", Us, [
                      it(h("input", {
                        "onUpdate:modelValue": O[6] || (O[6] = (H) => k.value = H),
                        type: "number",
                        min: "0",
                        max: "23",
                        class: "w-10 h-6 px-1 text-center rounded border border-solid border-[var(--fd-border-default)] bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)]"
                      }, null, 512), [
                        [
                          ft,
                          k.value,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      O[10] || (O[10] = h("span", null, ":", -1)),
                      it(h("input", {
                        "onUpdate:modelValue": O[7] || (O[7] = (H) => C.value = H),
                        type: "number",
                        min: "0",
                        max: "59",
                        class: "w-10 h-6 px-1 text-center rounded border border-solid border-[var(--fd-border-default)] bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)]"
                      }, null, 512), [
                        [
                          ft,
                          C.value,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      O[11] || (O[11] = h("span", null, ":", -1)),
                      it(h("input", {
                        "onUpdate:modelValue": O[8] || (O[8] = (H) => K.value = H),
                        type: "number",
                        min: "0",
                        max: "59",
                        class: "w-10 h-6 px-1 text-center rounded border border-solid border-[var(--fd-border-default)] bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)]"
                      }, null, 512), [
                        [
                          ft,
                          K.value,
                          void 0,
                          { number: !0 }
                        ]
                      ])
                    ]),
                    h("button", {
                      type: "button",
                      class: "h-6 px-2 rounded-[var(--fd-radius-xs)] border-0 bg-[var(--fd-primary)] text-white text-[11px] font-medium cursor-pointer",
                      onClick: O[9] || (O[9] = (H) => ke(P.value || /* @__PURE__ */ new Date(), !0))
                    }, " 确定 ")
                  ])) : I("", !0)
                ], 64)),
                h("div", js, [
                  h("button", {
                    type: "button",
                    class: "border-0 bg-transparent text-[11px] text-[var(--fd-primary)] hover:underline cursor-pointer",
                    onClick: q
                  }, " 今天 "),
                  e.clearable ? (l(), m("button", {
                    key: 0,
                    type: "button",
                    class: "border-0 bg-transparent text-[11px] text-[var(--fd-text-muted)] hover:text-[var(--fd-text-primary)] cursor-pointer",
                    onClick: le
                  }, " 清空 ")) : I("", !0)
                ])
              ]),
              _: 1
            }, 8, ["style"])
          ]),
          _: 1
        }, 8, ["to"])
      ]),
      _: 1
    }, 8, ["open"]));
  }
}), wc = /* @__PURE__ */ Oe(Hs, [["__scopeId", "data-v-d466ecd4"]]), $c = /* @__PURE__ */ fe({
  name: "FdRadioGroup",
  inheritAttrs: !1,
  __name: "FdRadioGroup",
  props: /* @__PURE__ */ he({
    options: { default: () => [] },
    variant: { default: "default" },
    size: { default: "md" },
    disabled: { type: Boolean, default: !1 },
    orientation: { default: "horizontal" }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = a, n = Re(), o = y(() => {
      const { class: i, ...c } = n;
      return c;
    }), d = y(() => String(t.value ?? ""));
    function u(i) {
      const c = i == null ? "" : String(i), v = e.options.find((b) => String(b.value) === c), g = v ? v.value : c;
      t.value = g, r("change", g);
    }
    return (i, c) => (l(), L(s(Vn), Ve(o.value, {
      "model-value": d.value,
      disabled: e.disabled,
      orientation: e.orientation,
      class: s(ee)(
        "fd-ui-radio-group inline-flex flex-wrap",
        e.orientation === "vertical" ? "flex-col gap-2" : "items-center",
        e.variant === "button" ? "gap-0.5 p-0.5 rounded-[var(--fd-radius-md)] bg-[var(--fd-bg-subtle)] border border-solid border-[var(--fd-border-subtle)]" : "gap-3",
        s(n).class
      ),
      "onUpdate:modelValue": u
    }), {
      default: $(() => [
        e.variant === "button" ? (l(!0), m(te, { key: 0 }, ue(e.options, (v) => (l(), L(s(Fa), {
          key: String(v.value),
          value: String(v.value),
          disabled: e.disabled || v.disabled,
          class: X(s(ee)(
            "box-border m-0 inline-flex items-center justify-center whitespace-nowrap font-sans font-medium select-none cursor-pointer transition-[color,background-color,border-color,box-shadow,opacity] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            "border-0 rounded-[var(--fd-radius-sm)] bg-transparent text-[var(--fd-text-secondary)] hover:text-[var(--fd-text-primary)]",
            "focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
            "disabled:pointer-events-none disabled:opacity-45",
            "data-[state=checked]:bg-[var(--fd-primary)] data-[state=checked]:text-[var(--fd-primary-foreground)] data-[state=checked]:shadow-[var(--fd-shadow-sm)]",
            e.size === "sm" ? "h-[var(--fd-control-height-sm)] px-2 text-[length:var(--fd-font-size-xs)]" : "h-[calc(var(--fd-control-height)-4px)] px-2.5 text-[length:var(--fd-font-size-sm)]"
          ))
        }, {
          default: $(() => [
            _(A(v.label), 1)
          ]),
          _: 2
        }, 1032, ["value", "disabled", "class"]))), 128)) : (l(!0), m(te, { key: 1 }, ue(e.options, (v) => (l(), m("label", {
          key: String(v.value),
          class: X(s(ee)(
            "inline-flex items-center gap-1.5 font-sans text-[length:var(--fd-font-size-sm)] text-[var(--fd-text-primary)] select-none",
            e.disabled || v.disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
          ))
        }, [
          z(s(Fa), {
            value: String(v.value),
            disabled: e.disabled || v.disabled,
            class: "box-border m-0 p-0 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-solid border-[var(--fd-border-strong)] bg-[var(--fd-bg-surface)] data-[state=checked]:border-[var(--fd-primary)] focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]"
          }, {
            default: $(() => [
              z(s(En), { class: "flex items-center justify-center" }, {
                default: $(() => [...c[0] || (c[0] = [
                  h("span", { class: "block h-2 w-2 rounded-full bg-[var(--fd-primary)]" }, null, -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value", "disabled"]),
          h("span", null, A(v.label), 1)
        ], 2))), 128))
      ]),
      _: 1
    }, 16, ["model-value", "disabled", "orientation", "class"]));
  }
}), Ws = { class: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-[var(--fd-radius-lg)]" }, Ys = {
  key: 0,
  class: "fd-ui-dialog-header flex shrink-0 items-start justify-between gap-3 px-[var(--fd-dialog-padding)] py-3 border-0 border-b border-solid border-[var(--fd-border-subtle)]"
}, Gs = { class: "min-w-0 flex-1" }, Ks = { class: "min-h-0 flex-1 overflow-auto p-[var(--fd-dialog-padding)] text-[length:var(--fd-font-size-sm)]" }, Zs = {
  key: 2,
  class: "fd-ui-dialog-footer flex shrink-0 items-center justify-end gap-2 px-[var(--fd-dialog-padding)] py-2.5 bg-[var(--fd-bg-subtle)] border-0 border-t border-solid border-[var(--fd-border-subtle)]"
}, Cc = /* @__PURE__ */ fe({
  name: "FdDialog",
  inheritAttrs: !1,
  __name: "FdDialog",
  props: /* @__PURE__ */ he({
    title: { default: "" },
    description: { default: "" },
    width: { default: "520px" },
    maxWidth: { default: "calc(100vw - 32px)" },
    closeOnClickOutside: { type: Boolean, default: !0 },
    closeOnEscape: { type: Boolean, default: !0 },
    showClose: { type: Boolean, default: !0 },
    to: { default: "body" },
    overlayClass: { default: "" },
    contentClass: { default: "" }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["close"], ["update:open"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "open"), r = a, n = Re(), o = da("portalHost"), d = y(() => o.value ?? void 0), { modalZIndex: u } = ha(() => t.value, d), i = y(() => {
      const { class: D, style: F, ...M } = n;
      return M;
    }), c = y(() => typeof e.width == "number" ? `${e.width}px` : e.width), v = y(() => [
      { width: c.value, maxWidth: e.maxWidth, zIndex: u.value },
      n.style
    ]);
    function g(D) {
      t.value = D, D || r("close");
    }
    function b(D) {
      e.closeOnClickOutside || D.preventDefault();
    }
    function V(D) {
      e.closeOnEscape || D.preventDefault();
    }
    return (D, F) => (l(), L(s(lr), {
      open: t.value,
      "onUpdate:open": g
    }, {
      default: $(() => [
        D.$slots.trigger ? (l(), L(s(or), {
          key: 0,
          "as-child": ""
        }, {
          default: $(() => [
            ae(D.$slots, "trigger")
          ]),
          _: 3
        })) : I("", !0),
        z(s(sr), { to: e.to }, {
          default: $(() => [
            z(s(ir), {
              style: ie({ zIndex: s(u) }),
              class: X(s(ee)(
                "fd-ui-dialog-overlay fixed inset-0 bg-[var(--fd-bg-overlay)] backdrop-blur-[1px]",
                e.overlayClass
              ))
            }, null, 8, ["style", "class"]),
            z(s(dr), Ve(i.value, {
              style: v.value,
              class: s(ee)(
                "fd-ui-dialog-content fixed inset-0 m-auto h-fit max-h-[86vh]",
                "box-border flex flex-col",
                "bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)] font-sans",
                "border border-solid border-[var(--fd-border-subtle)] rounded-[var(--fd-radius-lg)] shadow-[var(--fd-shadow-dialog)]",
                "focus:outline-none",
                e.contentClass,
                s(n).class
              ),
              onPointerDownOutside: b,
              onInteractOutside: b,
              onEscapeKeyDown: V
            }), {
              default: $(() => [
                h("div", Ws, [
                  e.title || D.$slots.header || e.showClose ? (l(), m("div", Ys, [
                    h("div", Gs, [
                      D.$slots.header ? (l(), m(te, { key: 0 }, [
                        z(s(We), null, {
                          default: $(() => [
                            z(s(tt), null, {
                              default: $(() => [
                                _(A(e.title || "对话框"), 1)
                              ]),
                              _: 1
                            }),
                            z(s(at), null, {
                              default: $(() => [
                                _(A(e.description || e.title || "对话框内容"), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        ae(D.$slots, "header", {
                          title: e.title,
                          description: e.description
                        })
                      ], 64)) : (l(), m(te, { key: 1 }, [
                        e.title ? (l(), L(s(tt), {
                          key: 0,
                          class: "m-0 text-[length:var(--fd-font-size-md)] font-semibold leading-snug text-[var(--fd-text-primary)]"
                        }, {
                          default: $(() => [
                            _(A(e.title), 1)
                          ]),
                          _: 1
                        })) : (l(), L(s(We), { key: 1 }, {
                          default: $(() => [
                            z(s(tt), null, {
                              default: $(() => [...F[0] || (F[0] = [
                                _("对话框", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })),
                        e.description ? (l(), L(s(at), {
                          key: 2,
                          class: "mt-1 mb-0 text-[length:var(--fd-font-size-xs)] leading-normal text-[var(--fd-text-muted)]"
                        }, {
                          default: $(() => [
                            _(A(e.description), 1)
                          ]),
                          _: 1
                        })) : (l(), L(s(We), { key: 3 }, {
                          default: $(() => [
                            z(s(at), null, {
                              default: $(() => [
                                _(A(e.title || "对话框内容"), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }))
                      ], 64))
                    ]),
                    e.showClose ? (l(), L(s(ur), {
                      key: 0,
                      "aria-label": "关闭",
                      class: "box-border m-0 p-1 inline-flex shrink-0 items-center justify-center rounded-[var(--fd-radius-sm)] border-0 bg-transparent text-[var(--fd-text-muted)] hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)] cursor-pointer focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]"
                    }, {
                      default: $(() => [
                        z(s(Ae), {
                          size: 15,
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    })) : I("", !0)
                  ])) : (l(), L(s(We), { key: 1 }, {
                    default: $(() => [
                      z(s(tt), null, {
                        default: $(() => [...F[1] || (F[1] = [
                          _("对话框", -1)
                        ])]),
                        _: 1
                      }),
                      z(s(at), null, {
                        default: $(() => [...F[2] || (F[2] = [
                          _("对话框内容", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })),
                  h("div", Ks, [
                    ae(D.$slots, "default")
                  ]),
                  D.$slots.footer ? (l(), m("div", Zs, [
                    ae(D.$slots, "footer")
                  ])) : I("", !0)
                ]),
                h("div", {
                  ref_key: "portalHost",
                  ref: o,
                  class: "fd-ui-overlay-portal"
                }, null, 512)
              ]),
              _: 3
            }, 16, ["style", "class"])
          ]),
          _: 3
        }, 8, ["to"])
      ]),
      _: 3
    }, 8, ["open"]));
  }
}), qs = { class: "flex min-h-0 flex-1 flex-col overflow-hidden" }, Xs = {
  key: 0,
  class: "fd-ui-drawer-header flex shrink-0 items-start justify-between gap-3 px-[var(--fd-dialog-padding)] py-3 border-0 border-b border-solid border-[var(--fd-border-subtle)]"
}, Js = { class: "min-w-0 flex-1" }, Qs = { class: "min-h-0 flex-1 overflow-auto p-[var(--fd-dialog-padding)] text-[length:var(--fd-font-size-sm)]" }, _s = {
  key: 2,
  class: "fd-ui-drawer-footer flex shrink-0 items-center justify-end gap-2 px-[var(--fd-dialog-padding)] py-2.5 bg-[var(--fd-bg-subtle)] border-0 border-t border-solid border-[var(--fd-border-subtle)]"
}, Sc = /* @__PURE__ */ fe({
  name: "FdDrawer",
  inheritAttrs: !1,
  __name: "FdDrawer",
  props: /* @__PURE__ */ he({
    title: { default: "" },
    description: { default: "" },
    side: { default: "right" },
    size: { default: "460px" },
    closeOnClickOutside: { type: Boolean, default: !0 },
    closeOnEscape: { type: Boolean, default: !0 },
    showClose: { type: Boolean, default: !0 },
    to: { default: "body" },
    overlayClass: { default: "" },
    contentClass: { default: "" }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["close"], ["update:open"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "open"), r = a, n = Re(), o = da("portalHost"), d = y(() => o.value ?? void 0), { modalZIndex: u } = ha(() => t.value, d), i = y(() => {
      const { class: F, style: M, ...S } = n;
      return S;
    }), c = y(() => typeof e.size == "number" ? `${e.size}px` : e.size), v = y(() => [
      { ...e.side === "left" || e.side === "right" ? { width: c.value, maxWidth: "calc(100vw - 24px)" } : { height: c.value, maxHeight: "calc(100vh - 24px)" }, zIndex: u.value },
      n.style
    ]), g = y(() => {
      switch (e.side) {
        case "left":
          return "top-0 bottom-0 left-0 border-0 border-r";
        case "top":
          return "top-0 left-0 right-0 border-0 border-b";
        case "bottom":
          return "bottom-0 left-0 right-0 border-0 border-t";
        default:
          return "top-0 bottom-0 right-0 border-0 border-l";
      }
    });
    function b(F) {
      t.value = F, F || r("close");
    }
    function V(F) {
      e.closeOnClickOutside || F.preventDefault();
    }
    function D(F) {
      e.closeOnEscape || F.preventDefault();
    }
    return (F, M) => (l(), L(s(lr), {
      open: t.value,
      "onUpdate:open": b
    }, {
      default: $(() => [
        F.$slots.trigger ? (l(), L(s(or), {
          key: 0,
          "as-child": ""
        }, {
          default: $(() => [
            ae(F.$slots, "trigger")
          ]),
          _: 3
        })) : I("", !0),
        z(s(sr), { to: e.to }, {
          default: $(() => [
            z(s(ir), {
              style: ie({ zIndex: s(u) }),
              class: X(s(ee)(
                "fd-ui-drawer-overlay fixed inset-0 bg-[var(--fd-bg-overlay)] backdrop-blur-[1px]",
                e.overlayClass
              ))
            }, null, 8, ["style", "class"]),
            z(s(dr), Ve(i.value, {
              style: v.value,
              class: s(ee)(
                "fd-ui-drawer-content fixed box-border flex flex-col",
                "bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)] font-sans",
                "border-solid border-[var(--fd-border-subtle)] shadow-[var(--fd-shadow-dialog)] focus:outline-none",
                g.value,
                e.contentClass,
                s(n).class
              ),
              onPointerDownOutside: V,
              onInteractOutside: V,
              onEscapeKeyDown: D
            }), {
              default: $(() => [
                h("div", qs, [
                  e.title || F.$slots.header || e.showClose ? (l(), m("div", Xs, [
                    h("div", Js, [
                      F.$slots.header ? (l(), m(te, { key: 0 }, [
                        z(s(We), null, {
                          default: $(() => [
                            z(s(tt), null, {
                              default: $(() => [
                                _(A(e.title || "抽屉"), 1)
                              ]),
                              _: 1
                            }),
                            z(s(at), null, {
                              default: $(() => [
                                _(A(e.description || e.title || "抽屉内容"), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        ae(F.$slots, "header", {
                          title: e.title,
                          description: e.description
                        })
                      ], 64)) : (l(), m(te, { key: 1 }, [
                        e.title ? (l(), L(s(tt), {
                          key: 0,
                          class: "m-0 text-[length:var(--fd-font-size-md)] font-semibold leading-snug text-[var(--fd-text-primary)]"
                        }, {
                          default: $(() => [
                            _(A(e.title), 1)
                          ]),
                          _: 1
                        })) : (l(), L(s(We), { key: 1 }, {
                          default: $(() => [
                            z(s(tt), null, {
                              default: $(() => [...M[0] || (M[0] = [
                                _("抽屉", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })),
                        e.description ? (l(), L(s(at), {
                          key: 2,
                          class: "mt-1 mb-0 text-[length:var(--fd-font-size-xs)] leading-normal text-[var(--fd-text-muted)]"
                        }, {
                          default: $(() => [
                            _(A(e.description), 1)
                          ]),
                          _: 1
                        })) : (l(), L(s(We), { key: 3 }, {
                          default: $(() => [
                            z(s(at), null, {
                              default: $(() => [
                                _(A(e.title || "抽屉内容"), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }))
                      ], 64))
                    ]),
                    e.showClose ? (l(), L(s(ur), {
                      key: 0,
                      "aria-label": "关闭",
                      class: "box-border m-0 p-1 inline-flex shrink-0 items-center justify-center rounded-[var(--fd-radius-sm)] border-0 bg-transparent text-[var(--fd-text-muted)] hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)] cursor-pointer focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]"
                    }, {
                      default: $(() => [
                        z(s(Ae), {
                          size: 15,
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    })) : I("", !0)
                  ])) : (l(), L(s(We), { key: 1 }, {
                    default: $(() => [
                      z(s(tt), null, {
                        default: $(() => [...M[1] || (M[1] = [
                          _("抽屉", -1)
                        ])]),
                        _: 1
                      }),
                      z(s(at), null, {
                        default: $(() => [...M[2] || (M[2] = [
                          _("抽屉内容", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })),
                  h("div", Qs, [
                    ae(F.$slots, "default")
                  ]),
                  F.$slots.footer ? (l(), m("div", _s, [
                    ae(F.$slots, "footer")
                  ])) : I("", !0)
                ]),
                h("div", {
                  ref_key: "portalHost",
                  ref: o,
                  class: "fd-ui-overlay-portal"
                }, null, 512)
              ]),
              _: 3
            }, 16, ["style", "class"])
          ]),
          _: 3
        }, 8, ["to"])
      ]),
      _: 3
    }, 8, ["open"]));
  }
}), ei = /* @__PURE__ */ fe({
  name: "FdPopover",
  __name: "FdPopover",
  props: /* @__PURE__ */ he({
    side: { default: "bottom" },
    align: { default: "center" },
    sideOffset: { default: 6 },
    showArrow: { type: Boolean, default: !1 },
    width: {},
    modal: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    to: {},
    contentClass: { default: "" }
  }, {
    open: { type: Boolean, default: void 0 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const a = Pe(e, "open"), { portalTarget: t, zIndex: r } = Qe("popover", () => e.to), n = ce(!1);
    Ee(
      () => a.value,
      (u) => {
        typeof u == "boolean" && (n.value = e.disabled ? !1 : u);
      },
      { immediate: !0 }
    ), Ee(
      () => e.disabled,
      (u) => {
        u && (n.value = !1, typeof a.value == "boolean" && a.value && (a.value = !1));
      }
    );
    const o = y({
      get: () => e.disabled ? !1 : typeof a.value == "boolean" ? a.value : n.value,
      set: (u) => {
        const i = e.disabled ? !1 : u;
        n.value = i, typeof a.value == "boolean" && a.value !== i && (a.value = i);
      }
    }), d = y(() => ({
      zIndex: r.value,
      ...e.width !== void 0 ? { width: typeof e.width == "number" ? `${e.width}px` : e.width } : {}
    }));
    return (u, i) => (l(), L(s(Wt), {
      open: o.value,
      "onUpdate:open": i[0] || (i[0] = (c) => o.value = c),
      modal: e.modal
    }, {
      default: $(() => [
        z(s(Yt), { "as-child": "" }, {
          default: $(() => [
            ae(u.$slots, "trigger")
          ]),
          _: 3
        }),
        z(s(Gt), { to: s(t) }, {
          default: $(() => [
            z(s(Kt), {
              side: e.side,
              align: e.align,
              "side-offset": e.sideOffset,
              "collision-padding": 8,
              style: ie(d.value),
              class: X(s(ee)(
                "fd-ui-popover-content box-border min-w-[160px] p-3",
                "bg-[var(--fd-bg-elevated)] text-[var(--fd-text-primary)] font-sans text-[length:var(--fd-font-size-sm)]",
                "border border-solid border-[var(--fd-border-subtle)] rounded-[var(--fd-radius-md)] shadow-[var(--fd-shadow-popover)]",
                "focus:outline-none",
                e.contentClass
              ))
            }, {
              default: $(() => [
                ae(u.$slots, "default", {
                  close: () => {
                    o.value = !1;
                  }
                }),
                e.showArrow ? (l(), L(s(Bn), {
                  key: 0,
                  class: "fill-[var(--fd-bg-elevated)]",
                  width: 10,
                  height: 5
                })) : I("", !0)
              ]),
              _: 3
            }, 8, ["side", "align", "side-offset", "style", "class"])
          ]),
          _: 3
        }, 8, ["to"])
      ]),
      _: 3
    }, 8, ["open", "modal"]));
  }
}), zc = /* @__PURE__ */ fe({
  name: "FdTooltip",
  inheritAttrs: !1,
  __name: "FdTooltip",
  props: {
    content: { default: "" },
    side: { default: "top" },
    align: { default: "center" },
    sideOffset: { default: 6 },
    delayDuration: { default: 180 },
    disabled: { type: Boolean, default: !1 },
    to: {},
    contentClass: { default: "" }
  },
  setup(e) {
    const a = Re(), { forwardRef: t } = Rn(), { portalTarget: r, zIndex: n } = Qe("tooltip", () => e.to);
    return (o, d) => (l(), L(s(Nn), { "delay-duration": e.delayDuration }, {
      default: $(() => [
        z(s(In), {
          disabled: e.disabled || !e.content && !o.$slots.content
        }, {
          default: $(() => [
            z(s(On), Ve(s(a), {
              ref: s(t),
              "as-child": ""
            }), {
              default: $(() => [
                ae(o.$slots, "default")
              ]),
              _: 3
            }, 16),
            z(s(Ln), { to: s(r) }, {
              default: $(() => [
                z(s(Un), {
                  side: e.side,
                  align: e.align,
                  "side-offset": e.sideOffset,
                  "collision-padding": 8,
                  style: ie({ zIndex: s(n) }),
                  class: X(s(ee)(
                    "fd-ui-tooltip-content box-border max-w-[320px] px-2.5 py-1.5",
                    "bg-[var(--fd-text-primary)] text-[var(--fd-text-inverse)] font-sans text-[length:var(--fd-font-size-xs)] leading-snug",
                    "rounded-[var(--fd-radius-sm)] shadow-[var(--fd-shadow-popover)] select-none",
                    e.contentClass
                  ))
                }, {
                  default: $(() => [
                    ae(o.$slots, "content", {}, () => [
                      _(A(e.content), 1)
                    ]),
                    z(s(jn), {
                      class: "fill-[var(--fd-text-primary)]",
                      width: 8,
                      height: 4
                    })
                  ]),
                  _: 3
                }, 8, ["side", "align", "side-offset", "style", "class"])
              ]),
              _: 3
            }, 8, ["to"])
          ]),
          _: 3
        }, 8, ["disabled"])
      ]),
      _: 3
    }, 8, ["delay-duration"]));
  }
}), ti = { class: "truncate" }, Tc = /* @__PURE__ */ fe({
  name: "FdDropdown",
  __name: "FdDropdown",
  props: /* @__PURE__ */ he({
    items: { default: () => [] },
    side: { default: "bottom" },
    align: { default: "end" },
    sideOffset: { default: 6 },
    to: {},
    contentClass: { default: "" }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["select"], ["update:open"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "open"), r = a, { portalTarget: n, zIndex: o } = Qe("dropdown", () => e.to);
    function d(u) {
      u.disabled || r("select", u.key, u);
    }
    return (u, i) => (l(), L(s(Hn), {
      open: t.value,
      "onUpdate:open": i[0] || (i[0] = (c) => t.value = c)
    }, {
      default: $(() => [
        z(s(Wn), { "as-child": "" }, {
          default: $(() => [
            ae(u.$slots, "trigger", {}, () => [
              ae(u.$slots, "default")
            ])
          ]),
          _: 3
        }),
        z(s(Yn), { to: s(n) }, {
          default: $(() => [
            z(s(Gn), {
              side: e.side,
              align: e.align,
              "side-offset": e.sideOffset,
              "collision-padding": 8,
              style: ie({ zIndex: s(o) }),
              class: X(s(ee)(
                "fd-ui-dropdown-content box-border min-w-[152px] p-1",
                "bg-[var(--fd-bg-elevated)] text-[var(--fd-text-primary)] font-sans text-[length:var(--fd-font-size-sm)]",
                "border border-solid border-[var(--fd-border-subtle)] rounded-[var(--fd-radius-md)] shadow-[var(--fd-shadow-popover)]",
                "focus:outline-none",
                e.contentClass
              ))
            }, {
              default: $(() => [
                ae(u.$slots, "content", {}, () => [
                  (l(!0), m(te, null, ue(e.items, (c, v) => (l(), m(te, {
                    key: c.key || v
                  }, [
                    c.divided || c.type === "separator" ? (l(), L(s(Kn), {
                      key: 0,
                      class: "my-1 h-px bg-[var(--fd-border-subtle)]"
                    })) : I("", !0),
                    c.type === "label" ? (l(), L(s(Zn), {
                      key: 1,
                      class: "px-2 py-1 text-[length:var(--fd-font-size-xs)] font-medium text-[var(--fd-text-muted)]"
                    }, {
                      default: $(() => [
                        _(A(c.label), 1)
                      ]),
                      _: 2
                    }, 1024)) : c.type !== "separator" ? (l(), L(s(qn), {
                      key: 2,
                      disabled: c.disabled,
                      class: X(s(ee)(
                        "box-border flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--fd-radius-sm)]",
                        "outline-none select-none cursor-pointer transition-colors duration-100",
                        "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
                        c.danger ? "text-[var(--fd-danger-text)] data-[highlighted]:bg-[var(--fd-danger-soft)]" : "text-[var(--fd-text-primary)] data-[highlighted]:bg-[var(--fd-primary-soft)] data-[highlighted]:text-[var(--accent-foreground)]"
                      )),
                      onSelect: (g) => d(c)
                    }, {
                      default: $(() => [
                        c.icon ? (l(), L(Le(c.icon), {
                          key: 0,
                          size: 14,
                          class: "shrink-0 opacity-85",
                          "aria-hidden": "true"
                        })) : I("", !0),
                        h("span", ti, A(c.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["disabled", "class", "onSelect"])) : I("", !0)
                  ], 64))), 128))
                ])
              ]),
              _: 3
            }, 8, ["side", "align", "side-offset", "style", "class"])
          ]),
          _: 3
        }, 8, ["to"])
      ]),
      _: 3
    }, 8, ["open"]));
  }
}), ai = { class: "truncate" }, Mc = /* @__PURE__ */ fe({
  name: "FdContextMenu",
  __name: "FdContextMenu",
  props: {
    items: { default: () => [] },
    disabled: { type: Boolean, default: !1 },
    to: {},
    contentClass: { default: "" }
  },
  emits: ["select"],
  setup(e, { emit: a }) {
    const t = a, { portalTarget: r, zIndex: n } = Qe("contextMenu", () => e.to);
    function o(d) {
      d.disabled || t("select", d.key, d);
    }
    return (d, u) => (l(), L(s(Xn), null, {
      default: $(() => [
        z(s(Jn), {
          disabled: e.disabled,
          "as-child": ""
        }, {
          default: $(() => [
            ae(d.$slots, "default")
          ]),
          _: 3
        }, 8, ["disabled"]),
        z(s(Qn), { to: s(r) }, {
          default: $(() => [
            z(s(_n), {
              "collision-padding": 8,
              style: ie({ zIndex: s(n) }),
              class: X(s(ee)(
                "fd-ui-context-menu-content box-border min-w-[160px] p-1",
                "bg-[var(--fd-bg-elevated)] text-[var(--fd-text-primary)] font-sans text-[length:var(--fd-font-size-sm)]",
                "border border-solid border-[var(--fd-border-subtle)] rounded-[var(--fd-radius-md)] shadow-[var(--fd-shadow-popover)]",
                "focus:outline-none",
                e.contentClass
              ))
            }, {
              default: $(() => [
                ae(d.$slots, "content", {}, () => [
                  (l(!0), m(te, null, ue(e.items, (i, c) => (l(), m(te, {
                    key: i.key || c
                  }, [
                    i.divided || i.type === "separator" ? (l(), L(s(el), {
                      key: 0,
                      class: "my-1 h-px bg-[var(--fd-border-subtle)]"
                    })) : I("", !0),
                    i.type === "label" ? (l(), L(s(tl), {
                      key: 1,
                      class: "px-2 py-1 text-[length:var(--fd-font-size-xs)] font-medium text-[var(--fd-text-muted)]"
                    }, {
                      default: $(() => [
                        _(A(i.label), 1)
                      ]),
                      _: 2
                    }, 1024)) : i.type !== "separator" ? (l(), L(s(al), {
                      key: 2,
                      disabled: i.disabled,
                      class: X(s(ee)(
                        "box-border flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--fd-radius-sm)]",
                        "outline-none select-none cursor-pointer transition-colors duration-100",
                        "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
                        i.danger ? "text-[var(--fd-danger-text)] data-[highlighted]:bg-[var(--fd-danger-soft)]" : "text-[var(--fd-text-primary)] data-[highlighted]:bg-[var(--fd-primary-soft)] data-[highlighted]:text-[var(--accent-foreground)]"
                      )),
                      onSelect: (v) => o(i)
                    }, {
                      default: $(() => [
                        i.icon ? (l(), L(Le(i.icon), {
                          key: 0,
                          size: 14,
                          class: "shrink-0 opacity-85",
                          "aria-hidden": "true"
                        })) : I("", !0),
                        h("span", ai, A(i.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["disabled", "class", "onSelect"])) : I("", !0)
                  ], 64))), 128))
                ])
              ]),
              _: 3
            }, 8, ["style", "class"])
          ]),
          _: 3
        }, 8, ["to"])
      ]),
      _: 3
    }));
  }
}), ri = {
  key: 1,
  class: "inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-[var(--fd-primary-soft)] text-[var(--fd-tag-text)] text-[13px] font-semibold tabular-nums"
}, ni = /* @__PURE__ */ fe({
  name: "FdTabs",
  __name: "FdTabs",
  props: /* @__PURE__ */ he({
    items: { default: () => [] },
    variant: { default: "line" },
    size: { default: "md" },
    listClass: { default: "" }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = a;
    function n(o) {
      t.value = o, r("change", o);
    }
    return (o, d) => (l(), L(s(rl), {
      "model-value": t.value,
      class: "fd-ui-tabs flex flex-col min-w-0",
      "onUpdate:modelValue": n
    }, {
      default: $(() => [
        z(s(nl), {
          class: X(s(ee)(
            "box-border flex items-center gap-1 min-w-0 overflow-x-auto overflow-y-hidden",
            e.variant === "line" && "border-0 border-b border-solid border-[var(--fd-border-subtle)] gap-4",
            e.variant === "pill" && "p-1 rounded-[var(--fd-radius-md)] bg-[var(--fd-bg-subtle)] border border-solid border-[var(--fd-border-subtle)] w-fit",
            e.variant === "card" && "gap-1 border-0 border-b border-solid border-[var(--fd-border-default)]",
            e.listClass
          ))
        }, {
          default: $(() => [
            (l(!0), m(te, null, ue(e.items, (u) => (l(), L(s(ll), {
              key: String(u.value),
              value: u.value,
              disabled: u.disabled,
              class: X(s(ee)(
                "box-border m-0 inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-sans font-medium select-none cursor-pointer transition-[color,background-color,border-color,box-shadow,opacity] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                "border-0 bg-transparent text-[var(--fd-text-secondary)] hover:text-[var(--fd-text-primary)]",
                "focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
                "disabled:pointer-events-none disabled:opacity-45",
                e.size === "sm" ? "h-[var(--fd-control-height-sm)] text-[length:var(--fd-font-size-xs)]" : "h-[var(--fd-control-height)] text-[length:var(--fd-font-size-sm)]",
                e.variant === "line" && [
                  "px-1 pb-2 pt-1.5 relative border-0 border-b-2 border-solid border-transparent rounded-none",
                  "data-[state=active]:border-[var(--fd-primary)] data-[state=active]:text-[var(--accent-foreground)]"
                ],
                e.variant === "pill" && [
                  "px-2.5 rounded-[var(--fd-radius-sm)]",
                  "data-[state=active]:bg-[var(--fd-bg-surface)] data-[state=active]:text-[var(--fd-text-primary)] data-[state=active]:shadow-[var(--fd-shadow-sm)]"
                ],
                e.variant === "card" && [
                  "px-3 rounded-t-[var(--fd-radius-sm)] border border-solid border-transparent border-b-0",
                  "data-[state=active]:bg-[var(--fd-bg-surface)] data-[state=active]:border-[var(--fd-border-default)] data-[state=active]:text-[var(--accent-foreground)]"
                ]
              ))
            }, {
              default: $(() => [
                u.icon ? (l(), L(Le(u.icon), {
                  key: 0,
                  size: 14,
                  class: "shrink-0",
                  "aria-hidden": "true"
                })) : I("", !0),
                h("span", null, A(u.label), 1),
                u.badge !== void 0 && u.badge !== "" ? (l(), m("span", ri, A(u.badge), 1)) : I("", !0)
              ]),
              _: 2
            }, 1032, ["value", "disabled", "class"]))), 128))
          ]),
          _: 1
        }, 8, ["class"]),
        o.$slots.default ? ae(o.$slots, "default", { key: 0 }) : (l(!0), m(te, { key: 1 }, ue(e.items, (u) => (l(), L(s(ol), {
          key: `panel:${String(u.value)}`,
          value: u.value,
          class: "pt-3 focus:outline-none"
        }, {
          default: $(() => [
            ae(o.$slots, `tab-${String(u.value)}`, { tab: u })
          ]),
          _: 2
        }, 1032, ["value"]))), 128))
      ]),
      _: 3
    }, 8, ["model-value"]));
  }
}), li = {
  class: "fd-ui-pagination inline-flex flex-wrap items-center gap-2 text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-secondary)] select-none",
  "aria-label": "分页导航"
}, oi = { class: "tabular-nums text-[var(--fd-text-muted)]" }, si = { class: "inline-flex items-center gap-1" }, ii = ["disabled"], di = {
  key: 0,
  class: "px-1 text-[var(--fd-text-muted)]"
}, ui = ["disabled", "aria-current", "onClick"], ci = ["disabled"], fi = { class: "inline-flex items-center gap-1 text-[var(--fd-text-muted)]" }, mi = ["disabled", "onKeydown"], Dc = /* @__PURE__ */ fe({
  name: "FdPagination",
  __name: "FdPagination",
  props: {
    currentPage: { default: 1 },
    pageSize: { default: 20 },
    total: { default: 0 },
    totalLabel: { default: "" },
    pageSizes: { default: () => [20, 50, 100, 200] },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["current-change", "size-change"],
  setup(e, { emit: a }) {
    const t = e, r = a, n = y(() => Math.max(1, Math.ceil(Math.max(0, t.total) / Math.max(1, t.pageSize)))), o = Te(String(t.currentPage));
    Ee(() => t.currentPage, (g) => {
      o.value = String(g);
    });
    const d = y(() => t.pageSizes.map((g) => ({
      label: `${g}条/页`,
      value: g
    }))), u = y(() => {
      const g = n.value, b = Math.min(Math.max(1, t.currentPage), g);
      if (g <= 7)
        return Array.from({ length: g }, (M, S) => ({ kind: "page", page: S + 1 }));
      const V = [{ kind: "page", page: 1 }], D = Math.max(2, b - 2), F = Math.min(g - 1, b + 2);
      D > 2 && V.push({ kind: "ellipsis", key: "left" });
      for (let M = D; M <= F; M++) V.push({ kind: "page", page: M });
      return F < g - 1 && V.push({ kind: "ellipsis", key: "right" }), V.push({ kind: "page", page: g }), V;
    });
    function i(g) {
      if (t.disabled) return;
      const b = Math.min(Math.max(1, Math.trunc(g)), n.value);
      b !== t.currentPage && r("current-change", b), o.value = String(b);
    }
    function c(g) {
      const b = Number(g);
      !Number.isFinite(b) || b <= 0 || b === t.pageSize || r("size-change", b);
    }
    function v() {
      const g = Number(o.value);
      Number.isFinite(g) && g >= 1 ? i(g) : o.value = String(t.currentPage);
    }
    return (g, b) => (l(), m("nav", li, [
      h("span", oi, A(e.totalLabel || `共 ${e.total.toLocaleString()} 条`), 1),
      z(yt, {
        size: "sm",
        "model-value": e.pageSize,
        options: d.value,
        disabled: e.disabled,
        class: "w-[92px]",
        "onUpdate:modelValue": c
      }, null, 8, ["model-value", "options", "disabled"]),
      h("div", si, [
        h("button", {
          type: "button",
          "aria-label": "上一页",
          disabled: e.disabled || e.currentPage <= 1,
          class: "inline-flex items-center justify-center w-6 h-6 rounded-[var(--fd-radius-xs)] border border-solid border-transparent bg-transparent text-[var(--fd-text-secondary)] hover:bg-[var(--fd-bg-subtle)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
          onClick: b[0] || (b[0] = (V) => i(e.currentPage - 1))
        }, [
          z(s(er), {
            size: 14,
            "aria-hidden": "true"
          })
        ], 8, ii),
        (l(!0), m(te, null, ue(u.value, (V) => (l(), m(te, {
          key: V.kind === "page" ? V.page : V.key
        }, [
          V.kind === "ellipsis" ? (l(), m("span", di, "…")) : (l(), m("button", {
            key: 1,
            type: "button",
            disabled: e.disabled,
            "aria-current": V.page === e.currentPage ? "page" : void 0,
            class: X(["inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-[var(--fd-radius-xs)] border border-solid text-[length:var(--fd-font-size-xs)] tabular-nums cursor-pointer transition-colors", V.page === e.currentPage ? "border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)] font-semibold" : "border-transparent bg-transparent text-[var(--fd-text-primary)] hover:bg-[var(--fd-bg-subtle)]"]),
            onClick: (D) => i(V.page)
          }, A(V.page), 11, ui))
        ], 64))), 128)),
        h("button", {
          type: "button",
          "aria-label": "下一页",
          disabled: e.disabled || e.currentPage >= n.value,
          class: "inline-flex items-center justify-center w-6 h-6 rounded-[var(--fd-radius-xs)] border border-solid border-transparent bg-transparent text-[var(--fd-text-secondary)] hover:bg-[var(--fd-bg-subtle)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
          onClick: b[1] || (b[1] = (V) => i(e.currentPage + 1))
        }, [
          z(s(fa), {
            size: 14,
            "aria-hidden": "true"
          })
        ], 8, ci)
      ]),
      h("span", fi, [
        b[3] || (b[3] = h("span", null, "前往", -1)),
        it(h("input", {
          "onUpdate:modelValue": b[2] || (b[2] = (V) => o.value = V),
          type: "text",
          inputmode: "numeric",
          "aria-label": "跳转页码",
          disabled: e.disabled,
          class: "w-11 h-6 px-1.5 text-center rounded-[var(--fd-radius-xs)] border border-solid border-[var(--fd-border-default)] bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)] text-[length:var(--fd-font-size-xs)] tabular-nums outline-none focus:border-[var(--fd-primary)]",
          onKeydown: bt($e(v, ["prevent"]), ["enter"]),
          onBlur: v
        }, null, 40, mi), [
          [ft, o.value]
        ]),
        b[4] || (b[4] = h("span", null, "页", -1))
      ])
    ]));
  }
}), vi = ["aria-label"], bi = {
  key: 1,
  class: "truncate"
}, gi = {
  key: 1,
  class: "truncate"
}, hi = ["data-index", "onClick", "onDblclick", "onContextmenu"], pi = {
  key: 1,
  class: "truncate"
}, yi = {
  key: 0,
  class: "fd-dg__empty"
}, xi = {
  key: 0,
  class: "fd-dg__loading-mask",
  role: "status",
  "aria-live": "polite"
}, ki = { class: "fd-dg__loading-pill" }, wi = /* @__PURE__ */ fe({
  name: "FdDataGrid",
  __name: "FdDataGrid",
  props: {
    columns: {},
    data: {},
    fixedData: {},
    rowKey: { type: [String, Function], default: "id" },
    rowHeight: { default: 36 },
    headerHeight: { default: 36 },
    estimatedRowHeight: {},
    loading: { type: Boolean, default: !1 },
    rowClass: {},
    rowEventHandlers: {},
    emptyText: { default: "暂无数据" }
  },
  emits: ["scroll"],
  setup(e, { expose: a, emit: t }) {
    const r = fe({
      name: "FdDataGridRenderNode",
      props: {
        render: { type: Function, required: !0 }
      },
      setup(f) {
        return () => f.render();
      }
    }), n = e, o = t, d = Te(null), u = y(() => {
      const f = n.columns || [], p = new Array(f.length).fill(0), x = new Array(f.length).fill(0);
      let B = 0, P = -1;
      for (let C = 0; C < f.length; C++) {
        const K = f[C].fixed;
        (K === "left" || K === !0) && (p[C] = B, B += Math.max(40, Number(f[C].width || 120)), P = C);
      }
      let E = 0, T = -1;
      for (let C = f.length - 1; C >= 0; C--)
        f[C].fixed === "right" && (x[C] = E, E += Math.max(40, Number(f[C].width || 120)), T = C);
      const k = f.reduce((C, K) => C + Math.max(40, Number(K.width || 120)), 0);
      return { cols: f, leftOffsets: p, rightOffsets: x, lastLeftIdx: P, firstRightIdx: T, totalWidth: k };
    });
    function i(f, p) {
      const { cols: x, leftOffsets: B, rightOffsets: P } = u.value, E = x[f], T = Math.max(40, Number(E.width || 120)), k = {
        width: `${T}px`,
        minWidth: `${T}px`,
        maxWidth: `${T}px`,
        textAlign: E.align || "left"
      };
      return E.fixed === "left" || E.fixed === !0 ? (k.position = "sticky", k.left = `${B[f]}px`, k.zIndex = p ? 4 : 2) : E.fixed === "right" && (k.position = "sticky", k.right = `${P[f]}px`, k.zIndex = p ? 4 : 2), k;
    }
    function c(f) {
      const { cols: p, lastLeftIdx: x, firstRightIdx: B } = u.value, P = p[f], E = P.fixed === "left" || P.fixed === !0, T = P.fixed === "right";
      return {
        "fd-dg__cell--fixed-left": E,
        "fd-dg__cell--fixed-left-last": E && f === x,
        "fd-dg__cell--fixed-right": T,
        "fd-dg__cell--fixed-right-first": T && f === B
      };
    }
    const v = y(() => !!(n.estimatedRowHeight && n.estimatedRowHeight > 0)), g = y(() => Math.max(24, Number(n.estimatedRowHeight || n.rowHeight || 36))), b = ma(
      y(() => ({
        count: n.data.length,
        getScrollElement: () => d.value,
        estimateSize: () => g.value,
        overscan: 10
      }))
    ), V = y(() => b.value.getVirtualItems()), D = y(() => b.value.getTotalSize());
    function F(f, p) {
      if (typeof n.rowKey == "function") return n.rowKey(f, p);
      const x = f?.[n.rowKey];
      return x != null && x !== "" ? String(x) : p;
    }
    function M(f) {
      const p = f.target;
      p && o("scroll", {
        scrollLeft: p.scrollLeft,
        scrollTop: p.scrollTop,
        target: p
      });
    }
    function S(f, p, x, B) {
      const P = n.rowEventHandlers?.[f];
      typeof P == "function" && P({ rowData: p, rowIndex: x, event: B });
    }
    return Ee(() => [n.data.length, n.rowHeight, n.estimatedRowHeight, u.value.totalWidth], () => {
      vt(() => b.value.measure());
    }), a({
      scrollTo: (f) => {
        const p = d.value;
        p && (typeof f.scrollTop == "number" && (p.scrollTop = f.scrollTop), typeof f.scrollLeft == "number" && (p.scrollLeft = f.scrollLeft));
      },
      scrollToTop: (f) => {
        d.value && (d.value.scrollTop = f);
      },
      scrollToRow: (f) => {
        b.value.scrollToIndex(f, { align: "auto" });
      },
      getScrollElement: () => d.value
    }), (f, p) => (l(), m("div", {
      class: X(["fd-dg", { "is-loading": e.loading }])
    }, [
      h("div", {
        ref_key: "scrollRef",
        ref: d,
        class: "fd-dg__scroll",
        onScrollPassive: M
      }, [
        h("div", {
          class: "fd-dg__canvas",
          style: ie({ width: `${u.value.totalWidth}px` })
        }, [
          h("div", {
            class: "fd-dg__header",
            role: "row",
            style: ie({ height: `${e.headerHeight}px` })
          }, [
            (l(!0), m(te, null, ue(u.value.cols, (x, B) => (l(), m("div", {
              key: x.key,
              role: "columnheader",
              "aria-label": x.title || x.key,
              class: X(["fd-dg__header-cell", [x.headerClass, c(B)]]),
              style: ie(i(B, !0))
            }, [
              x.headerCellRenderer ? (l(), L(s(r), {
                key: 0,
                render: () => x.headerCellRenderer({ column: x, columnIndex: B })
              }, null, 8, ["render"])) : (l(), m("span", bi, A(x.title ?? x.key), 1))
            ], 14, vi))), 128))
          ], 4),
          e.fixedData && e.fixedData.length > 0 ? (l(), m("div", {
            key: 0,
            class: "fd-dg__fixed-rows",
            style: ie({ top: `${e.headerHeight}px` })
          }, [
            (l(!0), m(te, null, ue(e.fixedData, (x, B) => (l(), m("div", {
              key: `fixed:${F(x, B)}`,
              role: "row",
              class: X(["fd-dg__row fd-dg__row--fixed", e.rowClass ? e.rowClass({ rowData: x, rowIndex: B }) : ""]),
              style: ie({ minHeight: `${g.value}px` })
            }, [
              (l(!0), m(te, null, ue(u.value.cols, (P, E) => (l(), m("div", {
                key: P.key,
                role: "gridcell",
                class: X(["fd-dg__cell", [P.class, c(E)]]),
                style: ie(i(E, !1))
              }, [
                P.cellRenderer ? (l(), L(s(r), {
                  key: 0,
                  render: () => P.cellRenderer({
                    rowData: x,
                    rowIndex: B,
                    column: P,
                    columnIndex: E,
                    cellData: x[P.dataKey || P.key]
                  })
                }, null, 8, ["render"])) : (l(), m("span", gi, A(x[P.dataKey || P.key] ?? ""), 1))
              ], 6))), 128))
            ], 6))), 128))
          ], 4)) : I("", !0),
          e.data.length > 0 ? (l(), m("div", {
            key: 1,
            class: "fd-dg__body",
            style: ie({ height: `${D.value}px` })
          }, [
            (l(!0), m(te, null, ue(V.value, (x) => (l(), m("div", {
              key: F(e.data[x.index], x.index),
              ref_for: !0,
              ref: v.value ? (B) => {
                B && s(b).measureElement(B);
              } : void 0,
              "data-index": x.index,
              role: "row",
              class: X(["fd-dg__row", [
                x.index % 2 === 1 ? "fd-dg__row--striped" : "",
                e.rowClass ? e.rowClass({ rowData: e.data[x.index], rowIndex: x.index }) : ""
              ]]),
              style: ie({
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                minHeight: `${g.value}px`,
                height: v.value ? void 0 : `${x.size}px`,
                transform: `translateY(${x.start}px)`
              }),
              onClick: (B) => S("onClick", e.data[x.index], x.index, B),
              onDblclick: (B) => S("onDblclick", e.data[x.index], x.index, B),
              onContextmenu: (B) => S("onContextmenu", e.data[x.index], x.index, B)
            }, [
              (l(!0), m(te, null, ue(u.value.cols, (B, P) => (l(), m("div", {
                key: B.key,
                role: "gridcell",
                class: X(["fd-dg__cell", [B.class, c(P)]]),
                style: ie(i(P, !1))
              }, [
                B.cellRenderer ? (l(), L(s(r), {
                  key: 0,
                  render: () => B.cellRenderer({
                    rowData: e.data[x.index],
                    rowIndex: x.index,
                    column: B,
                    columnIndex: P,
                    cellData: e.data[x.index][B.dataKey || B.key]
                  })
                }, null, 8, ["render"])) : (l(), m("span", pi, A(e.data[x.index][B.dataKey || B.key] ?? ""), 1))
              ], 6))), 128))
            ], 46, hi))), 128))
          ], 4)) : I("", !0)
        ], 4),
        !e.data.length && !(e.fixedData && e.fixedData.length) ? (l(), m("div", yi, [
          ae(f.$slots, "empty", {}, () => [
            h("span", null, A(e.emptyText), 1)
          ], !0)
        ])) : I("", !0)
      ], 544),
      e.loading ? (l(), m("div", xi, [
        h("div", ki, [
          z(Dr, {
            size: "lg",
            class: "text-[var(--fd-primary)]"
          })
        ])
      ])) : I("", !0)
    ], 2));
  }
}), Fc = /* @__PURE__ */ Oe(wi, [["__scopeId", "data-v-290b8e72"]]);
async function $i(e) {
  const a = String(e ?? "");
  if (!a) return !1;
  if (typeof navigator < "u" && navigator.clipboard?.writeText)
    try {
      return await navigator.clipboard.writeText(a), !0;
    } catch {
    }
  if (typeof document > "u") return !1;
  const t = document.activeElement instanceof HTMLElement ? document.activeElement : null, r = t?.closest(
    ".fd-ui-confirm-content, .fd-ui-drawer-content, .fd-ui-dialog-content, .fd-wmodal__box"
  ) || document.body, n = document.createElement("textarea");
  n.value = a, n.readOnly = !0, n.style.position = "fixed", n.style.left = "-9999px", n.style.top = "0", r.appendChild(n), n.focus({ preventScroll: !0 }), n.select(), n.setSelectionRange(0, a.length);
  let o = !1;
  try {
    o = document.execCommand("copy");
  } catch {
    o = !1;
  }
  return n.remove(), t?.focus?.({ preventScroll: !0 }), o;
}
const Ci = { class: "flex min-h-0 flex-1 items-stretch gap-3 overflow-hidden" }, Si = { class: "flex min-h-0 flex-1 flex-col overflow-hidden" }, zi = ["onKeydown"], Ti = {
  role: "status",
  class: "text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-secondary)]"
}, Mi = { class: "mt-5 flex shrink-0 items-center justify-end gap-2" }, Di = /* @__PURE__ */ fe({
  name: "FdConfirm",
  __name: "FdConfirm",
  props: /* @__PURE__ */ he({
    mode: { default: "confirm" },
    tone: { default: "question" },
    title: { default: "" },
    message: { default: "" },
    confirmText: { default: "确定" },
    cancelText: { default: "取消" },
    danger: { type: Boolean, default: !1 },
    closeOnEscape: { type: Boolean, default: !0 },
    zIndex: { default: 2400 },
    to: { default: "body" },
    containerClass: { default: "" },
    contentClass: { default: "" }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["confirm", "cancel"], ["update:open"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "open"), r = a, n = ce("");
    let o = !1;
    async function d() {
      window.getSelection()?.toString() || (n.value = await $i(e.message) ? "已复制" : "复制失败，请手动复制");
    }
    Ee(
      () => t.value,
      (D) => {
        D ? (o = !1, n.value = "") : o || (o = !0, r("cancel"));
      }
    );
    const u = y(() => {
      switch (e.tone) {
        case "success":
          return {
            icon: nr,
            badgeClass: "bg-[var(--fd-success-soft)] text-[var(--fd-success-text)]",
            titleClass: "text-[var(--fd-text-primary)]"
          };
        case "warning":
          return {
            icon: rr,
            badgeClass: "bg-[var(--fd-warning-soft)] text-[var(--fd-warning-text)]",
            titleClass: "text-[var(--fd-text-primary)]"
          };
        case "error":
          return {
            icon: ar,
            badgeClass: "bg-[var(--fd-danger-soft)] text-[var(--fd-danger-text)]",
            titleClass: "text-[var(--fd-danger-text)]"
          };
        case "info":
          return {
            icon: tr,
            badgeClass: "bg-[var(--fd-info-soft)] text-[var(--fd-info-text)]",
            titleClass: "text-[var(--fd-text-primary)]"
          };
        default:
          return {
            icon: mn,
            badgeClass: "bg-[var(--fd-primary-soft)] text-[var(--accent-foreground)]",
            titleClass: "text-[var(--fd-text-primary)]"
          };
      }
    }), i = y(() => e.danger || e.tone === "error");
    function c(D) {
      o || (o = !0, t.value = !1, r(D === "confirm" ? "confirm" : "cancel"));
    }
    function v() {
      c("confirm");
    }
    function g() {
      c("cancel");
    }
    function b(D) {
      t.value = D, D || c("cancel");
    }
    function V(D) {
      e.closeOnEscape || D.preventDefault();
    }
    return (D, F) => (l(), L(s(sl), {
      open: t.value,
      "onUpdate:open": b
    }, {
      default: $(() => [
        z(s(il), { to: e.to }, {
          default: $(() => [
            z(s(dl), {
              style: ie({ zIndex: e.zIndex }),
              class: X(s(ee)(
                "fd-ui-confirm-overlay fixed inset-0 bg-[var(--fd-bg-overlay)] backdrop-blur-[1px]",
                e.containerClass
              ))
            }, null, 8, ["style", "class"]),
            z(s(ul), {
              style: ie({ zIndex: e.zIndex }),
              class: X(s(ee)(
                "fd-ui-confirm-content fixed inset-0 m-auto h-fit max-h-[min(86vh,calc(100vh-32px))]",
                "box-border flex flex-col w-[min(430px,calc(100vw-32px))] overflow-hidden p-5",
                "bg-[var(--fd-bg-surface)] text-[var(--fd-text-primary)] font-sans",
                "border border-solid border-[var(--fd-border-subtle)] rounded-[var(--fd-radius-lg)] shadow-[var(--fd-shadow-dialog)]",
                "focus:outline-none",
                e.contentClass
              )),
              onEscapeKeyDown: V
            }, {
              default: $(() => [
                h("div", Ci, [
                  h("span", {
                    class: X(s(ee)(
                      "mt-0.5 inline-flex h-9 w-9 shrink-0 self-start items-center justify-center rounded-full",
                      u.value.badgeClass
                    )),
                    "aria-hidden": "true"
                  }, [
                    (l(), L(Le(u.value.icon), { size: 18 }))
                  ], 2),
                  h("div", Si, [
                    e.title ? (l(), L(s(Pa), {
                      key: 0,
                      class: X(s(ee)("m-0 shrink-0 text-[15px] font-semibold leading-snug", u.value.titleClass))
                    }, {
                      default: $(() => [
                        _(A(e.title), 1)
                      ]),
                      _: 1
                    }, 8, ["class"])) : (l(), L(s(We), { key: 1 }, {
                      default: $(() => [
                        z(s(Pa), null, {
                          default: $(() => [...F[0] || (F[0] = [
                            _("提示", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })),
                    e.message ? (l(), m("div", {
                      key: 2,
                      "data-fd-confirm-body": "",
                      class: "min-h-0 flex-1 overflow-y-auto rounded pr-1 cursor-pointer select-text hover:bg-[var(--fd-bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--fd-primary)]",
                      title: "点击复制消息",
                      role: "button",
                      tabindex: "0",
                      onClick: d,
                      onKeydown: [
                        bt($e(d, ["prevent"]), ["enter"]),
                        bt($e(d, ["prevent"]), ["space"])
                      ]
                    }, [
                      z(s(Aa), {
                        class: X(s(ee)(
                          "mb-0 text-[length:var(--fd-font-size-sm)] leading-relaxed text-[var(--fd-text-secondary)] whitespace-pre-wrap break-words",
                          e.title ? "mt-1.5" : "mt-0.5"
                        ))
                      }, {
                        default: $(() => [
                          _(A(e.message), 1)
                        ]),
                        _: 1
                      }, 8, ["class"]),
                      h("span", Ti, A(n.value), 1)
                    ], 40, zi)) : (l(), L(s(We), { key: 3 }, {
                      default: $(() => [
                        z(s(Aa), null, {
                          default: $(() => [
                            _(A(e.title || "确认操作"), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }))
                  ])
                ]),
                h("div", Mi, [
                  e.mode === "confirm" ? (l(), L(s(cl), {
                    key: 0,
                    class: X(s(ee)(
                      "box-border m-0 h-[var(--fd-control-height)] min-w-[76px] px-3.5 inline-flex items-center justify-center",
                      "font-sans text-[length:var(--fd-font-size-sm)] font-medium leading-none rounded-[var(--fd-radius-md)]",
                      "bg-[var(--fd-bg-surface)] text-[var(--fd-text-secondary)] border border-solid border-[var(--fd-border-default)]",
                      "hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)] cursor-pointer",
                      "focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]"
                    )),
                    onClick: g
                  }, {
                    default: $(() => [
                      _(A(e.cancelText), 1)
                    ]),
                    _: 1
                  }, 8, ["class"])) : I("", !0),
                  h("button", {
                    type: "button",
                    class: X(s(ee)(
                      "box-border m-0 h-[var(--fd-control-height)] min-w-[76px] px-3.5 inline-flex items-center justify-center",
                      "font-sans text-[length:var(--fd-font-size-sm)] font-medium leading-none rounded-[var(--fd-radius-md)]",
                      "border border-solid border-transparent cursor-pointer",
                      "focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
                      i.value ? "bg-[var(--fd-danger)] text-[var(--fd-danger-foreground)] hover:bg-[var(--fd-danger-hover)] active:bg-[var(--fd-danger-active)]" : "bg-[var(--fd-primary)] text-[var(--fd-primary-foreground)] hover:bg-[var(--fd-primary-hover)] active:bg-[var(--fd-primary-active)]"
                    )),
                    onClick: v
                  }, A(e.confirmText), 3)
                ])
              ]),
              _: 1
            }, 8, ["style", "class"])
          ]),
          _: 1
        }, 8, ["to"])
      ]),
      _: 1
    }, 8, ["open"]));
  }
}), Fi = ["data-fd-toast-type", "onClick", "onMouseenter", "onMouseleave"], Pi = { class: "min-w-0 flex-1 break-words" }, Ai = {
  class: "fd-ui-toast__message cursor-pointer select-text text-[var(--fd-text-primary)]",
  title: "点击复制消息"
}, Vi = {
  key: 0,
  class: "fd-ui-toast__description m-0 mt-1 text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-muted)]"
}, Ei = ["disabled", "onClick"], Bi = ["disabled", "onClick"], Ri = ["onClick"], Ni = ["aria-label", "aria-expanded"], Ii = /* @__PURE__ */ fe({
  name: "FdToastViewport",
  __name: "FdToastViewport",
  props: {
    toasts: { default: () => [] },
    zIndex: { default: 2600 },
    maxVisible: { default: 3 }
  },
  emits: ["clickToast", "dismiss", "pause", "resume", "undo", "action"],
  setup(e, { emit: a }) {
    const t = a, r = ce(!1), n = ce(!1), o = ce([]), d = y(() => r.value || n.value), u = y(() => Number.isFinite(e.maxVisible) ? Math.max(1, Math.floor(e.maxVisible)) : 3), i = y(() => d.value ? e.toasts : e.toasts.slice(-u.value)), c = y(() => Math.max(0, e.toasts.length - u.value));
    function v(M, S) {
      M === "hover" ? r.value = S : n.value = S;
      for (const f of e.toasts)
        d.value ? t("pause", f.id) : t("resume", f.id);
    }
    Ee(() => e.toasts, (M) => {
      if (M.length === 0) {
        r.value = !1, n.value = !1;
        return;
      }
      if (d.value)
        for (const S of M) t("pause", S.id);
    });
    function g(M) {
      M.currentTarget.contains(M.relatedTarget) || v("focus", !1);
    }
    async function b(M, S) {
      if (!o.value.includes(M.id)) {
        o.value = [...o.value, M.id], t(S === "undo" ? "undo" : "action", M);
        try {
          S === "undo" ? await M.undo?.onUndo() : await M.action?.onClick();
        } catch {
        } finally {
          o.value = o.value.filter((f) => f !== M.id), t("dismiss", M.id);
        }
      }
    }
    function V(M) {
      window.getSelection()?.toString() || t("clickToast", M);
    }
    function D(M) {
      switch (M) {
        case "loading":
          return Et;
        case "success":
          return nr;
        case "warning":
          return rr;
        case "error":
          return ar;
        default:
          return tr;
      }
    }
    function F(M) {
      switch (M) {
        case "success":
          return "border-[color-mix(in_srgb,var(--fd-success)_32%,var(--fd-border-subtle))] text-[var(--fd-success-text)]";
        case "warning":
          return "border-[color-mix(in_srgb,var(--fd-warning)_32%,var(--fd-border-subtle))] text-[var(--fd-warning-text)]";
        case "error":
          return "border-[color-mix(in_srgb,var(--fd-danger)_32%,var(--fd-border-subtle))] text-[var(--fd-danger-text)]";
        default:
          return "border-[color-mix(in_srgb,var(--fd-info)_32%,var(--fd-border-subtle))] text-[var(--fd-info-text)]";
      }
    }
    return (M, S) => (l(), L(Qa, { to: "body" }, [
      e.toasts.length > 0 ? (l(), m("div", {
        key: 0,
        style: ie({ zIndex: e.zIndex }),
        class: "fd-ui-toast-viewport pointer-events-auto fixed top-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 max-w-[calc(100vw-24px)]",
        role: "region",
        "aria-label": "通知提示",
        "aria-live": "polite",
        onMouseenter: S[1] || (S[1] = (f) => v("hover", !0)),
        onMouseleave: S[2] || (S[2] = (f) => v("hover", !1)),
        onFocusin: S[3] || (S[3] = (f) => v("focus", !0)),
        onFocusout: g
      }, [
        (l(!0), m(te, null, ue(i.value, (f) => (l(), m("div", {
          key: f.id,
          role: "status",
          "data-fd-toast-type": f.type,
          class: X(s(ee)(
            "fd-ui-toast pointer-events-auto box-border flex items-center gap-2 min-w-[220px] max-w-[min(480px,calc(100vw-32px))] px-3.5 py-2",
            "bg-[var(--fd-bg-elevated)] font-sans text-[length:var(--fd-font-size-sm)] leading-snug",
            "border border-solid rounded-[var(--fd-radius-lg)] shadow-[var(--fd-shadow-popover)]",
            "cursor-pointer select-none transition-all duration-150 hover:brightness-[0.98]",
            F(f.type),
            f.customClass
          )),
          onClick: (p) => V(f),
          onMouseenter: (p) => t("pause", f.id),
          onMouseleave: (p) => !d.value && t("resume", f.id)
        }, [
          (l(), L(Le(f.loading ? s(Et) : D(f.type)), {
            size: 15,
            class: X(s(ee)("shrink-0", (f.loading || f.type === "loading") && "fd-ui-toast__spinner")),
            "aria-hidden": "true"
          }, null, 8, ["class"])),
          h("div", Pi, [
            h("span", Ai, A(f.message), 1),
            f.description ? (l(), m("p", Vi, A(f.description), 1)) : I("", !0)
          ]),
          f.undo ? (l(), m("button", {
            key: 0,
            disabled: o.value.includes(f.id),
            type: "button",
            class: "fd-ui-toast__undo rounded-[var(--fd-radius-sm)] border-0 bg-transparent p-1 font-medium text-[var(--fd-primary)] cursor-pointer focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
            onClick: $e((p) => b(f, "undo"), ["stop"])
          }, A(f.undo.label || "撤销"), 9, Ei)) : I("", !0),
          f.action ? (l(), m("button", {
            key: 1,
            disabled: o.value.includes(f.id),
            type: "button",
            class: "fd-ui-toast__action rounded-[var(--fd-radius-sm)] border-0 bg-transparent p-1 font-medium text-[var(--fd-primary)] cursor-pointer focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
            onClick: $e((p) => b(f, "action"), ["stop"])
          }, A(f.action.label), 9, Bi)) : I("", !0),
          h("button", {
            type: "button",
            "aria-label": "关闭提示",
            class: "box-border m-0 p-0.5 inline-flex shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-[var(--fd-text-muted)] hover:bg-[var(--fd-bg-subtle)] hover:text-[var(--fd-text-primary)] cursor-pointer",
            onClick: $e((p) => t("dismiss", f.id), ["stop"])
          }, [
            z(s(Ae), {
              size: 13,
              "aria-hidden": "true"
            })
          ], 8, Ri)
        ], 42, Fi))), 128)),
        c.value > 0 ? (l(), m("button", {
          key: 0,
          type: "button",
          class: "fd-ui-toast__stack-preview pointer-events-auto px-4 py-1 rounded-[var(--fd-radius-md)] border border-solid border-[var(--fd-border-subtle)] bg-[var(--fd-bg-elevated)] text-[var(--fd-text-muted)] text-[length:var(--fd-font-size-xs)] shadow-[var(--fd-shadow-sm)] cursor-pointer",
          "aria-label": d.value ? `共 ${e.toasts.length} 条通知` : `展开另外 ${c.value} 条通知`,
          "aria-expanded": d.value,
          onClick: S[0] || (S[0] = $e((f) => v("focus", !0), ["stop"]))
        }, A(d.value ? `共 ${e.toasts.length} 条通知` : `另外 ${c.value} 条通知`), 9, Ni)) : I("", !0)
      ], 36)) : I("", !0)
    ]));
  }
}), Oi = /* @__PURE__ */ Oe(Ii, [["__scopeId", "data-v-4fd555eb"]]), Li = /* @__PURE__ */ fe({
  name: "FdSplitPane",
  __name: "FdSplitPane",
  props: {
    direction: { default: "horizontal" },
    defaultSizes: { default: () => [38, 62] },
    minSizes: { default: () => [18, 22] },
    maxSizes: { default: () => [80, 82] },
    collapsible: { type: Boolean, default: !1 },
    autoSaveId: {},
    disabled: { type: Boolean, default: !1 },
    class: { default: "" }
  },
  emits: ["layout"],
  setup(e, { emit: a }) {
    const t = a;
    return (r, n) => (l(), L(s(fl), {
      direction: e.direction,
      "auto-save-id": e.autoSaveId,
      class: X(s(ee)("fd-ui-split-pane min-h-0 min-w-0 h-full w-full", e.class)),
      onLayout: n[0] || (n[0] = (o) => t("layout", [...o]))
    }, {
      default: $(() => [
        z(s(Va), {
          "default-size": e.defaultSizes[0],
          "min-size": e.minSizes[0],
          "max-size": e.maxSizes[0],
          collapsible: e.collapsible,
          order: 0,
          class: "min-h-0 min-w-0 overflow-auto"
        }, {
          default: $(() => [
            ae(r.$slots, "first", {}, () => [
              ae(r.$slots, "left", {}, void 0, !0)
            ], !0)
          ]),
          _: 3
        }, 8, ["default-size", "min-size", "max-size", "collapsible"]),
        z(s(ml), {
          disabled: e.disabled,
          "aria-label": "调整面板大小",
          class: X(s(ee)(
            "fd-ui-split-pane__handle relative flex shrink-0 items-center justify-center outline-none",
            "text-[var(--fd-text-muted)] transition-colors hover:text-[var(--fd-primary)] focus-visible:text-[var(--fd-primary)]",
            "focus-visible:shadow-[var(--fd-focus-ring)] data-[state=drag]:text-[var(--fd-primary)]",
            e.direction === "horizontal" ? "w-3 cursor-col-resize" : "h-3 cursor-row-resize",
            e.disabled && "pointer-events-none opacity-45"
          ))
        }, {
          default: $(() => [
            h("span", {
              "aria-hidden": "true",
              class: X(e.direction === "horizontal" ? "fd-ui-split-pane__line w-px h-full" : "fd-ui-split-pane__line h-px w-full")
            }, null, 2),
            (l(), L(Le(e.direction === "horizontal" ? s(vn) : s(bn)), {
              size: 14,
              "aria-hidden": "true",
              class: "absolute bg-[var(--fd-bg-surface)]"
            }))
          ]),
          _: 1
        }, 8, ["disabled", "class"]),
        z(s(Va), {
          "default-size": e.defaultSizes[1],
          "min-size": e.minSizes[1],
          "max-size": e.maxSizes[1],
          collapsible: e.collapsible,
          order: 1,
          class: "min-h-0 min-w-0 overflow-auto"
        }, {
          default: $(() => [
            ae(r.$slots, "second", {}, () => [
              ae(r.$slots, "right", {}, void 0, !0)
            ], !0)
          ]),
          _: 3
        }, 8, ["default-size", "min-size", "max-size", "collapsible"])
      ]),
      _: 3
    }, 8, ["direction", "auto-save-id", "class"]));
  }
}), Pc = /* @__PURE__ */ Oe(Li, [["__scopeId", "data-v-62059475"]]), Ui = { class: "fd-ui-stepper text-[var(--fd-text-primary)] font-sans" }, ji = { key: 2 }, Hi = { class: "min-w-0" }, Wi = {
  key: 0,
  class: "pt-4"
}, Ac = /* @__PURE__ */ fe({
  name: "FdStepper",
  __name: "FdStepper",
  props: /* @__PURE__ */ he({
    steps: {},
    orientation: { default: "horizontal" },
    linear: { type: Boolean, default: !1 },
    compact: { type: Boolean, default: !1 }
  }, {
    modelValue: { default: 1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = a;
    function n(d, u, i) {
      const c = d.value ?? u + 1;
      i.ctrlKey || d.disabled || e.linear && c > t.value + 1 || o(c);
    }
    function o(d) {
      d === void 0 || d === t.value || (t.value = d, r("change", d));
    }
    return (d, u) => (l(), m("div", Ui, [
      z(s(vl), {
        "model-value": t.value,
        orientation: e.orientation,
        linear: e.linear,
        class: X(s(ee)("flex gap-3", e.orientation === "vertical" ? "flex-col" : "items-start")),
        "onUpdate:modelValue": o
      }, {
        default: $(() => [
          (l(!0), m(te, null, ue(e.steps, (i, c) => (l(), L(s(bl), {
            key: i.value ?? c + 1,
            step: i.value ?? c + 1,
            disabled: i.disabled,
            completed: i.completed,
            class: X(s(ee)("group relative min-w-0 flex-1", e.orientation === "vertical" && "pb-3"))
          }, {
            default: $(({ state: v }) => [
              z(s(gl), {
                onClick: (g) => n(i, c, g),
                class: X(s(ee)(
                  "flex items-center gap-2 p-0 border-0 bg-transparent text-inherit text-left cursor-pointer",
                  "rounded-[var(--fd-radius-md)] focus-visible:outline-none focus-visible:shadow-[var(--fd-focus-ring)]",
                  "disabled:opacity-45 disabled:cursor-not-allowed"
                ))
              }, {
                default: $(() => [
                  z(s(hl), {
                    class: X(s(ee)(
                      "flex shrink-0 items-center justify-center rounded-full border border-solid border-[var(--fd-border-default)]",
                      "bg-[var(--fd-bg-subtle)] text-[var(--fd-text-muted)]",
                      e.compact ? "w-6 h-6 text-xs" : "w-8 h-8 text-sm",
                      v === "active" && "border-[var(--fd-primary)] text-[var(--fd-primary)] bg-[var(--fd-primary-soft)]",
                      v === "completed" && "border-transparent bg-[var(--fd-primary)] text-[var(--fd-primary-foreground)]"
                    ))
                  }, {
                    default: $(() => [
                      v === "completed" ? (l(), L(s(gt), {
                        key: 0,
                        size: 14,
                        "aria-hidden": "true"
                      })) : i.icon ? (l(), L(Le(i.icon), {
                        key: 1,
                        size: 14,
                        "aria-hidden": "true"
                      })) : (l(), m("span", ji, A(i.value ?? c + 1), 1))
                    ]),
                    _: 2
                  }, 1032, ["class"]),
                  h("span", Hi, [
                    z(s(pl), { class: "block text-[length:var(--fd-font-size-sm)] font-medium" }, {
                      default: $(() => [
                        _(A(i.title), 1)
                      ]),
                      _: 2
                    }, 1024),
                    i.description && !e.compact ? (l(), L(s(yl), {
                      key: 0,
                      class: "block mt-1 text-[length:var(--fd-font-size-xs)] text-[var(--fd-text-muted)]"
                    }, {
                      default: $(() => [
                        _(A(i.description), 1)
                      ]),
                      _: 2
                    }, 1024)) : I("", !0)
                  ])
                ]),
                _: 2
              }, 1032, ["onClick", "class"]),
              c < e.steps.length - 1 ? (l(), L(s(xl), {
                key: 0,
                class: X(s(ee)(
                  "bg-[var(--fd-border-default)] group-data-[state=completed]:bg-[var(--fd-primary)]",
                  e.orientation === "vertical" ? "absolute left-4 top-9 bottom-0 w-px" : "h-px mt-3 mr-3"
                ))
              }, null, 8, ["class"])) : I("", !0)
            ]),
            _: 2
          }, 1032, ["step", "disabled", "completed", "class"]))), 128))
        ]),
        _: 1
      }, 8, ["model-value", "orientation", "linear", "class"]),
      d.$slots[`step-${t.value}`] || d.$slots.content ? (l(), m("div", Wi, [
        ae(d.$slots, `step-${t.value}`, { step: t.value }, () => [
          ae(d.$slots, "content", { step: t.value })
        ])
      ])) : I("", !0)
    ]));
  }
});
let Wa = 0;
function Ar() {
  return Wa += 1, `fd-filter-${Date.now().toString(36)}-${Wa}`;
}
function Yi(e = "", a, t = "") {
  return {
    kind: "rule",
    id: Ar(),
    field: typeof e == "string" ? e : e.key,
    operator: a ?? At(typeof e == "string" ? "text" : e.type)[0],
    value: Array.isArray(t) ? [...t] : t
  };
}
function ea(e = "and", a = []) {
  return { kind: "group", id: Ar(), logic: e, children: a.map(pa) };
}
function At(e) {
  const a = ["eq", "neq"];
  return e === "text" && a.push("contains", "not_contains", "starts_with", "in"), e === "select" && a.push("in"), (e === "number" || e === "date") && a.push("gt", "gte", "lt", "lte", "in"), [...a, "is_empty", "not_empty"];
}
function Vr(e) {
  return e !== "is_empty" && e !== "not_empty";
}
function la(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function Er(e) {
  return e.field.trim() !== "" && (!Vr(e.operator) || !la(e.value));
}
function pa(e) {
  return e.kind === "group" ? { ...e, children: e.children.map(pa) } : { ...e, value: Array.isArray(e.value) ? [...e.value] : e.value };
}
function Br(e) {
  const a = [];
  for (const t of e.children)
    if (t.kind === "group") {
      const r = Br(t);
      r.children.length > 0 && a.push(r);
    } else Er(t) && a.push(pa(t));
  return { ...e, children: a };
}
function Rr(e) {
  return e.children.reduce((a, t) => a + (t.kind === "group" ? Rr(t) : Number(Er(t))), 0);
}
function Ya(e) {
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (e instanceof Date) return Number.isFinite(e.getTime()) ? e.getTime() : null;
  if (typeof e != "string" || e.trim() === "") return null;
  const a = Number(e);
  return Number.isFinite(a) ? a : e;
}
function Gi(e, a) {
  const t = Object.prototype.hasOwnProperty.call(e, a.field) ? e[a.field] : void 0, r = a.value;
  switch (a.operator) {
    case "eq":
      return t === r;
    case "neq":
      return t !== r;
    case "is_empty":
      return la(t);
    case "not_empty":
      return !la(t);
    case "contains":
      return Array.isArray(t) ? t.includes(r) : typeof t == "string" && t.includes(String(r));
    case "not_contains":
      return Array.isArray(t) ? !t.includes(r) : typeof t == "string" && !t.includes(String(r));
    case "starts_with":
      return typeof t == "string" && t.startsWith(String(r));
    case "in":
      return Array.isArray(r) && r.includes(t);
    default: {
      const n = Ya(t), o = Ya(r);
      return n === null || o === null || typeof n != typeof o ? !1 : a.operator === "gt" ? n > o : a.operator === "gte" ? n >= o : a.operator === "lt" ? n < o : a.operator === "lte" ? n <= o : !1;
    }
  }
}
function Ki(e, a) {
  const t = Br(a);
  if (t.children.length === 0) return !0;
  const r = (n) => n.kind === "group" ? Ki(e, n) : Gi(e, n);
  return t.logic === "and" ? t.children.every(r) : t.children.some(r);
}
const Zi = ["aria-label"], qi = { class: "fd-ui-filter-builder__header" }, Xi = { class: "flex flex-wrap items-center gap-2" }, Ji = { class: "fd-ui-filter-builder__header-actions" }, Qi = { class: "flex flex-col gap-2" }, _i = {
  key: 1,
  class: "fd-ui-filter-builder__rule"
}, ed = { class: "fd-ui-filter-builder__value" }, td = {
  key: 1,
  class: "fd-ui-filter-builder__no-value"
}, ad = { class: "fd-ui-filter-builder__footer" }, rd = /* @__PURE__ */ fe({
  name: "FdFilterBuilder",
  __name: "FdFilterBuilder",
  props: /* @__PURE__ */ he({
    fields: {},
    maxDepth: { default: 3 },
    disabled: { type: Boolean, default: !1 },
    compact: { type: Boolean, default: !1 },
    depth: { default: 0 }
  }, {
    modelValue: { default: () => ea("and", []) },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = a, n = {
      eq: "等于",
      neq: "不等于",
      contains: "包含",
      not_contains: "不包含",
      starts_with: "开头是",
      gt: "大于",
      gte: "大于等于",
      lt: "小于",
      lte: "小于等于",
      in: "属于",
      is_empty: "为空",
      not_empty: "不为空"
    }, o = [{ value: "and", label: "AND · 且" }, { value: "or", label: "OR · 或" }], d = y(() => e.fields.map((p) => ({ value: p.key, label: p.label }))), u = y(() => Rr(t.value));
    function i(p) {
      return e.fields.find((x) => x.key === p.field);
    }
    function c(p) {
      return At(i(p)?.type ?? "text").map((x) => ({
        value: x,
        label: n[x]
      }));
    }
    function v(p) {
      if (e.disabled) return;
      const x = ea(p.logic, p.children);
      x.id = p.id, t.value = x, r("change", x);
    }
    function g(p, x) {
      v({
        ...t.value,
        children: t.value.children.map((B) => B.id === p ? x : B)
      });
    }
    function b(p) {
      v({ ...t.value, children: t.value.children.filter((x) => x.id !== p) });
    }
    function V() {
      e.fields.length !== 0 && v({ ...t.value, children: [...t.value.children, Yi(e.fields[0])] });
    }
    function D() {
      e.depth >= Math.max(0, e.maxDepth) || v({ ...t.value, children: [...t.value.children, ea()] });
    }
    function F(p, x) {
      const B = e.fields.find((P) => P.key === x);
      B && g(p.id, {
        ...p,
        field: B.key,
        operator: At(B.type)[0],
        value: ""
      });
    }
    function M(p, x) {
      const B = x;
      At(i(p)?.type ?? "text").includes(B) && g(p.id, {
        ...p,
        operator: B,
        value: B === "in" ? [] : ""
      });
    }
    function S(p) {
      return Array.isArray(p.value) ? p.value.join(", ") : typeof p.value == "string" || typeof p.value == "number" ? p.value : "";
    }
    function f(p, x) {
      const B = i(p)?.type, P = x ?? "";
      let E = P;
      p.operator === "in" ? E = String(P).split(",").map((k) => k.trim()).filter(Boolean).map((k) => i(p)?.options?.find((K) => String(K.value) === k)?.value ?? (B === "number" ? Number(k) : k)) : B === "number" && P !== "" && (E = Number(P)), g(p.id, { ...p, value: E });
    }
    return (p, x) => {
      const B = rn("FdFilterBuilder", !0);
      return l(), m("section", {
        class: X(["fd-ui-filter-builder rounded-[var(--fd-radius-md)] border border-solid border-[var(--fd-border-default)] text-[var(--fd-text-primary)] font-sans", [
          e.compact ? "p-2.5" : "p-3.5",
          e.depth > 0 ? "fd-ui-filter-builder--nested bg-[var(--fd-bg-subtle)]" : "bg-[var(--fd-bg-surface)]"
        ]]),
        "aria-label": `筛选条件组 ${e.depth + 1}`
      }, [
        h("div", qi, [
          h("div", Xi, [
            z(yt, {
              "model-value": t.value.logic,
              options: o,
              disabled: e.disabled,
              "aria-label": "条件关系",
              class: "w-28",
              size: e.compact ? "sm" : "md",
              "onUpdate:modelValue": x[0] || (x[0] = (P) => v({ ...t.value, logic: P === "or" ? "or" : "and" }))
            }, null, 8, ["model-value", "disabled", "size"]),
            z(ga, { size: "sm" }, {
              default: $(() => [
                _(A(u.value) + " 条有效条件", 1)
              ]),
              _: 1
            })
          ]),
          h("div", Ji, [
            ae(p.$slots, "group-actions", {}, void 0, !0)
          ])
        ]),
        h("div", Qi, [
          (l(!0), m(te, null, ue(t.value.children, (P) => (l(), m(te, {
            key: P.id
          }, [
            P.kind === "group" ? (l(), L(B, {
              key: 0,
              "model-value": P,
              fields: e.fields,
              "max-depth": e.maxDepth,
              depth: e.depth + 1,
              disabled: e.disabled,
              compact: e.compact,
              "onUpdate:modelValue": (E) => g(P.id, E)
            }, {
              "group-actions": $(() => [
                z(Xe, {
                  variant: "ghost",
                  size: "sm",
                  disabled: e.disabled,
                  "aria-label": "删除条件组",
                  onClick: (E) => b(P.id)
                }, {
                  default: $(() => [...x[1] || (x[1] = [
                    _(" 删除组 ", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled", "onClick"])
              ]),
              _: 2
            }, 1032, ["model-value", "fields", "max-depth", "depth", "disabled", "compact", "onUpdate:modelValue"])) : (l(), m("div", _i, [
              z(yt, {
                "model-value": P.field,
                options: d.value,
                disabled: e.disabled,
                "aria-label": "筛选字段",
                size: e.compact ? "sm" : "md",
                "onUpdate:modelValue": (E) => F(P, E)
              }, null, 8, ["model-value", "options", "disabled", "size", "onUpdate:modelValue"]),
              z(yt, {
                "model-value": P.operator,
                options: c(P),
                disabled: e.disabled,
                "aria-label": "比较方式",
                size: e.compact ? "sm" : "md",
                "onUpdate:modelValue": (E) => M(P, E)
              }, null, 8, ["model-value", "options", "disabled", "size", "onUpdate:modelValue"]),
              h("div", ed, [
                s(Vr)(P.operator) ? (l(), m(te, { key: 0 }, [
                  i(P)?.type === "select" && P.operator !== "in" ? (l(), L(yt, {
                    key: 0,
                    "model-value": S(P),
                    options: i(P)?.options ?? [],
                    disabled: e.disabled,
                    "aria-label": "筛选值",
                    size: e.compact ? "sm" : "md",
                    "onUpdate:modelValue": (E) => f(P, E)
                  }, null, 8, ["model-value", "options", "disabled", "size", "onUpdate:modelValue"])) : (l(), L(Fr, {
                    key: 1,
                    "model-value": S(P),
                    type: P.operator === "in" ? "text" : i(P)?.type === "date" ? "date" : i(P)?.type === "number" ? "number" : "text",
                    placeholder: P.operator === "in" ? "多个值用逗号分隔" : "输入筛选值",
                    disabled: e.disabled,
                    size: e.compact ? "sm" : "md",
                    "aria-label": "筛选值",
                    "onUpdate:modelValue": (E) => f(P, E)
                  }, null, 8, ["model-value", "type", "placeholder", "disabled", "size", "onUpdate:modelValue"]))
                ], 64)) : (l(), m("span", td, "无需填写筛选值"))
              ]),
              z(Xe, {
                variant: "ghost",
                size: "sm",
                disabled: e.disabled,
                "aria-label": "删除条件",
                class: "fd-ui-filter-builder__remove",
                onClick: (E) => b(P.id)
              }, {
                default: $(() => [...x[2] || (x[2] = [
                  _(" 删除 ", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]))
          ], 64))), 128))
        ]),
        h("div", ad, [
          z(Xe, {
            variant: "default",
            size: "sm",
            disabled: e.disabled || e.fields.length === 0,
            onClick: V
          }, {
            default: $(() => [...x[3] || (x[3] = [
              _(" + 添加条件 ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          e.depth < e.maxDepth ? (l(), L(Xe, {
            key: 0,
            variant: "default",
            size: "sm",
            disabled: e.disabled,
            onClick: D
          }, {
            default: $(() => [...x[4] || (x[4] = [
              _(" + 添加条件组 ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ])
      ], 10, Zi);
    };
  }
}), Vc = /* @__PURE__ */ Oe(rd, [["__scopeId", "data-v-b17ae384"]]), nd = {
  class: "inline-flex items-center gap-1.5 text-[length:var(--fd-font-size-sm)]",
  "aria-live": "polite"
}, ld = { class: "flex flex-1 flex-wrap items-center gap-2" }, od = /* @__PURE__ */ fe({
  name: "FdBulkActionBar",
  __name: "FdBulkActionBar",
  props: {
    selectedCount: {},
    actions: { default: () => [] },
    unitLabel: { default: "项" },
    sticky: { type: Boolean, default: !0 },
    clearText: { default: "取消选择" },
    showWhenEmpty: { type: Boolean, default: !1 }
  },
  emits: ["action", "clear"],
  setup(e, { emit: a }) {
    const t = a;
    return (r, n) => (l(), L(nn, { name: "fd-bulk-action" }, {
      default: $(() => [
        e.selectedCount > 0 || e.showWhenEmpty ? (l(), m("div", {
          key: 0,
          role: "toolbar",
          "aria-label": "批量操作",
          class: X(s(ee)(
            "fd-ui-bulk-action-bar flex flex-wrap items-center gap-3 p-3 font-sans",
            "bg-[var(--fd-bg-elevated)] text-[var(--fd-text-primary)]",
            "border border-solid border-[var(--fd-border-default)] rounded-[var(--fd-radius-lg)] shadow-[var(--fd-shadow-dialog)]",
            e.sticky && "sticky bottom-4 z-[var(--fd-z-sticky)]"
          ))
        }, [
          z(s(gn), {
            size: 17,
            class: "text-[var(--fd-primary)]",
            "aria-hidden": "true"
          }),
          h("span", nd, [
            n[1] || (n[1] = _(" 已选择 ", -1)),
            z(ga, { variant: "primary" }, {
              default: $(() => [
                _(A(Math.max(0, e.selectedCount)), 1)
              ]),
              _: 1
            }),
            _(" " + A(e.unitLabel), 1)
          ]),
          h("div", ld, [
            (l(!0), m(te, null, ue(e.actions, (o) => (l(), L(Xe, {
              key: o.key,
              variant: o.variant ?? "default",
              disabled: o.disabled,
              loading: o.loading,
              onClick: (d) => t("action", o.key)
            }, {
              default: $(() => [
                o.icon ? (l(), L(Le(o.icon), {
                  key: 0,
                  size: 14,
                  "aria-hidden": "true"
                })) : I("", !0),
                _(" " + A(o.label), 1)
              ]),
              _: 2
            }, 1032, ["variant", "disabled", "loading", "onClick"]))), 128)),
            ae(r.$slots, "default", {}, void 0, !0)
          ]),
          z(Xe, {
            variant: "ghost",
            onClick: n[0] || (n[0] = (o) => t("clear"))
          }, {
            default: $(() => [
              z(s(Ae), {
                size: 14,
                "aria-hidden": "true"
              }),
              _(" " + A(e.clearText), 1)
            ]),
            _: 1
          })
        ], 2)) : I("", !0)
      ]),
      _: 3
    }));
  }
}), Ec = /* @__PURE__ */ Oe(od, [["__scopeId", "data-v-d20acbbb"]]), sd = ["data-variant"], id = {
  key: 1,
  class: "fd-ui-skeleton__card"
}, dd = { class: "fd-ui-skeleton__body" }, ud = {
  key: 2,
  class: "fd-ui-skeleton__table"
}, cd = /* @__PURE__ */ fe({
  name: "FdSkeleton",
  __name: "FdSkeleton",
  props: {
    variant: { default: "text" },
    rows: { default: 3 },
    columns: { default: 4 },
    width: {},
    height: {},
    animated: { type: Boolean, default: !0 }
  },
  setup(e) {
    const a = y(() => n(e.rows, 3, 50)), t = y(() => n(e.columns, 4, 20)), r = y(() => ({
      width: e.width ?? (e.variant === "circle" ? e.height ?? "2.5rem" : void 0),
      height: e.height ?? (e.variant === "circle" ? e.width ?? "2.5rem" : void 0)
    }));
    function n(o, d, u) {
      return Number.isFinite(o) ? Math.max(1, Math.min(u, Math.floor(o))) : d;
    }
    return (o, d) => (l(), m("div", {
      role: "status",
      "aria-busy": "true",
      "aria-label": "正在加载",
      "data-variant": e.variant,
      style: ie(r.value),
      class: X(["fd-ui-skeleton", { "fd-ui-skeleton--animated": e.animated }])
    }, [
      e.variant === "text" ? (l(!0), m(te, { key: 0 }, ue(a.value, (u) => (l(), m("div", {
        key: u,
        class: "fd-ui-skeleton__shape fd-ui-skeleton__text",
        style: ie({ width: u === a.value && a.value > 1 ? "65%" : "100%" })
      }, null, 4))), 128)) : e.variant === "card" ? (l(), m("div", id, [
        d[0] || (d[0] = h("div", { class: "fd-ui-skeleton__shape fd-ui-skeleton__cover" }, null, -1)),
        h("div", dd, [
          (l(!0), m(te, null, ue(a.value, (u) => (l(), m("div", {
            key: u,
            class: "fd-ui-skeleton__shape fd-ui-skeleton__text",
            style: ie({ width: u === 1 ? "60%" : "100%" })
          }, null, 4))), 128))
        ])
      ])) : e.variant === "table" ? (l(), m("div", ud, [
        (l(!0), m(te, null, ue(a.value, (u) => (l(), m("div", {
          key: u,
          class: "fd-ui-skeleton__row",
          style: ie({ gridTemplateColumns: `repeat(${t.value}, minmax(0, 1fr))` })
        }, [
          (l(!0), m(te, null, ue(t.value, (i) => (l(), m("div", {
            key: i,
            class: "fd-ui-skeleton__shape fd-ui-skeleton__cell"
          }))), 128))
        ], 4))), 128))
      ])) : (l(), m("div", {
        key: 3,
        class: X(["fd-ui-skeleton__shape", e.variant === "circle" ? "fd-ui-skeleton__circle" : "fd-ui-skeleton__rect"]),
        style: ie({ minHeight: e.height ? "0" : void 0 })
      }, null, 6))
    ], 14, sd));
  }
}), Bc = /* @__PURE__ */ Oe(cd, [["__scopeId", "data-v-dd0dde86"]]), fd = { class: "max-w-md" }, md = {
  key: 0,
  class: "mt-1.5 text-[length:var(--fd-font-size-sm)] leading-relaxed text-[var(--fd-text-muted)]"
}, vd = {
  key: 0,
  class: "mt-1 flex flex-wrap justify-center gap-2"
}, Rc = /* @__PURE__ */ fe({
  name: "FdEmptyState",
  __name: "FdEmptyState",
  props: {
    title: { default: "暂无数据" },
    description: {},
    icon: { default: () => hn },
    size: { default: "md" },
    actionLabel: {},
    actionVariant: { default: "default" }
  },
  emits: ["action"],
  setup(e, { emit: a }) {
    const t = a;
    return (r, n) => (l(), m("div", {
      class: X(s(ee)(
        "fd-ui-empty-state flex flex-col items-center justify-center text-center font-sans",
        e.size === "sm" ? "gap-2 px-4 py-6" : e.size === "lg" ? "gap-4 px-8 py-16" : "gap-3 px-6 py-10"
      ))
    }, [
      h("div", {
        class: X(s(ee)(
          "inline-flex items-center justify-center rounded-full bg-[var(--fd-bg-subtle)] text-[var(--fd-text-muted)]",
          e.size === "sm" ? "w-10 h-10" : e.size === "lg" ? "w-20 h-20" : "w-14 h-14"
        ))
      }, [
        ae(r.$slots, "icon", {}, () => [
          (l(), L(Le(e.icon), {
            size: e.size === "sm" ? 20 : e.size === "lg" ? 36 : 26,
            "aria-hidden": "true"
          }, null, 8, ["size"]))
        ])
      ], 2),
      h("div", fd, [
        h("div", {
          class: X(s(ee)(
            "font-medium text-[var(--fd-text-primary)]",
            e.size === "lg" ? "text-[length:var(--fd-font-size-lg)]" : "text-[length:var(--fd-font-size-sm)]"
          ))
        }, [
          ae(r.$slots, "title", {}, () => [
            _(A(e.title), 1)
          ])
        ], 2),
        e.description || r.$slots.description ? (l(), m("div", md, [
          ae(r.$slots, "description", {}, () => [
            _(A(e.description), 1)
          ])
        ])) : I("", !0)
      ]),
      e.actionLabel || r.$slots.actions || r.$slots.default ? (l(), m("div", vd, [
        ae(r.$slots, "actions", {}, () => [
          ae(r.$slots, "default", {}, () => [
            z(Xe, {
              variant: e.actionVariant,
              onClick: n[0] || (n[0] = (o) => t("action"))
            }, {
              default: $(() => [
                _(A(e.actionLabel), 1)
              ]),
              _: 1
            }, 8, ["variant"])
          ])
        ])
      ])) : I("", !0)
    ], 2));
  }
}), bd = ["aria-label"], gd = { class: "lightbox-toolbar" }, hd = { class: "lightbox-caption" }, pd = { key: 0 }, yd = { key: 1 }, xd = { "aria-label": "缩放比例" }, kd = ["src", "alt"], wd = {
  key: 1,
  role: "status"
}, $d = {
  key: 0,
  class: "lightbox-navigation",
  "aria-label": "切换图片"
}, Cd = ["disabled"], Sd = { class: "lightbox-thumbnails" }, zd = ["aria-label", "aria-pressed", "onClick"], Td = ["src", "alt"], Md = ["disabled"], Dd = /* @__PURE__ */ fe({
  name: "FdImageLightbox",
  __name: "FdImageLightbox",
  props: /* @__PURE__ */ he({
    images: { default: () => [] },
    src: {},
    minScale: { default: 0.25 },
    maxScale: { default: 6 },
    loop: { type: Boolean, default: !0 }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {},
    index: { default: 0 },
    indexModifiers: {}
  }),
  emits: ["update:open", "update:index"],
  setup(e) {
    const a = Pe(e, "open"), t = Pe(e, "index"), r = e, n = ce(), o = ce(1), d = ce(0), u = ce(0), i = ce(0), c = ce(0), v = ce(0), g = ce(!1), b = y(() => r.images.length ? r.images : r.src ? [{ src: r.src }] : []), V = y(() => Math.min(Math.max(0, Math.trunc(t.value) || 0), Math.max(0, b.value.length - 1))), D = y(() => b.value[V.value]), F = y(() => {
      const w = Number.isFinite(r.minScale) && r.minScale > 0 ? r.minScale : 0.25, j = Number.isFinite(r.maxScale) && r.maxScale >= w ? r.maxScale : Math.max(w, 6);
      return { min: w, max: j };
    });
    function M(w) {
      const j = Qe("popover"), Q = ha(() => a.value, n);
      return { zIndex: y(() => Math.max(Q.modalZIndex.value, j.zIndex.value + 8)) };
    }
    const { zIndex: S } = M();
    let f, p = null;
    function x() {
      o.value = Math.min(F.value.max, Math.max(F.value.min, 1)), d.value = 0, u.value = 0, i.value = 0, f = void 0;
    }
    function B(w) {
      o.value = Math.min(F.value.max, Math.max(F.value.min, o.value * w));
    }
    function P(w) {
      const j = b.value.length;
      if (!j) return;
      const Q = V.value + w;
      t.value = r.loop ? (Q + j) % j : Math.max(0, Math.min(j - 1, Q));
    }
    function E(w) {
      const j = w.target;
      c.value = j.naturalWidth, v.value = j.naturalHeight;
    }
    function T(w) {
      if (w.button !== 0 || f) return;
      const j = w.currentTarget;
      f = { id: w.pointerId, x: w.clientX, y: w.clientY, startX: u.value, startY: i.value };
      try {
        j.setPointerCapture?.(w.pointerId);
      } catch {
      }
    }
    function k(w) {
      !f || f.id !== w.pointerId || (u.value = f.startX + w.clientX - f.x, i.value = f.startY + w.clientY - f.y);
    }
    function C(w) {
      if (!f || f.id !== w.pointerId) return;
      f = void 0;
      const j = w.currentTarget;
      j.hasPointerCapture?.(w.pointerId) && j.releasePointerCapture(w.pointerId);
    }
    function K(w) {
      if (!(!a.value || Pr() > S.value)) {
        if (w.key === "Tab") {
          const j = n.value?.querySelectorAll("button:not(:disabled)");
          if (!j?.length) return;
          const Q = j[0], de = j[j.length - 1];
          w.shiftKey && (document.activeElement === Q || document.activeElement === n.value) ? (w.preventDefault(), de.focus()) : !w.shiftKey && (document.activeElement === de || document.activeElement === n.value) && (w.preventDefault(), Q.focus());
          return;
        }
        ["Escape", "ArrowLeft", "ArrowRight", "+", "=", "-", "0"].includes(w.key) && (w.preventDefault(), w.stopImmediatePropagation(), w.key === "Escape" && (a.value = !1), w.key === "ArrowLeft" && P(-1), w.key === "ArrowRight" && P(1), (w.key === "+" || w.key === "=") && B(1.25), w.key === "-" && B(0.8), w.key === "0" && x());
      }
    }
    return Ee([D, a, F], () => {
      x(), c.value = 0, v.value = 0, g.value = !1;
    }, { immediate: !0 }), Ee(a, async (w) => {
      window.removeEventListener("keydown", K, !0), w ? (p = document.activeElement, window.addEventListener("keydown", K, !0), await vt(), a.value && n.value?.focus()) : p?.focus();
    }, { immediate: !0 }), jt(() => {
      window.removeEventListener("keydown", K, !0), a.value && p?.focus();
    }), (w, j) => (l(), L(Qa, { to: "body" }, [
      a.value ? (l(), m("section", {
        key: 0,
        ref_key: "dialog",
        ref: n,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": D.value?.title || "图片预览",
        tabindex: "-1",
        class: "fd-ui-image-lightbox",
        style: ie({ zIndex: s(S) })
      }, [
        h("header", gd, [
          h("div", hd, [
            h("strong", null, A(D.value?.title || D.value?.alt || "图片预览"), 1),
            h("span", null, A(V.value + (b.value.length ? 1 : 0)) + " / " + A(b.value.length), 1),
            c.value || D.value?.width ? (l(), m("span", pd, A(c.value || D.value?.width) + " × " + A(v.value || D.value?.height), 1)) : I("", !0),
            D.value?.sizeText ? (l(), m("span", yd, A(D.value.sizeText), 1)) : I("", !0)
          ]),
          h("button", {
            type: "button",
            "aria-label": "缩小",
            onClick: j[0] || (j[0] = (Q) => B(0.8))
          }, "−"),
          h("output", xd, A(Math.round(o.value * 100)) + "%", 1),
          h("button", {
            type: "button",
            "aria-label": "放大",
            onClick: j[1] || (j[1] = (Q) => B(1.25))
          }, "+"),
          h("button", {
            type: "button",
            "aria-label": "重置 1:1",
            onClick: x
          }, "1:1"),
          h("button", {
            type: "button",
            "aria-label": "向左旋转",
            onClick: j[2] || (j[2] = (Q) => d.value -= 90)
          }, "↶"),
          h("button", {
            type: "button",
            "aria-label": "向右旋转",
            onClick: j[3] || (j[3] = (Q) => d.value += 90)
          }, "↷"),
          h("button", {
            type: "button",
            "aria-label": "关闭预览",
            onClick: j[4] || (j[4] = (Q) => a.value = !1)
          }, "✕")
        ]),
        h("div", {
          class: "lightbox-stage",
          onWheel: j[6] || (j[6] = $e((Q) => B(Q.deltaY < 0 ? 1.1 : 1 / 1.1), ["prevent"])),
          onPointerdown: T,
          onPointermove: k,
          onPointerup: C,
          onPointercancel: C,
          onLostpointercapture: j[7] || (j[7] = (Q) => ln(f) ? f.value = void 0 : f = void 0)
        }, [
          D.value && !g.value ? (l(), m("img", {
            key: D.value.src,
            src: D.value.src,
            alt: D.value.alt || D.value.title || "预览图片",
            draggable: !1,
            class: "lightbox-image",
            style: ie({ transform: `translate(${u.value}px, ${i.value}px) rotate(${d.value}deg) scale(${o.value})` }),
            onLoad: E,
            onError: j[5] || (j[5] = (Q) => g.value = !0)
          }, null, 44, kd)) : (l(), m("p", wd, A(g.value ? "图片加载失败" : "没有可预览的图片"), 1))
        ], 32),
        b.value.length > 1 ? (l(), m("nav", $d, [
          h("button", {
            type: "button",
            "aria-label": "上一张",
            disabled: !e.loop && V.value === 0,
            onClick: j[8] || (j[8] = (Q) => P(-1))
          }, " ← ", 8, Cd),
          h("div", Sd, [
            (l(!0), m(te, null, ue(b.value, (Q, de) => (l(), m("button", {
              key: `${de}:${Q.src}`,
              type: "button",
              "aria-label": `查看第 ${de + 1} 张`,
              "aria-pressed": V.value === de,
              onClick: (ve) => t.value = de
            }, [
              h("img", {
                src: Q.src,
                alt: Q.alt || "",
                draggable: "false"
              }, null, 8, Td)
            ], 8, zd))), 128))
          ]),
          h("button", {
            type: "button",
            "aria-label": "下一张",
            disabled: !e.loop && V.value === b.value.length - 1,
            onClick: j[9] || (j[9] = (Q) => P(1))
          }, " → ", 8, Md)
        ])) : I("", !0)
      ], 12, bd)) : I("", !0)
    ]));
  }
}), Nc = /* @__PURE__ */ Oe(Dd, [["__scopeId", "data-v-ed1aa3b6"]]), Fd = {
  key: 0,
  class: "code-toolbar"
}, Pd = { role: "status" }, Ad = ["disabled"], Vd = ["disabled"], Ed = ["value", "aria-label"], Bd = {
  key: 1,
  class: "code-fallback"
}, Rd = /* @__PURE__ */ fe({
  name: "FdCodeViewer",
  __name: "FdCodeViewer",
  props: {
    modelValue: {},
    code: {},
    language: { default: "json" },
    editable: { type: Boolean, default: !1 },
    height: { default: "320px" },
    maxHeight: {},
    lineNumbers: { type: Boolean, default: !0 },
    foldable: { type: Boolean, default: !0 },
    title: {},
    showToolbar: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "copy", "format"],
  setup(e, { emit: a }) {
    const t = e, r = a, n = ce(), o = ce(!1), d = ce(t.modelValue ?? t.code ?? ""), u = ce(""), i = y(() => d.value);
    let c = !1, v = !1, g;
    async function b(C) {
      const [K, w, j, Q, de] = await Promise.all([
        import("codemirror"),
        import("@codemirror/state"),
        import("@codemirror/view"),
        import("@codemirror/language"),
        C ? import("@codemirror/lang-sql") : Promise.resolve(null)
      ]);
      return { core: K, state: w, view: j, language: Q, sql: de };
    }
    let V, D, F;
    async function M(C) {
      return C.sql || (C.sql = await import("@codemirror/lang-sql")), C.sql;
    }
    function S(C) {
      u.value = C, clearTimeout(g), g = setTimeout(() => {
        u.value = "";
      }, 2500);
    }
    function f(C) {
      d.value = C, t.editable && !v && r("update:modelValue", C);
    }
    function p(C) {
      const K = C.language.StreamLanguage.define({
        token(j) {
          return j.eatSpace() ? null : j.match(/"(?:[^"\\]|\\.)*"/) ? j.match(/^\s*:/, !1) ? "propertyName" : "string" : j.match(/-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/) ? "number" : j.match(/(?:true|false|null)\b/) ? "atom" : (j.next(), null);
        }
      }), w = C.language.foldService.of((j, Q, de) => {
        const ve = j.doc.toString();
        let we = !1, De = !1, ke = -1;
        const Z = [];
        for (let Ce = Q; Ce < ve.length; Ce += 1) {
          const R = ve[Ce];
          if (we) {
            De ? De = !1 : R === "\\" ? De = !0 : R === '"' && (we = !1);
            continue;
          }
          if (R === '"')
            we = !0;
          else if (R === "{" || R === "[") {
            if (ke === -1) {
              if (Ce >= de) return null;
              ke = Ce;
            }
            Z.push(R === "{" ? "}" : "]");
          } else if (R === "}" || R === "]") {
            if (Z.pop() !== R) return null;
            if (!Z.length) return Ce > de ? { from: ke + 1, to: Ce } : null;
          }
        }
        return null;
      });
      return [K, w];
    }
    function x(C) {
      return [
        C.state.EditorState.readOnly.of(!t.editable),
        C.view.EditorView.editable.of(t.editable),
        t.lineNumbers ? C.view.lineNumbers() : [],
        t.foldable ? C.language.foldGutter() : [],
        t.language === "json" ? p(C) : t.language === "sql" && C.sql ? C.sql.sql() : []
      ];
    }
    async function B() {
      try {
        const C = await b(t.language === "sql");
        if (c || !n.value) return;
        V = C, F = new C.state.Compartment(), D = new C.view.EditorView({
          parent: n.value,
          state: C.state.EditorState.create({
            doc: i.value,
            extensions: [
              C.core.minimalSetup,
              F.of(x(C)),
              C.view.EditorView.updateListener.of((K) => {
                K.docChanged && f(K.state.doc.toString());
              }),
              C.view.EditorView.theme({
                "&": {
                  height: "100%",
                  backgroundColor: "var(--fd-bg-surface)",
                  color: "var(--fd-text-primary)"
                },
                ".cm-scroller": {
                  overflow: "auto",
                  fontFamily: "var(--fd-font-mono, monospace)"
                },
                ".cm-gutters": {
                  backgroundColor: "var(--fd-bg-subtle)",
                  color: "var(--fd-text-muted)",
                  borderColor: "var(--fd-border-subtle)"
                },
                ".cm-activeLine": {
                  backgroundColor: "var(--fd-bg-subtle)"
                },
                ".cm-cursor": {
                  borderLeftColor: "var(--fd-text-primary)"
                },
                ".cm-selectionBackground": {
                  backgroundColor: "var(--fd-primary-soft) !important"
                },
                ".cm-foldPlaceholder": {
                  backgroundColor: "var(--fd-bg-subtle)",
                  color: "var(--fd-text-secondary)",
                  borderColor: "var(--fd-border-default)"
                }
              })
            ]
          })
        }), o.value = !0;
      } catch {
        D?.destroy(), D = void 0, o.value = !1;
      }
    }
    function P(C) {
      D ? D.dispatch({ changes: { from: 0, to: D.state.doc.length, insert: C } }) : f(C);
    }
    function E() {
      try {
        const C = JSON.stringify(JSON.parse(i.value), null, 2);
        P(C), r("format", C), S("已格式化");
      } catch {
        S("JSON 格式无效");
      }
    }
    async function T() {
      const C = i.value;
      let K = !1;
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(C), K = !0;
      } catch {
        const w = document.createElement("textarea");
        w.value = C, document.body.append(w);
        const j = document.activeElement;
        try {
          w.select(), K = document.execCommand?.("copy") ?? !1;
        } catch {
          K = !1;
        } finally {
          w.remove(), j?.focus();
        }
      }
      c || (K && r("copy", C), S(K ? "已复制" : "复制失败，请手动选择复制"));
    }
    function k(C) {
      !D || !V || (C ? V.language.foldAll(D) : V.language.unfoldAll(D));
    }
    return Ee(() => t.modelValue ?? t.code ?? "", (C) => {
      if (C !== i.value) {
        v = !0;
        try {
          P(C);
        } finally {
          v = !1;
        }
      }
    }), Ee(() => [t.language, t.editable, t.lineNumbers, t.foldable], async () => {
      if (D && V && F) {
        if (t.language === "sql" && !V.sql)
          try {
            await M(V);
          } catch {
          }
        if (c || !D || !V || !F) return;
        D.dispatch({ effects: F.reconfigure(x(V)) });
      }
    }), on(B), jt(() => {
      c = !0, clearTimeout(g), D?.destroy();
    }), (C, K) => (l(), m("section", {
      class: X(["fd-ui-code-viewer", { "fd-ui-code-viewer--fill": e.height === "100%" }])
    }, [
      e.showToolbar ? (l(), m("header", Fd, [
        h("strong", null, A(e.title || e.language.toUpperCase()), 1),
        h("span", Pd, A(u.value), 1),
        e.language === "json" ? (l(), m("button", {
          key: 0,
          type: "button",
          onClick: E
        }, "格式化 JSON")) : I("", !0),
        e.foldable ? (l(), m("button", {
          key: 1,
          type: "button",
          disabled: !o.value,
          onClick: K[0] || (K[0] = (w) => k(!0))
        }, " 全部折叠 ", 8, Ad)) : I("", !0),
        e.foldable ? (l(), m("button", {
          key: 2,
          type: "button",
          disabled: !o.value,
          onClick: K[1] || (K[1] = (w) => k(!1))
        }, " 全部展开 ", 8, Vd)) : I("", !0),
        h("button", {
          type: "button",
          onClick: T
        }, "复制")
      ])) : I("", !0),
      h("div", {
        class: "code-content",
        style: ie({ height: e.height, maxHeight: e.maxHeight })
      }, [
        it(h("div", {
          ref_key: "host",
          ref: n,
          class: "code-editor"
        }, null, 512), [
          [sn, o.value]
        ]),
        !o.value && e.editable ? (l(), m("textarea", {
          key: 0,
          value: i.value,
          "aria-label": e.title || "代码编辑器",
          class: "code-fallback",
          spellcheck: "false",
          onInput: K[2] || (K[2] = (w) => f(w.target.value))
        }, null, 40, Ed)) : o.value ? I("", !0) : (l(), m("pre", Bd, A(i.value), 1))
      ], 4)
    ], 2));
  }
}), Ic = /* @__PURE__ */ Oe(Rd, [["__scopeId", "data-v-09f51f75"]]);
function Nd(e, a, t) {
  const r = Math.max(Math.abs(a), Math.abs(t), 1), n = (e / r - a / r) / (t / r - a / r);
  return Math.min(100, Math.max(0, n * 100));
}
function Id(e, a = 80, t = 24) {
  const r = e.filter(Number.isFinite);
  if (!r.length) return { linePath: "", areaPath: "", min: 0, max: 0 };
  const n = Number.isFinite(a) && a > 0 ? a : 80, o = Number.isFinite(t) && t > 0 ? t : 24, d = r.reduce((D, F) => Math.min(D, F), 1 / 0), u = r.reduce((D, F) => Math.max(D, F), -1 / 0), i = (D) => Number(D.toFixed(3)).toString(), c = r.map((D, F) => {
    const M = r.length === 1 ? n / 2 : F * n / (r.length - 1), S = d === u ? o / 2 : o * (1 - Nd(D, d, u) / 100);
    return `${i(M)},${i(S)}`;
  }), v = c.map((D, F) => `${F ? "L" : "M"}${D}`).join(" "), g = c[0].split(",")[0], b = c[c.length - 1].split(",")[0], V = `${v} L${b},${i(o)} L${g},${i(o)} Z`;
  return { linePath: v, areaPath: V, min: d, max: u };
}
function Oc(e, a) {
  if (!Number.isFinite(e) || !Number.isFinite(a) || e === a)
    return { deltaPercent: 0, direction: "flat" };
  const t = e > a ? "up" : "down", r = Math.max(Math.abs(e), Math.abs(a), 1), n = e - a;
  return { deltaPercent: a === 0 ? e > 0 ? 100 : -100 : Number.isFinite(n) ? n / Math.abs(a) * 100 : (e / r - a / r) / (Math.abs(a) / r) * 100, direction: t };
}
const Od = ["role", "tabindex", "aria-busy", "aria-disabled"], Ld = { class: "metric-heading" }, Ud = { class: "metric-title" }, jd = {
  key: 0,
  class: "metric-icon"
}, Hd = { class: "metric-main" }, Wd = {
  key: 0,
  class: "metric-unit"
}, Yd = {
  key: 1,
  class: "metric-unit"
}, Gd = {
  key: 0,
  class: "metric-subtitle"
}, Kd = ["aria-label"], Zd = ["d"], qd = ["d"], Xd = {
  key: 0,
  class: "metric-footer"
}, Jd = ["data-trend"], Qd = {
  key: 1,
  class: "metric-subtitle"
}, _d = /* @__PURE__ */ fe({
  name: "FdMetricCard",
  __name: "FdMetricCard",
  props: {
    title: {},
    value: {},
    prefix: {},
    suffix: {},
    subtitle: {},
    delta: {},
    deltaLabel: {},
    trend: { default: "auto" },
    invertTrendColors: { type: Boolean },
    sparkline: {},
    tone: { default: "primary" },
    clickable: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 }
  },
  emits: ["click"],
  setup(e, { emit: a }) {
    const t = e, r = a, n = y(() => Id(t.sparkline ?? [], 120, 36)), o = y(() => {
      if (t.trend !== "auto") return t.trend;
      const g = typeof t.delta == "number" ? t.delta : Number.parseFloat(t.delta ?? "");
      return !Number.isFinite(g) || g === 0 ? "flat" : g > 0 ? "up" : "down";
    }), d = y(() => ({ up: yn, down: pn, flat: ca })[o.value]), u = y(() => o.value === "flat" ? "info" : o.value === "up" !== t.invertTrendColors ? "success" : "danger"), i = y(() => typeof t.delta != "number" ? t.delta : `${t.delta > 0 ? "+" : ""}${t.delta}%`);
    function c(g) {
      t.clickable && !t.loading && r("click", g);
    }
    function v(g) {
      if (!t.clickable || t.loading) return;
      g.preventDefault(), g.currentTarget.click();
    }
    return (g, b) => (l(), m("article", {
      class: X(["fd-ui-metric-card", { "is-clickable": e.clickable, "is-loading": e.loading }]),
      style: ie({ "--metric-tone": `var(--fd-${e.tone})` }),
      role: e.clickable ? "button" : void 0,
      tabindex: e.clickable && !e.loading ? 0 : void 0,
      "aria-busy": e.loading,
      "aria-disabled": e.clickable && e.loading ? !0 : void 0,
      onClick: c,
      onKeydown: [
        bt(v, ["enter"]),
        bt(v, ["space"])
      ]
    }, [
      h("header", Ld, [
        h("span", Ud, A(e.title), 1),
        g.$slots.icon ? (l(), m("span", jd, [
          ae(g.$slots, "icon", {}, void 0, !0)
        ])) : I("", !0),
        ae(g.$slots, "extra", {}, void 0, !0)
      ]),
      h("div", Hd, [
        h("div", null, [
          h("div", {
            class: X(["metric-value", { "metric-skeleton": e.loading }])
          }, [
            e.prefix ? (l(), m("span", Wd, A(e.prefix), 1)) : I("", !0),
            h("span", null, A(e.loading ? "—" : e.value), 1),
            e.suffix ? (l(), m("span", Yd, A(e.suffix), 1)) : I("", !0)
          ], 2),
          e.subtitle ? (l(), m("p", Gd, A(e.subtitle), 1)) : I("", !0)
        ]),
        n.value.linePath && !e.loading ? (l(), m("svg", {
          key: 0,
          viewBox: "0 0 120 36",
          class: "metric-sparkline",
          role: "img",
          "aria-label": `${e.title}趋势`
        }, [
          h("path", {
            d: n.value.areaPath,
            fill: "currentColor",
            opacity: "0.12"
          }, null, 8, Zd),
          h("path", {
            d: n.value.linePath,
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "vector-effect": "non-scaling-stroke"
          }, null, 8, qd)
        ], 8, Kd)) : I("", !0)
      ]),
      e.delta !== void 0 || g.$slots.footer ? (l(), m("footer", Xd, [
        e.delta !== void 0 && !e.loading ? (l(), m("span", {
          key: 0,
          class: "metric-delta",
          "data-trend": o.value,
          style: ie({ color: `var(--fd-${u.value}-text)`, background: `var(--fd-${u.value}-soft)` })
        }, [
          (l(), L(Le(d.value), {
            size: 13,
            "aria-hidden": "true"
          })),
          _(" " + A(i.value), 1)
        ], 12, Jd)) : I("", !0),
        e.deltaLabel ? (l(), m("span", Qd, A(e.deltaLabel), 1)) : I("", !0),
        ae(g.$slots, "footer", {}, void 0, !0)
      ])) : I("", !0)
    ], 46, Od));
  }
}), Lc = /* @__PURE__ */ Oe(_d, [["__scopeId", "data-v-404868db"]]), eu = ["data-size"], tu = {
  key: 0,
  class: "tag-meta"
}, au = {
  key: 0,
  role: "status"
}, ru = { key: 1 }, nu = ["disabled"], lu = /* @__PURE__ */ fe({
  name: "FdTagInput",
  __name: "FdTagInput",
  props: /* @__PURE__ */ he({
    placeholder: { default: "输入或粘贴标签" },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    dedupe: { type: Boolean, default: !0 },
    maxTags: {},
    splitRegex: { default: () => /[\r\n,，;；\s]+/ },
    showCount: { type: Boolean, default: !0 },
    copyable: { type: Boolean, default: !0 },
    clearable: { type: Boolean, default: !0 },
    size: { default: "md" }
  }, {
    modelValue: { default: () => [] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change", "batchPaste"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = e, n = a, o = ce(""), d = y(() => r.disabled || r.readonly);
    let u, i = !1;
    function c(M) {
      i || (o.value = M, clearTimeout(u), u = setTimeout(() => {
        o.value = "";
      }, 3e3));
    }
    function v(M) {
      d.value || (t.value = M, n("change", [...M]));
    }
    function g(M) {
      const S = [...t.value], f = new Set(S), p = { added: 0, duplicatesSkipped: 0, rejected: 0 };
      for (const x of M) {
        const B = x.trim();
        B && (r.dedupe && f.has(B) ? p.duplicatesSkipped += 1 : r.maxTags !== void 0 && S.length >= Math.max(0, r.maxTags) ? p.rejected += 1 : (S.push(B), f.add(B), p.added += 1));
      }
      return p.added && v(S), c(`共 ${S.length} 项 · 已去重 ${p.duplicatesSkipped} 个${p.rejected ? ` · 超限 ${p.rejected} 个` : ""}`), p;
    }
    function b(M) {
      if (d.value) return;
      const S = M.clipboardData?.getData("text/plain") || M.clipboardData?.getData("text") || "", f = g(S.split(r.splitRegex).filter((p) => typeof p == "string"));
      n("batchPaste", f);
    }
    function V(M) {
      if (d.value) return;
      const S = M.target;
      if (!S.value.trim()) return;
      const f = g([S.value]);
      (f.added || f.duplicatesSkipped) && (S.value = "");
    }
    function D(M) {
      M.isComposing || !["Enter", ",", "，"].includes(M.key) || (M.preventDefault(), V(M));
    }
    async function F() {
      const M = t.value.join(`
`);
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(M), c("已复制全部标签");
      } catch {
        const S = document.createElement("textarea");
        S.value = M, document.body.append(S);
        let f = !1;
        const p = document.activeElement;
        try {
          S.select(), f = document.execCommand?.("copy") ?? !1;
        } catch {
          f = !1;
        } finally {
          S.remove(), p?.focus();
        }
        c(f ? "已复制全部标签" : "复制失败，请选择标签后复制");
      }
    }
    return jt(() => {
      i = !0, clearTimeout(u);
    }), (M, S) => (l(), m("div", {
      class: "fd-ui-tag-input",
      "data-size": e.size
    }, [
      z(s(kl), {
        "model-value": t.value,
        disabled: d.value,
        duplicate: !e.dedupe,
        delimiter: "",
        class: "tag-shell",
        "onUpdate:modelValue": v
      }, {
        default: $(() => [
          (l(!0), m(te, null, ue(t.value, (f, p) => (l(), L(s(wl), {
            key: `${p}:${f}`,
            value: f,
            class: "tag-item"
          }, {
            default: $(() => [
              z(s($l)),
              d.value ? I("", !0) : (l(), L(s(Cl), {
                key: 0,
                type: "button",
                "aria-label": `移除 ${f}`,
                class: "tag-delete"
              }, {
                default: $(() => [
                  z(s(Ae), {
                    size: 12,
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label"]))
            ]),
            _: 2
          }, 1032, ["value"]))), 128)),
          z(s(Sl), {
            placeholder: e.placeholder,
            readonly: e.readonly,
            class: "tag-draft",
            onPaste: $e(b, ["prevent"]),
            onKeydown: D,
            onBlur: V
          }, null, 8, ["placeholder", "readonly"]),
          e.clearable && t.value.length && !d.value ? (l(), L(s(zl), {
            key: 0,
            type: "button",
            "aria-label": "清空标签",
            class: "tag-delete"
          }, {
            default: $(() => [
              z(s(Ae), {
                size: 14,
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : I("", !0)
        ]),
        _: 1
      }, 8, ["model-value", "disabled", "duplicate"]),
      e.showCount || e.copyable || o.value ? (l(), m("div", tu, [
        o.value ? (l(), m("span", au, A(o.value), 1)) : e.showCount ? (l(), m("span", ru, "共 " + A(t.value.length) + " 项" + A(e.maxTags !== void 0 ? ` / ${e.maxTags}` : ""), 1)) : I("", !0),
        e.copyable ? (l(), m("button", {
          key: 2,
          type: "button",
          disabled: e.disabled || !t.value.length,
          class: "tag-copy",
          onClick: F
        }, [
          z(s(xn), {
            size: 12,
            "aria-hidden": "true"
          }),
          S[0] || (S[0] = _(" 复制全部 ", -1))
        ], 8, nu)) : I("", !0)
      ])) : I("", !0)
    ], 8, eu));
  }
}), Uc = /* @__PURE__ */ Oe(lu, [["__scopeId", "data-v-bcd894c4"]]), ou = [
  { label: "每分钟", expression: "* * * * *" },
  { label: "每5分钟", expression: "*/5 * * * *" },
  { label: "每小时整点", expression: "0 * * * *" },
  { label: "每天 00:00", expression: "0 0 * * *" },
  { label: "工作日 09:30", expression: "30 9 * * 1-5" },
  { label: "每周一 08:00", expression: "0 8 * * 1" },
  { label: "每月1日 00:00", expression: "0 0 1 * *" }
], su = {
  "@yearly": "0 0 1 1 *",
  "@annually": "0 0 1 1 *",
  "@monthly": "0 0 1 * *",
  "@weekly": "0 0 * * 0",
  "@daily": "0 0 * * *",
  "@midnight": "0 0 * * *",
  "@hourly": "0 * * * *"
}, Rt = {
  JAN: 1,
  FEB: 2,
  MAR: 3,
  APR: 4,
  MAY: 5,
  JUN: 6,
  JUL: 7,
  AUG: 8,
  SEP: 9,
  OCT: 10,
  NOV: 11,
  DEC: 12
}, Nt = {
  SUN: 0,
  MON: 1,
  TUE: 2,
  WED: 3,
  THU: 4,
  FRI: 5,
  SAT: 6
}, Nr = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
function ta(e, a, t, r) {
  const n = e.trim().toUpperCase();
  if (r === "month" && Rt[n] !== void 0)
    return Rt[n];
  if (r === "dayOfWeek" && Nt[n] !== void 0)
    return Nt[n];
  if (!/^\d+$/.test(n))
    throw new Error(`非法数值 "${e}"`);
  let o = Number(n);
  if (r === "dayOfWeek" && o === 7 && (o = 0), o < a || o > t)
    throw new Error(`数值 ${e} 超出范围 ${a}-${t}`);
  return o;
}
function iu(e, a, t, r) {
  const n = e.trim();
  if (!n)
    throw new Error("字段不能为空");
  const o = /* @__PURE__ */ new Set(), d = n.split(",");
  for (const i of d) {
    const c = i.trim();
    if (!c) throw new Error(`存在空分段 "${e}"`);
    const v = c.split("/");
    if (v.length > 2) throw new Error(`步长语法错误 "${c}"`);
    const g = v[0];
    let b = 1;
    if (v.length === 2) {
      if (!/^\d+$/.test(v[1])) throw new Error(`非法步长 "${v[1]}"`);
      if (b = Number(v[1]), b <= 0) throw new Error("步长必须大于 0");
    }
    let V = a, D = t;
    if (g === "*")
      V = a, D = t;
    else if (g.includes("-")) {
      const F = g.split("-");
      if (F.length !== 2) throw new Error(`范围语法错误 "${g}"`);
      const M = ta(F[0], a, t, r), S = ta(F[1], a, t, r);
      if (r === "dayOfWeek" && F[1].trim() === "7" && M <= 6) {
        for (let f = M; f <= 6; f += b) o.add(f);
        (7 - M) % b === 0 && o.add(0);
        continue;
      }
      if (M > S) throw new Error(`范围起点 ${M} 不能大于终点 ${S}`);
      V = M, D = S;
    } else {
      const F = ta(g, a, t, r);
      if (v.length === 2)
        V = F, D = t;
      else {
        o.add(F);
        continue;
      }
    }
    for (let F = V; F <= D; F += b)
      o.add(F);
  }
  const u = Array.from(o).sort((i, c) => i - c);
  if (u.length === 0)
    throw new Error("未匹配任何有效值");
  return { values: u, isWildcard: n === "*" };
}
function Ge(e, a) {
  const t = e.trim(), r = {
    minute: "分钟",
    hour: "小时",
    dayOfMonth: "日",
    month: "月",
    dayOfWeek: "星期"
  };
  if (t === "*")
    return a === "dayOfWeek" ? "每天（不限星期）" : `每${r[a]}`;
  const n = /^\*\/(\d+)$/.exec(t);
  if (n)
    return `每隔 ${n[1]} ${r[a]}`;
  const o = (u) => {
    const i = u.toUpperCase();
    if (a === "dayOfWeek") {
      const c = Nt[i] !== void 0 ? Nt[i] : Number(i) === 7 ? 0 : Number(i);
      return Nr[c] ?? u;
    }
    return a === "month" ? `${Rt[i] !== void 0 ? Rt[i] : Number(i)}月` : a === "dayOfMonth" ? `${u}号` : a === "hour" ? `${u.padStart(2, "0")}点` : `${u.padStart(2, "0")}分`;
  }, d = /^([A-Za-z0-9]+)-([A-Za-z0-9]+)(?:\/(\d+))?$/.exec(t);
  if (d) {
    const u = `${o(d[1])}至${o(d[2])}`;
    return d[3] ? `${u}每隔 ${d[3]} ${r[a]}` : u;
  }
  return /^[A-Za-z0-9]+(,[A-Za-z0-9]+)*$/.test(t) ? `第 ${t.split(",").map(o).join("、")}` : `自定义规则（${t}）`;
}
function du(e, a) {
  const [t, r, n, o, d] = e, u = [];
  a.month.isWildcard || u.push(Ge(o, "month")), !a.dayOfMonth.isWildcard && !a.dayOfWeek.isWildcard ? u.push(`每月${Ge(n, "dayOfMonth")}或${Ge(d, "dayOfWeek")}`) : a.dayOfMonth.isWildcard ? a.dayOfWeek.isWildcard || u.push(`每${Ge(d, "dayOfWeek")}`) : u.push(`每月 ${Ge(n, "dayOfMonth")}`);
  let i = "";
  const c = /^\*\/(\d+)$/.exec(t), v = /^\*\/(\d+)$/.exec(r);
  return t === "*" && r === "*" ? i = "每分钟" : c && r === "*" ? i = `每隔 ${c[1]} 分钟` : v && /^\d+$/.test(t) ? i = `每隔 ${v[1]} 小时的第 ${t.padStart(2, "0")} 分` : /^\d+$/.test(t) && r === "*" ? i = `每小时第 ${t.padStart(2, "0")} 分` : /^\d+$/.test(t) && /^\d+$/.test(r) ? i = `${r.padStart(2, "0")}:${t.padStart(2, "0")}` : /^\d+$/.test(t) && !a.hour.isWildcard ? i = `${Ge(r, "hour")}的第 ${t.padStart(2, "0")} 分` : i = `${Ge(r, "hour")}的 ${Ge(t, "minute")}`, `${u.length > 0 ? `在 ${u.join("、")} ` : a.hour.isWildcard ? "" : "每天 "}${i} 执行`.replace(/\s+/g, " ").trim();
}
function uu(e) {
  const a = Math.max(1, Math.round(e / 6e4));
  if (a < 60) return `${a} 分钟后`;
  const t = Math.floor(a / 60), r = a % 60;
  if (t < 24) return r > 0 ? `${t} 小时 ${r} 分钟后` : `${t} 小时后`;
  const n = Math.floor(t / 24), o = t % 24;
  return o > 0 ? `${n} 天 ${o} 小时后` : `${n} 天后`;
}
function cu(e, a = {}) {
  const t = String(e ?? "").trim(), r = a.offsetMinutes ?? 480, n = Math.max(1, Math.min(a.count ?? 10, 50)), o = a.nowMs ?? Date.now(), d = [
    { key: "minute", label: "分钟", range: "0-59", min: 0, max: 59 },
    { key: "hour", label: "小时", range: "0-23", min: 0, max: 23 },
    { key: "dayOfMonth", label: "日", range: "1-31", min: 1, max: 31 },
    { key: "month", label: "月", range: "1-12", min: 1, max: 12 },
    { key: "dayOfWeek", label: "星期", range: "0-6 (0/7=周日)", min: 0, max: 6 }
  ];
  if (!t)
    return {
      valid: !1,
      error: "请输入 5 段 Crontab 表达式，例如 */5 * * * *",
      expression: t,
      normalized: "",
      summary: "",
      fields: d.map((w) => ({ key: w.key, label: w.label, raw: "", range: w.range, description: "-", valid: !1 })),
      nextRuns: []
    };
  const u = t.toLowerCase();
  if (u === "@reboot")
    return {
      valid: !0,
      expression: t,
      normalized: "@reboot",
      summary: "在系统每次启动时执行一次（无固定周期触发时间）",
      fields: d.map((w) => ({ key: w.key, label: w.label, raw: "@reboot", range: w.range, description: "启动时触发", valid: !0 })),
      nextRuns: []
    };
  const i = su[u] ?? t.replace(/\s+/g, " "), c = i.split(" ");
  if (c.length !== 5)
    return {
      valid: !1,
      error: `标准 Linux Crontab 需要 5 段（分 时 日 月 星期），当前检测到 ${c.length} 段`,
      expression: t,
      normalized: i,
      summary: "",
      fields: d.map((w, j) => ({
        key: w.key,
        label: w.label,
        raw: c[j] || "",
        range: w.range,
        description: c[j] ? "-" : "缺失",
        valid: !!c[j]
      })),
      nextRuns: []
    };
  const v = {}, g = [];
  let b;
  if (d.forEach((w, j) => {
    const Q = c[j];
    try {
      const de = iu(Q, w.min, w.max, w.key);
      v[w.key] = de, g.push({
        key: w.key,
        label: w.label,
        raw: Q,
        range: w.range,
        description: Ge(Q, w.key),
        valid: !0
      });
    } catch (de) {
      const ve = de instanceof Error ? de.message : "语法错误";
      b || (b = `${w.label}字段错误：${ve}`), g.push({
        key: w.key,
        label: w.label,
        raw: Q,
        range: w.range,
        description: ve,
        valid: !1,
        error: ve
      });
    }
  }), b)
    return {
      valid: !1,
      error: b,
      expression: t,
      normalized: i,
      summary: "",
      fields: g,
      nextRuns: []
    };
  const V = du(
    c,
    v
  ), D = new Set(v.month.values), F = new Set(v.dayOfMonth.values), M = new Set(v.dayOfWeek.values), S = v.hour.values, f = v.minute.values, p = v.dayOfMonth.isWildcard, x = v.dayOfWeek.isWildcard, B = r * 6e4, P = Math.floor((o + B) / 6e4) * 6e4 + 6e4, E = new Date(P), T = E.getUTCFullYear() + 5, k = [], C = (w, j, Q) => {
    const de = new Date(Date.UTC(w, j - 1, Q)).getUTCDay();
    return p && x ? !0 : p ? M.has(de) : x ? F.has(Q) : F.has(Q) || M.has(de);
  };
  let K = 0;
  for (; k.length < n && E.getUTCFullYear() <= T && K < 5e4; ) {
    K += 1;
    const w = E.getUTCFullYear(), j = E.getUTCMonth() + 1;
    if (!D.has(j)) {
      E.setUTCMonth(E.getUTCMonth() + 1, 1), E.setUTCHours(0, 0, 0, 0);
      continue;
    }
    const Q = E.getUTCDate();
    if (!C(w, j, Q)) {
      E.setUTCDate(Q + 1), E.setUTCHours(0, 0, 0, 0);
      continue;
    }
    const de = E.getUTCHours(), ve = S.find((R) => R >= de);
    if (ve === void 0) {
      E.setUTCDate(Q + 1), E.setUTCHours(0, 0, 0, 0);
      continue;
    }
    ve > de && E.setUTCHours(ve, f[0], 0, 0);
    const we = E.getUTCMinutes(), De = f.find((R) => R >= we);
    if (De === void 0) {
      E.setUTCHours(de + 1, 0, 0, 0);
      continue;
    }
    E.setUTCMinutes(De, 0, 0);
    const ke = E.getTime() - B, Z = (R) => String(R).padStart(2, "0"), Ce = E.getUTCDay();
    k.push({
      timestampMs: ke,
      formatted: `${E.getUTCFullYear()}-${Z(E.getUTCMonth() + 1)}-${Z(E.getUTCDate())} ${Z(E.getUTCHours())}:${Z(E.getUTCMinutes())}:00`,
      weekday: Nr[Ce],
      relative: uu(ke - o)
    }), E.setUTCMinutes(E.getUTCMinutes() + 1, 0, 0);
  }
  return {
    valid: !0,
    expression: t,
    normalized: i,
    summary: V,
    fields: g,
    nextRuns: k
  };
}
const fu = { class: "fd-ui-cron-input" }, mu = { class: "cron-input-row" }, vu = ["aria-disabled"], bu = {
  class: "cron-presets",
  "aria-label": "Cron 快捷选项"
}, gu = ["disabled"], hu = ["value"], pu = { value: "every" }, yu = {
  key: 0,
  class: "cron-number-row"
}, xu = ["value", "max"], ku = {
  key: 1,
  class: "cron-values"
}, wu = ["aria-pressed", "onClick"], $u = {
  key: 2,
  class: "cron-number-row"
}, Cu = ["value", "min", "max"], Su = ["value", "min", "max"], zu = {
  class: "cron-preview",
  "aria-live": "polite"
}, Tu = { key: 0 }, Mu = {
  key: 1,
  role: "alert"
}, Du = {
  key: 2,
  "aria-label": "接下来触发时间"
}, Fu = { key: 3 }, Pu = ["role"], Au = /* @__PURE__ */ fe({
  name: "FdCronInput",
  __name: "FdCronInput",
  props: /* @__PURE__ */ he({
    placeholder: { default: "分 时 日 月 星期" },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    previewCount: { default: 5 },
    offsetMinutes: { default: 480 },
    inline: { type: Boolean, default: !1 }
  }, {
    modelValue: { default: "0 * * * *" },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ he(["change"], ["update:modelValue"]),
  setup(e, { emit: a }) {
    const t = Pe(e, "modelValue"), r = e, n = a, o = ce(!1), d = ce("0"), u = [
      { value: "0", label: "分", min: 0, max: 59 },
      { value: "1", label: "时", min: 0, max: 23 },
      { value: "2", label: "日", min: 1, max: 31 },
      { value: "3", label: "月", min: 1, max: 12 },
      { value: "4", label: "星期", min: 0, max: 6 }
    ], i = y(() => cu(t.value, {
      count: r.previewCount,
      offsetMinutes: r.offsetMinutes
    })), c = y(() => r.disabled || r.readonly), v = y(() => u[Number(d.value)] ?? u[0]), g = y(() => {
      const T = i.value.normalized.split(/\s+/);
      return T.length === 5 ? T : ["0", "*", "*", "*", "*"];
    }), b = y(() => g.value[Number(d.value)]), V = y(() => b.value === "*" ? "every" : b.value.includes("/") ? "step" : b.value.includes("-") ? "range" : "values"), D = y(() => Array.from(
      { length: v.value.max - v.value.min + 1 },
      (T, k) => k + v.value.min
    )), F = y(() => new Set(b.value.split(",").map(Number))), M = y(() => Number(b.value.split("/")[1]) || 1), S = y(() => Number(b.value.split("-")[0]) || v.value.min), f = y(() => Number(b.value.split("-")[1]) || v.value.max);
    function p(T) {
      c.value || (t.value = String(T ?? ""), n("change", t.value));
    }
    function x(T) {
      const k = [...g.value];
      k[Number(d.value)] = T, p(k.join(" "));
    }
    function B(T) {
      const k = T.target.value;
      k === "every" && x("*"), k === "step" && x("*/1"), k === "values" && x(String(v.value.min)), k === "range" && x(`${v.value.min}-${v.value.max}`);
    }
    function P(T, k) {
      const C = Number(T.target.value), K = v.value, w = Math.max(k === "step" ? 1 : K.min, Math.min(K.max, Math.trunc(C)));
      Number.isFinite(w) && (k === "step" && x(`*/${w}`), k === "start" && x(`${w}-${Math.max(w, f.value)}`), k === "end" && x(`${Math.min(S.value, w)}-${w}`));
    }
    function E(T) {
      const k = new Set(F.value);
      k.has(T) ? k.delete(T) : k.add(T), x(k.size ? [...k].sort((C, K) => C - K).join(",") : "*");
    }
    return (T, k) => (l(), m("div", fu, [
      h("div", mu, [
        z(Fr, {
          "model-value": t.value,
          placeholder: e.placeholder,
          disabled: e.disabled,
          readonly: e.readonly,
          invalid: !i.value.valid,
          "aria-label": "Cron 表达式",
          "onUpdate:modelValue": p
        }, null, 8, ["model-value", "placeholder", "disabled", "readonly", "invalid"])
      ]),
      (l(), L(Le(e.inline ? "div" : ei), Ve(e.inline ? {} : { open: o.value, width: "min(520px, calc(100vw - 32px))", disabled: c.value, align: "start" }, {
        "onUpdate:open": k[4] || (k[4] = (C) => o.value = C)
      }), dn({
        default: $(() => [
          h("div", {
            class: "cron-builder",
            "aria-disabled": c.value
          }, [
            h("div", bu, [
              (l(!0), m(te, null, ue(s(ou), (C) => (l(), L(Xe, {
                key: C.expression,
                size: "xs",
                variant: t.value === C.expression ? "secondary" : "ghost",
                disabled: c.value,
                onClick: (K) => p(C.expression)
              }, {
                default: $(() => [
                  _(A(C.label), 1)
                ]),
                _: 2
              }, 1032, ["variant", "disabled", "onClick"]))), 128))
            ]),
            z(ni, {
              modelValue: d.value,
              "onUpdate:modelValue": k[0] || (k[0] = (C) => d.value = C),
              items: u,
              size: "sm"
            }, null, 8, ["modelValue"]),
            h("fieldset", {
              disabled: c.value,
              class: "cron-fieldset"
            }, [
              h("legend", null, A(v.value.label) + "规则", 1),
              h("select", {
                value: V.value,
                "aria-label": "字段规则",
                class: "cron-control",
                onChange: B
              }, [
                h("option", pu, "每" + A(v.value.label), 1),
                k[6] || (k[6] = h("option", { value: "step" }, "每隔 N", -1)),
                k[7] || (k[7] = h("option", { value: "values" }, "指定值", -1)),
                k[8] || (k[8] = h("option", { value: "range" }, "区间", -1))
              ], 40, hu),
              V.value === "step" ? (l(), m("label", yu, [
                k[9] || (k[9] = _(" 每隔 ", -1)),
                h("input", {
                  value: M.value,
                  type: "number",
                  min: "1",
                  max: v.value.max,
                  "aria-label": "间隔",
                  class: "cron-control",
                  onChange: k[1] || (k[1] = (C) => P(C, "step"))
                }, null, 40, xu),
                _(" " + A(v.value.label), 1)
              ])) : I("", !0),
              V.value === "values" ? (l(), m("div", ku, [
                (l(!0), m(te, null, ue(D.value, (C) => (l(), m("button", {
                  key: C,
                  type: "button",
                  "aria-pressed": F.value.has(C),
                  class: "cron-value",
                  onClick: (K) => E(C)
                }, A(Number(d.value) === 4 ? ["日", "一", "二", "三", "四", "五", "六"][C] : C), 9, wu))), 128))
              ])) : I("", !0),
              V.value === "range" ? (l(), m("div", $u, [
                h("input", {
                  value: S.value,
                  type: "number",
                  min: v.value.min,
                  max: v.value.max,
                  "aria-label": "区间起点",
                  class: "cron-control",
                  onChange: k[2] || (k[2] = (C) => P(C, "start"))
                }, null, 40, Cu),
                k[10] || (k[10] = _(" 至 ", -1)),
                h("input", {
                  value: f.value,
                  type: "number",
                  min: v.value.min,
                  max: v.value.max,
                  "aria-label": "区间终点",
                  class: "cron-control",
                  onChange: k[3] || (k[3] = (C) => P(C, "end"))
                }, null, 40, Su)
              ])) : I("", !0)
            ], 8, gu),
            h("div", zu, [
              z(ga, {
                tone: i.value.valid ? "success" : "danger",
                size: "sm"
              }, {
                default: $(() => [
                  _(A(i.value.valid ? "有效表达式" : "表达式无效"), 1)
                ]),
                _: 1
              }, 8, ["tone"]),
              i.value.valid ? (l(), m("p", Tu, A(i.value.summary), 1)) : (l(), m("p", Mu, A(i.value.error), 1)),
              i.value.nextRuns.length ? (l(), m("ol", Du, [
                (l(!0), m(te, null, ue(i.value.nextRuns.slice(0, 5), (C) => (l(), m("li", {
                  key: C.timestampMs
                }, [
                  h("time", null, A(C.formatted), 1),
                  h("span", null, A(C.weekday) + " · " + A(C.relative), 1)
                ]))), 128))
              ])) : i.value.valid ? (l(), m("p", Fu, "无固定触发时间或未来五年内没有匹配日期")) : I("", !0)
            ])
          ], 8, vu)
        ]),
        _: 2
      }, [
        e.inline ? void 0 : {
          name: "trigger",
          fn: $(() => [
            z(Xe, {
              disabled: c.value,
              class: "cron-trigger"
            }, {
              default: $(() => [...k[5] || (k[5] = [
                _(" 可视化编辑 ", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ]),
          key: "0"
        }
      ]), 1040)),
      e.inline ? I("", !0) : (l(), m("p", {
        key: 0,
        class: "cron-summary",
        role: i.value.valid ? "status" : "alert"
      }, A(i.value.valid ? i.value.summary : i.value.error), 9, Pu))
    ]));
  }
}), jc = /* @__PURE__ */ Oe(Au, [["__scopeId", "data-v-c313c056"]]), Fe = ce([]), ze = ce({
  id: 0,
  options: { message: "" }
}), wt = ce(!1);
let Vu = 0, Eu = 0, ut = null, aa = null;
function Ir() {
  if (typeof document > "u" || ut && aa?.isConnected)
    return;
  ut && (ut.unmount(), ut = null, aa = null);
  const e = document.createElement("div");
  e.setAttribute("data-fd-ui-overlay-host", "true"), document.body.appendChild(e), aa = e;
  const a = fe({
    name: "FdOverlayHost",
    setup() {
      return () => {
        const t = Pr();
        return [
          za(Oi, {
            toasts: Fe.value,
            zIndex: Math.max(2600, t + 40),
            onClickToast: (r) => {
              Fe.value.find((o) => o.id === r.id)?.onClick?.(r), It(r.id);
            },
            onDismiss: (r) => {
              It(r);
            },
            onPause: (r) => {
              Bu(r);
            },
            onResume: (r) => {
              Ru(r);
            }
          }),
          za(Di, {
            key: ze.value.id,
            open: wt.value,
            "onUpdate:open": (r) => {
              wt.value = r;
            },
            mode: ze.value.options.mode ?? "confirm",
            tone: ze.value.options.tone ?? "question",
            title: ze.value.options.title ?? "",
            message: ze.value.options.message,
            confirmText: ze.value.options.confirmText ?? "确定",
            cancelText: ze.value.options.cancelText ?? "取消",
            danger: ze.value.options.danger ?? !1,
            closeOnEscape: ze.value.options.closeOnEscape ?? !0,
            zIndex: Math.max(2400, t + 20),
            containerClass: ze.value.options.containerClass ?? "",
            contentClass: ze.value.options.contentClass ?? "",
            onConfirm: () => $t(!0),
            onCancel: () => $t(!1)
          })
        ];
      };
    }
  });
  ut = un(a), ut.mount(e);
}
function Ct(e) {
  e.timerId !== void 0 && (clearTimeout(e.timerId), e.timerId = void 0);
}
function ya(e, a) {
  Ct(e), !(a <= 0) && (e.startedAt = Date.now(), e.remaining = a, e.timerId = setTimeout(() => {
    It(e.id);
  }, a));
}
function Bu(e) {
  const a = Fe.value.find((r) => r.id === e);
  if (!a || (a.paused = !0, a.duration <= 0 || a.timerId === void 0)) return;
  Ct(a);
  const t = Date.now() - a.startedAt;
  a.remaining = Math.max(200, a.remaining - t);
}
function Ru(e) {
  const a = Fe.value.find((t) => t.id === e);
  a && (a.paused = !1, !(a.duration <= 0 || a.timerId !== void 0) && ya(a, a.remaining));
}
function Or(e) {
  return typeof e.duration == "number" && Number.isFinite(e.duration) ? Math.max(0, e.duration) : e.loading || e.type === "loading" ? 0 : e.undo ? 5e3 : 2e3;
}
function Nu(e) {
  const a = `fd-toast-${++Vu}`, t = Or(e), r = {
    id: a,
    type: e.type || "info",
    message: String(e.message ?? ""),
    customClass: e.customClass,
    description: e.description,
    action: e.action,
    undo: e.undo,
    loading: e.loading,
    duration: t,
    remaining: t,
    startedAt: Date.now(),
    paused: !1,
    onClick: e.onClick,
    onClose: e.onClose
  };
  return Ir(), Fe.value = [...Fe.value, r], typeof document < "u" && t > 0 && ya(r, t), {
    id: a,
    close: () => It(a)
  };
}
function Ga(e, a) {
  const t = Fe.value.find((o) => o.id === e);
  if (!t) return !1;
  const r = { ...t, ...a, id: e };
  r.message = String(r.message ?? ""), r.type = r.type ?? "info", "type" in a && !("loading" in a) && (r.loading = r.type === "loading");
  const n = "duration" in a || "loading" in a || "type" in a || "undo" in a;
  return n && (Ct(t), r.duration = Or({ ...r, duration: a.duration }), r.remaining = r.duration, r.timerId = void 0), Fe.value = Fe.value.map((o) => o.id === e ? r : o), n && !r.paused && typeof document < "u" && ya(r, r.duration), !0;
}
function Ka(e, a, t) {
  try {
    return typeof e == "function" ? e(a) : e;
  } catch {
    return t;
  }
}
async function Hc(e, a, t = {}) {
  const r = Nu({ ...t, message: a.loading, type: "loading", loading: !0, duration: 0 });
  let n;
  try {
    n = await (typeof e == "function" ? e() : e);
  } catch (d) {
    const u = Ka(a.error, d, "操作失败");
    throw Ga(r.id, { type: "error", loading: !1, message: u, duration: t.duration }), d;
  }
  const o = Ka(a.success, n, "操作成功");
  return Ga(r.id, { type: "success", loading: !1, message: o, duration: t.duration }), n;
}
function It(e) {
  const a = Fe.value.findIndex((r) => r.id === e);
  if (a === -1) return !1;
  const [t] = Fe.value.slice(a, a + 1);
  return Ct(t), Fe.value = Fe.value.filter((r) => r.id !== e), t.onClose?.(), !0;
}
function Wc() {
  if (Fe.value.length === 0) return !1;
  const e = Fe.value;
  Fe.value = [];
  for (const a of e) {
    Ct(a);
    try {
      a.onClose?.();
    } catch {
    }
  }
  return !0;
}
function Yc() {
  return Fe.value.length > 0;
}
function $t(e) {
  const a = ze.value.resolve;
  wt.value = !1, a && (ze.value = { ...ze.value, resolve: void 0 }, a(e));
}
function Gc(e) {
  return typeof document > "u" ? Promise.resolve(!1) : (Ir(), ze.value.resolve && $t(!1), new Promise((a) => {
    ze.value = {
      id: ++Eu,
      options: e,
      resolve: a
    }, wt.value = !0;
  }));
}
function Lr() {
  return !!(wt.value && ze.value.resolve);
}
function Kc() {
  return !Lr() || ze.value.options.closeOnEscape === !1 ? !1 : ($t(!1), !0);
}
function Zc() {
  return Lr() ? (ze.value.options.closeOnEscape === !1 || $t(!1), !0) : !1;
}
const Iu = {
  common: {
    confirm: "确认",
    cancel: "取消",
    reset: "重置",
    clear: "清空",
    close: "关闭",
    save: "保存",
    search: "搜索",
    selectAll: "全选",
    reload: "重新加载",
    copy: "复制",
    copied: "已复制",
    loading: "加载中...",
    empty: "暂无数据",
    noMatch: "暂无匹配项",
    placeholderSelect: "请选择",
    placeholderInput: "请输入"
  },
  select: {
    placeholder: "请选择",
    searchPlaceholder: "搜索选项...",
    treeSearchPlaceholder: "搜索节点...",
    selectAll: "全选",
    clear: "清空",
    empty: "暂无匹配项",
    selectedCount: "已选 {count} 项"
  },
  pagination: {
    navLabel: "分页导航",
    total: "共 {total} 条",
    pageSize: "{size}条/页",
    prev: "上一页",
    next: "下一页",
    goto: "前往",
    pageUnit: "页",
    jumpInputLabel: "跳转页码"
  },
  table: {
    empty: "暂无数据",
    loading: "加载中...",
    totalSummary: "合计",
    actions: "操作",
    resetWidth: "重置列宽"
  },
  dialog: {
    confirmTitle: "提示",
    confirmAction: "确定",
    cancelAction: "取消",
    close: "关闭"
  },
  datePicker: {
    placeholder: "选择日期",
    today: "今天",
    now: "此刻",
    clear: "清空",
    confirm: "确定"
  },
  errorBoundary: {
    title: "当前标签页渲染异常",
    description: "该页面发生运行时错误，其余标签页与主工作台不受影响。",
    reload: "重新加载",
    copyDiagnostics: "复制诊断信息",
    copiedDiagnostics: "已复制诊断信息",
    copyFailed: "复制失败，请手动复制",
    tabIdLabel: "标签页 ID",
    tabTitleLabel: "标签页标题",
    timeLabel: "发生时间",
    errorLabel: "错误信息"
  }
}, Ou = {
  common: {
    confirm: "Confirm",
    cancel: "Cancel",
    reset: "Reset",
    clear: "Clear",
    close: "Close",
    save: "Save",
    search: "Search",
    selectAll: "Select All",
    reload: "Reload",
    copy: "Copy",
    copied: "Copied",
    loading: "Loading...",
    empty: "No data",
    noMatch: "No matching results",
    placeholderSelect: "Please select",
    placeholderInput: "Please enter"
  },
  select: {
    placeholder: "Please select",
    searchPlaceholder: "Search options...",
    treeSearchPlaceholder: "Search nodes...",
    selectAll: "Select all",
    clear: "Clear",
    empty: "No matching options",
    selectedCount: "{count} selected"
  },
  pagination: {
    navLabel: "Pagination",
    total: "{total} total",
    pageSize: "{size} / page",
    prev: "Previous page",
    next: "Next page",
    goto: "Go to",
    pageUnit: "page",
    jumpInputLabel: "Jump to page"
  },
  table: {
    empty: "No data",
    loading: "Loading...",
    totalSummary: "Total",
    actions: "Actions",
    resetWidth: "Reset column widths"
  },
  dialog: {
    confirmTitle: "Notice",
    confirmAction: "Confirm",
    cancelAction: "Cancel",
    close: "Close"
  },
  datePicker: {
    placeholder: "Select date",
    today: "Today",
    now: "Now",
    clear: "Clear",
    confirm: "Confirm"
  },
  errorBoundary: {
    title: "Tab failed to render",
    description: "This tab encountered a runtime error. Other tabs and the workspace remain unaffected.",
    reload: "Reload",
    copyDiagnostics: "Copy diagnostics",
    copiedDiagnostics: "Diagnostics copied",
    copyFailed: "Copy failed, please copy manually",
    tabIdLabel: "Tab ID",
    tabTitleLabel: "Tab Title",
    timeLabel: "Occurred At",
    errorLabel: "Error"
  }
}, oa = {
  "zh-CN": Iu,
  "en-US": Ou
}, Ur = /* @__PURE__ */ Symbol("fd-flowdesk-locale");
function Za(e) {
  const a = String(e ?? "").trim().toLowerCase().replace(/_/g, "-");
  return a === "en" || a.startsWith("en-") ? "en-US" : "zh-CN";
}
function Lu(e, a) {
  return a ? e.replace(/\{([a-zA-Z0-9_.-]+)\}/g, (t, r) => {
    if (!Object.prototype.hasOwnProperty.call(a, r))
      return t;
    const n = a[r];
    return n == null ? t : String(n);
  }) : e;
}
function Pt(e, a) {
  if (!e || typeof e != "object" || !a)
    return;
  const t = a.split(".");
  let r = e;
  for (let n = 0; n < t.length; n += 1) {
    const o = t[n];
    if (!r || typeof r != "object" || !Object.prototype.hasOwnProperty.call(r, o))
      return;
    r = r[o];
  }
  return typeof r == "string" ? r : void 0;
}
function st(e, a) {
  return a ? { ...e, ...a } : e;
}
function Uu(e, a) {
  return a ? {
    common: st(e.common, a.common),
    select: st(e.select, a.select),
    pagination: st(e.pagination, a.pagination),
    table: st(e.table, a.table),
    dialog: st(e.dialog, a.dialog),
    datePicker: st(e.datePicker, a.datePicker),
    errorBoundary: st(e.errorBoundary, a.errorBoundary)
  } : e;
}
function ju(e, a, t, r) {
  const n = oa[e], o = oa["zh-CN"], d = Pt(r?.[e], a) ?? Pt(n, a) ?? (e !== "zh-CN" ? Pt(r?.["zh-CN"], a) : void 0) ?? (e !== "zh-CN" ? Pt(o, a) : void 0) ?? a;
  return Lu(d, t);
}
function jr(e = {}) {
  const a = ce(Za(e.locale)), t = e.overrides, r = y(() => {
    const d = a.value;
    return Uu(oa[d], t?.[d]);
  });
  function n(d) {
    a.value = Za(d);
  }
  function o(d, u) {
    return ju(a.value, d, u, t);
  }
  return {
    locale: Ht(a),
    messages: r,
    setLocale: n,
    t: o
  };
}
function qc(e = "zh-CN", a) {
  const t = jr({ locale: e, overrides: a });
  return Ja(Ur, t), t;
}
function Xc(e = "zh-CN") {
  const a = cn() ? ua(Ur, null) : null;
  return a || jr({ locale: e });
}
const Hu = [
  { value: "Asia/Shanghai", label: "北京时间 (Asia/Shanghai)", offsetHint: "UTC+8" },
  { value: "UTC", label: "协调世界时 (UTC)", offsetHint: "UTC+0" },
  { value: "America/Los_Angeles", label: "美西太平洋 (Los Angeles)", offsetHint: "UTC-8/-7" },
  { value: "America/New_York", label: "美东时间 (New York)", offsetHint: "UTC-5/-4" },
  { value: "Europe/London", label: "伦敦时间 (London)", offsetHint: "UTC+0/+1" },
  { value: "Asia/Tokyo", label: "东京时间 (Tokyo)", offsetHint: "UTC+9" }
], Hr = "flowdesk.i18n.timezone";
function xa(e) {
  if (!e || typeof e != "string")
    return !1;
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone: e }).format(0), !0;
  } catch {
    return !1;
  }
}
function Wu() {
  try {
    const e = typeof window < "u" ? window.localStorage.getItem(Hr) : null;
    if (e && xa(e))
      return e;
  } catch {
  }
  return "Asia/Shanghai";
}
const ka = ce(Wu());
function Jc() {
  return {
    timeZone: Ht(ka),
    options: Hu,
    setTimeZone: Yu
  };
}
function Yu(e) {
  if (!xa(e))
    return !1;
  ka.value = e;
  try {
    typeof window < "u" && window.localStorage.setItem(Hr, e);
  } catch {
  }
  return !0;
}
function Qc(e, a = {}) {
  if (e == null || e === "")
    return "";
  let t;
  if (e instanceof Date)
    t = e;
  else if (typeof e == "number") {
    const c = Math.abs(e) < 1e11 ? e * 1e3 : e;
    t = new Date(c);
  } else {
    const c = Number(e);
    if (Number.isFinite(c) && /^\d{10,13}$/.test(e.trim())) {
      const v = Math.abs(c) < 1e11 ? c * 1e3 : c;
      t = new Date(v);
    } else
      t = new Date(e);
  }
  if (Number.isNaN(t.getTime()))
    return String(e);
  const r = a.timeZone && xa(a.timeZone) ? a.timeZone : ka.value, n = a.locale || "zh-CN", o = new Intl.DateTimeFormat(n, {
    timeZone: r,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    ...a.includeSeconds !== !1 ? { second: "2-digit" } : {},
    hour12: !1
  }).formatToParts(t), d = (c) => o.find((v) => v.type === c)?.value || "00", u = `${d("year")}-${d("month")}-${d("day")}`, i = `${d("hour")}:${d("minute")}`;
  return a.includeSeconds !== !1 ? `${u} ${i}:${d("second")}` : `${u} ${i}`;
}
function Gu(e, a = {}) {
  if (e == null || e === "")
    return "";
  const t = typeof e == "number" ? e : Number(e);
  if (!Number.isFinite(t))
    return String(e);
  const r = Math.max(0, a.minimumFractionDigits ?? 0), n = Math.max(r, a.maximumFractionDigits ?? Math.max(2, r));
  return new Intl.NumberFormat(a.locale || "en-US", {
    maximumFractionDigits: n,
    minimumFractionDigits: r
  }).format(t);
}
function _c(e, a = "USD", t = {}) {
  if (e == null || e === "")
    return "";
  const r = typeof e == "number" ? e : Number(e);
  if (!Number.isFinite(r))
    return String(e);
  const n = String(a || "USD").trim().toUpperCase();
  try {
    return new Intl.NumberFormat(t.locale || "en-US", {
      style: "currency",
      currency: n,
      ...t.maximumFractionDigits !== void 0 ? { maximumFractionDigits: t.maximumFractionDigits } : {}
    }).format(r);
  } catch {
    return `${n} ${Gu(r, t)}`;
  }
}
const wa = [
  {
    value: "light",
    label: "清雅青瓷",
    description: "默认亮色 · 经典深栏 + 清新碧青",
    mode: "light",
    actionPrimary: "#0f766e",
    accentPrimary: "#0f766e",
    defaultPrimary: "#0f766e",
    swatches: ["#f2f5f5", "#ffffff", "#20222a", "#0f766e"]
  },
  {
    value: "slate-pro",
    label: "极简商务",
    description: "浅灰白侧栏 · 沉稳钢蓝",
    mode: "light",
    actionPrimary: "#3b5b8a",
    accentPrimary: "#3b5b8a",
    defaultPrimary: "#3b5b8a",
    swatches: ["#eef1f5", "#ffffff", "#f8fafc", "#3b5b8a"]
  },
  {
    value: "warm-ivory",
    label: "暖纸雅韵",
    description: "暖白纸感 · 琥珀陶土",
    mode: "light",
    actionPrimary: "#b45309",
    accentPrimary: "#b45309",
    defaultPrimary: "#b45309",
    swatches: ["#f2efe8", "#fffdfa", "#f1ede4", "#b45309"]
  },
  {
    value: "mint-breeze",
    label: "薄荷森系",
    description: "清新护眼浅绿 · 墨松侧栏",
    mode: "light",
    actionPrimary: "#047857",
    accentPrimary: "#047857",
    defaultPrimary: "#047857",
    swatches: ["#eef5f1", "#fcfffd", "#122922", "#047857"]
  },
  {
    value: "aurora-glass",
    label: "冰川天青",
    description: "清透浅蓝底色 · 冰川海蓝点缀",
    mode: "light",
    actionPrimary: "#0369a1",
    accentPrimary: "#0369a1",
    defaultPrimary: "#0369a1",
    swatches: ["#edf4fb", "#fafdff", "#f1f7fd", "#0369a1"],
    auraSwatches: ["#38bdf8", "#818cf8"]
  },
  {
    value: "crystal-mist",
    label: "雾紫曜石",
    description: "淡雅浅紫底色 · 曜石深栏",
    mode: "light",
    actionPrimary: "#4f46e5",
    accentPrimary: "#4f46e5",
    defaultPrimary: "#4f46e5",
    swatches: ["#f1f2f9", "#fcfcff", "#18192b", "#4f46e5"],
    auraSwatches: ["#818cf8", "#f472b6"]
  },
  {
    value: "robin-feather",
    label: "羽白星紫",
    description: "羽白珍珠底 · 柔雾星紫与香槟金",
    mode: "light",
    actionPrimary: "#7c3aed",
    accentPrimary: "#7c3aed",
    defaultPrimary: "#7c3aed",
    swatches: ["#faf8ff", "#ffffff", "#1e1b4b", "#7c3aed"],
    auraSwatches: ["#a78bfa", "#eab308"]
  },
  {
    value: "dark",
    label: "深邃暗夜",
    description: "默认暗黑 · 深海灰蓝 + 荧光青",
    mode: "dark",
    actionPrimary: "#0f766e",
    accentPrimary: "#14b8a6",
    defaultPrimary: "#14b8a6",
    swatches: ["#0c121c", "#141d2b", "#0c1322", "#14b8a6"]
  },
  {
    value: "midnight-indigo",
    label: "午夜靛蓝",
    description: "墨靛底色 · 柔和紫蓝点缀",
    mode: "dark",
    actionPrimary: "#5b5fe6",
    accentPrimary: "#818cf8",
    defaultPrimary: "#818cf8",
    swatches: ["#0c0e19", "#14182a", "#0c0f1c", "#818cf8"]
  },
  {
    value: "obsidian-gold",
    label: "黑曜琥珀",
    description: "高端炭黑 · 暖金琥珀质感",
    mode: "dark",
    actionPrimary: "#b45309",
    accentPrimary: "#f59e0b",
    defaultPrimary: "#f59e0b",
    swatches: ["#101012", "#1a1a1e", "#101013", "#f59e0b"]
  },
  {
    value: "nord-frost",
    label: "北欧极光",
    description: "深邃极夜蓝黑 · 冰川青点缀",
    mode: "dark",
    actionPrimary: "#2e7691",
    accentPrimary: "#88c0d0",
    defaultPrimary: "#88c0d0",
    swatches: ["#111722", "#17202e", "#0e141f", "#88c0d0"],
    auraSwatches: ["#38bdf8", "#818cf8"]
  },
  {
    value: "neon-glass",
    label: "霓虹暗夜",
    description: "赛博深海蓝黑 · 霓虹电青",
    mode: "dark",
    actionPrimary: "#0277bd",
    accentPrimary: "#38bdf8",
    defaultPrimary: "#38bdf8",
    swatches: ["#070a14", "#0f1629", "#0a0f1f", "#38bdf8"],
    auraSwatches: ["#06b6d4", "#a855f7"]
  },
  {
    value: "velvet-aurora",
    label: "星云极光",
    description: "深空星云紫黑 · 极光翠绿",
    mode: "dark",
    actionPrimary: "#047857",
    accentPrimary: "#34d399",
    defaultPrimary: "#34d399",
    swatches: ["#0b0917", "#141126", "#0f0c1d", "#34d399"],
    auraSwatches: ["#10b981", "#8b5cf6"]
  },
  {
    value: "robin-night",
    label: "夜幕星穹",
    description: "夜幕靛蓝底 · 柔紫星光与香槟金",
    mode: "dark",
    actionPrimary: "#7c3aed",
    accentPrimary: "#c084fc",
    defaultPrimary: "#c084fc",
    swatches: ["#0f0d24", "#161433", "#120f2b", "#c084fc"],
    auraSwatches: ["#a855f7", "#facc15"]
  }
], Ot = /* @__PURE__ */ new Map(), qt = ce(0), Ku = Ht(qt), Zu = y(() => (qt.value, Object.freeze([...wa, ...Ot.values()])));
function $a() {
  return Zu.value;
}
function Lt(e) {
  return $a().find((a) => a.value === e) || wa[0];
}
function qu(e) {
  return Lt(e).mode === "dark";
}
function ef(e) {
  const a = e.value;
  if (typeof a != "string" || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(a))
    throw new Error("DeckCore theme ID must contain only letters, digits, underscores and hyphens");
  if ($a().some((u) => u.value === a))
    throw new Error(`DeckCore theme already registered: ${a}`);
  if (e.mode !== "light" && e.mode !== "dark")
    throw new Error("DeckCore theme mode must be light or dark");
  const t = e.extends || e.mode, r = wa.find((u) => u.value === t);
  if (!r || r.mode !== e.mode)
    throw new Error("DeckCore theme must extend a built-in preset of the same mode");
  const n = e.actionPrimary || e.defaultPrimary || r.actionPrimary, o = {};
  for (const [u, i] of Object.entries(e.tokens || {}))
    /^--[a-zA-Z0-9_-]+$/.test(u) && typeof i == "string" && i.trim() && (o[u] = i.trim());
  const d = Object.freeze({
    ...e,
    extends: t,
    actionPrimary: n,
    accentPrimary: e.accentPrimary || e.defaultPrimary || n,
    defaultPrimary: e.defaultPrimary || n,
    swatches: Object.freeze([...e.swatches]),
    ...e.auraSwatches ? {
      auraSwatches: Object.freeze([...e.auraSwatches])
    } : {},
    tokens: Object.freeze(o)
  });
  return Ot.set(a, d), qt.value += 1, () => {
    Ot.get(a) === d && Xu(a);
  };
}
function Xu(e) {
  return Ot.delete(e) ? (qt.value += 1, !0) : !1;
}
const sa = 70, Wr = 100, Yr = 90, He = {
  preset: "slate-pro",
  backgroundFx: "none",
  clickFx: "none",
  borderBeam: !1,
  density: "compact",
  radiusScale: "rounded",
  shellStyle: "classic",
  darkTextBrightness: Yr
}, tf = [
  { value: "none", label: "静态纯净", hint: "无动态背景" },
  { value: "aurora", label: "流动极光", hint: "柔光色团缓慢呼吸漂移" },
  { value: "mesh-grid", label: "微光点阵", hint: "柔和天光与细腻微点阵，不干扰表格阅读" },
  { value: "starfield", label: "深空星尘", hint: "轻盈浮游星点与微光连线" }
], af = [
  { value: "none", label: "关闭", hint: "原生点击" },
  { value: "ripple", label: "光环水波", hint: "点击绽放双层主题色光环" },
  { value: "spark", label: "星芒粒子", hint: "点击迸发霓虹星点微粒" }
], rf = [
  {
    key: "office",
    label: "极简办公",
    description: "零动画干扰 · 高效读表",
    patch: {
      backgroundFx: "none",
      clickFx: "none",
      borderBeam: !1
    }
  },
  {
    key: "aurora-vibe",
    label: "极光氛围",
    description: "单一柔光背景 · 安静专注",
    patch: {
      backgroundFx: "aurora",
      clickFx: "none",
      borderBeam: !1
    }
  },
  {
    key: "cyber-neon",
    label: "微光点阵",
    description: "轻点阵纹理 · 保留当前主题明暗",
    patch: {
      backgroundFx: "mesh-grid",
      clickFx: "none",
      borderBeam: !1
    }
  }
], nf = [
  { value: "compact", label: "紧凑", hint: "28px 控件 · 32px 行高" },
  { value: "default", label: "标准", hint: "32px 控件 · 36px 行高" },
  { value: "comfortable", label: "宽松", hint: "38px 控件 · 44px 行高" }
], lf = [
  { value: "rounded", label: "圆润" },
  { value: "sharp", label: "利落" }
], of = [
  { label: "跟随主题", value: "" },
  { label: "青瓷绿", value: "#0f766e" },
  { label: "商务蓝", value: "#2563eb" },
  { label: "靛紫蓝", value: "#4f46e5" },
  { label: "紫罗兰", value: "#7c3aed" },
  { label: "翡翠绿", value: "#047857" },
  { label: "琥珀金", value: "#b45309" },
  { label: "玫瑰红", value: "#be123c" }
], Ca = "flowdesk.theme.v1", Ju = /* @__PURE__ */ new Set(["none", "aurora", "mesh-grid", "starfield"]), Qu = /* @__PURE__ */ new Set(["none", "ripple", "spark"]), _u = /* @__PURE__ */ new Set(["compact", "default", "comfortable"]), ec = /* @__PURE__ */ new Set(["rounded", "sharp"]), tc = [
  "--fd-primary",
  "--fd-primary-hover",
  "--fd-primary-active",
  "--fd-primary-soft",
  "--fd-primary-foreground",
  "--fd-focus-ring",
  "--fd-primary-weak",
  "--fd-tag-bg",
  "--fd-tag-text",
  "--accent-foreground",
  "--accent-foreground-hover",
  "--el-color-primary",
  "--el-color-primary-light-3",
  "--el-color-primary-light-5",
  "--el-color-primary-light-7",
  "--el-color-primary-light-8",
  "--el-color-primary-light-9",
  "--el-color-primary-dark-2",
  "--el-color-primary-rgb"
], ac = [
  "--fd-text-primary",
  "--fd-text-secondary",
  "--fd-text-muted",
  "--fd-text-placeholder",
  "--fd-table-text",
  "--fd-table-header-text",
  "--fd-tab-text",
  "--fd-sidebar-text",
  "--fd-sidebar-text-strong"
], mt = ce({ ...He });
let Xt = !1;
const ra = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap();
function sf(e) {
  return Jt.get(e) || null;
}
function Qt(e) {
  if (typeof e != "string") return;
  const a = e.trim();
  if (!a) return;
  const t = /^#([0-9a-f]{3})$/i.exec(a);
  if (t) {
    const [n, o, d] = t[1].split("");
    return `#${n}${n}${o}${o}${d}${d}`.toLowerCase();
  }
  const r = /^#([0-9a-f]{6})$/i.exec(a);
  if (r)
    return `#${r[1].toLowerCase()}`;
}
function rt(e) {
  const a = Qt(e);
  if (!a) return null;
  const t = Number.parseInt(a.slice(1), 16);
  return {
    r: t >> 16 & 255,
    g: t >> 8 & 255,
    b: t & 255
  };
}
function xt(e, a, t) {
  const r = (n) => Math.max(0, Math.min(255, Math.round(n)));
  return {
    r: r(e.r + (a.r - e.r) * t),
    g: r(e.g + (a.g - e.g) * t),
    b: r(e.b + (a.b - e.b) * t)
  };
}
function qe({ r: e, g: a, b: t }) {
  return `#${((1 << 24) + (e << 16) + (a << 8) + t).toString(16).slice(1)}`;
}
function et(e, a, t) {
  return qe(xt(e, a, t));
}
function Ie({ r: e, g: a, b: t }) {
  const r = (n) => {
    const o = n / 255;
    return o <= 0.03928 ? o / 12.92 : ((o + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * r(e) + 0.7152 * r(a) + 0.0722 * r(t);
}
function Ze(e, a) {
  const t = Math.max(e, a), r = Math.min(e, a);
  return (t + 0.05) / (r + 0.05);
}
function df(e, a) {
  const t = rt(e), r = rt(a);
  return !t || !r ? 1 : Ze(Ie(t), Ie(r));
}
function uf(e, a, t) {
  const r = rt(e), n = rt(a);
  return !r || !n ? a : qe(Zr(r, n, t));
}
const Ne = { r: 255, g: 255, b: 255 }, ct = { r: 0, g: 0, b: 0 }, qa = { r: 15, g: 23, b: 42 }, Xa = { r: 2, g: 6, b: 23 }, rc = { r: 20, g: 29, b: 43 }, nc = [
  Ne,
  { r: 248, g: 250, b: 252 },
  // slate subtle
  { r: 242, g: 245, b: 245 },
  // light canvas
  { r: 238, g: 241, b: 245 },
  // slate-pro canvas
  { r: 242, g: 239, b: 232 },
  // warm-ivory canvas
  { r: 238, g: 245, b: 241 },
  // mint-breeze canvas
  { r: 237, g: 244, b: 251 },
  // aurora-glass canvas
  { r: 232, g: 241, b: 250 },
  // aurora-glass subtle
  { r: 241, g: 242, b: 249 },
  // crystal-mist canvas
  { r: 236, g: 238, b: 247 },
  // crystal-mist subtle
  { r: 250, g: 248, b: 255 },
  // robin-feather canvas
  { r: 244, g: 240, b: 255 }
  // robin-feather subtle
], Kr = [
  { r: 7, g: 10, b: 20 },
  // neon-glass canvas
  { r: 12, g: 14, b: 25 },
  // midnight-indigo canvas
  { r: 11, g: 9, b: 23 },
  // velvet-aurora canvas
  { r: 12, g: 18, b: 28 },
  // dark canvas
  { r: 16, g: 16, b: 18 },
  // obsidian-gold canvas
  { r: 15, g: 22, b: 41 },
  // neon-glass surface
  rc,
  // dark surface
  { r: 20, g: 17, b: 38 },
  // velvet-aurora surface
  { r: 32, g: 46, b: 66 },
  // dark elevated
  { r: 36, g: 43, b: 69 },
  // midnight-indigo elevated
  { r: 43, g: 43, b: 49 },
  // obsidian-gold elevated
  { r: 26, g: 38, b: 66 },
  // neon-glass elevated
  { r: 30, g: 41, b: 59 },
  // dark subtle
  { r: 34, g: 29, b: 61 },
  // velvet-aurora elevated
  { r: 23, g: 32, b: 46 },
  // nord-frost surface
  { r: 36, g: 49, b: 70 },
  // nord-frost elevated
  { r: 15, g: 13, b: 36 },
  // robin-night canvas
  { r: 22, g: 20, b: 51 },
  // robin-night surface
  { r: 40, g: 36, b: 89 }
  // robin-night elevated
], Ke = 4.5;
function Zr(e, a, t) {
  return {
    r: Math.round(e.r * t + a.r * (1 - t)),
    g: Math.round(e.g * t + a.g * (1 - t)),
    b: Math.round(e.b * t + a.b * (1 - t))
  };
}
function ia(e, a, t, r = Ke, n = 0) {
  for (let o = Math.round(n * 100); o <= 100; o += 2) {
    const d = xt(e, t, o / 100);
    if (Ze(Ie(d), a) >= r)
      return d;
  }
  return t;
}
function lc(e, a = !1) {
  const t = Qt(e);
  if (!t) return null;
  const r = rt(t);
  if (!r) return null;
  const n = Ie(r), o = Ze(n, 1), d = Ze(n, 0);
  let u = "#ffffff", i = Ne, c = !0;
  o < Ke && o < d && (c = !1, Ze(n, Ie(qa)) >= Ke ? (u = "#0f172a", i = qa) : Ze(n, Ie(Xa)) >= Ke ? (u = "#020617", i = Xa) : (u = "#000000", i = ct));
  const v = Ie(i), g = c ? ct : Ne, b = ia(r, v, g, Ke, 0), V = qe(b), D = Ie(b), F = (K, w) => {
    const Q = xt(b, K ? Ne : ct, w);
    return Ze(Ie(Q), v) >= Ke ? qe(Q) : qe(ia(b, v, g, Ke, w));
  };
  let M, S;
  if (c)
    M = F(a, 0.16), S = F(!1, a ? 0.26 : 0.28);
  else {
    const K = D < 0.7;
    M = F(K, 0.14), S = F(K, 0.24);
  }
  const f = a ? 0.18 : 0.12, x = (a ? Kr : nc).map((K) => ({
    opaqueLum: Ie(K),
    softLum: Ie(Zr(b, K, f))
  })), B = (K) => {
    const w = Ie(K);
    return x.every(
      ({ opaqueLum: j, softLum: Q }) => Ze(w, j) >= Ke && Ze(w, Q) >= Ke
    );
  }, P = a ? Ne : ct;
  let E = P;
  for (let K = 0; K <= 100; K += 2) {
    const w = xt(b, P, K / 100);
    if (B(w)) {
      E = w;
      break;
    }
  }
  const T = qe(E), k = xt(E, P, 0.18), C = B(k) ? qe(k) : qe(P);
  return {
    "--fd-primary": V,
    "--fd-primary-hover": M,
    "--fd-primary-active": S,
    "--fd-primary-soft": `rgba(${b.r}, ${b.g}, ${b.b}, ${f})`,
    "--fd-primary-foreground": u,
    "--fd-focus-ring": `0 0 0 2px rgba(${b.r}, ${b.g}, ${b.b}, 0.25)`,
    "--fd-primary-weak": a ? `rgba(${b.r}, ${b.g}, ${b.b}, 0.16)` : et(b, Ne, 0.92),
    "--fd-tag-bg": a ? `rgba(${b.r}, ${b.g}, ${b.b}, 0.18)` : et(b, Ne, 0.9),
    "--fd-tag-text": T,
    "--accent-foreground": T,
    "--accent-foreground-hover": C,
    "--el-color-primary": V,
    "--el-color-primary-light-3": et(b, Ne, 0.3),
    "--el-color-primary-light-5": et(b, Ne, 0.5),
    "--el-color-primary-light-7": et(b, a ? ct : Ne, 0.7),
    "--el-color-primary-light-8": et(b, a ? ct : Ne, 0.8),
    "--el-color-primary-light-9": a ? `rgba(${b.r}, ${b.g}, ${b.b}, 0.16)` : et(b, Ne, 0.92),
    "--el-color-primary-dark-2": M,
    "--el-color-primary-rgb": `${b.r}, ${b.g}, ${b.b}`
  };
}
function qr(e) {
  const a = typeof e == "number" ? e : Number(e);
  return Number.isFinite(a) ? Math.max(sa, Math.min(Wr, Math.round(a))) : Yr;
}
function oc(e) {
  const t = (qr(e) - sa) / (Wr - sa), r = (g, b) => {
    const V = rt(g), D = rt(b);
    return et(V, D, t);
  }, n = r("#b6c2d2", "#ffffff"), o = r("#c6d1df", "#ffffff"), d = r("#99a8bd", "#edf2f8"), u = r("#aab7c9", "#ffffff"), i = Math.max(...Kr.map(Ie)), c = qe(ia(
    rt(r("#72839b", "#b8c7dc")),
    i,
    Ne
  )), v = r("#5d6e86", "#9ab0cb");
  return {
    "--fd-text-primary": n,
    "--fd-text-secondary": d,
    "--fd-text-muted": c,
    "--fd-text-placeholder": v,
    "--fd-table-text": n,
    "--fd-table-header-text": o,
    "--fd-tab-text": u,
    "--fd-sidebar-text": d,
    "--fd-sidebar-text-strong": o
  };
}
function Sa(e = {}) {
  const a = $a().some((g) => g.value === e.preset) ? e.preset : He.preset, t = Ju.has(e.backgroundFx) ? e.backgroundFx : He.backgroundFx, r = Qu.has(e.clickFx) ? e.clickFx : He.clickFx, n = typeof e.borderBeam == "boolean" ? e.borderBeam : He.borderBeam, o = _u.has(e.density) ? e.density : He.density, d = ec.has(e.radiusScale) ? e.radiusScale : He.radiusScale, u = e.shellStyle === "deckcore" || e.shellStyle === "classic" ? e.shellStyle : He.shellStyle, i = qr(e.darkTextBrightness), c = Qt(e.brandPrimary);
  let v;
  if (e.customTokens && typeof e.customTokens == "object") {
    const g = {};
    for (const [b, V] of Object.entries(e.customTokens))
      b.startsWith("--") && typeof V == "string" && V.trim() && (g[b] = V.trim());
    Object.keys(g).length > 0 && (v = g);
  }
  return {
    preset: a,
    backgroundFx: t,
    clickFx: r,
    borderBeam: n,
    density: o,
    radiusScale: d,
    shellStyle: u,
    darkTextBrightness: i,
    ...c ? { brandPrimary: c } : {},
    ...v ? { customTokens: v } : {}
  };
}
function sc(e) {
  return e || (typeof document < "u" ? document.documentElement : null);
}
function Ut(e = {}, a) {
  const t = sc(a), r = !a || typeof document < "u" && a === document.documentElement, n = Sa(e);
  if (r ? ("brandPrimary" in e && (Xt = e.brandPrimary === null || e.brandPrimary === ""), mt.value = n) : t && ("brandPrimary" in e && Gr.set(t, e.brandPrimary === null || e.brandPrimary === ""), Jt.set(t, n)), !t)
    return n;
  const o = qu(n.preset), d = Lt(n.preset);
  t.setAttribute("data-fd-theme", n.preset), t.setAttribute("data-fd-theme-base", d.extends || n.preset), t.setAttribute("data-fd-theme-mode", o ? "dark" : "light"), t.setAttribute("data-fd-bg-fx", n.backgroundFx), t.setAttribute("data-fd-click-fx", n.clickFx), typeof t.removeAttribute == "function" && (t.removeAttribute("data-fd-surface"), t.removeAttribute("data-fd-glass-intensity"), t.removeAttribute("data-fd-cursor-glow")), t.setAttribute("data-fd-border-beam", n.borderBeam ? "on" : "off"), t.setAttribute("data-fd-density", n.density), t.setAttribute("data-fd-radius", n.radiusScale), t.setAttribute("data-fd-shell", n.shellStyle), o ? t.setAttribute("data-fd-dark-text-brightness", String(n.darkTextBrightness)) : typeof t.removeAttribute == "function" && t.removeAttribute("data-fd-dark-text-brightness");
  const u = ra.get(t);
  if (u) {
    for (const b of u)
      t.style.removeProperty(b);
    u.clear();
  }
  const i = o ? oc(n.darkTextBrightness) : null;
  for (const b of ac)
    i && i[b] ? t.style.setProperty(b, i[b]) : t.style.removeProperty(b);
  const c = n.brandPrimary || (d.extends ? d.actionPrimary : void 0), v = c ? lc(c, o) : null;
  for (const b of tc)
    v && v[b] ? t.style.setProperty(b, v[b]) : t.style.removeProperty(b);
  const g = { ...d.tokens, ...n.customTokens };
  if (Object.keys(g).length) {
    let b = ra.get(t);
    b || (b = /* @__PURE__ */ new Set(), ra.set(t, b));
    for (const [V, D] of Object.entries(g))
      t.style.setProperty(V, D), b.add(V);
  }
  return n;
}
function cf() {
  return Ht(mt);
}
function Xr() {
  if (typeof window > "u") return null;
  try {
    const e = window.localStorage.getItem(Ca);
    if (!e) return null;
    const a = JSON.parse(e);
    return !a || typeof a != "object" || Array.isArray(a) ? null : a;
  } catch {
    return null;
  }
}
function ic(e) {
  if (!(typeof window > "u"))
    try {
      const a = Sa(e), r = e.brandPrimary === null || e.brandPrimary === "" ? { ...a, brandPrimary: null } : a;
      window.localStorage.setItem(Ca, JSON.stringify(r));
    } catch {
    }
}
function dc() {
  if (Xt = !1, !(typeof window > "u"))
    try {
      window.localStorage.removeItem(Ca);
    } catch {
    }
}
function uc(e, a = !0, t) {
  const r = !t || typeof document < "u" && t === document.documentElement, n = r ? mt.value : Jt.get(t) || He, o = r ? Xt : Gr.get(t) || !1, d = a && r ? Xr() : null, u = "brandPrimary" in e, i = u && (e.brandPrimary === null || e.brandPrimary === ""), c = u ? Qt(e.brandPrimary) : void 0, v = !!(d && "brandPrimary" in d && (d.brandPrimary === null || d.brandPrimary === "")), g = u ? i : o || v, b = {
    ...n,
    ...e
  };
  g ? b.brandPrimary = null : u && c ? b.brandPrimary = c : u && (n.brandPrimary ? b.brandPrimary = n.brandPrimary : delete b.brandPrimary);
  const V = Ut(b, t);
  return a && r && ic(g ? { ...V, brandPrimary: null } : V), V;
}
function ff(e, a = !0) {
  return uc({ preset: e, brandPrimary: null }, a);
}
function mf(e) {
  return dc(), Ut(cc(e));
}
function cc(e) {
  const a = Xr(), t = !!(a && "brandPrimary" in a);
  Xt = !!(t && (a?.brandPrimary === null || a?.brandPrimary === ""));
  const n = t ? a?.brandPrimary ?? null : e?.brandPrimary;
  return Sa({
    ...He,
    ...e || {},
    ...a || {},
    brandPrimary: n,
    customTokens: {
      ...e?.customTokens || {},
      ...a?.customTokens || {}
    }
  });
}
Ee(Ku, () => {
  if (Lt(mt.value.preset).value !== mt.value.preset && Ut(mt.value), !(typeof document > "u"))
    for (const e of Array.from(document.querySelectorAll("[data-fd-theme]"))) {
      const a = Jt.get(e);
      a && Lt(a.preset).value !== a.preset && Ut(a, e);
    }
}, { flush: "sync" });
export {
  of as BRAND_COLOR_PRESETS,
  su as CRON_NICKNAMES,
  ou as CRON_QUICK_PRESETS,
  Wr as DARK_TEXT_BRIGHTNESS_MAX,
  sa as DARK_TEXT_BRIGHTNESS_MIN,
  Yr as DEFAULT_DARK_TEXT_BRIGHTNESS,
  He as DEFAULT_FLOWDESK_THEME,
  oa as FLOWDESK_LOCALE_BUNDLES,
  Ur as FLOWDESK_LOCALE_KEY,
  Hu as FLOWDESK_TIMEZONE_OPTIONS,
  hc as FdBadge,
  Ec as FdBulkActionBar,
  Xe as FdButton,
  yc as FdCheckbox,
  Ic as FdCodeViewer,
  Di as FdConfirm,
  Mc as FdContextMenu,
  jc as FdCronInput,
  Fc as FdDataGrid,
  wc as FdDatePicker,
  Cc as FdDialog,
  Sc as FdDrawer,
  Tc as FdDropdown,
  Rc as FdEmptyState,
  Vc as FdFilterBuilder,
  gc as FdIcon,
  Nc as FdImageLightbox,
  Fr as FdInput,
  Lc as FdMetricCard,
  Dc as FdPagination,
  ei as FdPopover,
  $c as FdRadioGroup,
  yt as FdSelect,
  Bc as FdSkeleton,
  Dr as FdSpinner,
  Pc as FdSplitPane,
  Ac as FdStepper,
  pc as FdSwitch,
  ni as FdTabs,
  ga as FdTag,
  Uc as FdTagInput,
  Oi as FdToastViewport,
  zc as FdTooltip,
  xc as FdVirtualSelect,
  kc as FdVirtualTreeSelect,
  tf as THEME_BACKGROUND_FX_OPTIONS,
  af as THEME_CLICK_FX_OPTIONS,
  nf as THEME_DENSITY_OPTIONS,
  wa as THEME_PRESET_OPTIONS,
  lf as THEME_RADIUS_OPTIONS,
  rf as THEME_VIBE_PRESETS,
  Ut as applyFlowDeskTheme,
  uf as blendHexOver,
  zs as buildDefaultDateRangePresets,
  Id as buildSparklineSvgPath,
  dc as clearStoredFlowDeskTheme,
  Kc as closeVisibleFdConfirm,
  ee as cn,
  Oc as computeTrendDelta,
  Rr as countActiveFilterRules,
  ea as createFilterGroup,
  Yi as createFilterRule,
  jr as createFlowDeskLocaleContext,
  lc as deriveBrandPalette,
  oc as deriveDarkTextPalette,
  Wc as dismissAllFdToasts,
  It as dismissFdToast,
  Ou as enUS,
  Ki as evaluateFilterGroup,
  _c as formatCurrencyLocale,
  Qc as formatDateTimeInZone,
  Gu as formatNumberLocale,
  sf as getFlowDeskContainerThemeState,
  cf as getFlowDeskThemeState,
  df as getHexContrastRatio,
  Lt as getThemePresetOption,
  Zc as handleFdConfirmEscape,
  Lr as hasVisibleFdConfirm,
  Yc as hasVisibleFdToasts,
  rt as hexToRgb,
  Lu as interpolateLocaleMessage,
  qu as isDarkThemePreset,
  $a as listThemePresets,
  Xr as loadStoredFlowDeskTheme,
  Br as normalizeFilterGroup,
  Za as normalizeFlowDeskLocale,
  Qt as normalizeHexColor,
  Vr as operatorNeedsValue,
  At as operatorsForFieldType,
  cu as parseCrontab,
  uc as patchFlowDeskTheme,
  qc as provideFlowDeskLocale,
  ef as registerThemePreset,
  mf as resetFlowDeskTheme,
  Ss as resolveDateRangePreset,
  cc as resolveInitialFlowDeskTheme,
  ju as resolveLocaleMessage,
  qr as sanitizeDarkTextBrightness,
  Sa as sanitizeThemeConfig,
  ic as saveStoredFlowDeskTheme,
  ff as selectFlowDeskPreset,
  Yu as setFlowDeskTimeZone,
  Gc as showFdConfirm,
  Nu as showFdToast,
  Hc as showFdToastPromise,
  Ku as themePresetVersion,
  Zu as themePresets,
  Xu as unregisterThemePreset,
  Ga as updateFdToast,
  Xc as useFlowDeskLocale,
  Jc as useFlowDeskTimeZone,
  Iu as zhCN
};
