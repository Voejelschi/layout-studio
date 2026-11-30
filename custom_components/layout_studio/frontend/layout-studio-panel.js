/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Xe = globalThis, Hi = Xe.ShadowRoot && (Xe.ShadyCSS === void 0 || Xe.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Fi = Symbol(), Gi = /* @__PURE__ */ new WeakMap();
let Lt = class {
  constructor(i, n, r) {
    if (this._$cssResult$ = !0, r !== Fi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = i, this.t = n;
  }
  get styleSheet() {
    let i = this.o;
    const n = this.t;
    if (Hi && i === void 0) {
      const r = n !== void 0 && n.length === 1;
      r && (i = Gi.get(n)), i === void 0 && ((this.o = i = new CSSStyleSheet()).replaceSync(this.cssText), r && Gi.set(n, i));
    }
    return i;
  }
  toString() {
    return this.cssText;
  }
};
const hn = (l) => new Lt(typeof l == "string" ? l : l + "", void 0, Fi), It = (l, ...i) => {
  const n = l.length === 1 ? l[0] : i.reduce((r, o, s) => r + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + l[s + 1], l[0]);
  return new Lt(n, l, Fi);
}, pn = (l, i) => {
  if (Hi) l.adoptedStyleSheets = i.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of i) {
    const r = document.createElement("style"), o = Xe.litNonce;
    o !== void 0 && r.setAttribute("nonce", o), r.textContent = n.cssText, l.appendChild(r);
  }
}, Vi = Hi ? (l) => l : (l) => l instanceof CSSStyleSheet ? ((i) => {
  let n = "";
  for (const r of i.cssRules) n += r.cssText;
  return hn(n);
})(l) : l;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: dn, defineProperty: fn, getOwnPropertyDescriptor: mn, getOwnPropertyNames: gn, getOwnPropertySymbols: _n, getPrototypeOf: yn } = Object, ti = globalThis, Zi = ti.trustedTypes, bn = Zi ? Zi.emptyScript : "", wn = ti.reactiveElementPolyfillSupport, Pe = (l, i) => l, ei = { toAttribute(l, i) {
  switch (i) {
    case Boolean:
      l = l ? bn : null;
      break;
    case Object:
    case Array:
      l = l == null ? l : JSON.stringify(l);
  }
  return l;
}, fromAttribute(l, i) {
  let n = l;
  switch (i) {
    case Boolean:
      n = l !== null;
      break;
    case Number:
      n = l === null ? null : Number(l);
      break;
    case Object:
    case Array:
      try {
        n = JSON.parse(l);
      } catch {
        n = null;
      }
  }
  return n;
} }, Ui = (l, i) => !dn(l, i), Qi = { attribute: !0, type: String, converter: ei, reflect: !1, useDefault: !1, hasChanged: Ui };
Symbol.metadata ??= Symbol("metadata"), ti.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ge = class extends HTMLElement {
  static addInitializer(i) {
    this._$Ei(), (this.l ??= []).push(i);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(i, n = Qi) {
    if (n.state && (n.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(i) && ((n = Object.create(n)).wrapped = !0), this.elementProperties.set(i, n), !n.noAccessor) {
      const r = Symbol(), o = this.getPropertyDescriptor(i, r, n);
      o !== void 0 && fn(this.prototype, i, o);
    }
  }
  static getPropertyDescriptor(i, n, r) {
    const { get: o, set: s } = mn(this.prototype, i) ?? { get() {
      return this[n];
    }, set(a) {
      this[n] = a;
    } };
    return { get: o, set(a) {
      const p = o?.call(this);
      s?.call(this, a), this.requestUpdate(i, p, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(i) {
    return this.elementProperties.get(i) ?? Qi;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Pe("elementProperties"))) return;
    const i = yn(this);
    i.finalize(), i.l !== void 0 && (this.l = [...i.l]), this.elementProperties = new Map(i.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Pe("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Pe("properties"))) {
      const n = this.properties, r = [...gn(n), ..._n(n)];
      for (const o of r) this.createProperty(o, n[o]);
    }
    const i = this[Symbol.metadata];
    if (i !== null) {
      const n = litPropertyMetadata.get(i);
      if (n !== void 0) for (const [r, o] of n) this.elementProperties.set(r, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [n, r] of this.elementProperties) {
      const o = this._$Eu(n, r);
      o !== void 0 && this._$Eh.set(o, n);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(i) {
    const n = [];
    if (Array.isArray(i)) {
      const r = new Set(i.flat(1 / 0).reverse());
      for (const o of r) n.unshift(Vi(o));
    } else i !== void 0 && n.push(Vi(i));
    return n;
  }
  static _$Eu(i, n) {
    const r = n.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof i == "string" ? i.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((i) => this.enableUpdating = i), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((i) => i(this));
  }
  addController(i) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(i), this.renderRoot !== void 0 && this.isConnected && i.hostConnected?.();
  }
  removeController(i) {
    this._$EO?.delete(i);
  }
  _$E_() {
    const i = /* @__PURE__ */ new Map(), n = this.constructor.elementProperties;
    for (const r of n.keys()) this.hasOwnProperty(r) && (i.set(r, this[r]), delete this[r]);
    i.size > 0 && (this._$Ep = i);
  }
  createRenderRoot() {
    const i = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return pn(i, this.constructor.elementStyles), i;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((i) => i.hostConnected?.());
  }
  enableUpdating(i) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((i) => i.hostDisconnected?.());
  }
  attributeChangedCallback(i, n, r) {
    this._$AK(i, r);
  }
  _$ET(i, n) {
    const r = this.constructor.elementProperties.get(i), o = this.constructor._$Eu(i, r);
    if (o !== void 0 && r.reflect === !0) {
      const s = (r.converter?.toAttribute !== void 0 ? r.converter : ei).toAttribute(n, r.type);
      this._$Em = i, s == null ? this.removeAttribute(o) : this.setAttribute(o, s), this._$Em = null;
    }
  }
  _$AK(i, n) {
    const r = this.constructor, o = r._$Eh.get(i);
    if (o !== void 0 && this._$Em !== o) {
      const s = r.getPropertyOptions(o), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : ei;
      this._$Em = o;
      const p = a.fromAttribute(n, s.type);
      this[o] = p ?? this._$Ej?.get(o) ?? p, this._$Em = null;
    }
  }
  requestUpdate(i, n, r, o = !1, s) {
    if (i !== void 0) {
      const a = this.constructor;
      if (o === !1 && (s = this[i]), r ??= a.getPropertyOptions(i), !((r.hasChanged ?? Ui)(s, n) || r.useDefault && r.reflect && s === this._$Ej?.get(i) && !this.hasAttribute(a._$Eu(i, r)))) return;
      this.C(i, n, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(i, n, { useDefault: r, reflect: o, wrapped: s }, a) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(i) && (this._$Ej.set(i, a ?? n ?? this[i]), s !== !0 || a !== void 0) || (this._$AL.has(i) || (this.hasUpdated || r || (n = void 0), this._$AL.set(i, n)), o === !0 && this._$Em !== i && (this._$Eq ??= /* @__PURE__ */ new Set()).add(i));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (n) {
      Promise.reject(n);
    }
    const i = this.scheduleUpdate();
    return i != null && await i, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [o, s] of this._$Ep) this[o] = s;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [o, s] of r) {
        const { wrapped: a } = s, p = this[o];
        a !== !0 || this._$AL.has(o) || p === void 0 || this.C(o, void 0, s, p);
      }
    }
    let i = !1;
    const n = this._$AL;
    try {
      i = this.shouldUpdate(n), i ? (this.willUpdate(n), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(n)) : this._$EM();
    } catch (r) {
      throw i = !1, this._$EM(), r;
    }
    i && this._$AE(n);
  }
  willUpdate(i) {
  }
  _$AE(i) {
    this._$EO?.forEach((n) => n.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(i)), this.updated(i);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(i) {
    return !0;
  }
  update(i) {
    this._$Eq &&= this._$Eq.forEach((n) => this._$ET(n, this[n])), this._$EM();
  }
  updated(i) {
  }
  firstUpdated(i) {
  }
};
ge.elementStyles = [], ge.shadowRootOptions = { mode: "open" }, ge[Pe("elementProperties")] = /* @__PURE__ */ new Map(), ge[Pe("finalized")] = /* @__PURE__ */ new Map(), wn?.({ ReactiveElement: ge }), (ti.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qi = globalThis, Ji = (l) => l, ii = qi.trustedTypes, Xi = ii ? ii.createPolicy("lit-html", { createHTML: (l) => l }) : void 0, Nt = "$lit$", oe = `lit$${Math.random().toFixed(9).slice(2)}$`, jt = "?" + oe, vn = `<${jt}>`, he = document, Re = () => he.createComment(""), Le = (l) => l === null || typeof l != "object" && typeof l != "function", Bi = Array.isArray, An = (l) => Bi(l) || typeof l?.[Symbol.iterator] == "function", di = `[ 	
\f\r]`, Me = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, et = /-->/g, it = />/g, ce = RegExp(`>|${di}(?:([^\\s"'>=/]+)(${di}*=${di}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), tt = /'/g, nt = /"/g, Dt = /^(?:script|style|textarea|title)$/i, $n = (l) => (i, ...n) => ({ _$litType$: l, strings: i, values: n }), R = $n(1), be = Symbol.for("lit-noChange"), L = Symbol.for("lit-nothing"), rt = /* @__PURE__ */ new WeakMap(), ue = he.createTreeWalker(he, 129);
function Ht(l, i) {
  if (!Bi(l) || !l.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Xi !== void 0 ? Xi.createHTML(i) : i;
}
const xn = (l, i) => {
  const n = l.length - 1, r = [];
  let o, s = i === 2 ? "<svg>" : i === 3 ? "<math>" : "", a = Me;
  for (let p = 0; p < n; p++) {
    const _ = l[p];
    let h, f, w = -1, C = 0;
    for (; C < _.length && (a.lastIndex = C, f = a.exec(_), f !== null); ) C = a.lastIndex, a === Me ? f[1] === "!--" ? a = et : f[1] !== void 0 ? a = it : f[2] !== void 0 ? (Dt.test(f[2]) && (o = RegExp("</" + f[2], "g")), a = ce) : f[3] !== void 0 && (a = ce) : a === ce ? f[0] === ">" ? (a = o ?? Me, w = -1) : f[1] === void 0 ? w = -2 : (w = a.lastIndex - f[2].length, h = f[1], a = f[3] === void 0 ? ce : f[3] === '"' ? nt : tt) : a === nt || a === tt ? a = ce : a === et || a === it ? a = Me : (a = ce, o = void 0);
    const P = a === ce && l[p + 1].startsWith("/>") ? " " : "";
    s += a === Me ? _ + vn : w >= 0 ? (r.push(h), _.slice(0, w) + Nt + _.slice(w) + oe + P) : _ + oe + (w === -2 ? p : P);
  }
  return [Ht(l, s + (l[n] || "<?>") + (i === 2 ? "</svg>" : i === 3 ? "</math>" : "")), r];
};
class Ie {
  constructor({ strings: i, _$litType$: n }, r) {
    let o;
    this.parts = [];
    let s = 0, a = 0;
    const p = i.length - 1, _ = this.parts, [h, f] = xn(i, n);
    if (this.el = Ie.createElement(h, r), ue.currentNode = this.el.content, n === 2 || n === 3) {
      const w = this.el.content.firstChild;
      w.replaceWith(...w.childNodes);
    }
    for (; (o = ue.nextNode()) !== null && _.length < p; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const w of o.getAttributeNames()) if (w.endsWith(Nt)) {
          const C = f[a++], P = o.getAttribute(w).split(oe), K = /([.?@])?(.*)/.exec(C);
          _.push({ type: 1, index: s, name: K[2], strings: P, ctor: K[1] === "." ? En : K[1] === "?" ? Cn : K[1] === "@" ? kn : ni }), o.removeAttribute(w);
        } else w.startsWith(oe) && (_.push({ type: 6, index: s }), o.removeAttribute(w));
        if (Dt.test(o.tagName)) {
          const w = o.textContent.split(oe), C = w.length - 1;
          if (C > 0) {
            o.textContent = ii ? ii.emptyScript : "";
            for (let P = 0; P < C; P++) o.append(w[P], Re()), ue.nextNode(), _.push({ type: 2, index: ++s });
            o.append(w[C], Re());
          }
        }
      } else if (o.nodeType === 8) if (o.data === jt) _.push({ type: 2, index: s });
      else {
        let w = -1;
        for (; (w = o.data.indexOf(oe, w + 1)) !== -1; ) _.push({ type: 7, index: s }), w += oe.length - 1;
      }
      s++;
    }
  }
  static createElement(i, n) {
    const r = he.createElement("template");
    return r.innerHTML = i, r;
  }
}
function we(l, i, n = l, r) {
  if (i === be) return i;
  let o = r !== void 0 ? n._$Co?.[r] : n._$Cl;
  const s = Le(i) ? void 0 : i._$litDirective$;
  return o?.constructor !== s && (o?._$AO?.(!1), s === void 0 ? o = void 0 : (o = new s(l), o._$AT(l, n, r)), r !== void 0 ? (n._$Co ??= [])[r] = o : n._$Cl = o), o !== void 0 && (i = we(l, o._$AS(l, i.values), o, r)), i;
}
class Sn {
  constructor(i, n) {
    this._$AV = [], this._$AN = void 0, this._$AD = i, this._$AM = n;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(i) {
    const { el: { content: n }, parts: r } = this._$AD, o = (i?.creationScope ?? he).importNode(n, !0);
    ue.currentNode = o;
    let s = ue.nextNode(), a = 0, p = 0, _ = r[0];
    for (; _ !== void 0; ) {
      if (a === _.index) {
        let h;
        _.type === 2 ? h = new Ne(s, s.nextSibling, this, i) : _.type === 1 ? h = new _.ctor(s, _.name, _.strings, this, i) : _.type === 6 && (h = new Tn(s, this, i)), this._$AV.push(h), _ = r[++p];
      }
      a !== _?.index && (s = ue.nextNode(), a++);
    }
    return ue.currentNode = he, o;
  }
  p(i) {
    let n = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(i, r, n), n += r.strings.length - 2) : r._$AI(i[n])), n++;
  }
}
class Ne {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(i, n, r, o) {
    this.type = 2, this._$AH = L, this._$AN = void 0, this._$AA = i, this._$AB = n, this._$AM = r, this.options = o, this._$Cv = o?.isConnected ?? !0;
  }
  get parentNode() {
    let i = this._$AA.parentNode;
    const n = this._$AM;
    return n !== void 0 && i?.nodeType === 11 && (i = n.parentNode), i;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(i, n = this) {
    i = we(this, i, n), Le(i) ? i === L || i == null || i === "" ? (this._$AH !== L && this._$AR(), this._$AH = L) : i !== this._$AH && i !== be && this._(i) : i._$litType$ !== void 0 ? this.$(i) : i.nodeType !== void 0 ? this.T(i) : An(i) ? this.k(i) : this._(i);
  }
  O(i) {
    return this._$AA.parentNode.insertBefore(i, this._$AB);
  }
  T(i) {
    this._$AH !== i && (this._$AR(), this._$AH = this.O(i));
  }
  _(i) {
    this._$AH !== L && Le(this._$AH) ? this._$AA.nextSibling.data = i : this.T(he.createTextNode(i)), this._$AH = i;
  }
  $(i) {
    const { values: n, _$litType$: r } = i, o = typeof r == "number" ? this._$AC(i) : (r.el === void 0 && (r.el = Ie.createElement(Ht(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === o) this._$AH.p(n);
    else {
      const s = new Sn(o, this), a = s.u(this.options);
      s.p(n), this.T(a), this._$AH = s;
    }
  }
  _$AC(i) {
    let n = rt.get(i.strings);
    return n === void 0 && rt.set(i.strings, n = new Ie(i)), n;
  }
  k(i) {
    Bi(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let r, o = 0;
    for (const s of i) o === n.length ? n.push(r = new Ne(this.O(Re()), this.O(Re()), this, this.options)) : r = n[o], r._$AI(s), o++;
    o < n.length && (this._$AR(r && r._$AB.nextSibling, o), n.length = o);
  }
  _$AR(i = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); i !== this._$AB; ) {
      const r = Ji(i).nextSibling;
      Ji(i).remove(), i = r;
    }
  }
  setConnected(i) {
    this._$AM === void 0 && (this._$Cv = i, this._$AP?.(i));
  }
}
class ni {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(i, n, r, o, s) {
    this.type = 1, this._$AH = L, this._$AN = void 0, this.element = i, this.name = n, this._$AM = o, this.options = s, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = L;
  }
  _$AI(i, n = this, r, o) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) i = we(this, i, n, 0), a = !Le(i) || i !== this._$AH && i !== be, a && (this._$AH = i);
    else {
      const p = i;
      let _, h;
      for (i = s[0], _ = 0; _ < s.length - 1; _++) h = we(this, p[r + _], n, _), h === be && (h = this._$AH[_]), a ||= !Le(h) || h !== this._$AH[_], h === L ? i = L : i !== L && (i += (h ?? "") + s[_ + 1]), this._$AH[_] = h;
    }
    a && !o && this.j(i);
  }
  j(i) {
    i === L ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, i ?? "");
  }
}
class En extends ni {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(i) {
    this.element[this.name] = i === L ? void 0 : i;
  }
}
class Cn extends ni {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(i) {
    this.element.toggleAttribute(this.name, !!i && i !== L);
  }
}
class kn extends ni {
  constructor(i, n, r, o, s) {
    super(i, n, r, o, s), this.type = 5;
  }
  _$AI(i, n = this) {
    if ((i = we(this, i, n, 0) ?? L) === be) return;
    const r = this._$AH, o = i === L && r !== L || i.capture !== r.capture || i.once !== r.once || i.passive !== r.passive, s = i !== L && (r === L || o);
    o && this.element.removeEventListener(this.name, this, r), s && this.element.addEventListener(this.name, this, i), this._$AH = i;
  }
  handleEvent(i) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, i) : this._$AH.handleEvent(i);
  }
}
class Tn {
  constructor(i, n, r) {
    this.element = i, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(i) {
    we(this, i);
  }
}
const On = qi.litHtmlPolyfillSupport;
On?.(Ie, Ne), (qi.litHtmlVersions ??= []).push("3.3.3");
const Mn = (l, i, n) => {
  const r = n?.renderBefore ?? i;
  let o = r._$litPart$;
  if (o === void 0) {
    const s = n?.renderBefore ?? null;
    r._$litPart$ = o = new Ne(i.insertBefore(Re(), s), s, void 0, n ?? {});
  }
  return o._$AI(l), o;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const zi = globalThis;
class ye extends ge {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const i = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= i.firstChild, i;
  }
  update(i) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(i), this._$Do = Mn(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return be;
  }
}
ye._$litElement$ = !0, ye.finalized = !0, zi.litElementHydrateSupport?.({ LitElement: ye });
const Pn = zi.litElementPolyfillSupport;
Pn?.({ LitElement: ye });
(zi.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Rn = { attribute: !0, type: String, converter: ei, reflect: !1, hasChanged: Ui }, Ln = (l = Rn, i, n) => {
  const { kind: r, metadata: o } = n;
  let s = globalThis.litPropertyMetadata.get(o);
  if (s === void 0 && globalThis.litPropertyMetadata.set(o, s = /* @__PURE__ */ new Map()), r === "setter" && ((l = Object.create(l)).wrapped = !0), s.set(n.name, l), r === "accessor") {
    const { name: a } = n;
    return { set(p) {
      const _ = i.get.call(this);
      i.set.call(this, p), this.requestUpdate(a, _, l, !0, p);
    }, init(p) {
      return p !== void 0 && this.C(a, void 0, l, p), p;
    } };
  }
  if (r === "setter") {
    const { name: a } = n;
    return function(p) {
      const _ = this[a];
      i.call(this, p), this.requestUpdate(a, _, l, !0, p);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function je(l) {
  return (i, n) => typeof n == "object" ? Ln(l, i, n) : ((r, o, s) => {
    const a = o.hasOwnProperty(s);
    return o.constructor.createProperty(s, r), a ? Object.getOwnPropertyDescriptor(o, s) : void 0;
  })(l, i, n);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function H(l) {
  return je({ ...l, state: !0, attribute: !1 });
}
function In(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var U = {}, Je = {}, re = {}, ot;
function De() {
  if (ot) return re;
  ot = 1;
  function l(a) {
    return typeof a > "u" || a === null;
  }
  function i(a) {
    return typeof a == "object" && a !== null;
  }
  function n(a) {
    return Array.isArray(a) ? a : l(a) ? [] : [a];
  }
  function r(a, p) {
    if (p) {
      const _ = Object.keys(p);
      for (let h = 0, f = _.length; h < f; h += 1) {
        const w = _[h];
        a[w] = p[w];
      }
    }
    return a;
  }
  function o(a, p) {
    let _ = "";
    for (let h = 0; h < p; h += 1)
      _ += a;
    return _;
  }
  function s(a) {
    return a === 0 && Number.NEGATIVE_INFINITY === 1 / a;
  }
  return re.isNothing = l, re.isObject = i, re.toArray = n, re.repeat = o, re.isNegativeZero = s, re.extend = r, re;
}
var fi, lt;
function He() {
  if (lt) return fi;
  lt = 1;
  function l(n, r) {
    let o = "";
    const s = n.reason || "(unknown reason)";
    return n.mark ? (n.mark.name && (o += 'in "' + n.mark.name + '" '), o += "(" + (n.mark.line + 1) + ":" + (n.mark.column + 1) + ")", !r && n.mark.snippet && (o += `

` + n.mark.snippet), s + " " + o) : s;
  }
  function i(n, r) {
    Error.call(this), this.name = "YAMLException", this.reason = n, this.mark = r, this.message = l(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
  }
  return i.prototype = Object.create(Error.prototype), i.prototype.constructor = i, i.prototype.toString = function(r) {
    return this.name + ": " + l(this, r);
  }, fi = i, fi;
}
var mi, st;
function Nn() {
  if (st) return mi;
  st = 1;
  const l = De();
  function i(o, s, a, p, _) {
    let h = "", f = "";
    const w = Math.floor(_ / 2) - 1;
    return p - s > w && (h = " ... ", s = p - w + h.length), a - p > w && (f = " ...", a = p + w - f.length), {
      str: h + o.slice(s, a).replace(/\t/g, "→") + f,
      pos: p - s + h.length
      // relative position
    };
  }
  function n(o, s) {
    return l.repeat(" ", s - o.length) + o;
  }
  function r(o, s) {
    if (s = Object.create(s || null), !o.buffer) return null;
    s.maxLength || (s.maxLength = 79), typeof s.indent != "number" && (s.indent = 1), typeof s.linesBefore != "number" && (s.linesBefore = 3), typeof s.linesAfter != "number" && (s.linesAfter = 2);
    const a = /\r?\n|\r|\0/g, p = [0], _ = [];
    let h, f = -1;
    for (; h = a.exec(o.buffer); )
      _.push(h.index), p.push(h.index + h[0].length), o.position <= h.index && f < 0 && (f = p.length - 2);
    f < 0 && (f = p.length - 1);
    let w = "";
    const C = Math.min(o.line + s.linesAfter, _.length).toString().length, P = s.maxLength - (s.indent + C + 3);
    for (let I = 1; I <= s.linesBefore && !(f - I < 0); I++) {
      const G = i(
        o.buffer,
        p[f - I],
        _[f - I],
        o.position - (p[f] - p[f - I]),
        P
      );
      w = l.repeat(" ", s.indent) + n((o.line - I + 1).toString(), C) + " | " + G.str + `
` + w;
    }
    const K = i(o.buffer, p[f], _[f], o.position, P);
    w += l.repeat(" ", s.indent) + n((o.line + 1).toString(), C) + " | " + K.str + `
`, w += l.repeat("-", s.indent + C + 3 + K.pos) + `^
`;
    for (let I = 1; I <= s.linesAfter && !(f + I >= _.length); I++) {
      const G = i(
        o.buffer,
        p[f + I],
        _[f + I],
        o.position - (p[f] - p[f + I]),
        P
      );
      w += l.repeat(" ", s.indent) + n((o.line + I + 1).toString(), C) + " | " + G.str + `
`;
    }
    return w.replace(/\n$/, "");
  }
  return mi = r, mi;
}
var gi, at;
function q() {
  if (at) return gi;
  at = 1;
  const l = He(), i = [
    "kind",
    "multi",
    "resolve",
    "construct",
    "instanceOf",
    "predicate",
    "represent",
    "representName",
    "defaultStyle",
    "styleAliases"
  ], n = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function r(s) {
    const a = {};
    return s !== null && Object.keys(s).forEach(function(p) {
      s[p].forEach(function(_) {
        a[String(_)] = p;
      });
    }), a;
  }
  function o(s, a) {
    if (a = a || {}, Object.keys(a).forEach(function(p) {
      if (i.indexOf(p) === -1)
        throw new l('Unknown option "' + p + '" is met in definition of "' + s + '" YAML type.');
    }), this.options = a, this.tag = s, this.kind = a.kind || null, this.resolve = a.resolve || function() {
      return !0;
    }, this.construct = a.construct || function(p) {
      return p;
    }, this.instanceOf = a.instanceOf || null, this.predicate = a.predicate || null, this.represent = a.represent || null, this.representName = a.representName || null, this.defaultStyle = a.defaultStyle || null, this.multi = a.multi || !1, this.styleAliases = r(a.styleAliases || null), n.indexOf(this.kind) === -1)
      throw new l('Unknown kind "' + this.kind + '" is specified for "' + s + '" YAML type.');
  }
  return gi = o, gi;
}
var _i, ct;
function Ft() {
  if (ct) return _i;
  ct = 1;
  const l = He(), i = q();
  function n(s, a) {
    const p = [];
    return s[a].forEach(function(_) {
      let h = p.length;
      p.forEach(function(f, w) {
        f.tag === _.tag && f.kind === _.kind && f.multi === _.multi && (h = w);
      }), p[h] = _;
    }), p;
  }
  function r() {
    const s = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    };
    function a(p) {
      p.multi ? (s.multi[p.kind].push(p), s.multi.fallback.push(p)) : s[p.kind][p.tag] = s.fallback[p.tag] = p;
    }
    for (let p = 0, _ = arguments.length; p < _; p += 1)
      arguments[p].forEach(a);
    return s;
  }
  function o(s) {
    return this.extend(s);
  }
  return o.prototype.extend = function(a) {
    let p = [], _ = [];
    if (a instanceof i)
      _.push(a);
    else if (Array.isArray(a))
      _ = _.concat(a);
    else if (a && (Array.isArray(a.implicit) || Array.isArray(a.explicit)))
      a.implicit && (p = p.concat(a.implicit)), a.explicit && (_ = _.concat(a.explicit));
    else
      throw new l("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    p.forEach(function(f) {
      if (!(f instanceof i))
        throw new l("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (f.loadKind && f.loadKind !== "scalar")
        throw new l("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (f.multi)
        throw new l("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), _.forEach(function(f) {
      if (!(f instanceof i))
        throw new l("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const h = Object.create(o.prototype);
    return h.implicit = (this.implicit || []).concat(p), h.explicit = (this.explicit || []).concat(_), h.compiledImplicit = n(h, "implicit"), h.compiledExplicit = n(h, "explicit"), h.compiledTypeMap = r(h.compiledImplicit, h.compiledExplicit), h;
  }, _i = o, _i;
}
var yi, ut;
function Ut() {
  if (ut) return yi;
  ut = 1;
  const l = q();
  return yi = new l("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(i) {
      return i !== null ? i : "";
    }
  }), yi;
}
var bi, ht;
function qt() {
  if (ht) return bi;
  ht = 1;
  const l = q();
  return bi = new l("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(i) {
      return i !== null ? i : [];
    }
  }), bi;
}
var wi, pt;
function Bt() {
  if (pt) return wi;
  pt = 1;
  const l = q();
  return wi = new l("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(i) {
      return i !== null ? i : {};
    }
  }), wi;
}
var vi, dt;
function zt() {
  if (dt) return vi;
  dt = 1;
  const l = Ft();
  return vi = new l({
    explicit: [
      Ut(),
      qt(),
      Bt()
    ]
  }), vi;
}
var Ai, ft;
function Yt() {
  if (ft) return Ai;
  ft = 1;
  const l = q();
  function i(o) {
    if (o === null) return !0;
    const s = o.length;
    return s === 1 && o === "~" || s === 4 && (o === "null" || o === "Null" || o === "NULL");
  }
  function n() {
    return null;
  }
  function r(o) {
    return o === null;
  }
  return Ai = new l("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: i,
    construct: n,
    predicate: r,
    represent: {
      canonical: function() {
        return "~";
      },
      lowercase: function() {
        return "null";
      },
      uppercase: function() {
        return "NULL";
      },
      camelcase: function() {
        return "Null";
      },
      empty: function() {
        return "";
      }
    },
    defaultStyle: "lowercase"
  }), Ai;
}
var $i, mt;
function Kt() {
  if (mt) return $i;
  mt = 1;
  const l = q();
  function i(o) {
    if (o === null) return !1;
    const s = o.length;
    return s === 4 && (o === "true" || o === "True" || o === "TRUE") || s === 5 && (o === "false" || o === "False" || o === "FALSE");
  }
  function n(o) {
    return o === "true" || o === "True" || o === "TRUE";
  }
  function r(o) {
    return Object.prototype.toString.call(o) === "[object Boolean]";
  }
  return $i = new l("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: i,
    construct: n,
    predicate: r,
    represent: {
      lowercase: function(o) {
        return o ? "true" : "false";
      },
      uppercase: function(o) {
        return o ? "TRUE" : "FALSE";
      },
      camelcase: function(o) {
        return o ? "True" : "False";
      }
    },
    defaultStyle: "lowercase"
  }), $i;
}
var xi, gt;
function Wt() {
  if (gt) return xi;
  gt = 1;
  const l = De(), i = q();
  function n(h) {
    return h >= 48 && h <= 57 || h >= 65 && h <= 70 || h >= 97 && h <= 102;
  }
  function r(h) {
    return h >= 48 && h <= 55;
  }
  function o(h) {
    return h >= 48 && h <= 57;
  }
  function s(h) {
    if (h === null) return !1;
    const f = h.length;
    let w = 0, C = !1;
    if (!f) return !1;
    let P = h[w];
    if ((P === "-" || P === "+") && (P = h[++w]), P === "0") {
      if (w + 1 === f) return !0;
      if (P = h[++w], P === "b") {
        for (w++; w < f; w++) {
          if (P = h[w], P !== "0" && P !== "1") return !1;
          C = !0;
        }
        return C && isFinite(a(h));
      }
      if (P === "x") {
        for (w++; w < f; w++) {
          if (!n(h.charCodeAt(w))) return !1;
          C = !0;
        }
        return C && isFinite(a(h));
      }
      if (P === "o") {
        for (w++; w < f; w++) {
          if (!r(h.charCodeAt(w))) return !1;
          C = !0;
        }
        return C && isFinite(a(h));
      }
    }
    for (; w < f; w++) {
      if (!o(h.charCodeAt(w)))
        return !1;
      C = !0;
    }
    return C ? isFinite(a(h)) : !1;
  }
  function a(h) {
    let f = h, w = 1, C = f[0];
    if ((C === "-" || C === "+") && (C === "-" && (w = -1), f = f.slice(1), C = f[0]), f === "0") return 0;
    if (C === "0") {
      if (f[1] === "b") return w * parseInt(f.slice(2), 2);
      if (f[1] === "x") return w * parseInt(f.slice(2), 16);
      if (f[1] === "o") return w * parseInt(f.slice(2), 8);
    }
    return w * parseInt(f, 10);
  }
  function p(h) {
    return a(h);
  }
  function _(h) {
    return Object.prototype.toString.call(h) === "[object Number]" && h % 1 === 0 && !l.isNegativeZero(h);
  }
  return xi = new i("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: s,
    construct: p,
    predicate: _,
    represent: {
      binary: function(h) {
        return h >= 0 ? "0b" + h.toString(2) : "-0b" + h.toString(2).slice(1);
      },
      octal: function(h) {
        return h >= 0 ? "0o" + h.toString(8) : "-0o" + h.toString(8).slice(1);
      },
      decimal: function(h) {
        return h.toString(10);
      },
      hexadecimal: function(h) {
        return h >= 0 ? "0x" + h.toString(16).toUpperCase() : "-0x" + h.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), xi;
}
var Si, _t;
function Gt() {
  if (_t) return Si;
  _t = 1;
  const l = De(), i = q(), n = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  ), r = new RegExp(
    "^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function o(h) {
    return h === null || !n.test(h) ? !1 : isFinite(parseFloat(h, 10)) ? !0 : r.test(h);
  }
  function s(h) {
    let f = h.toLowerCase();
    const w = f[0] === "-" ? -1 : 1;
    return "+-".indexOf(f[0]) >= 0 && (f = f.slice(1)), f === ".inf" ? w === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : f === ".nan" ? NaN : w * parseFloat(f, 10);
  }
  const a = /^[-+]?[0-9]+e/;
  function p(h, f) {
    if (isNaN(h))
      switch (f) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    else if (Number.POSITIVE_INFINITY === h)
      switch (f) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    else if (Number.NEGATIVE_INFINITY === h)
      switch (f) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    else if (l.isNegativeZero(h))
      return "-0.0";
    const w = h.toString(10);
    return a.test(w) ? w.replace("e", ".e") : w;
  }
  function _(h) {
    return Object.prototype.toString.call(h) === "[object Number]" && (h % 1 !== 0 || l.isNegativeZero(h));
  }
  return Si = new i("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: o,
    construct: s,
    predicate: _,
    represent: p,
    defaultStyle: "lowercase"
  }), Si;
}
var Ei, yt;
function Vt() {
  return yt || (yt = 1, Ei = zt().extend({
    implicit: [
      Yt(),
      Kt(),
      Wt(),
      Gt()
    ]
  })), Ei;
}
var Ci, bt;
function Zt() {
  return bt || (bt = 1, Ci = Vt()), Ci;
}
var ki, wt;
function Qt() {
  if (wt) return ki;
  wt = 1;
  const l = q(), i = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  ), n = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function r(a) {
    return a === null ? !1 : i.exec(a) !== null || n.exec(a) !== null;
  }
  function o(a) {
    let p = 0, _ = null, h = i.exec(a);
    if (h === null && (h = n.exec(a)), h === null) throw new Error("Date resolve error");
    const f = +h[1], w = +h[2] - 1, C = +h[3];
    if (!h[4])
      return new Date(Date.UTC(f, w, C));
    const P = +h[4], K = +h[5], I = +h[6];
    if (h[7]) {
      for (p = h[7].slice(0, 3); p.length < 3; )
        p += "0";
      p = +p;
    }
    if (h[9]) {
      const se = +h[10], B = +(h[11] || 0);
      _ = (se * 60 + B) * 6e4, h[9] === "-" && (_ = -_);
    }
    const G = new Date(Date.UTC(f, w, C, P, K, I, p));
    return _ && G.setTime(G.getTime() - _), G;
  }
  function s(a) {
    return a.toISOString();
  }
  return ki = new l("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: r,
    construct: o,
    instanceOf: Date,
    represent: s
  }), ki;
}
var Ti, vt;
function Jt() {
  if (vt) return Ti;
  vt = 1;
  const l = q();
  function i(n) {
    return n === "<<" || n === null;
  }
  return Ti = new l("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: i
  }), Ti;
}
var Oi, At;
function Xt() {
  if (At) return Oi;
  At = 1;
  const l = q(), i = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function n(a) {
    if (a === null) return !1;
    let p = 0;
    const _ = a.length, h = i;
    for (let f = 0; f < _; f++) {
      const w = h.indexOf(a.charAt(f));
      if (!(w > 64)) {
        if (w < 0) return !1;
        p += 6;
      }
    }
    return p % 8 === 0;
  }
  function r(a) {
    const p = a.replace(/[\r\n=]/g, ""), _ = p.length, h = i;
    let f = 0;
    const w = [];
    for (let P = 0; P < _; P++)
      P % 4 === 0 && P && (w.push(f >> 16 & 255), w.push(f >> 8 & 255), w.push(f & 255)), f = f << 6 | h.indexOf(p.charAt(P));
    const C = _ % 4 * 6;
    return C === 0 ? (w.push(f >> 16 & 255), w.push(f >> 8 & 255), w.push(f & 255)) : C === 18 ? (w.push(f >> 10 & 255), w.push(f >> 2 & 255)) : C === 12 && w.push(f >> 4 & 255), new Uint8Array(w);
  }
  function o(a) {
    let p = "", _ = 0;
    const h = a.length, f = i;
    for (let C = 0; C < h; C++)
      C % 3 === 0 && C && (p += f[_ >> 18 & 63], p += f[_ >> 12 & 63], p += f[_ >> 6 & 63], p += f[_ & 63]), _ = (_ << 8) + a[C];
    const w = h % 3;
    return w === 0 ? (p += f[_ >> 18 & 63], p += f[_ >> 12 & 63], p += f[_ >> 6 & 63], p += f[_ & 63]) : w === 2 ? (p += f[_ >> 10 & 63], p += f[_ >> 4 & 63], p += f[_ << 2 & 63], p += f[64]) : w === 1 && (p += f[_ >> 2 & 63], p += f[_ << 4 & 63], p += f[64], p += f[64]), p;
  }
  function s(a) {
    return Object.prototype.toString.call(a) === "[object Uint8Array]";
  }
  return Oi = new l("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: n,
    construct: r,
    predicate: s,
    represent: o
  }), Oi;
}
var Mi, $t;
function en() {
  if ($t) return Mi;
  $t = 1;
  const l = q(), i = Object.prototype.hasOwnProperty, n = Object.prototype.toString;
  function r(s) {
    if (s === null) return !0;
    const a = {}, p = s;
    for (let _ = 0, h = p.length; _ < h; _ += 1) {
      const f = p[_];
      let w = !1;
      if (n.call(f) !== "[object Object]") return !1;
      let C;
      for (C in f)
        if (i.call(f, C))
          if (!w) w = !0;
          else return !1;
      if (!w || i.call(a, C)) return !1;
      Object.defineProperty(a, C, { value: !0 });
    }
    return !0;
  }
  function o(s) {
    return s !== null ? s : [];
  }
  return Mi = new l("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: r,
    construct: o
  }), Mi;
}
var Pi, xt;
function tn() {
  if (xt) return Pi;
  xt = 1;
  const l = q(), i = Object.prototype.toString;
  function n(o) {
    if (o === null) return !0;
    const s = o, a = new Array(s.length);
    for (let p = 0, _ = s.length; p < _; p += 1) {
      const h = s[p];
      if (i.call(h) !== "[object Object]") return !1;
      const f = Object.keys(h);
      if (f.length !== 1) return !1;
      a[p] = [f[0], h[f[0]]];
    }
    return !0;
  }
  function r(o) {
    if (o === null) return [];
    const s = o, a = new Array(s.length);
    for (let p = 0, _ = s.length; p < _; p += 1) {
      const h = s[p], f = Object.keys(h);
      a[p] = [f[0], h[f[0]]];
    }
    return a;
  }
  return Pi = new l("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: n,
    construct: r
  }), Pi;
}
var Ri, St;
function nn() {
  if (St) return Ri;
  St = 1;
  const l = q(), i = Object.prototype.hasOwnProperty;
  function n(o) {
    if (o === null) return !0;
    const s = o;
    for (const a in s)
      if (i.call(s, a) && s[a] !== null)
        return !1;
    return !0;
  }
  function r(o) {
    return o !== null ? o : {};
  }
  return Ri = new l("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: n,
    construct: r
  }), Ri;
}
var Li, Et;
function Yi() {
  return Et || (Et = 1, Li = Zt().extend({
    implicit: [
      Qt(),
      Jt()
    ],
    explicit: [
      Xt(),
      en(),
      tn(),
      nn()
    ]
  })), Li;
}
var Ct;
function jn() {
  if (Ct) return Je;
  Ct = 1;
  const l = De(), i = He(), n = Nn(), r = Yi(), o = Object.prototype.hasOwnProperty, s = 1, a = 2, p = 3, _ = 4, h = 1, f = 2, w = 3, C = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, P = /[\x85\u2028\u2029]/, K = /[,\[\]{}]/, I = /^(?:!|!!|![0-9A-Za-z-]+!)$/, G = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function se(e) {
    return Object.prototype.toString.call(e);
  }
  function B(e) {
    return e === 10 || e === 13;
  }
  function z(e) {
    return e === 9 || e === 32;
  }
  function F(e) {
    return e === 9 || e === 32 || e === 10 || e === 13;
  }
  function X(e) {
    return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
  }
  function ri(e) {
    if (e >= 48 && e <= 57)
      return e - 48;
    const c = e | 32;
    return c >= 97 && c <= 102 ? c - 97 + 10 : -1;
  }
  function oi(e) {
    return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
  }
  function Fe(e) {
    return e >= 48 && e <= 57 ? e - 48 : -1;
  }
  function ve(e) {
    switch (e) {
      case 48:
        return "\0";
      case 97:
        return "\x07";
      case 98:
        return "\b";
      case 116:
        return "	";
      case 9:
        return "	";
      case 110:
        return `
`;
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 114:
        return "\r";
      case 101:
        return "\x1B";
      case 32:
        return " ";
      case 34:
        return '"';
      case 47:
        return "/";
      case 92:
        return "\\";
      case 78:
        return "";
      case 95:
        return " ";
      case 76:
        return "\u2028";
      case 80:
        return "\u2029";
      default:
        return "";
    }
  }
  function li(e) {
    return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(
      (e - 65536 >> 10) + 55296,
      (e - 65536 & 1023) + 56320
    );
  }
  function Ae(e, c, y) {
    c === "__proto__" ? Object.defineProperty(e, c, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: y
    }) : e[c] = y;
  }
  const Ue = new Array(256), $e = new Array(256);
  for (let e = 0; e < 256; e++)
    Ue[e] = ve(e) ? 1 : 0, $e[e] = ve(e);
  function j(e, c) {
    this.input = e, this.filename = c.filename || null, this.schema = c.schema || r, this.onWarning = c.onWarning || null, this.legacy = c.legacy || !1, this.json = c.json || !1, this.listener = c.listener || null, this.maxDepth = typeof c.maxDepth == "number" ? c.maxDepth : 100, this.maxTotalMergeKeys = typeof c.maxTotalMergeKeys == "number" ? c.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function qe(e, c) {
    const y = {
      name: e.filename,
      buffer: e.input.slice(0, -1),
      // omit trailing \0
      position: e.position,
      line: e.line,
      column: e.position - e.lineStart
    };
    return y.snippet = n(y), new i(c, y);
  }
  function E(e, c) {
    throw qe(e, c);
  }
  function de(e, c) {
    e.onWarning && e.onWarning.call(null, qe(e, c));
  }
  function Q(e, c, y) {
    const b = e.anchorMapTransactions;
    if (b.length !== 0) {
      const m = b[b.length - 1];
      o.call(m, c) || (m[c] = {
        existed: o.call(e.anchorMap, c),
        value: e.anchorMap[c]
      });
    }
    e.anchorMap[c] = y;
  }
  function si(e) {
    e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  function ae(e) {
    const c = e.anchorMapTransactions.pop(), y = e.anchorMapTransactions;
    if (y.length === 0) return;
    const b = y[y.length - 1], m = Object.keys(c);
    for (let t = 0, u = m.length; t < u; t += 1) {
      const d = m[t];
      o.call(b, d) || (b[d] = c[d]);
    }
  }
  function ai(e) {
    const c = e.anchorMapTransactions.pop(), y = Object.keys(c);
    for (let b = y.length - 1; b >= 0; b -= 1) {
      const m = c[y[b]];
      m.existed ? e.anchorMap[y[b]] = m.value : delete e.anchorMap[y[b]];
    }
  }
  function xe(e) {
    return {
      position: e.position,
      line: e.line,
      lineStart: e.lineStart,
      lineIndent: e.lineIndent,
      firstTabInLine: e.firstTabInLine,
      tag: e.tag,
      anchor: e.anchor,
      kind: e.kind,
      result: e.result
    };
  }
  function fe(e, c) {
    e.position = c.position, e.line = c.line, e.lineStart = c.lineStart, e.lineIndent = c.lineIndent, e.firstTabInLine = c.firstTabInLine, e.tag = c.tag, e.anchor = c.anchor, e.kind = c.kind, e.result = c.result;
  }
  const Be = {
    YAML: function(c, y, b) {
      c.version !== null && E(c, "duplication of %YAML directive"), b.length !== 1 && E(c, "YAML directive accepts exactly one argument");
      const m = /^([0-9]+)\.([0-9]+)$/.exec(b[0]);
      m === null && E(c, "ill-formed argument of the YAML directive");
      const t = parseInt(m[1], 10), u = parseInt(m[2], 10);
      t !== 1 && E(c, "unacceptable YAML version of the document"), c.version = b[0], c.checkLineBreaks = u < 2, u !== 1 && u !== 2 && de(c, "unsupported YAML version of the document");
    },
    TAG: function(c, y, b) {
      let m;
      b.length !== 2 && E(c, "TAG directive accepts exactly two arguments");
      const t = b[0];
      m = b[1], I.test(t) || E(c, "ill-formed tag handle (first argument) of the TAG directive"), o.call(c.tagMap, t) && E(c, 'there is a previously declared suffix for "' + t + '" tag handle'), G.test(m) || E(c, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        m = decodeURIComponent(m);
      } catch {
        E(c, "tag prefix is malformed: " + m);
      }
      c.tagMap[t] = m;
    }
  };
  function W(e, c, y, b) {
    if (c < y) {
      const m = e.input.slice(c, y);
      if (b)
        for (let t = 0, u = m.length; t < u; t += 1) {
          const d = m.charCodeAt(t);
          d === 9 || d >= 32 && d <= 1114111 || E(e, "expected valid JSON character");
        }
      else C.test(m) && E(e, "the stream contains non-printable characters");
      e.result += m;
    }
  }
  function ee(e) {
    e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && E(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
  }
  function Se(e, c, y, b) {
    l.isObject(y) || E(e, "cannot merge mappings; the provided source object is unacceptable"), ee(e);
    const m = Object.keys(y);
    for (let t = 0, u = m.length; t < u; t += 1) {
      const d = m[t];
      ee(e), o.call(c, d) || (Ae(c, d, y[d]), b[d] = !0);
    }
  }
  function J(e, c, y, b, m, t, u, d, v) {
    if (Array.isArray(m)) {
      m = Array.prototype.slice.call(m);
      for (let A = 0, $ = m.length; A < $; A += 1)
        Array.isArray(m[A]) && E(e, "nested arrays are not supported inside keys"), typeof m == "object" && se(m[A]) === "[object Object]" && (m[A] = "[object Object]");
    }
    if (typeof m == "object" && se(m) === "[object Object]" && (m = "[object Object]"), m = String(m), c === null && (c = {}), b === "tag:yaml.org,2002:merge")
      if (Array.isArray(t)) {
        t.length > 100 && E(e, "abnormal merge sequence size");
        for (let A = 0, $ = t.length; A < $; A += 1)
          Se(e, c, t[A], y);
      } else
        Se(e, c, t, y);
    else
      !e.json && !o.call(y, m) && o.call(c, m) && (e.line = u || e.line, e.lineStart = d || e.lineStart, e.position = v || e.position, E(e, "duplicated mapping key")), Ae(c, m, t), delete y[m];
    return c;
  }
  function Ee(e) {
    const c = e.input.charCodeAt(e.position);
    c === 10 ? e.position++ : c === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : E(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
  }
  function N(e, c, y) {
    let b = 0, m = e.input.charCodeAt(e.position);
    for (; m !== 0; ) {
      for (; z(m); )
        m === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), m = e.input.charCodeAt(++e.position);
      if (c && m === 35)
        do
          m = e.input.charCodeAt(++e.position);
        while (m !== 10 && m !== 13 && m !== 0);
      if (B(m))
        for (Ee(e), m = e.input.charCodeAt(e.position), b++, e.lineIndent = 0; m === 32; )
          e.lineIndent++, m = e.input.charCodeAt(++e.position);
      else
        break;
    }
    return y !== -1 && b !== 0 && e.lineIndent < y && de(e, "deficient indentation"), b;
  }
  function V(e) {
    let c = e.position, y = e.input.charCodeAt(c);
    return !!((y === 45 || y === 46) && y === e.input.charCodeAt(c + 1) && y === e.input.charCodeAt(c + 2) && (c += 3, y = e.input.charCodeAt(c), y === 0 || F(y)));
  }
  function me(e, c) {
    c === 1 ? e.result += " " : c > 1 && (e.result += l.repeat(`
`, c - 1));
  }
  function ze(e, c, y) {
    let b, m, t, u, d, v;
    const A = e.kind, $ = e.result;
    let g = e.input.charCodeAt(e.position);
    if (F(g) || X(g) || g === 35 || g === 38 || g === 42 || g === 33 || g === 124 || g === 62 || g === 39 || g === 34 || g === 37 || g === 64 || g === 96)
      return !1;
    if (g === 63 || g === 45) {
      const x = e.input.charCodeAt(e.position + 1);
      if (F(x) || y && X(x))
        return !1;
    }
    for (e.kind = "scalar", e.result = "", b = m = e.position, t = !1; g !== 0; ) {
      if (g === 58) {
        const x = e.input.charCodeAt(e.position + 1);
        if (F(x) || y && X(x))
          break;
      } else if (g === 35) {
        const x = e.input.charCodeAt(e.position - 1);
        if (F(x))
          break;
      } else {
        if (e.position === e.lineStart && V(e) || y && X(g))
          break;
        if (B(g))
          if (u = e.line, d = e.lineStart, v = e.lineIndent, N(e, !1, -1), e.lineIndent >= c) {
            t = !0, g = e.input.charCodeAt(e.position);
            continue;
          } else {
            e.position = m, e.line = u, e.lineStart = d, e.lineIndent = v;
            break;
          }
      }
      t && (W(e, b, m, !1), me(e, e.line - u), b = m = e.position, t = !1), z(g) || (m = e.position + 1), g = e.input.charCodeAt(++e.position);
    }
    return W(e, b, m, !1), e.result ? !0 : (e.kind = A, e.result = $, !1);
  }
  function Ce(e, c) {
    let y, b, m = e.input.charCodeAt(e.position);
    if (m !== 39)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = b = e.position; (m = e.input.charCodeAt(e.position)) !== 0; )
      if (m === 39)
        if (W(e, y, e.position, !0), m = e.input.charCodeAt(++e.position), m === 39)
          y = e.position, e.position++, b = e.position;
        else
          return !0;
      else B(m) ? (W(e, y, b, !0), me(e, N(e, !1, c)), y = b = e.position) : e.position === e.lineStart && V(e) ? E(e, "unexpected end of the document within a single quoted scalar") : (e.position++, z(m) || (b = e.position));
    E(e, "unexpected end of the stream within a single quoted scalar");
  }
  function Ye(e, c) {
    let y, b, m, t = e.input.charCodeAt(e.position);
    if (t !== 34)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = b = e.position; (t = e.input.charCodeAt(e.position)) !== 0; ) {
      if (t === 34)
        return W(e, y, e.position, !0), e.position++, !0;
      if (t === 92) {
        if (W(e, y, e.position, !0), t = e.input.charCodeAt(++e.position), B(t))
          N(e, !1, c);
        else if (t < 256 && Ue[t])
          e.result += $e[t], e.position++;
        else if ((m = oi(t)) > 0) {
          let u = m, d = 0;
          for (; u > 0; u--)
            t = e.input.charCodeAt(++e.position), (m = ri(t)) >= 0 ? d = (d << 4) + m : E(e, "expected hexadecimal character");
          e.result += li(d), e.position++;
        } else
          E(e, "unknown escape sequence");
        y = b = e.position;
      } else B(t) ? (W(e, y, b, !0), me(e, N(e, !1, c)), y = b = e.position) : e.position === e.lineStart && V(e) ? E(e, "unexpected end of the document within a double quoted scalar") : (e.position++, z(t) || (b = e.position));
    }
    E(e, "unexpected end of the stream within a double quoted scalar");
  }
  function Ke(e, c) {
    let y = !0, b, m, t;
    const u = e.tag;
    let d;
    const v = e.anchor;
    let A, $, g, x;
    const S = /* @__PURE__ */ Object.create(null);
    let k, T, O, M = e.input.charCodeAt(e.position);
    if (M === 91)
      A = 93, x = !1, d = [];
    else if (M === 123)
      A = 125, x = !0, d = {};
    else
      return !1;
    for (e.anchor !== null && Q(e, e.anchor, d), M = e.input.charCodeAt(++e.position); M !== 0; ) {
      if (N(e, !0, c), M = e.input.charCodeAt(e.position), M === A)
        return e.position++, e.tag = u, e.anchor = v, e.kind = x ? "mapping" : "sequence", e.result = d, !0;
      if (y ? M === 44 && E(e, "expected the node content, but found ','") : E(e, "missed comma between flow collection entries"), T = k = O = null, $ = g = !1, M === 63) {
        const ne = e.input.charCodeAt(e.position + 1);
        F(ne) && ($ = g = !0, e.position++, N(e, !0, c));
      }
      b = e.line, m = e.lineStart, t = e.position, te(e, c, s, !1, !0), T = e.tag, k = e.result, N(e, !0, c), M = e.input.charCodeAt(e.position), (g || e.line === b) && M === 58 && ($ = !0, M = e.input.charCodeAt(++e.position), N(e, !0, c), te(e, c, s, !1, !0), O = e.result), x ? J(e, d, S, T, k, O, b, m, t) : $ ? d.push(J(e, null, S, T, k, O, b, m, t)) : d.push(k), N(e, !0, c), M = e.input.charCodeAt(e.position), M === 44 ? (y = !0, M = e.input.charCodeAt(++e.position)) : y = !1;
    }
    E(e, "unexpected end of the stream within a flow collection");
  }
  function ie(e, c) {
    let y, b = h, m = !1, t = !1, u = c, d = 0, v = !1, A, $ = e.input.charCodeAt(e.position);
    if ($ === 124)
      y = !1;
    else if ($ === 62)
      y = !0;
    else
      return !1;
    for (e.kind = "scalar", e.result = ""; $ !== 0; )
      if ($ = e.input.charCodeAt(++e.position), $ === 43 || $ === 45)
        h === b ? b = $ === 43 ? w : f : E(e, "repeat of a chomping mode identifier");
      else if ((A = Fe($)) >= 0)
        A === 0 ? E(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : t ? E(e, "repeat of an indentation width identifier") : (u = c + A - 1, t = !0);
      else
        break;
    if (z($)) {
      do
        $ = e.input.charCodeAt(++e.position);
      while (z($));
      if ($ === 35)
        do
          $ = e.input.charCodeAt(++e.position);
        while (!B($) && $ !== 0);
    }
    for (; $ !== 0; ) {
      for (Ee(e), e.lineIndent = 0, $ = e.input.charCodeAt(e.position); (!t || e.lineIndent < u) && $ === 32; )
        e.lineIndent++, $ = e.input.charCodeAt(++e.position);
      if (!t && e.lineIndent > u && (u = e.lineIndent), B($)) {
        d++;
        continue;
      }
      if (!t && u === 0 && E(e, "missing indentation for block scalar"), e.lineIndent < u) {
        b === w ? e.result += l.repeat(`
`, m ? 1 + d : d) : b === h && m && (e.result += `
`);
        break;
      }
      y ? z($) ? (v = !0, e.result += l.repeat(`
`, m ? 1 + d : d)) : v ? (v = !1, e.result += l.repeat(`
`, d + 1)) : d === 0 ? m && (e.result += " ") : e.result += l.repeat(`
`, d) : e.result += l.repeat(`
`, m ? 1 + d : d), m = !0, t = !0, d = 0;
      const g = e.position;
      for (; !B($) && $ !== 0; )
        $ = e.input.charCodeAt(++e.position);
      W(e, g, e.position, !1);
    }
    return !0;
  }
  function We(e, c) {
    const y = e.tag, b = e.anchor, m = [];
    let t = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && Q(e, e.anchor, m);
    let u = e.input.charCodeAt(e.position);
    for (; u !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation")), u === 45); ) {
      const d = e.input.charCodeAt(e.position + 1);
      if (!F(d))
        break;
      if (t = !0, e.position++, N(e, !0, -1) && e.lineIndent <= c) {
        m.push(null), u = e.input.charCodeAt(e.position);
        continue;
      }
      const v = e.line;
      if (te(e, c, p, !1, !0), m.push(e.result), N(e, !0, -1), u = e.input.charCodeAt(e.position), (e.line === v || e.lineIndent > c) && u !== 0)
        E(e, "bad indentation of a sequence entry");
      else if (e.lineIndent < c)
        break;
    }
    return t ? (e.tag = y, e.anchor = b, e.kind = "sequence", e.result = m, !0) : !1;
  }
  function Ge(e, c, y) {
    let b, m, t, u;
    const d = e.tag, v = e.anchor, A = {}, $ = /* @__PURE__ */ Object.create(null);
    let g = null, x = null, S = null, k = !1, T = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && Q(e, e.anchor, A);
    let O = e.input.charCodeAt(e.position);
    for (; O !== 0; ) {
      !k && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation"));
      const M = e.input.charCodeAt(e.position + 1), ne = e.line;
      if ((O === 63 || O === 58) && F(M))
        O === 63 ? (k && (J(e, A, $, g, x, null, m, t, u), g = x = S = null), T = !0, k = !0, b = !0) : k ? (k = !1, b = !0) : E(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, O = M;
      else {
        if (m = e.line, t = e.lineStart, u = e.position, !te(e, y, a, !1, !0))
          break;
        if (e.line === ne) {
          for (O = e.input.charCodeAt(e.position); z(O); )
            O = e.input.charCodeAt(++e.position);
          if (O === 58)
            O = e.input.charCodeAt(++e.position), F(O) || E(e, "a whitespace character is expected after the key-value separator within a block mapping"), k && (J(e, A, $, g, x, null, m, t, u), g = x = S = null), T = !0, k = !1, b = !1, g = e.tag, x = e.result;
          else if (T)
            E(e, "can not read an implicit mapping pair; a colon is missed");
          else
            return e.tag = d, e.anchor = v, !0;
        } else if (T)
          E(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return e.tag = d, e.anchor = v, !0;
      }
      if ((e.line === ne || e.lineIndent > c) && (k && (m = e.line, t = e.lineStart, u = e.position), te(e, c, _, !0, b) && (k ? x = e.result : S = e.result), k || (J(e, A, $, g, x, S, m, t, u), g = x = S = null), N(e, !0, -1), O = e.input.charCodeAt(e.position)), (e.line === ne || e.lineIndent > c) && O !== 0)
        E(e, "bad indentation of a mapping entry");
      else if (e.lineIndent < c)
        break;
    }
    return k && J(e, A, $, g, x, null, m, t, u), T && (e.tag = d, e.anchor = v, e.kind = "mapping", e.result = A), T;
  }
  function Ve(e) {
    let c = !1, y = !1, b, m, t = e.input.charCodeAt(e.position);
    if (t !== 33) return !1;
    e.tag !== null && E(e, "duplication of a tag property"), t = e.input.charCodeAt(++e.position), t === 60 ? (c = !0, t = e.input.charCodeAt(++e.position)) : t === 33 ? (y = !0, b = "!!", t = e.input.charCodeAt(++e.position)) : b = "!";
    let u = e.position;
    if (c) {
      do
        t = e.input.charCodeAt(++e.position);
      while (t !== 0 && t !== 62);
      e.position < e.length ? (m = e.input.slice(u, e.position), t = e.input.charCodeAt(++e.position)) : E(e, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; t !== 0 && !F(t); )
        t === 33 && (y ? E(e, "tag suffix cannot contain exclamation marks") : (b = e.input.slice(u - 1, e.position + 1), I.test(b) || E(e, "named tag handle cannot contain such characters"), y = !0, u = e.position + 1)), t = e.input.charCodeAt(++e.position);
      m = e.input.slice(u, e.position), K.test(m) && E(e, "tag suffix cannot contain flow indicator characters");
    }
    m && !G.test(m) && E(e, "tag name cannot contain such characters: " + m);
    try {
      m = decodeURIComponent(m);
    } catch {
      E(e, "tag name is malformed: " + m);
    }
    return c ? e.tag = m : o.call(e.tagMap, b) ? e.tag = e.tagMap[b] + m : b === "!" ? e.tag = "!" + m : b === "!!" ? e.tag = "tag:yaml.org,2002:" + m : E(e, 'undeclared tag handle "' + b + '"'), !0;
  }
  function Ze(e) {
    let c = e.input.charCodeAt(e.position);
    if (c !== 38) return !1;
    e.anchor !== null && E(e, "duplication of an anchor property"), c = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; c !== 0 && !F(c) && !X(c); )
      c = e.input.charCodeAt(++e.position);
    return e.position === y && E(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(y, e.position), !0;
  }
  function ci(e) {
    let c = e.input.charCodeAt(e.position);
    if (c !== 42) return !1;
    c = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; c !== 0 && !F(c) && !X(c); )
      c = e.input.charCodeAt(++e.position);
    e.position === y && E(e, "name of an alias node must contain at least one character");
    const b = e.input.slice(y, e.position);
    return o.call(e.anchorMap, b) || E(e, 'unidentified alias "' + b + '"'), e.result = e.anchorMap[b], N(e, !0, -1), !0;
  }
  function Qe(e, c, y, b) {
    const m = xe(e);
    return si(e), fe(e, c), e.tag = null, e.anchor = null, e.kind = null, e.result = null, Ge(e, y, b) && e.kind === "mapping" ? (ae(e), !0) : (ai(e), fe(e, m), !1);
  }
  function te(e, c, y, b, m) {
    let t, u, d = 1, v = !1, A = !1, $ = null, g, x, S;
    e.depth >= e.maxDepth && E(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
    const k = t = u = _ === y || p === y;
    if (b && N(e, !0, -1) && (v = !0, e.lineIndent > c ? d = 1 : e.lineIndent === c ? d = 0 : e.lineIndent < c && (d = -1)), d === 1)
      for (; ; ) {
        const T = e.input.charCodeAt(e.position), O = xe(e);
        if (v && (T === 33 && e.tag !== null || T === 38 && e.anchor !== null) || !Ve(e) && !Ze(e))
          break;
        $ === null && ($ = O), N(e, !0, -1) ? (v = !0, u = k, e.lineIndent > c ? d = 1 : e.lineIndent === c ? d = 0 : e.lineIndent < c && (d = -1)) : u = !1;
      }
    if (u && (u = v || m), d === 1 || _ === y)
      if (s === y || a === y ? x = c : x = c + 1, S = e.position - e.lineStart, d === 1)
        if (u && (We(e, S) || Ge(e, S, x)) || Ke(e, x))
          A = !0;
        else {
          const T = e.input.charCodeAt(e.position);
          $ !== null && k && !u && T !== 124 && T !== 62 && Qe(
            e,
            $,
            $.position - $.lineStart,
            x
          ) || t && ie(e, x) || Ce(e, x) || Ye(e, x) ? A = !0 : ci(e) ? (A = !0, (e.tag !== null || e.anchor !== null) && E(e, "alias node should not have any properties")) : ze(e, x, s === y) && (A = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && Q(e, e.anchor, e.result);
        }
      else d === 0 && (A = u && We(e, S));
    if (e.tag === null)
      e.anchor !== null && Q(e, e.anchor, e.result);
    else if (e.tag === "?") {
      e.result !== null && e.kind !== "scalar" && E(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"');
      for (let T = 0, O = e.implicitTypes.length; T < O; T += 1)
        if (g = e.implicitTypes[T], g.resolve(e.result)) {
          e.result = g.construct(e.result), e.tag = g.tag, e.anchor !== null && Q(e, e.anchor, e.result);
          break;
        }
    } else if (e.tag !== "!") {
      if (o.call(e.typeMap[e.kind || "fallback"], e.tag))
        g = e.typeMap[e.kind || "fallback"][e.tag];
      else {
        g = null;
        const T = e.typeMap.multi[e.kind || "fallback"];
        for (let O = 0, M = T.length; O < M; O += 1)
          if (e.tag.slice(0, T[O].tag.length) === T[O].tag) {
            g = T[O];
            break;
          }
      }
      g || E(e, "unknown tag !<" + e.tag + ">"), e.result !== null && g.kind !== e.kind && E(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + g.kind + '", not "' + e.kind + '"'), g.resolve(e.result, e.tag) ? (e.result = g.construct(e.result, e.tag), e.anchor !== null && Q(e, e.anchor, e.result)) : E(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
    }
    return e.listener !== null && e.listener("close", e), e.depth -= 1, e.tag !== null || e.anchor !== null || A;
  }
  function ui(e) {
    const c = e.position;
    let y = !1, b;
    for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (b = e.input.charCodeAt(e.position)) !== 0 && (N(e, !0, -1), b = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || b !== 37)); ) {
      y = !0, b = e.input.charCodeAt(++e.position);
      let m = e.position;
      for (; b !== 0 && !F(b); )
        b = e.input.charCodeAt(++e.position);
      const t = e.input.slice(m, e.position), u = [];
      for (t.length < 1 && E(e, "directive name must not be less than one character in length"); b !== 0; ) {
        for (; z(b); )
          b = e.input.charCodeAt(++e.position);
        if (b === 35) {
          do
            b = e.input.charCodeAt(++e.position);
          while (b !== 0 && !B(b));
          break;
        }
        if (B(b)) break;
        for (m = e.position; b !== 0 && !F(b); )
          b = e.input.charCodeAt(++e.position);
        u.push(e.input.slice(m, e.position));
      }
      b !== 0 && Ee(e), o.call(Be, t) ? Be[t](e, t, u) : de(e, 'unknown document directive "' + t + '"');
    }
    if (N(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, N(e, !0, -1)) : y && E(e, "directives end mark is expected"), te(e, e.lineIndent - 1, _, !1, !0), N(e, !0, -1), e.checkLineBreaks && P.test(e.input.slice(c, e.position)) && de(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && V(e)) {
      e.input.charCodeAt(e.position) === 46 && (e.position += 3, N(e, !0, -1));
      return;
    }
    e.position < e.length - 1 && E(e, "end of the stream or a document separator is expected");
  }
  function ke(e, c) {
    e = String(e), c = c || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
    const y = new j(e, c), b = e.indexOf("\0");
    for (b !== -1 && (y.position = b, E(y, "null byte is not allowed in input")), y.input += "\0"; y.input.charCodeAt(y.position) === 32; )
      y.lineIndent += 1, y.position += 1;
    for (; y.position < y.length - 1; )
      ui(y);
    return y.documents;
  }
  function hi(e, c, y) {
    c !== null && typeof c == "object" && typeof y > "u" && (y = c, c = null);
    const b = ke(e, y);
    if (typeof c != "function")
      return b;
    for (let m = 0, t = b.length; m < t; m += 1)
      c(b[m]);
  }
  function pi(e, c) {
    const y = ke(e, c);
    if (y.length !== 0) {
      if (y.length === 1)
        return y[0];
      throw new i("expected a single document in the stream, but found more");
    }
  }
  return Je.loadAll = hi, Je.load = pi, Je;
}
var Ii = {}, kt;
function Dn() {
  if (kt) return Ii;
  kt = 1;
  const l = De(), i = He(), n = Yi(), r = Object.prototype.toString, o = Object.prototype.hasOwnProperty, s = 65279, a = 9, p = 10, _ = 13, h = 32, f = 33, w = 34, C = 35, P = 37, K = 38, I = 39, G = 42, se = 44, B = 45, z = 58, F = 61, X = 62, ri = 63, oi = 64, Fe = 91, ve = 93, li = 96, Ae = 123, Ue = 124, $e = 125, j = {};
  j[0] = "\\0", j[7] = "\\a", j[8] = "\\b", j[9] = "\\t", j[10] = "\\n", j[11] = "\\v", j[12] = "\\f", j[13] = "\\r", j[27] = "\\e", j[34] = '\\"', j[92] = "\\\\", j[133] = "\\N", j[160] = "\\_", j[8232] = "\\L", j[8233] = "\\P";
  const qe = [
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ], E = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function de(t, u) {
    if (u === null) return {};
    const d = {}, v = Object.keys(u);
    for (let A = 0, $ = v.length; A < $; A += 1) {
      let g = v[A], x = String(u[g]);
      g.slice(0, 2) === "!!" && (g = "tag:yaml.org,2002:" + g.slice(2));
      const S = t.compiledTypeMap.fallback[g];
      S && o.call(S.styleAliases, x) && (x = S.styleAliases[x]), d[g] = x;
    }
    return d;
  }
  function Q(t) {
    let u, d;
    const v = t.toString(16).toUpperCase();
    if (t <= 255)
      u = "x", d = 2;
    else if (t <= 65535)
      u = "u", d = 4;
    else if (t <= 4294967295)
      u = "U", d = 8;
    else
      throw new i("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + u + l.repeat("0", d - v.length) + v;
  }
  const si = 1, ae = 2;
  function ai(t) {
    this.schema = t.schema || n, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = l.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = de(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = t.quotingType === '"' ? ae : si, this.forceQuotes = t.forceQuotes || !1, this.replacer = typeof t.replacer == "function" ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function xe(t, u) {
    const d = l.repeat(" ", u);
    let v = 0, A = "";
    const $ = t.length;
    for (; v < $; ) {
      let g;
      const x = t.indexOf(`
`, v);
      x === -1 ? (g = t.slice(v), v = $) : (g = t.slice(v, x + 1), v = x + 1), g.length && g !== `
` && (A += d), A += g;
    }
    return A;
  }
  function fe(t, u) {
    return `
` + l.repeat(" ", t.indent * u);
  }
  function Be(t, u) {
    for (let d = 0, v = t.implicitTypes.length; d < v; d += 1)
      if (t.implicitTypes[d].resolve(u))
        return !0;
    return !1;
  }
  function W(t) {
    return t === h || t === a;
  }
  function ee(t) {
    return t >= 32 && t <= 126 || t >= 161 && t <= 55295 && t !== 8232 && t !== 8233 || t >= 57344 && t <= 65533 && t !== s || t >= 65536 && t <= 1114111;
  }
  function Se(t) {
    return ee(t) && t !== s && // - b-char
    t !== _ && t !== p;
  }
  function J(t, u, d) {
    const v = Se(t), A = v && !W(t);
    return (
      // ns-plain-safe
      (d ? v : v && // - c-flow-indicator
      t !== se && t !== Fe && t !== ve && t !== Ae && t !== $e) && // ns-plain-char
      t !== C && // false on '#'
      !(u === z && !A) || // false on ': '
      Se(u) && !W(u) && t === C || // change to true on '[^ ]#'
      u === z && A
    );
  }
  function Ee(t) {
    return ee(t) && t !== s && !W(t) && // - s-white
    // - (c-indicator ::=
    // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
    t !== B && t !== ri && t !== z && t !== se && t !== Fe && t !== ve && t !== Ae && t !== $e && // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
    t !== C && t !== K && t !== G && t !== f && t !== Ue && t !== F && t !== X && t !== I && t !== w && // | “%” | “@” | “`”)
    t !== P && t !== oi && t !== li;
  }
  function N(t) {
    return !W(t) && t !== z;
  }
  function V(t, u) {
    const d = t.charCodeAt(u);
    let v;
    return d >= 55296 && d <= 56319 && u + 1 < t.length && (v = t.charCodeAt(u + 1), v >= 56320 && v <= 57343) ? (d - 55296) * 1024 + v - 56320 + 65536 : d;
  }
  function me(t) {
    return /^\n* /.test(t);
  }
  const ze = 1, Ce = 2, Ye = 3, Ke = 4, ie = 5;
  function We(t, u, d, v, A, $, g, x) {
    let S, k = 0, T = null, O = !1, M = !1;
    const ne = v !== -1;
    let Te = -1, Oe = Ee(V(t, 0)) && N(V(t, t.length - 1));
    if (u || g)
      for (S = 0; S < t.length; k >= 65536 ? S += 2 : S++) {
        if (k = V(t, S), !ee(k))
          return ie;
        Oe = Oe && J(k, T, x), T = k;
      }
    else {
      for (S = 0; S < t.length; k >= 65536 ? S += 2 : S++) {
        if (k = V(t, S), k === p)
          O = !0, ne && (M = M || // Foldable line = too long, and not more-indented.
          S - Te - 1 > v && t[Te + 1] !== " ", Te = S);
        else if (!ee(k))
          return ie;
        Oe = Oe && J(k, T, x), T = k;
      }
      M = M || ne && S - Te - 1 > v && t[Te + 1] !== " ";
    }
    return !O && !M ? Oe && !g && !A(t) ? ze : $ === ae ? ie : Ce : d > 9 && me(t) ? ie : g ? $ === ae ? ie : Ce : M ? Ke : Ye;
  }
  function Ge(t, u, d, v, A) {
    t.dump = (function() {
      if (u.length === 0)
        return t.quotingType === ae ? '""' : "''";
      if (!t.noCompatMode && (qe.indexOf(u) !== -1 || E.test(u)))
        return t.quotingType === ae ? '"' + u + '"' : "'" + u + "'";
      const $ = t.indent * Math.max(1, d), g = t.lineWidth === -1 ? -1 : Math.max(Math.min(t.lineWidth, 40), t.lineWidth - $), x = v || // No block styles in flow mode.
      t.flowLevel > -1 && d >= t.flowLevel;
      function S(k) {
        return Be(t, k);
      }
      switch (We(
        u,
        x,
        t.indent,
        g,
        S,
        t.quotingType,
        t.forceQuotes && !v,
        A
      )) {
        case ze:
          return u;
        case Ce:
          return "'" + u.replace(/'/g, "''") + "'";
        case Ye:
          return "|" + Ve(u, t.indent) + Ze(xe(u, $));
        case Ke:
          return ">" + Ve(u, t.indent) + Ze(xe(ci(u, g), $));
        case ie:
          return '"' + te(u) + '"';
        default:
          throw new i("impossible error: invalid scalar style");
      }
    })();
  }
  function Ve(t, u) {
    const d = me(t) ? String(u) : "", v = t[t.length - 1] === `
`, $ = v && (t[t.length - 2] === `
` || t === `
`) ? "+" : v ? "" : "-";
    return d + $ + `
`;
  }
  function Ze(t) {
    return t[t.length - 1] === `
` ? t.slice(0, -1) : t;
  }
  function ci(t, u) {
    const d = /(\n+)([^\n]*)/g;
    let v = (function() {
      let x = t.indexOf(`
`);
      return x = x !== -1 ? x : t.length, d.lastIndex = x, Qe(t.slice(0, x), u);
    })(), A = t[0] === `
` || t[0] === " ", $, g;
    for (; g = d.exec(t); ) {
      const x = g[1], S = g[2];
      $ = S[0] === " ", v += x + (!A && !$ && S !== "" ? `
` : "") + Qe(S, u), A = $;
    }
    return v;
  }
  function Qe(t, u) {
    if (t === "" || t[0] === " ") return t;
    const d = / [^ ]/g;
    let v, A = 0, $, g = 0, x = 0, S = "";
    for (; v = d.exec(t); )
      x = v.index, x - A > u && ($ = g > A ? g : x, S += `
` + t.slice(A, $), A = $ + 1), g = x;
    return S += `
`, t.length - A > u && g > A ? S += t.slice(A, g) + `
` + t.slice(g + 1) : S += t.slice(A), S.slice(1);
  }
  function te(t) {
    let u = "", d = 0;
    for (let v = 0; v < t.length; d >= 65536 ? v += 2 : v++) {
      d = V(t, v);
      const A = j[d];
      !A && ee(d) ? (u += t[v], d >= 65536 && (u += t[v + 1])) : u += A || Q(d);
    }
    return u;
  }
  function ui(t, u, d) {
    let v = "";
    const A = t.tag;
    for (let $ = 0, g = d.length; $ < g; $ += 1) {
      let x = d[$];
      t.replacer && (x = t.replacer.call(d, String($), x)), (c(t, u, x, !1, !1) || typeof x > "u" && c(t, u, null, !1, !1)) && (v !== "" && (v += "," + (t.condenseFlow ? "" : " ")), v += t.dump);
    }
    t.tag = A, t.dump = "[" + v + "]";
  }
  function ke(t, u, d, v) {
    let A = "";
    const $ = t.tag;
    for (let g = 0, x = d.length; g < x; g += 1) {
      let S = d[g];
      t.replacer && (S = t.replacer.call(d, String(g), S)), (c(t, u + 1, S, !0, !0, !1, !0) || typeof S > "u" && c(t, u + 1, null, !0, !0, !1, !0)) && ((!v || A !== "") && (A += fe(t, u)), t.dump && p === t.dump.charCodeAt(0) ? A += "-" : A += "- ", A += t.dump);
    }
    t.tag = $, t.dump = A || "[]";
  }
  function hi(t, u, d) {
    let v = "";
    const A = t.tag, $ = Object.keys(d);
    for (let g = 0, x = $.length; g < x; g += 1) {
      let S = "";
      v !== "" && (S += ", "), t.condenseFlow && (S += '"');
      const k = $[g];
      let T = d[k];
      t.replacer && (T = t.replacer.call(d, k, T)), c(t, u, k, !1, !1) && (t.dump.length > 1024 && (S += "? "), S += t.dump + (t.condenseFlow ? '"' : "") + ":" + (t.condenseFlow ? "" : " "), c(t, u, T, !1, !1) && (S += t.dump, v += S));
    }
    t.tag = A, t.dump = "{" + v + "}";
  }
  function pi(t, u, d, v) {
    let A = "";
    const $ = t.tag, g = Object.keys(d);
    if (t.sortKeys === !0)
      g.sort();
    else if (typeof t.sortKeys == "function")
      g.sort(t.sortKeys);
    else if (t.sortKeys)
      throw new i("sortKeys must be a boolean or a function");
    for (let x = 0, S = g.length; x < S; x += 1) {
      let k = "";
      (!v || A !== "") && (k += fe(t, u));
      const T = g[x];
      let O = d[T];
      if (t.replacer && (O = t.replacer.call(d, T, O)), !c(t, u + 1, T, !0, !0, !0))
        continue;
      const M = t.tag !== null && t.tag !== "?" || t.dump && t.dump.length > 1024;
      M && (t.dump && p === t.dump.charCodeAt(0) ? k += "?" : k += "? "), k += t.dump, M && (k += fe(t, u)), c(t, u + 1, O, !0, M) && (t.dump && p === t.dump.charCodeAt(0) ? k += ":" : k += ": ", k += t.dump, A += k);
    }
    t.tag = $, t.dump = A || "{}";
  }
  function e(t, u, d) {
    const v = d ? t.explicitTypes : t.implicitTypes;
    for (let A = 0, $ = v.length; A < $; A += 1) {
      const g = v[A];
      if ((g.instanceOf || g.predicate) && (!g.instanceOf || typeof u == "object" && u instanceof g.instanceOf) && (!g.predicate || g.predicate(u))) {
        if (d ? g.multi && g.representName ? t.tag = g.representName(u) : t.tag = g.tag : t.tag = "?", g.represent) {
          const x = t.styleMap[g.tag] || g.defaultStyle;
          let S;
          if (r.call(g.represent) === "[object Function]")
            S = g.represent(u, x);
          else if (o.call(g.represent, x))
            S = g.represent[x](u, x);
          else
            throw new i("!<" + g.tag + '> tag resolver accepts not "' + x + '" style');
          t.dump = S;
        }
        return !0;
      }
    }
    return !1;
  }
  function c(t, u, d, v, A, $, g) {
    t.tag = null, t.dump = d, e(t, d, !1) || e(t, d, !0);
    const x = r.call(t.dump), S = v;
    v && (v = t.flowLevel < 0 || t.flowLevel > u);
    const k = x === "[object Object]" || x === "[object Array]";
    let T, O;
    if (k && (T = t.duplicates.indexOf(d), O = T !== -1), (t.tag !== null && t.tag !== "?" || O || t.indent !== 2 && u > 0) && (A = !1), O && t.usedDuplicates[T])
      t.dump = "*ref_" + T;
    else {
      if (k && O && !t.usedDuplicates[T] && (t.usedDuplicates[T] = !0), x === "[object Object]")
        v && Object.keys(t.dump).length !== 0 ? (pi(t, u, t.dump, A), O && (t.dump = "&ref_" + T + t.dump)) : (hi(t, u, t.dump), O && (t.dump = "&ref_" + T + " " + t.dump));
      else if (x === "[object Array]")
        v && t.dump.length !== 0 ? (t.noArrayIndent && !g && u > 0 ? ke(t, u - 1, t.dump, A) : ke(t, u, t.dump, A), O && (t.dump = "&ref_" + T + t.dump)) : (ui(t, u, t.dump), O && (t.dump = "&ref_" + T + " " + t.dump));
      else if (x === "[object String]")
        t.tag !== "?" && Ge(t, t.dump, u, $, S);
      else {
        if (x === "[object Undefined]")
          return !1;
        if (t.skipInvalid) return !1;
        throw new i("unacceptable kind of an object to dump " + x);
      }
      if (t.tag !== null && t.tag !== "?") {
        let M = encodeURI(
          t.tag[0] === "!" ? t.tag.slice(1) : t.tag
        ).replace(/!/g, "%21");
        t.tag[0] === "!" ? M = "!" + M : M.slice(0, 18) === "tag:yaml.org,2002:" ? M = "!!" + M.slice(18) : M = "!<" + M + ">", t.dump = M + " " + t.dump;
      }
    }
    return !0;
  }
  function y(t, u) {
    const d = [], v = [];
    b(t, d, v);
    const A = v.length;
    for (let $ = 0; $ < A; $ += 1)
      u.duplicates.push(d[v[$]]);
    u.usedDuplicates = new Array(A);
  }
  function b(t, u, d) {
    if (t !== null && typeof t == "object") {
      const v = u.indexOf(t);
      if (v !== -1)
        d.indexOf(v) === -1 && d.push(v);
      else if (u.push(t), Array.isArray(t))
        for (let A = 0, $ = t.length; A < $; A += 1)
          b(t[A], u, d);
      else {
        const A = Object.keys(t);
        for (let $ = 0, g = A.length; $ < g; $ += 1)
          b(t[A[$]], u, d);
      }
    }
  }
  function m(t, u) {
    u = u || {};
    const d = new ai(u);
    d.noRefs || y(t, d);
    let v = t;
    return d.replacer && (v = d.replacer.call({ "": v }, "", v)), c(d, 0, v, !0, !0) ? d.dump + `
` : "";
  }
  return Ii.dump = m, Ii;
}
var Tt;
function Hn() {
  if (Tt) return U;
  Tt = 1;
  const l = jn(), i = Dn();
  function n(r, o) {
    return function() {
      throw new Error("Function yaml." + r + " is removed in js-yaml 4. Use yaml." + o + " instead, which is now safe by default.");
    };
  }
  return U.Type = q(), U.Schema = Ft(), U.FAILSAFE_SCHEMA = zt(), U.JSON_SCHEMA = Vt(), U.CORE_SCHEMA = Zt(), U.DEFAULT_SCHEMA = Yi(), U.load = l.load, U.loadAll = l.loadAll, U.dump = i.dump, U.YAMLException = He(), U.types = {
    binary: Xt(),
    float: Gt(),
    map: Bt(),
    null: Yt(),
    pairs: tn(),
    set: nn(),
    timestamp: Qt(),
    bool: Kt(),
    int: Wt(),
    merge: Jt(),
    omap: en(),
    seq: qt(),
    str: Ut()
  }, U.safeLoad = n("safeLoad", "load"), U.safeLoadAll = n("safeLoadAll", "loadAll"), U.safeDump = n("safeDump", "dump"), U;
}
var Fn = Hn();
const Un = /* @__PURE__ */ In(Fn), {
  Type: rr,
  Schema: or,
  FAILSAFE_SCHEMA: lr,
  JSON_SCHEMA: sr,
  CORE_SCHEMA: ar,
  DEFAULT_SCHEMA: cr,
  load: ur,
  loadAll: hr,
  dump: qn,
  YAMLException: pr,
  types: dr,
  safeLoad: fr,
  safeLoadAll: mr,
  safeDump: gr
} = Un, rn = 56, _e = "layout-studio-draft", ji = "main", le = () => Math.random().toString(36).slice(2, 10);
function Bn(l) {
  return {
    name: "Mein Tablet",
    profileId: l,
    model: {
      cols: 4,
      rows: 6,
      gap: 12,
      padding: 12,
      kiosk: !0,
      cells: [
        { id: le(), name: "Kopfzeile", col: 1, row: 1, colSpan: 4, rowSpan: 1 },
        { id: le(), name: "Licht", col: 1, row: 2, colSpan: 2, rowSpan: 2 },
        { id: le(), name: "Klima", col: 3, row: 2, colSpan: 2, rowSpan: 2 },
        { id: le(), name: "Medien", col: 1, row: 4, colSpan: 4, rowSpan: 2 },
        { id: le(), name: "Navigation", col: 1, row: 6, colSpan: 4, rowSpan: 1 }
      ]
    }
  };
}
function on(l, i) {
  const n = Math.min(Math.max(1, Math.round(l.col)), i.cols), r = Math.min(Math.max(1, Math.round(l.row)), i.rows), o = Math.min(Math.max(1, Math.round(l.colSpan)), i.cols - n + 1), s = Math.min(Math.max(1, Math.round(l.rowSpan)), i.rows - r + 1);
  return { ...l, col: n, row: r, colSpan: o, rowSpan: s };
}
function ln(l, i) {
  const n = l.col < i.col + i.colSpan && i.col < l.col + l.colSpan, r = l.row < i.row + i.rowSpan && i.row < l.row + l.rowSpan;
  return n && r;
}
function Ot(l) {
  const i = /* @__PURE__ */ new Set();
  for (let n = 0; n < l.length; n++)
    for (let r = n + 1; r < l.length; r++)
      ln(l[n], l[r]) && (i.add(l[n].id), i.add(l[r].id));
  return i;
}
function Di(l, i) {
  const n = i.height - (l.kiosk ? 0 : rn), r = Math.floor((n - 2 * l.padding - (l.rows - 1) * l.gap) / l.rows);
  return Math.max(r, 20);
}
function zn(l) {
  for (let i = 1; i <= l.rows; i++)
    for (let n = 1; n <= l.cols; n++) {
      const r = { col: n, row: i, colSpan: 1, rowSpan: 1 };
      if (!l.cells.some((o) => ln(o, r))) return { col: n, row: i };
    }
  return { col: 1, row: 1 };
}
function Ni(l, i) {
  const n = l.model, r = Di(n, i), o = n.cells.map((a) => {
    const p = on(a, n);
    return {
      type: "markdown",
      content: `### ${p.name}`,
      view_layout: {
        "grid-column": `${p.col} / span ${p.colSpan}`,
        "grid-row": `${p.row} / span ${p.rowSpan}`
      },
      // Platzhalter füllt die Zelle; ohne card-mod wird die Zeile einfach ignoriert
      card_mod: { style: "ha-card { height: 100%; box-sizing: border-box; }" }
    };
  }), s = {
    title: l.name,
    views: [
      {
        title: l.name,
        path: ji,
        type: "custom:grid-layout",
        layout: {
          "grid-template-columns": `repeat(${n.cols}, minmax(0, 1fr))`,
          "grid-template-rows": `repeat(${n.rows}, ${r}px)`,
          "grid-gap": `${n.gap}px`,
          padding: `${n.padding}px`,
          margin: "0"
        },
        cards: o
      }
    ]
  };
  return n.kiosk && (s.kiosk_mode = { hide_header: !0, hide_sidebar: !0 }), s;
}
function Mt(l) {
  return l.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function Pt(l) {
  return /^[a-z0-9]+(-[a-z0-9]+)+$/.test(l) && l !== _e;
}
const Yn = (l) => l.callWS({ type: "layout_studio/data" }), Kn = (l, i) => l.callWS({ type: "layout_studio/profile/save", profile: i }), Wn = (l, i) => l.callWS({ type: "layout_studio/profile/delete", profile_id: i }), Gn = (l, i) => l.callWS({ type: "layout_studio/measurement/delete", measurement_id: i }), Rt = (l, i) => l.callWS({ type: "layout_studio/project/save", project: i }), Vn = (l, i) => l.callWS({ type: "layout_studio/measurement/submit", ...i }), sn = (l) => l.callWS({ type: "lovelace/dashboards/list" });
async function Zn(l, i) {
  return (await sn(l)).some((o) => o.url_path === _e) || await l.callWS({
    type: "lovelace/dashboards/create",
    url_path: _e,
    title: "Layout-Studio Entwurf",
    icon: "mdi:pencil-ruler",
    show_in_sidebar: !1,
    require_admin: !0
  }), await l.callWS({ type: "lovelace/config/save", url_path: _e, config: i }), (await l.callWS({ type: "lovelace/config", url_path: _e }))?.views?.[0]?.cards?.length ?? 0;
}
async function an(l, i, n) {
  return (await sn(l)).some((o) => o.url_path === i) ? n.includes(i) ? "eigenes" : "fremd" : "neu";
}
async function Qn(l, i, n, r, o) {
  const s = await an(l, i, o);
  if (s === "fremd") throw new Error(`„${i}“ gehört nicht dem Studio – wird nicht überschrieben`);
  s === "neu" && await l.callWS({
    type: "lovelace/dashboards/create",
    url_path: i,
    title: n,
    icon: "mdi:tablet-dashboard",
    show_in_sidebar: !0,
    require_admin: !1
  }), await l.callWS({ type: "layout_studio/published/add", url_path: i }), await l.callWS({ type: "lovelace/config/save", url_path: i, config: r });
}
const cn = 4;
var Jn = Object.defineProperty, Y = (l, i, n, r) => {
  for (var o = void 0, s = l.length - 1, a; s >= 0; s--)
    (a = l[s]) && (o = a(i, n, o) || o);
  return o && Jn(i, n, o), o;
};
const Ki = class Ki extends ye {
  constructor() {
    super(...arguments), this.narrow = !1, this._error = "", this._selected = null, this._tab = "raster", this._mode = "raster", this._zoom = 0.6, this._status = "", this._busy = !1, this._publishOpen = !1, this._publishState = "", this._confirmOverwrite = !1, this._frameKey = 0, this._loading = !1;
  }
  /* ---------- Laden & Speichern ---------- */
  updated(i) {
    i.has("hass") && this.hass && !this._data && !this._loading && this._load();
  }
  async _load() {
    this._loading = !0;
    try {
      const i = await Yn(this.hass);
      i.project || (i.project = Bn(i.profiles[0]?.id ?? ""), await Rt(this.hass, i.project)), this._data = i;
    } catch (i) {
      this._error = `Daten nicht lesbar: ${i?.message || i}`;
    } finally {
      this._loading = !1;
    }
  }
  get _project() {
    return this._data.project;
  }
  get _model() {
    return this._project.model;
  }
  get _profile() {
    const i = this._data.profiles;
    return i.find((n) => n.id === this._project.profileId) ?? i[0] ?? { id: "_", name: "Standard", width: 600, height: 960 };
  }
  /** Projekt ändern + verzögert speichern */
  _setProject(i) {
    this._data = { ...this._data, project: { ...this._project, ...i } }, window.clearTimeout(this._saveTimer), this._saveTimer = window.setTimeout(() => {
      Rt(this.hass, this._project).catch((n) => this._flash(`✖ Speichern: ${n?.message || n}`));
    }, 600);
  }
  _setModel(i) {
    const n = { ...this._model, ...i };
    n.cells = n.cells.map((r) => on(r, n)), this._setProject({ model: n, draftSaved: !1 });
  }
  _setCell(i, n) {
    this._setModel({ cells: this._model.cells.map((r) => r.id === i ? { ...r, ...n } : r) });
  }
  _flash(i) {
    this._status = i;
  }
  /* ---------- Aktionen ---------- */
  _addCell() {
    const { col: i, row: n } = zn(this._model), r = { id: le(), name: `Zelle ${this._model.cells.length + 1}`, col: i, row: n, colSpan: 1, rowSpan: 1 };
    this._setModel({ cells: [...this._model.cells, r] }), this._selected = r.id, this._tab = "zelle";
  }
  _deleteCell(i) {
    this._setModel({ cells: this._model.cells.filter((n) => n.id !== i) }), this._selected = null, this._tab = "raster";
  }
  async _saveDraft() {
    this._busy = !0;
    try {
      const i = await Zn(this.hass, Ni(this._project, this._profile)), n = i === this._model.cells.length;
      this._setProject({ draftSaved: n }), this._frameKey++, this._flash(n ? `✔ Entwurf gespeichert (${i} Zellen, Gegenprobe ok)` : `✖ Gegenprobe: ${i} statt ${this._model.cells.length} Zellen`), n && (this._mode = "vorschau");
    } catch (i) {
      this._flash(`✖ Entwurf: ${i?.message || i}`);
    } finally {
      this._busy = !1;
    }
  }
  async _openPublish() {
    if (!this._project.publishTarget) {
      const i = this._project.name;
      this._setProject({ publishTarget: { title: i, urlPath: this._suggestUrl(i) } });
    }
    this._publishOpen = !0, this._confirmOverwrite = !1, await this._checkTarget();
  }
  _suggestUrl(i) {
    const n = Mt(i);
    return n.includes("-") ? n : `${n || "tablet"}-dashboard`;
  }
  async _checkTarget() {
    const i = this._project.publishTarget;
    if (this._publishState = "", !!Pt(i.urlPath))
      try {
        this._publishState = await an(this.hass, i.urlPath, this._data.published);
      } catch (n) {
        this._flash(`✖ ${n?.message || n}`);
      }
  }
  async _publish() {
    const i = this._project.publishTarget;
    if (this._publishState === "eigenes" && !this._confirmOverwrite) {
      this._confirmOverwrite = !0;
      return;
    }
    this._busy = !0;
    try {
      await Qn(this.hass, i.urlPath, i.title, Ni(this._project, this._profile), this._data.published), this._data.published.includes(i.urlPath) || (this._data = { ...this._data, published: [...this._data.published, i.urlPath] }), this._publishOpen = !1, this._flash(`✔ Veröffentlicht: /${i.urlPath}/${ji}`);
    } catch (n) {
      this._flash(`✖ Veröffentlichen: ${n?.message || n}`);
    } finally {
      this._busy = !1;
    }
  }
  /* ---------- Profile ---------- */
  async _saveProfile(i) {
    try {
      const n = await Kn(this.hass, i);
      this._data = { ...this._data, profiles: n };
    } catch (n) {
      this._flash(`✖ Profil: ${n?.message || n}`);
    }
  }
  async _newProfile() {
    const i = { id: `eigen-${le()}`, name: "Neues Gerät", width: 800, height: 1280 };
    await this._saveProfile(i), this._setProject({ profileId: i.id, draftSaved: !1 });
  }
  async _deleteProfile(i) {
    try {
      const n = await Wn(this.hass, i.id);
      this._data = { ...this._data, profiles: n }, this._project.profileId === i.id && this._setProject({ profileId: n[0]?.id ?? "" });
    } catch (n) {
      this._flash(`✖ ${n?.message || n}`);
    }
  }
  /** Messung ins aktuelle Profil übernehmen */
  async _applyMeasurement(i) {
    const n = this._profile;
    await this._saveProfile({ ...n, width: i.width, height: i.height, dpr: i.dpr, measured: !0 }), this._setProject({ draftSaved: !1 }), this._flash(`✔ ${n.name}: jetzt ${i.width} × ${i.height} (gemessen)`);
  }
  async _measurementAsNew(i) {
    const n = {
      id: `${Mt(i.label) || "geraet"}-${i.orientation}-${le().slice(0, 4)}`,
      name: `${i.label} ${i.orientation}`,
      width: i.width,
      height: i.height,
      dpr: i.dpr,
      measured: !0
    };
    await this._saveProfile(n), this._setProject({ profileId: n.id, draftSaved: !1 }), this._flash(`✔ Neues Profil „${n.name}“`);
  }
  async _deleteMeasurement(i) {
    try {
      const n = await Gn(this.hass, i.id);
      this._data = { ...this._data, measurements: n };
    } catch (n) {
      this._flash(`✖ ${n?.message || n}`);
    }
  }
  /* ---------- Rendern ---------- */
  render() {
    return this._error ? R`${this._header()}<div class="center">✖ ${this._error}</div>` : this._data ? R`
      ${this._header()}
      <div class="status ${this._status.startsWith("✖") ? "err" : ""}">${this._status}</div>
      <div class="body">
        ${this._layers()}
        <section class="canvas">${this._mode === "raster" ? this._grid() : this._preview()}</section>
        ${this._inspector()}
      </div>
      ${this._publishOpen ? this._publishDialog() : L}
    ` : R`${this._header()}<div class="center">Lade …</div>`;
  }
  _header() {
    const i = !!this._data;
    return R`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio</h1><span class="rev">Rev. ${cn} · E1a</span>
        ${i ? R`
          <div class="spacer"></div>
          <select title="Gerät" @change=${(n) => this._setProject({ profileId: n.target.value, draftSaved: !1 })}>
            ${this._data.profiles.map((n) => R`<option value=${n.id} ?selected=${n.id === this._profile.id}>${n.name} · ${n.width}×${n.height}</option>`)}
          </select>
          <div class="seg">
            <button class=${this._mode === "raster" ? "on" : ""} @click=${() => this._mode = "raster"}>Raster</button>
            <button class=${this._mode === "vorschau" ? "on" : ""} @click=${() => this._mode = "vorschau"}>Vorschau</button>
          </div>
          <label class="zoom">Zoom
            <input type="range" min="0.25" max="1" step="0.05" .value=${String(this._zoom)}
              @input=${(n) => this._zoom = parseFloat(n.target.value)} />
          </label>
          <button class="primary" ?disabled=${this._busy} @click=${this._saveDraft}>Entwurf speichern</button>
          <button class="primary" ?disabled=${this._busy} @click=${this._openPublish}>Veröffentlichen …</button>
        ` : L}
      </header>
    `;
  }
  _layers() {
    const i = Ot(this._model.cells);
    return R`
      <aside class="layers">
        <h2>Ebenen</h2>
        <ul>
          ${this._model.cells.map((n) => R`
            <li class="${n.id === this._selected ? "sel" : ""} ${i.has(n.id) ? "bad" : ""}"
              @click=${() => {
      this._selected = n.id, this._tab = "zelle";
    }}>
              <span>${n.name}</span><small>${n.col},${n.row} · ${n.colSpan}×${n.rowSpan}</small>
            </li>`)}
        </ul>
        <button @click=${this._addCell}>+ Zelle</button>
        ${i.size ? R`<p class="warn">Rot = überlappt sich</p>` : L}
      </aside>
    `;
  }
  _deviceBox(i) {
    const n = this._profile, r = this._zoom;
    return R`
      <div class="device-title">${n.name} · ${n.width} × ${n.height} CSS-px ${n.measured ? "· gemessen ✔" : "· geschätzt"}</div>
      <div class="device-outer" style="width:${n.width * r}px;height:${n.height * r}px">
        <div class="device" style="width:${n.width}px;height:${n.height}px;transform:scale(${r})">${i}</div>
      </div>
    `;
  }
  _grid() {
    const i = this._model, n = Di(i, this._profile), r = Ot(i.cells), o = [];
    for (let s = 1; s <= i.rows; s++) for (let a = 1; a <= i.cols; a++)
      o.push(R`<div class="slot" style="grid-column:${a};grid-row:${s}"></div>`);
    return this._deviceBox(R`
      ${i.kiosk ? L : R`<div class="fake-header" style="height:${rn}px">HA-Kopfzeile</div>`}
      <div class="grid" style="grid-template-columns:repeat(${i.cols},minmax(0,1fr));grid-template-rows:repeat(${i.rows},${n}px);gap:${i.gap}px;padding:${i.padding}px">
        ${o}
        ${i.cells.map((s) => R`
          <div class="cell ${s.id === this._selected ? "sel" : ""} ${r.has(s.id) ? "bad" : ""}"
            style="grid-column:${s.col} / span ${s.colSpan};grid-row:${s.row} / span ${s.rowSpan}"
            @click=${() => {
      this._selected = s.id, this._tab = "zelle";
    }}>${s.name}</div>`)}
      </div>
    `);
  }
  _preview() {
    return this._project.draftSaved ? R`
      ${this._deviceBox(R`<iframe src="/${_e}/${ji}?ls=${this._frameKey}"></iframe>`)}
      <button class="small" @click=${() => this._frameKey++}>Neu laden</button>
    ` : R`<div class="center">Erst „Entwurf speichern“ – die Vorschau zeigt das echte Entwurfs-Dashboard.</div>`;
  }
  _inspector() {
    return R`
      <aside class="inspector">
        <nav>${[["raster", "Raster"], ["zelle", "Zelle"], ["profile", "Profile"], ["code", "Code"]].map(([n, r]) => R`<button class=${this._tab === n ? "on" : ""} @click=${() => this._tab = n}>${r}</button>`)}</nav>
        <div class="pane">
          ${this._tab === "raster" ? this._paneRaster() : L}
          ${this._tab === "zelle" ? this._paneCell() : L}
          ${this._tab === "profile" ? this._paneProfiles() : L}
          ${this._tab === "code" ? this._paneCode() : L}
        </div>
      </aside>
    `;
  }
  _num(i, n, r, o, s) {
    return R`<label>${i}<input type="number" min=${r} max=${o} .value=${String(n)}
      @change=${(a) => {
      const p = parseInt(a.target.value, 10);
      Number.isNaN(p) || s(Math.min(Math.max(p, r), o)), this.requestUpdate();
    }} /></label>`;
  }
  _paneRaster() {
    const i = this._model;
    return R`
      <label>Projektname<input .value=${this._project.name}
        @change=${(n) => this._setProject({ name: n.target.value || "Mein Tablet" })} /></label>
      <div class="two">
        ${this._num("Spalten", i.cols, 1, 24, (n) => this._setModel({ cols: n }))}
        ${this._num("Zeilen", i.rows, 1, 24, (n) => this._setModel({ rows: n }))}
        ${this._num("Abstand px", i.gap, 0, 64, (n) => this._setModel({ gap: n }))}
        ${this._num("Rand px", i.padding, 0, 64, (n) => this._setModel({ padding: n }))}
      </div>
      <label class="check"><input type="checkbox" .checked=${i.kiosk}
        @change=${(n) => this._setModel({ kiosk: n.target.checked })} />
        Kiosk: Kopf- und Seitenleiste im Dashboard ausblenden</label>
      <p class="hint">Zeilenhöhe ergibt sich aus der Gerätehöhe: ${Di(i, this._profile)} px.</p>
    `;
  }
  _paneCell() {
    const i = this._model.cells.find((r) => r.id === this._selected);
    if (!i) return R`<p class="hint">Zelle links in den Ebenen oder auf der Leinwand anklicken.</p>`;
    const n = this._model;
    return R`
      <label>Name<input .value=${i.name}
        @change=${(r) => this._setCell(i.id, { name: r.target.value || "Zelle" })} /></label>
      <div class="two">
        ${this._num("Spalte", i.col, 1, n.cols, (r) => this._setCell(i.id, { col: r }))}
        ${this._num("Zeile", i.row, 1, n.rows, (r) => this._setCell(i.id, { row: r }))}
        ${this._num("Breite", i.colSpan, 1, n.cols, (r) => this._setCell(i.id, { colSpan: r }))}
        ${this._num("Höhe", i.rowSpan, 1, n.rows, (r) => this._setCell(i.id, { rowSpan: r }))}
      </div>
      <p class="hint">In E1a sind Zellen Platzhalter. Echte Karten + Ziehen kommen in E1b.</p>
      <button class="danger" @click=${() => this._deleteCell(i.id)}>Zelle löschen</button>
    `;
  }
  _paneProfiles() {
    const i = this._profile, n = this._data.measurements;
    return R`
      <h3>Aktuelles Profil</h3>
      <label>Name<input .value=${i.name}
        @change=${(r) => this._saveProfile({ ...i, name: r.target.value || i.name })} /></label>
      <div class="two">
        ${this._num("Breite CSS-px", i.width, 200, 4e3, (r) => {
      this._saveProfile({ ...i, width: r, measured: !1 }), this._setProject({ draftSaved: !1 });
    })}
        ${this._num("Höhe CSS-px", i.height, 200, 4e3, (r) => {
      this._saveProfile({ ...i, height: r, measured: !1 }), this._setProject({ draftSaved: !1 });
    })}
      </div>
      <div class="row">
        <button @click=${this._newProfile}>+ Neues Profil</button>
        ${i.builtin ? L : R`<button class="danger" @click=${() => this._deleteProfile(i)}>Löschen</button>`}
      </div>

      <h3>Messungen</h3>
      <p class="hint">Auf dem Gerät <code>/layout-studio-messen</code> öffnen (geht auch mit normalem Benutzer) und „An Studio senden“ tippen.</p>
      ${n.length === 0 ? R`<p class="hint">Noch keine Messungen.</p>` : L}
      ${n.map((r) => R`
        <div class="meas">
          <div><b>${r.label}</b> · ${r.width} × ${r.height} · ${r.orientation} · DPR ${r.dpr}
            <small>${r.user ?? ""} · ${new Date(r.time).toLocaleString("de-DE")}</small></div>
          <div class="row">
            <button class="small" @click=${() => this._applyMeasurement(r)}>→ „${i.name}“</button>
            <button class="small" @click=${() => this._measurementAsNew(r)}>Als neues Profil</button>
            <button class="small danger" @click=${() => this._deleteMeasurement(r)}>✕</button>
          </div>
        </div>`)}
    `;
  }
  _paneCode() {
    const i = qn(Ni(this._project, this._profile), { lineWidth: 120, noRefs: !0 });
    return R`
      <p class="hint">Erzeugter Dashboard-Code (nur lesen). Läuft mit layout-card auch ohne Studio.</p>
      <pre>${i}</pre>
    `;
  }
  _publishDialog() {
    const i = this._project.publishTarget, n = Pt(i.urlPath), r = {
      neu: "Neues Dashboard wird angelegt.",
      eigenes: "Existiert schon (vom Studio angelegt) – wird überschrieben.",
      fremd: "Existiert schon und gehört NICHT dem Studio – wird nicht angefasst. Anderen Pfad wählen."
    }, o = n && (this._publishState === "neu" || this._publishState === "eigenes") && !this._busy;
    return R`
      <div class="backdrop" @click=${(s) => {
      s.target === s.currentTarget && (this._publishOpen = !1);
    }}>
        <div class="dialog">
          <h2>Veröffentlichen</h2>
          <p class="hint">Schreibt das Raster für „${this._profile.name}“ in ein eigenes Dashboard. Bestehende Dashboards, die nicht vom Studio stammen, werden nie überschrieben.</p>
          <label>Titel<input .value=${i.title}
            @input=${(s) => this._setProject({ publishTarget: { ...i, title: s.target.value } })} /></label>
          <label>URL-Pfad<input .value=${i.urlPath}
            @change=${async (s) => {
      this._setProject({ publishTarget: { ...i, urlPath: s.target.value.trim().toLowerCase() } }), this._confirmOverwrite = !1, await this._checkTarget();
    }} /></label>
          <p class="hint ${this._publishState === "fremd" || !n ? "err" : ""}">
            ${n ? r[this._publishState] ?? "prüfe …" : "Nur Kleinbuchstaben/Ziffern, mindestens ein Bindestrich (z. B. flur-tablet)."}
          </p>
          <div class="row end">
            <button @click=${() => this._publishOpen = !1}>Abbrechen</button>
            <button class="primary ${this._confirmOverwrite ? "danger" : ""}" ?disabled=${!o} @click=${this._publish}>
              ${this._confirmOverwrite ? "Wirklich überschreiben" : "Veröffentlichen"}
            </button>
          </div>
        </div>
      </div>
    `;
  }
};
Ki.styles = It`
    :host { display: flex; flex-direction: column; height: 100%; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--ha-font-family-body, Roboto, sans-serif); font-size: 14px; }
    header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 4px 12px 4px 4px; background: var(--app-header-background-color); color: var(--app-header-text-color, #fff); }
    header h1 { font-size: 20px; font-weight: 500; margin: 0; }
    .rev { opacity: .6; font-size: 12px; }
    .spacer { flex: 1; }
    button, select, input { font: inherit; color: inherit; }
    button { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); cursor: pointer; }
    button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: transparent; }
    button.danger { background: var(--error-color, #db4437); color: #fff; border-color: transparent; }
    button.small { padding: 3px 8px; font-size: 12px; }
    button[disabled] { opacity: .5; cursor: default; }
    select, input { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); }
    header select { max-width: 260px; }
    .seg { display: flex; }
    .seg button { border-radius: 0; }
    .seg button:first-child { border-radius: 8px 0 0 8px; }
    .seg button:last-child { border-radius: 0 8px 8px 0; }
    .seg button.on, nav button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .zoom { display: flex; align-items: center; gap: 6px; }
    .status { min-height: 20px; padding: 2px 16px; font-size: 13px; }
    .status.err, .err { color: var(--error-color, #db4437); }
    .body { flex: 1; min-height: 0; display: grid; grid-template-columns: 220px 1fr 320px; }
    aside { overflow: auto; padding: 12px; border-color: var(--divider-color); }
    .layers { border-right: 1px solid var(--divider-color); }
    .inspector { border-left: 1px solid var(--divider-color); display: flex; flex-direction: column; padding: 0; }
    h2 { font-size: 15px; margin: 0 0 8px; }
    h3 { font-size: 14px; margin: 14px 0 6px; }
    ul { list-style: none; margin: 0 0 10px; padding: 0; }
    li { padding: 6px 8px; border-radius: 8px; cursor: pointer; display: flex; justify-content: space-between; gap: 6px; }
    li:hover { background: var(--secondary-background-color); }
    li.sel { background: rgba(3, 169, 244, .18); }
    li.bad span, .warn { color: var(--error-color, #db4437); }
    li small, .meas small { opacity: .6; display: block; }
    .canvas { overflow: auto; padding: 16px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .device-title { font-size: 12px; opacity: .7; }
    .device-outer { position: relative; overflow: hidden; border-radius: 14px; border: 2px solid var(--divider-color); background: #111; flex: none; }
    .device { transform-origin: top left; position: absolute; top: 0; left: 0; display: flex; flex-direction: column; }
    .fake-header { background: var(--app-header-background-color, #222); color: #aaa; display: flex; align-items: center; padding: 0 16px; font-size: 14px; flex: none; }
    .grid { display: grid; box-sizing: border-box; width: 100%; position: relative; }
    .slot { border: 1px dashed rgba(255, 255, 255, .08); border-radius: 10px; }
    .cell { z-index: 1; border-radius: 12px; background: rgba(3, 169, 244, .18); border: 2px solid rgba(3, 169, 244, .5); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; cursor: pointer; overflow: hidden; text-align: center; }
    .cell.sel { border-color: #fff; background: rgba(3, 169, 244, .35); }
    .cell.bad { border-color: var(--error-color, #db4437); background: rgba(219, 68, 55, .3); }
    iframe { border: 0; width: 100%; height: 100%; background: #111; }
    nav { display: flex; border-bottom: 1px solid var(--divider-color); }
    nav button { flex: 1; border-radius: 0; border: none; background: none; padding: 10px 4px; }
    .pane { padding: 12px; overflow: auto; display: grid; gap: 10px; align-content: start; }
    label { display: grid; gap: 4px; font-size: 13px; }
    label.check { display: flex; align-items: center; gap: 8px; }
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .row { display: flex; gap: 6px; flex-wrap: wrap; }
    .row.end { justify-content: flex-end; }
    .hint { font-size: 12px; opacity: .75; margin: 0; }
    .meas { border: 1px solid var(--divider-color); border-radius: 10px; padding: 8px; display: grid; gap: 6px; }
    pre { font-size: 11px; background: var(--secondary-background-color); padding: 10px; border-radius: 8px; overflow: auto; margin: 0; white-space: pre; }
    .center { padding: 40px; text-align: center; opacity: .8; }
    .backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, .5); display: flex; align-items: center; justify-content: center; z-index: 10; }
    .dialog { background: var(--card-background-color); border-radius: 16px; padding: 20px; width: min(440px, 92vw); display: grid; gap: 12px; }
    @media (max-width: 900px) {
      .body { grid-template-columns: 1fr; }
      .layers, .inspector { border: none; border-top: 1px solid var(--divider-color); }
    }
  `;
let D = Ki;
Y([
  je({ attribute: !1 })
], D.prototype, "hass");
Y([
  je({ type: Boolean })
], D.prototype, "narrow");
Y([
  H()
], D.prototype, "_data");
Y([
  H()
], D.prototype, "_error");
Y([
  H()
], D.prototype, "_selected");
Y([
  H()
], D.prototype, "_tab");
Y([
  H()
], D.prototype, "_mode");
Y([
  H()
], D.prototype, "_zoom");
Y([
  H()
], D.prototype, "_status");
Y([
  H()
], D.prototype, "_busy");
Y([
  H()
], D.prototype, "_publishOpen");
Y([
  H()
], D.prototype, "_publishState");
Y([
  H()
], D.prototype, "_confirmOverwrite");
Y([
  H()
], D.prototype, "_frameKey");
var Xn = Object.defineProperty, pe = (l, i, n, r) => {
  for (var o = void 0, s = l.length - 1, a; s >= 0; s--)
    (a = l[s]) && (o = a(i, n, o) || o);
  return o && Xn(i, n, o), o;
};
const un = "layout-studio-measure-label";
function er() {
  try {
    return localStorage.getItem(un) || "";
  } catch {
    return "";
  }
}
function ir(l) {
  try {
    localStorage.setItem(un, l);
  } catch {
  }
}
const Wi = class Wi extends ye {
  constructor() {
    super(...arguments), this.narrow = !1, this._w = window.innerWidth, this._h = window.innerHeight, this._label = er(), this._msg = "", this._busy = !1, this._onResize = () => {
      this._w = window.innerWidth, this._h = window.innerHeight;
    };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("resize", this._onResize), window.addEventListener("orientationchange", this._onResize);
  }
  disconnectedCallback() {
    window.removeEventListener("resize", this._onResize), window.removeEventListener("orientationchange", this._onResize), super.disconnectedCallback();
  }
  get _orientation() {
    return this._h >= this._w ? "hoch" : "quer";
  }
  async _send() {
    if (!this.hass) return;
    const i = this._label.trim() || "Unbenannt";
    ir(i), this._busy = !0, this._msg = "";
    try {
      await Vn(this.hass, {
        label: i,
        width: this._w,
        height: this._h,
        dpr: Math.round(window.devicePixelRatio * 100) / 100,
        screen_width: screen.width,
        screen_height: screen.height,
        orientation: this._orientation
      }), this._msg = "✔ Gesendet – im Studio unter „Profile → Messungen“ übernehmen.";
    } catch (n) {
      this._msg = `✖ Senden fehlgeschlagen: ${n?.message || n}`;
    } finally {
      this._busy = !1;
    }
  }
  render() {
    return R`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio · Messen</h1><span class="rev">Rev. ${cn}</span>
      </header>
      <main>
        <div class="big">${this._w} × ${this._h}</div>
        <div class="sub">CSS-Pixel · ${this._orientation}</div>
        <dl>
          <dt>Pixeldichte</dt><dd>${window.devicePixelRatio}</dd>
          <dt>Bildschirm</dt><dd>${screen.width} × ${screen.height}</dd>
          <dt>Physisch ca.</dt><dd>${Math.round(this._w * window.devicePixelRatio)} × ${Math.round(this._h * window.devicePixelRatio)}</dd>
        </dl>
        <p class="hint">
          Gemessen wird das ganze Browserfenster. Für echte Werte die Seite so öffnen, wie das Dashboard später
          läuft (z. B. Fully Kiosk im Vollbild) und das Gerät so halten, wie es hängt.
        </p>
        <label>Gerätename
          <input .value=${this._label} placeholder="z. B. Fire Flur"
            @input=${(i) => this._label = i.target.value} />
        </label>
        <button ?disabled=${this._busy} @click=${this._send}>An Studio senden</button>
        <div class="msg">${this._msg}</div>
      </main>
    `;
  }
};
Wi.styles = It`
    :host { display: block; min-height: 100%; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--ha-font-family-body, Roboto, sans-serif); }
    header { display: flex; align-items: center; gap: 8px; padding: 4px 16px 4px 4px; background: var(--app-header-background-color); color: var(--app-header-text-color, #fff); }
    h1 { font-size: 20px; font-weight: 500; margin: 0; }
    .rev { opacity: .6; font-size: 12px; }
    main { max-width: 520px; margin: 24px auto; padding: 0 16px; display: grid; gap: 14px; }
    .big { font-size: 56px; font-weight: 600; line-height: 1; text-align: center; font-variant-numeric: tabular-nums; }
    .sub { text-align: center; opacity: .7; margin-top: -6px; }
    dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; margin: 8px 0 0; }
    dt { opacity: .7; } dd { margin: 0; font-variant-numeric: tabular-nums; }
    .hint { font-size: 13px; opacity: .75; margin: 0; }
    label { display: grid; gap: 4px; font-size: 14px; }
    input { font: inherit; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: inherit; }
    button { font: inherit; padding: 12px; border-radius: 10px; border: none; background: var(--primary-color); color: var(--text-primary-color, #fff); cursor: pointer; }
    button[disabled] { opacity: .5; }
    .msg { min-height: 1.4em; }
  `;
let Z = Wi;
pe([
  je({ attribute: !1 })
], Z.prototype, "hass");
pe([
  je({ type: Boolean })
], Z.prototype, "narrow");
pe([
  H()
], Z.prototype, "_w");
pe([
  H()
], Z.prototype, "_h");
pe([
  H()
], Z.prototype, "_label");
pe([
  H()
], Z.prototype, "_msg");
pe([
  H()
], Z.prototype, "_busy");
customElements.get("layout-studio-panel") || customElements.define("layout-studio-panel", D);
customElements.get("layout-studio-measure") || customElements.define("layout-studio-measure", Z);
