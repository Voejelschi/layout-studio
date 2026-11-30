// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, ee = h.trustedTypes, te = ee ? ee.emptyScript : "", ne = h.reactiveElementPolyfillSupport, re = (e, t) => e, ie = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? te : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ae = (e, t) => !l(e, t), oe = {
	attribute: !0,
	type: String,
	converter: ie,
	reflect: !1,
	useDefault: !1,
	hasChanged: ae
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var se = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = oe) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? oe;
	}
	static _$Ei() {
		if (this.hasOwnProperty(re("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(re("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(re("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? ie : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? ie : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ae)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
se.elementStyles = [], se.shadowRootOptions = { mode: "open" }, se[re("elementProperties")] = /* @__PURE__ */ new Map(), se[re("finalized")] = /* @__PURE__ */ new Map(), ne?.({ ReactiveElement: se }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var ce = globalThis, le = (e) => e, ue = ce.trustedTypes, de = ue ? ue.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, fe = "$lit$", g = `lit$${Math.random().toFixed(9).slice(2)}$`, pe = "?" + g, me = `<${pe}>`, _ = document, he = () => _.createComment(""), ge = (e) => e === null || typeof e != "object" && typeof e != "function", _e = Array.isArray, ve = (e) => _e(e) || typeof e?.[Symbol.iterator] == "function", ye = "[ 	\n\f\r]", be = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, xe = /-->/g, Se = />/g, v = RegExp(`>|${ye}(?:([^\\s"'>=/]+)(${ye}*=${ye}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), Ce = /'/g, we = /"/g, Te = /^(?:script|style|textarea|title)$/i, y = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), b = Symbol.for("lit-noChange"), x = Symbol.for("lit-nothing"), Ee = /* @__PURE__ */ new WeakMap(), S = _.createTreeWalker(_, 129);
function De(e, t) {
	if (!_e(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return de === void 0 ? t : de.createHTML(t);
}
var Oe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = be;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === be ? c[1] === "!--" ? o = xe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = v) : (Te.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = v) : o = Se : o === v ? c[0] === ">" ? (o = i ?? be, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? v : c[3] === "\"" ? we : Ce) : o === we || o === Ce ? o = v : o === xe || o === Se ? o = be : (o = v, i = void 0);
		let d = o === v && e[t + 1].startsWith("/>") ? " " : "";
		a += o === be ? n + me : l >= 0 ? (r.push(s), n.slice(0, l) + fe + n.slice(l) + g + d) : n + g + (l === -2 ? t : d);
	}
	return [De(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ke = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Oe(t, n);
		if (this.el = e.createElement(l, r), S.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = S.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(fe)) {
					let t = u[o++], n = i.getAttribute(e).split(g), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ne : r[1] === "?" ? Pe : r[1] === "@" ? Fe : Me
					}), i.removeAttribute(e);
				} else e.startsWith(g) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (Te.test(i.tagName)) {
					let e = i.textContent.split(g), t = e.length - 1;
					if (t > 0) {
						i.textContent = ue ? ue.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], he()), S.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], he());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === pe) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(g, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += g.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = _.createElement("template");
		return n.innerHTML = e, n;
	}
};
function C(e, t, n = e, r) {
	if (t === b) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ge(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = C(e, i._$AS(e, t.values), i, r)), t;
}
var Ae = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? _).importNode(t, !0);
		S.currentNode = r;
		let i = S.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new je(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ie(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = S.nextNode(), a++);
		}
		return S.currentNode = _, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, je = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = x, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = C(this, e, t), ge(e) ? e === x || e == null || e === "" ? (this._$AH !== x && this._$AR(), this._$AH = x) : e !== this._$AH && e !== b && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ve(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== x && ge(this._$AH) ? this._$AA.nextSibling.data = e : this.T(_.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ke.createElement(De(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ae(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = Ee.get(e.strings);
		return t === void 0 && Ee.set(e.strings, t = new ke(e)), t;
	}
	k(t) {
		_e(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(he()), this.O(he()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = le(e).nextSibling;
			le(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, Me = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = x, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = x;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = C(this, e, t, 0), a = !ge(e) || e !== this._$AH && e !== b, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = C(this, r[n + o], t, o), s === b && (s = this._$AH[o]), a ||= !ge(s) || s !== this._$AH[o], s === x ? e = x : e !== x && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === x ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ne = class extends Me {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === x ? void 0 : e;
	}
}, Pe = class extends Me {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== x);
	}
}, Fe = class extends Me {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = C(this, e, t, 0) ?? x) === b) return;
		let n = this._$AH, r = e === x && n !== x || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== x && (n === x || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ie = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		C(this, e);
	}
}, Le = {
	M: fe,
	P: g,
	A: pe,
	C: 1,
	L: Oe,
	R: Ae,
	D: ve,
	V: C,
	I: je,
	H: Me,
	N: Pe,
	U: Fe,
	B: Ne,
	F: Ie
};
(0, ce.litHtmlPolyfillSupport)?.(ke, je), (ce.litHtmlVersions ??= []).push("3.3.3");
var Re = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new je(t.insertBefore(he(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, ze = globalThis, w = class extends se {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Re(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return b;
	}
};
w._$litElement$ = !0, w.finalized = !0, ze.litElementHydrateSupport?.({ LitElement: w }), (0, ze.litElementPolyfillSupport)?.({ LitElement: w }), (ze.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/property.js
var Be = {
	attribute: !0,
	type: String,
	converter: ie,
	reflect: !1,
	hasChanged: ae
}, Ve = (e = Be, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function T(e) {
	return (t, n) => typeof n == "object" ? Ve(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function E(e) {
	return T({
		...e,
		state: !0,
		attribute: !1
	});
}
// node_modules/lit-html/directive.js
var He = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Ue = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), We = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, { I: Ge } = Le, Ke = (e) => e, qe = () => document.createComment(""), Je = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new Ge(r.insertBefore(qe(), i), r.insertBefore(qe(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = Ke(e).nextSibling;
				Ke(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, D = (e, t, n = e) => (e._$AI(t, n), e), Ye = {}, Xe = (e, t = Ye) => e._$AH = t, Ze = (e) => e._$AH, Qe = (e) => {
	e._$AR(), e._$AA.remove();
}, $e = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, et = Ue(class extends We {
	constructor(e) {
		if (super(e), e.type !== He.CHILD) throw Error("repeat() can only be used in text expressions");
	}
	dt(e, t, n) {
		let r;
		n === void 0 ? n = t : t !== void 0 && (r = t);
		let i = [], a = [], o = 0;
		for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
		return {
			values: a,
			keys: i
		};
	}
	render(e, t, n) {
		return this.dt(e, t, n).values;
	}
	update(e, [t, n, r]) {
		let i = Ze(e), { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = D(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = D(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = D(i[d], a[m]), Je(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = D(i[f], a[p]), Je(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = $e(o, p, m), u = $e(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = Je(e, i[d]);
					D(t, a[p]), c[p] = t;
				} else c[p] = D(n, a[p]), Je(e, i[d], n), i[t] = null;
				p++;
			} else Qe(i[f]), f--;
		} else Qe(i[d]), d++;
		for (; p <= m;) {
			let t = Je(e, c[m + 1]);
			D(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && Qe(e);
		}
		return this.ut = o, Xe(e, c), b;
	}
}), tt = {}, nt = Ue(class extends We {
	constructor() {
		super(...arguments), this.ot = tt;
	}
	render(e, t) {
		return t();
	}
	update(e, [t, n]) {
		if (Array.isArray(t)) {
			if (Array.isArray(this.ot) && this.ot.length === t.length && t.every((e, t) => e === this.ot[t])) return b;
		} else if (this.ot === t) return b;
		return this.ot = Array.isArray(t) ? Array.from(t) : t, this.render(t, n);
	}
});
// \0@oxc-project+runtime@0.160.0/helpers/esm/typeof.js
function rt(e) {
	"@babel/helpers - typeof";
	return rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, rt(e);
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/toPrimitive.js
function it(e, t) {
	if (rt(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (rt(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/toPropertyKey.js
function at(e) {
	var t = it(e, "string");
	return rt(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/defineProperty.js
function O(e, t, n) {
	return (t = at(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/js-yaml/dist/js-yaml.mjs
var k = Symbol("NOT_RESOLVED");
function A(e, t) {
	return {
		tagName: e,
		nodeKind: "scalar",
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function ot(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "sequence",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addItem: t.addItem,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
function st(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "mapping",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addPair: t.addPair,
		has: t.has,
		keys: t.keys,
		get: t.get,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
var ct = A("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), lt = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], ut = A("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => lt.indexOf(e) === -1 ? k : null,
	identify: (e) => e === null,
	represent: () => "null"
}), dt = A("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : k,
	identify: (e) => e === null,
	represent: () => "null"
}), ft = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], pt = A("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => ft.indexOf(e) === -1 ? k : null,
	identify: (e) => e === null,
	represent: () => "null"
}), mt = [
	"true",
	"True",
	"TRUE"
], ht = [
	"false",
	"False",
	"FALSE"
], gt = A("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => mt.indexOf(e) !== -1 || ht.indexOf(e) === -1 && k,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), _t = ["true"], vt = ["false"], yt = A("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => _t.indexOf(e) !== -1 || vt.indexOf(e) === -1 && k,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), bt = [
	"true",
	"True",
	"TRUE",
	"y",
	"Y",
	"yes",
	"Yes",
	"YES",
	"on",
	"On",
	"ON"
], xt = [
	"false",
	"False",
	"FALSE",
	"n",
	"N",
	"no",
	"No",
	"NO",
	"off",
	"Off",
	"OFF"
], St = A("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"y",
		"Y",
		"n",
		"N",
		"t",
		"T",
		"f",
		"F",
		"o",
		"O"
	],
	resolve: (e) => bt.indexOf(e) !== -1 || xt.indexOf(e) === -1 && k,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), Ct = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), wt = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function Tt(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Et(e, t) {
	if (t) {
		if (!wt.test(e)) return k;
	} else if (!Ct.test(e)) return k;
	let n = Tt(e);
	return Number.isFinite(n) ? n : k;
}
var Dt = A("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Et,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Ot = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), kt = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function At(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function jt(e, t) {
	if (t) {
		if (!kt.test(e)) return k;
	} else if (!Ot.test(e)) return k;
	let n = At(e);
	return Number.isFinite(n) ? n : k;
}
var Mt = A("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: jt,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Nt = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function Pt(e) {
	let t = e.replace(/_/g, ""), n = 1;
	if ((t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b")) return n * parseInt(t.slice(2), 2);
	if (t.startsWith("0x")) return n * parseInt(t.slice(2), 16);
	if (t.includes(":")) {
		let e = 0;
		for (let n of t.split(":")) e = e * 60 + Number(n);
		return n * e;
	}
	return t !== "0" && t[0] === "0" ? n * parseInt(t, 8) : n * parseInt(t, 10);
}
function Ft(e) {
	if (!Nt.test(e)) return k;
	let t = Pt(e);
	return Number.isFinite(t) ? t : k;
}
var It = A("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Ft,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Lt = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Rt = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function zt(e) {
	if (!Lt.test(e)) return k;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || Rt.test(e) ? r : k;
}
function Bt(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Vt = A("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: zt,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Bt
}), Ht = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), Ut = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Wt(e, t) {
	if (t) {
		if (!Ut.test(e)) return k;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : k;
	}
	if (!Ht.test(e)) return k;
	let n = Number(e);
	return Number.isFinite(n) ? n : k;
}
function Gt(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Kt = A("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Wt,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Gt
}), qt = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Jt = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Yt(e) {
	if (!qt.test(e)) return k;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || Jt.test(e) ? r : k;
}
function Xt(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Zt = A("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Yt,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Xt
}), Qt = A("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : k,
	identify: () => !1
}), $t = /^[A-Za-z0-9+/]*={0,2}$/;
function en(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !$t.test(t)) return k;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function tn(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var nn = A("tag:yaml.org,2002:binary", {
	resolve: en,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: tn
}), rn = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), an = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function on(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function sn(e) {
	let t = rn.exec(e);
	if (t === null && (t = an.exec(e)), t === null) return k;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = on(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? k : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return k;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = on(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return k;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return k;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var cn = A("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: sn,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), ln = ot("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function un(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
function dn(e, t) {
	let n = {};
	for (let r of t) e[r] !== void 0 && (n[r] = e[r]);
	return n;
}
var fn = ot("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (un(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), pn = ot("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), mn = st("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: un,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		if (typeof t == "object" && t) return "object-based map does not support complex keys";
		let r = String(t);
		return r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "";
	},
	has: (e, t) => typeof t == "object" && t ? !1 : Object.prototype.hasOwnProperty.call(e, String(t)),
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
}), hn = st("tag:yaml.org,2002:set", {
	create: () => /* @__PURE__ */ new Set(),
	identify: (e) => e instanceof Set,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) t.set(n, null);
		return t;
	},
	addPair: (e, t, n) => n === null ? (e.add(t), "") : "cannot resolve a set item",
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: () => null
});
function gn() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function _n() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function vn(e) {
	let t = [];
	for (let n of e) {
		let e = t.length;
		for (let r = 0; r < t.length; r++) {
			let i = t[r];
			if (i.nodeKind === n.nodeKind && i.tagName === n.tagName && i.matchByTagPrefix === n.matchByTagPrefix) {
				e = r;
				break;
			}
		}
		t[e] = n;
	}
	return t;
}
var yn = class e {
	constructor(e) {
		O(this, "tags", void 0), O(this, "implicitScalarTags", void 0), O(this, "implicitScalarByFirstChar", void 0), O(this, "implicitScalarAnyFirstChar", void 0), O(this, "defaultScalarTag", void 0), O(this, "defaultSequenceTag", void 0), O(this, "defaultMappingTag", void 0), O(this, "exact", void 0), O(this, "prefix", void 0);
		let t = vn(e), n = [], r = gn(), i = _n();
		for (let e of t) {
			if (e.nodeKind === "scalar" && e.implicit) {
				if (e.matchByTagPrefix) throw Error("Implicit scalar tags cannot match by tag prefix");
				n.push(e);
			}
			switch (e.nodeKind) {
				case "scalar":
					e.matchByTagPrefix ? i.scalar.push(e) : r.scalar[e.tagName] = e;
					break;
				case "sequence":
					e.matchByTagPrefix ? i.sequence.push(e) : r.sequence[e.tagName] = e;
					break;
				case "mapping": e.matchByTagPrefix ? i.mapping.push(e) : r.mapping[e.tagName] = e;
			}
		}
		let a = n.filter((e) => e.implicitFirstChars === null), o = /* @__PURE__ */ new Set();
		for (let e of n) if (e.implicitFirstChars !== null) for (let t of e.implicitFirstChars) o.add(t);
		let s = /* @__PURE__ */ new Map();
		for (let e of o) s.set(e, n.filter((t) => t.implicitFirstChars === null || t.implicitFirstChars.indexOf(e) !== -1));
		let c = r.scalar["tag:yaml.org,2002:str"];
		if (!c) throw Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
		this.tags = t, this.implicitScalarTags = n, this.implicitScalarByFirstChar = s, this.implicitScalarAnyFirstChar = a, this.defaultScalarTag = c, this.defaultSequenceTag = r.sequence["tag:yaml.org,2002:seq"], this.defaultMappingTag = r.mapping["tag:yaml.org,2002:map"], this.exact = r, this.prefix = i;
	}
	lookupScalarTag(e) {
		let t = this.exact.scalar[e];
		if (t) return t;
		for (let t of this.prefix.scalar) if (e.startsWith(t.tagName)) return t;
	}
	lookupSequenceTag(e) {
		let t = this.exact.sequence[e];
		if (t) return t;
		for (let t of this.prefix.sequence) if (e.startsWith(t.tagName)) return t;
	}
	lookupMappingTag(e) {
		let t = this.exact.mapping[e];
		if (t) return t;
		for (let t of this.prefix.mapping) if (e.startsWith(t.tagName)) return t;
	}
	resolveImplicitScalarTag(e) {
		let t = this.implicitScalarByFirstChar.get(e.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let n of t) {
			let t = n.resolve(e, !1, n.tagName);
			if (t !== k) return {
				value: t,
				tag: n
			};
		}
		let n = this.defaultScalarTag;
		return {
			value: n.resolve(e, !1, n.tagName),
			tag: n
		};
	}
	withTags(...t) {
		let n = [];
		for (let e of t) n = n.concat(e);
		return new e([...this.tags, ...n]);
	}
}, bn = new yn([
	ct,
	ln,
	mn
]);
new yn([
	...bn.tags,
	dt,
	yt,
	Mt,
	Kt
]);
var xn = new yn([
	...bn.tags,
	ut,
	gt,
	Dt,
	Vt
]), Sn = new yn([
	...bn.tags,
	pt,
	St,
	It,
	Zt,
	cn,
	Qt,
	nn,
	fn,
	pn,
	hn
]).withTags({
	...It,
	resolve: (e, t, n) => {
		let r = It.resolve(e, t, n);
		return r === k ? Dt.resolve(e, t, n) : r;
	}
}, {
	...Zt,
	resolve: (e, t, n) => {
		let r = Zt.resolve(e, t, n);
		return r === k ? Vt.resolve(e, t, n) : r;
	}
});
st("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || un(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function Cn(e) {
	if (Array.isArray(e)) {
		let t = Array.prototype.slice.call(e);
		for (let e = 0; e < t.length; e++) {
			if (Array.isArray(t[e])) return null;
			typeof t[e] == "object" && Object.prototype.toString.call(t[e]) === "[object Object]" && (t[e] = "[object Object]");
		}
		return String(t);
	}
	return typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" ? "[object Object]" : String(e);
}
st("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: un,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = Cn(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = Cn(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var wn = {
	maxLength: 79,
	indent: 1,
	linesBefore: 3,
	linesAfter: 2
};
function Tn(e, t, n, r, i) {
	let a = "", o = "", s = Math.floor(i / 2) - 1;
	return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
		str: a + e.slice(t, n).replace(/\t/g, "→") + o,
		pos: r - t + a.length
	};
}
function En(e, t) {
	return " ".repeat(Math.max(t - e.length, 0)) + e;
}
function Dn(e, t) {
	if (!e.buffer) return null;
	let n = {
		...wn,
		...t
	}, r = /\r?\n|\r|\0/g, i = [0], a = [], o, s = -1;
	for (; o = r.exec(e.buffer);) a.push(o.index), i.push(o.index + o[0].length), e.position <= o.index && s < 0 && (s = i.length - 2);
	s < 0 && (s = i.length - 1);
	let c = "", l = Math.min(e.line + n.linesAfter, a.length).toString().length, u = n.maxLength - (n.indent + l + 3);
	for (let t = 1; t <= n.linesBefore && !(s - t < 0); t++) {
		let r = Tn(e.buffer, i[s - t], a[s - t], e.position - (i[s] - i[s - t]), u);
		c = `${" ".repeat(n.indent)}${En((e.line - t + 1).toString(), l)} | ${r.str}\n${c}`;
	}
	let d = Tn(e.buffer, i[s], a[s], e.position, u);
	c += `${" ".repeat(n.indent)}${En((e.line + 1).toString(), l)} | ${d.str}\n`, c += `${"-".repeat(n.indent + l + 3 + d.pos)}^\n`;
	for (let t = 1; t <= n.linesAfter && !(s + t >= a.length); t++) {
		let r = Tn(e.buffer, i[s + t], a[s + t], e.position - (i[s] - i[s + t]), u);
		c += `${" ".repeat(n.indent)}${En((e.line + t + 1).toString(), l)} | ${r.str}\n`;
	}
	return c.replace(/\n$/, "");
}
function On(e, t) {
	let n = "";
	return e.mark ? (e.mark.name && (n += `in "${e.mark.name}" `), n += `(${e.mark.line + 1}:${e.mark.column + 1})`, !t && e.mark.snippet && (n += `\n\n${e.mark.snippet}`), `${e.reason} ${n}`) : e.reason;
}
var j = class e extends Error {
	constructor(e, t) {
		super(), O(this, "reason", void 0), O(this, "mark", void 0), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = On(this, !1), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
	}
	toString(e) {
		return `${this.name}: ${On(this, e)}`;
	}
	static throwAt(t, n, r, i = "") {
		let a = 0, o = 0;
		for (let e = 0; e < n; e++) {
			let n = t.charCodeAt(e);
			n === 10 ? (a++, o = e + 1) : n === 13 && (a++, t.charCodeAt(e + 1) === 10 && e++, o = e + 1);
		}
		let s = {
			name: i,
			buffer: t,
			position: n,
			line: a,
			column: n - o
		};
		throw s.snippet = Dn(s), new e(r, s);
	}
}, M = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, N = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, P = {
	BLOCK: 1,
	FLOW: 2
}, F = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
}, kn = -1;
function An(e) {
	switch (e) {
		case 48: return "\0";
		case 97: return "\x07";
		case 98: return "\b";
		case 116:
		case 9: return "	";
		case 110: return "\n";
		case 118: return "\v";
		case 102: return "\f";
		case 114: return "\r";
		case 101: return "\x1B";
		case 32: return " ";
		case 34: return "\"";
		case 47: return "/";
		case 92: return "\\";
		case 78: return "";
		case 95: return "\xA0";
		case 76: return "\u2028";
		case 80: return "\u2029";
		default: return "";
	}
}
var jn = Array(256), Mn = Array(256);
for (let e = 0; e < 256; e++) jn[e] = +!!An(e), Mn[e] = An(e);
function Nn(e) {
	return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
}
function Pn(e) {
	return e >= 48 && e <= 57 ? e - 48 : (e | 32) - 87;
}
function Fn(e) {
	return e === 120 ? 2 : e === 117 ? 4 : 8;
}
function In(e, t, n) {
	let r = 0;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n === 10) r++, t++;
		else if (n === 13) r++, t++, e.charCodeAt(t) === 10 && t++;
		else if (n === 32 || n === 9) t++;
		else break;
	}
	return {
		position: t,
		breaks: r
	};
}
function Ln(e) {
	return e === 1 ? " " : "\n".repeat(e - 1);
}
function Rn(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = In(e, i, n);
			r += Ln(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, o);
}
function zn(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 39) r += e.slice(a, i) + "'", i += 2, a = o = i;
		else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = In(e, i, n);
			r += Ln(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function Bn(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 92) {
			r += e.slice(a, i), i++;
			let t = e.charCodeAt(i);
			if (t === 10 || t === 13) i = In(e, i, n).position;
			else if (t < 256 && jn[t]) r += Mn[t], i++;
			else {
				let n = Fn(t), a = 0;
				for (; n > 0; n--) {
					i++;
					let t = Pn(e.charCodeAt(i));
					a = (a << 4) + t;
				}
				r += Nn(a), i++;
			}
			a = o = i;
		} else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = In(e, i, n);
			r += Ln(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function Vn(e, t, n, r, i, a) {
	let o = r < 0 ? 0 : r, s = e.slice(t, n).replace(/\r\n?/g, "\n"), c = s === "" ? [] : (s.endsWith("\n") ? s.slice(0, -1) : s).split("\n"), l = "", u = !1, d = 0, f = !1;
	for (let e of c) {
		let t = 0;
		for (; t < o && e.charCodeAt(t) === 32;) t++;
		if (r < 0 || t >= e.length) {
			d++;
			continue;
		}
		let n = e.slice(o), i = n.charCodeAt(0);
		a ? i === 32 || i === 9 ? (f = !0, l += "\n".repeat(u ? 1 + d : d)) : f ? (f = !1, l += "\n".repeat(d + 1)) : d === 0 ? u && (l += " ") : l += "\n".repeat(d) : l += "\n".repeat(u ? 1 + d : d), l += n, u = !0, d = 0;
	}
	return i === F.KEEP ? l += "\n".repeat(u ? 1 + d : d) : i !== F.STRIP && u && (l += "\n"), l;
}
function Hn(e, t) {
	if (t.valueStart === kn) return "";
	let { valueStart: n, valueEnd: r } = t;
	if (t.fast) return e.slice(n, r);
	switch (t.style) {
		case N.SINGLE_QUOTED: return zn(e, n, r);
		case N.DOUBLE_QUOTED: return Bn(e, n, r);
		case N.LITERAL_BLOCK: return Vn(e, n, r, t.indent, t.chomping, !1);
		case N.FOLDED_BLOCK: return Vn(e, n, r, t.indent, t.chomping, !0);
		default: return Rn(e, n, r);
	}
}
var Un = Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
}), Wn = "-#;/?:@&=+$_.~*'()", Gn = Wn + "!,[]", Kn = "0123456789ABCDEF";
function I(e) {
	return "%" + Kn[e >> 4] + Kn[e & 15];
}
function qn(e, t) {
	let n = t ? Wn : Gn, r = "";
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		i >= 48 && i <= 57 || i >= 65 && i <= 90 || i >= 97 && i <= 122 || n.includes(e[t]) ? r += e[t] : (i >= 55296 && i <= 56319 && (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++t) & 1023)), r += i < 128 ? I(i) : i < 2048 ? I(192 | i >> 6) + I(128 | i & 63) : i < 65536 ? I(224 | i >> 12) + I(128 | i >> 6 & 63) + I(128 | i & 63) : I(240 | i >> 18) + I(128 | i >> 12 & 63) + I(128 | i >> 6 & 63) + I(128 | i & 63));
	}
	return r;
}
function Jn(e) {
	let t = "", n = 0;
	for (; n < e.length;) {
		if (e.charCodeAt(n) !== 37) {
			t += e[n++];
			continue;
		}
		let r = parseInt(e.slice(n + 1, n + 3), 16);
		if (n += 3, r >= 192) {
			let t = r < 224 ? 1 : r < 240 ? 2 : 3;
			for (r &= (1 << 6 - t) - 1; t-- > 0;) r = r << 6 | parseInt(e.slice(n + 1, n + 3), 16) & 63, n += 3;
		}
		r < 65536 ? t += String.fromCharCode(r) : (r -= 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023));
	}
	return t;
}
function Yn(e, t) {
	if (e.startsWith("!<") && e.endsWith(">")) return Jn(e.slice(2, -1));
	let n = e.indexOf("!", 1), r = n === -1 ? "!" : e.slice(0, n + 1);
	return Jn(t?.[r] ?? Un[r] ?? r) + Jn(e.slice(r.length));
}
function Xn(e) {
	let t = e;
	return t.charCodeAt(0) === 33 ? (t = t.slice(1), `!${qn(t, !0)}`) : t.slice(0, 18) === "tag:yaml.org,2002:" ? `!!${qn(t.slice(18), !0)}` : `!<${qn(t, !1)}>`;
}
var L = -1, Zn = "tag:yaml.org,2002:merge", Qn = {
	filename: "",
	schema: xn,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
};
function $n(e) {
	return "tagStart" in e && e.tagStart !== L ? e.tagStart : "anchorStart" in e && e.anchorStart !== L ? e.anchorStart : "valueStart" in e && e.valueStart !== L ? e.valueStart : "start" in e ? e.start : 0;
}
function R(e, t) {
	j.throwAt(e.source, e.position, t, e.filename);
}
function er(e, t, n, r) {
	try {
		return n.finalize(r);
	} catch (n) {
		if (n instanceof j) throw n;
		j.throwAt(e.source, t, n instanceof Error ? n.message : String(n), e.filename);
	}
}
function tr(e, t) {
	let n = Hn(e.source, t), r = t.tagStart === L ? "" : e.source.slice(t.tagStart, t.tagEnd), i = e.schema.defaultScalarTag;
	if (r !== "") {
		if (r === "!") return {
			value: n,
			tag: i
		};
		let t = Yn(r, e.tagHandlers), a = e.schema.lookupScalarTag(t);
		if (a) {
			let r = a.resolve(n, !0, t);
			return r === k && R(e, `cannot resolve a node with !<${t}> explicit tag`), {
				value: r,
				tag: a
			};
		}
		let o = e.schema.lookupMappingTag(t) ?? e.schema.lookupSequenceTag(t);
		if (o) {
			n !== "" && R(e, `cannot resolve a node with !<${t}> explicit tag`);
			let r = o.create(t);
			return {
				value: o.carrierIsResult ? r : er(e, e.position, o, r),
				tag: o
			};
		}
		R(e, `unknown scalar tag !<${t}>`);
	}
	return t.style === N.PLAIN ? e.schema.resolveImplicitScalarTag(n) : {
		value: i.resolve(n, !1, i.tagName),
		tag: i
	};
}
function nr(e, t, n) {
	let r = t.tagStart === L ? "" : e.source.slice(t.tagStart, t.tagEnd);
	return r === "" || r === "!" ? n : Yn(r, e.tagHandlers);
}
function rr(e) {
	return e.nodeKind === "mapping";
}
function ir(e) {
	e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && R(e, `merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`);
}
function ar(e, t, n, r) {
	ir(e);
	for (let i of r.keys(n)) {
		if (ir(e), t.tag.has(t.value, i)) continue;
		let a = t.tag.addPair(t.value, i, r.get(n, i));
		a && R(e, a), t.overridable ??= /* @__PURE__ */ new Set(), t.overridable.add(i);
	}
}
function or(e, t, n, r) {
	if (e.position = t.keyPosition, rr(r)) ar(e, t, n, r);
	else if (r.nodeKind === "sequence" && Array.isArray(n)) {
		n.length > 100 && R(e, "abnormal merge sequence size");
		for (let r of n) {
			let n = e.nodeTags.get(r);
			n || R(e, "cannot merge mappings; the provided source object is unacceptable"), ar(e, t, r, n);
		}
	} else R(e, "cannot merge mappings; the provided source object is unacceptable");
}
function sr(e, t, n, r, i) {
	if (e.position = t.keyPosition, t.keyIsMerge) {
		or(e, t, r, i);
		return;
	}
	!e.json && t.tag.has(t.value, n) && !t.overridable?.has(n) && R(e, "duplicated mapping key");
	let a = t.tag.addPair(t.value, n, r);
	a && R(e, a), t.overridable?.delete(n);
}
function cr(e, t, n) {
	let r = e.frames[e.frames.length - 1];
	if (r.kind === "document") r.value = t, r.hasValue = !0;
	else if (r.kind === "sequence") {
		rr(n) && e.nodeTags.set(t, n);
		let i = r.tag.addItem(r.value, t, r.index++);
		i && R(e, i);
	} else if (r.hasKey) {
		let i = r.key;
		r.key = void 0, r.hasKey = !1, sr(e, r, i, t, n);
	} else r.key = t, r.keyPosition = e.position, r.hasKey = !0, r.keyIsMerge = n.tagName === Zn;
}
function lr(e, t, n, r, i) {
	if (t.anchorStart !== L) {
		let a = {
			value: n,
			tag: r,
			isValueFinal: i
		};
		return e.anchors.set(e.source.slice(t.anchorStart, t.anchorEnd), a), a;
	}
	return null;
}
function ur(e, t) {
	let n = {
		...Qn,
		...t,
		events: e,
		documents: [],
		eventIndex: 0,
		position: 0,
		frames: [],
		anchors: /* @__PURE__ */ new Map(),
		nodeTags: /* @__PURE__ */ new Map(),
		tagHandlers: Object.create(null),
		totalMergeKeys: 0,
		aliasCount: 0
	};
	for (; n.eventIndex < n.events.length;) {
		let e = n.events[n.eventIndex++];
		switch (n.position = $n(e), e.type) {
			case M.DOCUMENT:
				n.anchors = /* @__PURE__ */ new Map(), n.nodeTags = /* @__PURE__ */ new Map(), n.aliasCount = 0, n.tagHandlers = Object.create(null);
				for (let t of e.directives) t.kind === "tag" && (n.tagHandlers[t.handle] = t.prefix);
				n.frames.push({
					kind: "document",
					position: n.position,
					value: void 0,
					hasValue: !1
				});
				break;
			case M.SCALAR: {
				let { value: t, tag: r } = tr(n, e);
				lr(n, e, t, r, !0), cr(n, t, r);
				break;
			}
			case M.SEQUENCE: {
				let t = nr(n, e, "tag:yaml.org,2002:seq"), r = n.schema.lookupSequenceTag(t);
				r || R(n, `unknown sequence tag !<${t}>`);
				let i = r.create(t), a = lr(n, e, i, r, r.carrierIsResult);
				n.frames.push({
					kind: "sequence",
					position: n.position,
					value: i,
					tag: r,
					anchor: a,
					index: 0
				});
				break;
			}
			case M.MAPPING: {
				let t = nr(n, e, "tag:yaml.org,2002:map"), r = n.schema.lookupMappingTag(t);
				r || R(n, `unknown mapping tag !<${t}>`);
				let i = r.create(t), a = lr(n, e, i, r, r.carrierIsResult);
				n.frames.push({
					kind: "mapping",
					position: n.position,
					value: i,
					tag: r,
					anchor: a,
					key: void 0,
					keyPosition: n.position,
					hasKey: !1,
					keyIsMerge: !1,
					overridable: null
				});
				break;
			}
			case M.ALIAS: {
				n.maxAliases !== -1 && ++n.aliasCount > n.maxAliases && R(n, `aliases exceeded maxAliases (${n.maxAliases})`);
				let t = n.source.slice(e.anchorStart, e.anchorEnd), r = n.anchors.get(t);
				r || R(n, `unidentified alias "${t}"`), r.isValueFinal || R(n, `recursive alias "${t}" is not supported for tag ${r.tag.tagName} because it uses finalize()`), cr(n, r.value, r.tag);
				break;
			}
			case M.POP: {
				let e = n.frames.pop();
				if (e.kind === "mapping" && e.hasKey && (n.position = e.keyPosition, R(n, "incomplete mapping pair in event stream")), e.kind === "document") n.documents.push(e.value);
				else {
					let t = e.tag.carrierIsResult ? e.value : er(n, e.position, e.tag, e.value);
					e.anchor && (e.anchor.value = t, e.anchor.isValueFinal = !0), cr(n, t, e.tag);
				}
				break;
			}
		}
	}
	return n.documents;
}
var z = -1, dr = Object.prototype.hasOwnProperty, B = 1, fr = 2, pr = 3, mr = 4, hr = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, gr = /[,\[\]{}]/, _r = /^(?:!|!!|![0-9A-Za-z-]+!)$/, vr = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, yr = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`, br = RegExp(`^(?:${vr})*$`), xr = RegExp(`^(?:${yr})+$`), Sr = RegExp(`^(?:!(?:${vr})*|${yr}(?:${vr})*)$`), Cr = {
	filename: "",
	maxDepth: 100
};
function wr(e, t, n) {
	e.events.push({
		type: M.DOCUMENT,
		explicitStart: t,
		explicitEnd: n,
		directives: e.directives
	});
}
function Tr(e, t, n, r, i, a, o) {
	e.events.push({
		type: M.SEQUENCE,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function Er(e, t, n, r, i, a, o) {
	e.events.push({
		type: M.MAPPING,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function Dr(e, t) {
	e.events.splice(t.eventsLength, 0, {
		type: M.MAPPING,
		start: t.position,
		anchorStart: z,
		anchorEnd: z,
		tagStart: z,
		tagEnd: z,
		style: P.FLOW
	});
}
function Or(e, t, n, r, i, a, o, s, c = F.CLIP, l = -1, u = !1) {
	e.events.push({
		type: M.SCALAR,
		valueStart: t,
		valueEnd: n,
		anchorStart: r,
		anchorEnd: i,
		tagStart: a,
		tagEnd: o,
		style: s,
		chomping: c,
		indent: l,
		fast: u
	});
}
function kr(e, t, n) {
	e.events.push({
		type: M.ALIAS,
		anchorStart: t,
		anchorEnd: n
	});
}
function Ar(e) {
	e.events.push({ type: M.POP });
}
function V(e) {
	Or(e, z, z, z, z, z, z, N.PLAIN);
}
function jr() {
	return {
		anchorStart: z,
		anchorEnd: z,
		tagStart: z,
		tagEnd: z
	};
}
function Mr(e) {
	return {
		position: e.position,
		line: e.line,
		lineStart: e.lineStart,
		lineIndent: e.lineIndent,
		firstTabInLine: e.firstTabInLine,
		eventsLength: e.events.length
	};
}
function Nr(e, t) {
	e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.events.length = t.eventsLength;
}
function H(e, t) {
	j.throwAt(e.input.slice(0, e.length), e.position, t, e.filename);
}
function U(e) {
	return e === 10 || e === 13;
}
function Pr(e) {
	return e === 9 || e === 32;
}
function W(e) {
	return Pr(e) || U(e);
}
function G(e) {
	return e === 0 || W(e);
}
function K(e) {
	return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function Fr(e) {
	return e >= 48 && e <= 57 ? e - 48 : -1;
}
function Ir(e) {
	if (e >= 48 && e <= 57) return e - 48;
	let t = e | 32;
	return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function Lr(e) {
	return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function Rr(e) {
	return e === 48 || e === 97 || e === 98 || e === 116 || e === 9 || e === 110 || e === 118 || e === 102 || e === 114 || e === 101 || e === 32 || e === 34 || e === 47 || e === 92 || e === 78 || e === 95 || e === 76 || e === 80;
}
function zr(e) {
	e.input.charCodeAt(e.position) === 10 ? e.position++ : (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++), e.line++, e.lineStart = e.position, e.lineIndent = 0, e.firstTabInLine = -1;
}
function q(e, t) {
	let n = 0, r = e.input.charCodeAt(e.position), i = e.position === e.lineStart || W(e.input.charCodeAt(e.position - 1));
	for (; r !== 0;) {
		for (; Pr(r);) i = !0, r === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), r = e.input.charCodeAt(++e.position);
		if (t && i && r === 35) do
			r = e.input.charCodeAt(++e.position);
		while (!U(r) && r !== 0);
		if (!U(r)) break;
		for (zr(e), n++, i = !0, r = e.input.charCodeAt(e.position); r === 32;) e.lineIndent++, r = e.input.charCodeAt(++e.position);
	}
	return n;
}
function Br(e, t = e.position) {
	let n = e.input.charCodeAt(t);
	if ((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2)) {
		let n = e.input.charCodeAt(t + 3);
		return n === 0 || W(n);
	}
	return !1;
}
function Vr(e) {
	e.position === e.lineStart && e.input.charCodeAt(e.position) === 65279 && (e.position++, e.lineStart = e.position);
}
function Hr(e) {
	if (e.position !== e.lineStart) return !1;
	if (Br(e)) return !0;
	if (e.input.charCodeAt(e.position) !== 65279) return !1;
	let t = Mr(e);
	Vr(e), q(e, !0);
	let n = e.input.charCodeAt(e.position), r = e.position === e.lineStart && (n === 37 || n === 45 && Br(e));
	return Nr(e, t), r;
}
function Ur(e) {
	let t = e.input.charCodeAt(e.position);
	for (; t !== 0 && !U(t);) t = e.input.charCodeAt(++e.position);
}
function Wr(e, t, n) {
	let r = hr.exec(e.input.slice(t, n));
	r !== null && (e.position = t + r.index + r[0].length - 1, H(e, "the stream contains non-printable characters"));
}
function Gr(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 33) return !1;
	t.tagStart !== z && H(e, "duplication of a tag property");
	let r = e.position, i = !1, a = !1, o = "!", s = e.input.charCodeAt(++e.position);
	s === 60 ? (i = !0, s = e.input.charCodeAt(++e.position)) : s === 33 && (a = !0, o = "!!", s = e.input.charCodeAt(++e.position));
	let c = e.position, l;
	if (i) {
		for (; s !== 0 && s !== 62;) s = e.input.charCodeAt(++e.position);
		s !== 62 && H(e, "unexpected end of the stream within a verbatim tag"), l = e.input.slice(c, e.position), e.position++;
	} else {
		for (; s !== 0 && !W(s) && !(n && K(s));) s === 33 && (a ? H(e, "tag suffix cannot contain exclamation marks") : (o = e.input.slice(c - 1, e.position + 1), _r.test(o) || H(e, "named tag handle cannot contain such characters"), a = !0, c = e.position + 1)), s = e.input.charCodeAt(++e.position);
		l = e.input.slice(c, e.position), gr.test(l) && H(e, "tag suffix cannot contain flow indicator characters");
	}
	return l && !(i ? br.test(l) : xr.test(l)) && H(e, `tag name cannot contain such characters: ${l}`), !i && o !== "!" && o !== "!!" && !dr.call(e.tagHandlers, o) && H(e, `undeclared tag handle "${o}"`), t.tagStart = r, t.tagEnd = e.position, !0;
}
function Kr(e, t) {
	if (e.input.charCodeAt(e.position) !== 38) return !1;
	t.anchorStart !== z && H(e, "duplication of an anchor property"), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !W(e.input.charCodeAt(e.position)) && !K(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && H(e, "name of an anchor node must contain at least one character"), t.anchorStart = n, t.anchorEnd = e.position, !0;
}
function qr(e, t) {
	if (e.input.charCodeAt(e.position) !== 42) return !1;
	(t.anchorStart !== z || t.tagStart !== z) && H(e, "alias node should not have any properties"), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !W(e.input.charCodeAt(e.position)) && !K(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && H(e, "name of an alias node must contain at least one character"), kr(e, n, e.position), !0;
}
function Jr(e, t) {
	q(e, !1), e.lineIndent < t && H(e, "deficient indentation");
}
function Yr(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 39) return !1;
	e.position++;
	let r = e.position, i = !0;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let a = e.input.charCodeAt(e.position);
		if (a === 39) {
			if (e.input.charCodeAt(e.position + 1) === 39) {
				i = !1, e.position += 2;
				continue;
			}
			let t = e.position;
			return e.position++, Or(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, N.SINGLE_QUOTED, F.CLIP, -1, i), !0;
		}
		U(a) ? (i = !1, Jr(e, t)) : e.position === e.lineStart && Br(e) ? H(e, "unexpected end of the document within a single quoted scalar") : a !== 9 && a < 32 ? H(e, "expected valid JSON character") : e.position++;
	}
	H(e, "unexpected end of the stream within a single quoted scalar");
}
function Xr(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 34) return !1;
	e.position++;
	let r = e.position, i = !0;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let a = e.input.charCodeAt(e.position);
		if (a === 34) {
			let t = e.position;
			return e.position++, Or(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, N.DOUBLE_QUOTED, F.CLIP, -1, i), !0;
		}
		if (a === 92) {
			i = !1;
			let n = e.input.charCodeAt(++e.position);
			if (U(n)) Jr(e, t);
			else if (Rr(n)) e.position++;
			else {
				let t = Lr(n);
				for (t === 0 && H(e, "unknown escape sequence"); t-- > 0;) e.position++, Ir(e.input.charCodeAt(e.position)) < 0 && H(e, "expected hexadecimal character");
				e.position++;
			}
		} else U(a) ? (i = !1, Jr(e, t)) : e.position === e.lineStart && Br(e) ? H(e, "unexpected end of the document within a double quoted scalar") : a !== 9 && a < 32 ? H(e, "expected valid JSON character") : e.position++;
	}
	H(e, "unexpected end of the stream within a double quoted scalar");
}
function Zr(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = F.CLIP, a = -1, o = !1;
	if (r !== 124 && r !== 62) return !1;
	let s = r === 124 ? N.LITERAL_BLOCK : N.FOLDED_BLOCK;
	for (e.position++; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.input.charCodeAt(e.position), r = Fr(n);
		if (n === 43 || n === 45) i !== F.CLIP && H(e, "repeat of a chomping mode identifier"), i = n === 43 ? F.KEEP : F.STRIP, e.position++;
		else if (r >= 0) r === 0 && H(e, "bad explicit indentation width of a block scalar; it cannot be less than one"), o && H(e, "repeat of an indentation width identifier"), a = t + r - 1, o = !0, e.position++;
		else break;
	}
	let c = !1;
	for (; Pr(e.input.charCodeAt(e.position));) c = !0, e.position++;
	c && e.input.charCodeAt(e.position) === 35 && Ur(e), U(e.input.charCodeAt(e.position)) ? zr(e) : e.input.charCodeAt(e.position) !== 0 && H(e, "a line break is expected");
	let l = o ? a : -1, u = 0, d = e.position, f = e.position;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.position, r = 0;
		for (; e.input.charCodeAt(n + r) === 32;) r++;
		let i = e.input.charCodeAt(n + r);
		if (i === 0) {
			l >= 0 ? r > l && (f = n + r) : r > 0 && (f = n + r);
			break;
		}
		if (Hr(e)) break;
		if (!o && l === -1 && U(i) && (u = Math.max(u, r)), !o && l === -1 && !U(i) && (i === 9 && r < t && (e.position = n + r, H(e, "tab characters must not be used in indentation")), r >= t && r < u && (e.position = n + r, H(e, "bad indentation of a mapping entry"))), l === -1 && i !== 0 && !U(i) && r < t) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		!o && i !== 0 && !U(i) && l === -1 && (l = r);
		let a = l === -1 ? t + 1 : l;
		if (i !== 0 && !U(i) && r < a) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		Ur(e), f = e.position, U(e.input.charCodeAt(e.position)) && (zr(e), f = e.position);
	}
	return Wr(e, d, f), Or(e, d, f, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, s, i, l), !0;
}
function Qr(e, t) {
	let n = e.input.charCodeAt(e.position), r = t === B;
	if (n === 0 || W(n) || n === 35 || n === 38 || n === 42 || n === 33 || n === 124 || n === 62 || n === 39 || n === 34 || n === 37 || n === 64 || n === 96 || K(n)) return !1;
	if (n === 63 || n === 45) {
		let t = e.input.charCodeAt(e.position + 1);
		if (G(t) || r && K(t)) return !1;
	}
	return !0;
}
function $r(e, t, n, r) {
	if (!Qr(e, n)) return !1;
	let i = e.position, a = e.position, o = e.input.charCodeAt(e.position), s = n === B, c = !1;
	for (; o !== 0 && !Hr(e);) {
		if (o === 58) {
			let t = e.input.charCodeAt(e.position + 1);
			if (G(t) || s && K(t)) break;
		} else if (o === 35) {
			if (W(e.input.charCodeAt(e.position - 1))) break;
		} else if (s && K(o)) break;
		else if (U(o)) {
			let n = e.position, r = e.line, i = e.lineStart, a = e.lineIndent;
			if (q(e, !1), e.lineIndent >= t) {
				c = !0, o = e.input.charCodeAt(e.position);
				continue;
			}
			e.position = n, e.line = r, e.lineStart = i, e.lineIndent = a;
			break;
		}
		Pr(o) || (a = e.position + 1), o = e.input.charCodeAt(++e.position);
	}
	return a !== i && (Wr(e, i, a), Or(e, i, a, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, N.PLAIN, F.CLIP, -1, !c), !0);
}
function ei(e, t) {
	let n = e.line;
	q(e, !0), (e.line > n && e.lineIndent < t || e.firstTabInLine !== -1 && e.lineIndent < t) && H(e, "deficient indentation");
}
function ti(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = r === 123, a = e.position, o = !0;
	if (r !== 91 && r !== 123) return !1;
	let s = i ? 125 : 93;
	for (i ? Er(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, P.FLOW) : Tr(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, P.FLOW), e.position++; e.input.charCodeAt(e.position) !== 0;) {
		ei(e, t);
		let n = e.input.charCodeAt(e.position);
		if (n === s) return e.position++, Ar(e), !0;
		o ? n === 44 && H(e, "expected the node content, but found ','") : H(e, "missed comma between flow collection entries");
		let r = !1, a = !1;
		n === 63 && W(e.input.charCodeAt(e.position + 1)) && (r = a = !0, e.position += 1, ei(e, t));
		let c = e.line, l = Mr(e), u = ii(e, t, B, !1, !0);
		ei(e, t), n = e.input.charCodeAt(e.position), (i || a || e.line === c) && n === 58 ? (r = !0, e.position++, ei(e, t), i || Dr(e, l), u || V(e), ii(e, t, B, !1, !0) || V(e), ei(e, t), i || Ar(e)) : i && r ? (u || V(e), V(e)) : i ? V(e) : r && (Dr(e, l), u || V(e), V(e), Ar(e)), n = e.input.charCodeAt(e.position), n === 44 ? (o = !0, e.position++) : o = !1;
	}
	H(e, "unexpected end of the stream within a flow collection");
}
function ni(e, t, n) {
	if (e.firstTabInLine !== -1 || e.input.charCodeAt(e.position) !== 45 || !G(e.input.charCodeAt(e.position + 1))) return !1;
	for (Tr(e, e.position, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, P.BLOCK); e.input.charCodeAt(e.position) === 45 && G(e.input.charCodeAt(e.position + 1));) {
		e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, H(e, "tab characters must not be used in indentation"));
		let n = e.line;
		e.position++;
		let r = q(e, !0) > 0;
		if (e.firstTabInLine !== -1 && e.input.charCodeAt(e.position) === 45 && G(e.input.charCodeAt(e.position + 1)) && H(e, "bad indentation of a sequence entry"), r && e.lineIndent <= t ? V(e) : ii(e, t, pr, !1, !0), q(e, !0), e.lineIndent < t || e.position >= e.length) break;
		e.lineIndent > t && H(e, "bad indentation of a sequence entry"), e.line === n && e.input.charCodeAt(e.position) === 45 && G(e.input.charCodeAt(e.position + 1)) && H(e, "bad indentation of a sequence entry");
	}
	return Ar(e), !0;
}
function ri(e, t, n, r) {
	let i = !1, a = !1, o = !1, s = !1;
	if (e.firstTabInLine !== -1) return !1;
	let c = e.input.charCodeAt(e.position);
	for (; c !== 0;) {
		!i && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, H(e, "tab characters must not be used in indentation"));
		let l = e.input.charCodeAt(e.position + 1), u = e.line;
		if ((c === 63 || c === 58) && G(l)) o ||= (Er(e, e.position, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, P.BLOCK), !0), c === 63 ? (i && V(e), a = !0, i = !0) : (i || (V(e), a = !0), i = !1), e.position += 1, s = !0;
		else {
			i &&= (V(e), !1);
			let t = Mr(e);
			if (!ii(e, n, fr, !1, !0)) break;
			if (e.line === u) {
				for (c = e.input.charCodeAt(e.position); Pr(c);) c = e.input.charCodeAt(++e.position);
				if (c === 58) c = e.input.charCodeAt(++e.position), G(c) || H(e, "a whitespace character is expected after the key-value separator within a block mapping"), o ||= (e.events.splice(t.eventsLength, 0, {
					type: M.MAPPING,
					start: t.position,
					anchorStart: r.anchorStart,
					anchorEnd: r.anchorEnd,
					tagStart: r.tagStart,
					tagEnd: r.tagEnd,
					style: P.BLOCK
				}), !0), a = !0, i = !1, s = !1;
				else if (a) H(e, "expected ':' after a mapping key");
				else return r.anchorStart !== z || r.tagStart !== z ? (Nr(e, t), !1) : !0;
			} else if (a) H(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
			else return r.anchorStart !== z || r.tagStart !== z ? (Nr(e, t), !1) : !0;
		}
		if (ii(e, t, mr, !0, s) && (s = !1), i || (s &&= (V(e), !1)), q(e, !0), c = e.input.charCodeAt(e.position), (e.line === u || e.lineIndent > t) && c !== 0) H(e, "bad indentation of a mapping entry");
		else if (e.lineIndent < t) break;
	}
	return a ? (i && V(e), o && Ar(e), !0) : !1;
}
function ii(e, t, n, r, i, a = !0) {
	e.depth >= e.maxDepth && H(e, `nesting exceeded maxDepth (${e.maxDepth})`), e.depth++;
	let o = 1, s = !1, c = !1, l = null, u = jr(), d = n === mr || n === pr, f = d, p = d;
	if (r && q(e, !0) && (s = !0, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1), o === 1) for (;;) {
		let r = e.input.charCodeAt(e.position), i = Mr(e);
		if (s && o !== 1 && (r === 33 || r === 38)) break;
		if (s && p && (u.tagStart !== z || u.anchorStart !== z) && (r === 33 || r === 38)) {
			let n = Mr(e), r = t + 1;
			if (ri(e, e.position - e.lineStart, r, u) && e.events[n.eventsLength]?.type === M.MAPPING) return e.depth--, !0;
			Nr(e, n);
		}
		if (s && (r === 33 && u.tagStart !== z || r === 38 && u.anchorStart !== z) || !Gr(e, u, n === B) && !Kr(e, u)) break;
		l === null && (l = i), q(e, !0) ? (s = !0, f = p, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1) : f = !1;
	}
	if (f &&= s || i, o === 1 || n === mr) {
		let r = n === B || n === fr ? t : t + 1, i = e.position - e.lineStart;
		if (o === 1) {
			if (f && (ni(e, i, u) || ri(e, i, r, u)) || ti(e, r, u)) c = !0;
			else {
				let t = e.input.charCodeAt(e.position);
				if (l !== null && a && p && !f && t !== 124 && t !== 62) {
					let t = Mr(e), n = l.position - l.lineStart;
					Nr(e, l), ri(e, n, r, jr()) && e.events[t.eventsLength]?.type === M.MAPPING ? c = !0 : Nr(e, t);
				}
				!c && (d && Zr(e, r, u) || Yr(e, r, u) || Xr(e, r, u) || qr(e, u) || $r(e, r, n, u)) && (c = !0);
			}
		} else o === 0 && (c = f && ni(e, i, u));
	}
	return d &&= !c, !c && (u.anchorStart !== z || u.tagStart !== z || d) && (Or(e, z, z, u.anchorStart, u.anchorEnd, u.tagStart, u.tagEnd, N.PLAIN), c = !0), e.depth--, c || u.anchorStart !== z || u.tagStart !== z;
}
function ai(e) {
	if (e.lineIndent > 0 || e.input.charCodeAt(e.position) !== 37) return !1;
	e.position++;
	let t = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !W(e.input.charCodeAt(e.position));) e.position++;
	let n = e.input.slice(t, e.position), r = [];
	for (n.length === 0 && H(e, "directive name must not be less than one character in length"); e.input.charCodeAt(e.position) !== 0 && !U(e.input.charCodeAt(e.position));) {
		for (; Pr(e.input.charCodeAt(e.position));) e.position++;
		if (e.input.charCodeAt(e.position) === 35 || U(e.input.charCodeAt(e.position)) || e.input.charCodeAt(e.position) === 0) break;
		let t = e.position;
		for (; e.input.charCodeAt(e.position) !== 0 && !W(e.input.charCodeAt(e.position));) e.position++;
		r.push(e.input.slice(t, e.position));
	}
	if (U(e.input.charCodeAt(e.position)) && zr(e), n === "YAML") {
		e.directives.some((e) => e.kind === "yaml") && H(e, "duplication of %YAML directive"), r.length !== 1 && H(e, "YAML directive accepts exactly one argument");
		let t = /^([0-9]+)\.([0-9]+)$/.exec(r[0]);
		t === null && H(e, "ill-formed argument of the YAML directive"), parseInt(t[1], 10) !== 1 && H(e, "unacceptable YAML version of the document"), e.directives.push({
			kind: "yaml",
			version: r[0]
		});
	} else if (n === "TAG") {
		r.length !== 2 && H(e, "TAG directive accepts exactly two arguments");
		let [t, n] = r;
		_r.test(t) || H(e, "ill-formed tag handle (first argument) of the TAG directive"), dr.call(e.tagHandlers, t) && H(e, `there is a previously declared suffix for "${t}" tag handle`), Sr.test(n) || H(e, "ill-formed tag prefix (second argument) of the TAG directive"), e.tagHandlers[t] = n, e.directives.push({
			kind: "tag",
			handle: t,
			prefix: n
		});
	}
	return !0;
}
function oi(e) {
	e.directives = [], e.tagHandlers = Object.create(null);
	let t = !1;
	for (q(e, !0); ai(e);) t = !0, q(e, !0);
	let n = !1, r = !1, i = !0;
	if (e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 && G(e.input.charCodeAt(e.position + 3))) {
		n = !0;
		let t = e.line;
		e.position += 3, q(e, !0), i = e.line > t;
	} else t && H(e, "directives end mark is expected");
	let a = e.events.length;
	if (!n && e.position === e.lineStart && e.input.charCodeAt(e.position) === 46 && Br(e)) {
		e.position += 3, q(e, !0);
		return;
	}
	if (wr(e, n, !1), ii(e, e.lineIndent - 1, mr, !1, i, i) || V(e), q(e, !0), e.position === e.lineStart && Br(e) && (r = e.input.charCodeAt(e.position) === 46, r)) {
		let t = e.line;
		e.position += 3, q(e, !0), e.line === t && e.position < e.length && H(e, "end of the stream or a document separator is expected");
	}
	let o = e.events[a];
	o?.type === M.DOCUMENT && (o.explicitEnd = r), Ar(e), !r && e.position < e.length && !Hr(e) && H(e, "end of the stream or a document separator is expected");
}
function si(e, t) {
	let n = e.length, r = {
		...Cr,
		...t,
		input: `${e}\0`,
		length: n,
		position: 0,
		line: 0,
		lineStart: 0,
		lineIndent: 0,
		firstTabInLine: -1,
		depth: 0,
		directives: [],
		tagHandlers: Object.create(null),
		events: []
	}, i = e.indexOf("\0");
	for (i !== -1 && j.throwAt(e, i, "null byte is not allowed in input", r.filename); r.position < r.length && (Vr(r), q(r, !0), !(r.position >= r.length));) {
		let e = r.position;
		oi(r), r.position === e && 
		/* c8 ignore next */
		H(r, "can not read a document");
	}
	return r.events;
}
var ci = {
	...Cr,
	...Qn
};
function li(e, t = {}) {
	let n = {
		...ci,
		...t
	}, r = String(e), i = Object.keys(Cr), a = Object.keys(Qn);
	return ur(si(r, dn(n, i)), {
		...dn(n, a),
		source: r
	});
}
function ui(e, t) {
	let n = li(e, t);
	if (n.length === 0) throw new j("expected a document, but the input is empty");
	if (n.length === 1) return n[0];
	throw new j("expected a single document in the stream, but found more");
}
var di = Symbol("INVALID");
function fi(e) {
	let t = new Set([
		e.defaultScalarTag,
		e.defaultSequenceTag,
		e.defaultMappingTag
	].filter((e) => e !== void 0)), n = e.implicitScalarTags, r = e.tags.filter((e) => !(e.nodeKind === "scalar" && e.implicit) && !t.has(e)), i = e.tags.filter((e) => t.has(e));
	return [
		...n.map((e) => ({
			tag: e,
			implicitTag: !0
		})),
		...r.map((e) => ({
			tag: e,
			implicitTag: !1
		})),
		...i.map((e) => ({
			tag: e,
			implicitTag: !0
		}))
	];
}
function pi(e, t) {
	for (let n = 0, r = e.representTypes.length; n < r; n += 1) {
		let { tag: r, implicitTag: i } = e.representTypes[n];
		if (r.identify(t)) {
			let e;
			return e = r.matchByTagPrefix ? r.representTagName(t) : r.tagName, {
				tag: r,
				tagName: e,
				implicitTag: i
			};
		}
	}
	return null;
}
function mi(e, t) {
	if (!e.noRefs && typeof t == "object" && t) {
		let n = e.refs.get(t);
		if (n) return n.anchor === void 0 && (n.anchor = `ref_${e.refCounter++}`), {
			kind: "alias",
			anchor: n.anchor
		};
	}
	let n = pi(e, t);
	if (!n) {
		if (t === void 0 || e.skipInvalid) return di;
		throw new j(`unacceptable kind of an object to dump ${Object.prototype.toString.call(t)}`);
	}
	let { tag: r, tagName: i, implicitTag: a } = n, o = a ? i : Xn(i);
	if (r.nodeKind === "scalar") return {
		kind: "scalar",
		tag: o,
		tagged: !a,
		style: N.PLAIN,
		value: r.represent(t)
	};
	if (r.nodeKind === "sequence") {
		let n = r.represent(t), i = {
			kind: "sequence",
			tag: o,
			tagged: !a,
			style: P.BLOCK,
			items: []
		};
		e.noRefs || e.refs.set(t, i);
		for (let t = 0, r = n.length; t < r; t += 1) {
			let r = mi(e, n[t]);
			r === di && n[t] === void 0 && (r = mi(e, null)), r !== di && i.items.push(r);
		}
		return i;
	}
	let s = r.represent(t), c = {
		kind: "mapping",
		tag: o,
		tagged: !a,
		style: P.BLOCK,
		items: []
	};
	e.noRefs || e.refs.set(t, c);
	for (let [t, n] of s) {
		let r = mi(e, t);
		if (r === di) continue;
		let i = mi(e, n);
		i !== di && c.items.push({
			key: r,
			value: i
		});
	}
	return c;
}
function hi(e, t, n = {}) {
	let r = mi({
		representTypes: fi(t),
		noRefs: n.noRefs ?? !1,
		skipInvalid: n.skipInvalid ?? !1,
		refs: /* @__PURE__ */ new Map(),
		refCounter: 0
	}, e);
	return [{
		contents: r === di ? null : r,
		directives: []
	}];
}
var gi = Symbol("visit:break"), _i = Symbol("visit:skip");
function vi(e, t, n) {
	let r = t(e, n);
	if (r === gi) return !0;
	if (r === _i) return !1;
	let i = n.depth + 1;
	switch (e.kind) {
		case "sequence":
			for (let n of e.items) if (vi(n, t, {
				depth: i,
				parent: e,
				isKey: !1
			})) return !0;
			break;
		case "mapping": for (let { key: n, value: r } of e.items) if (vi(n, t, {
			depth: i,
			parent: e,
			isKey: !0
		}) || vi(r, t, {
			depth: i,
			parent: e,
			isKey: !1
		})) return !0;
	}
	return !1;
}
function yi(e, t) {
	for (let n of e) if (n.contents && vi(n.contents, t, {
		depth: 0,
		parent: null,
		isKey: !1
	})) return;
}
function bi(e, t) {
	return !!(e & 1 << t);
}
var xi = {
	applyQuoteFlowKeysOption: Ci,
	doubleQuoteForInvisibles: wi,
	doubleQuoteWhitespaceOnly: Ti,
	applyForceQuotesOption: Ei,
	tryLongOrMultilineAsBlock: Di,
	quoteInvalidPlain: Oi,
	fallbackToDoubleQuoted: ki
};
function Si(e) {
	return e.presenterOptions.quoteStyle === "single" && bi(e.allowedStylesMask, N.SINGLE_QUOTED) ? N.SINGLE_QUOTED : N.DOUBLE_QUOTED;
}
function Ci(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === N.PLAIN && (e.style = N.DOUBLE_QUOTED);
}
function wi(e) {
	e.style === N.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = N.DOUBLE_QUOTED);
}
function Ti(e) {
	e.style === N.PLAIN && /^\s+$/.test(e.node.value) && (e.style = N.DOUBLE_QUOTED);
}
function Ei(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== N.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? N.DOUBLE_QUOTED : Si(e)));
}
function Di(e) {
	if (e.style !== N.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!bi(e.allowedStylesMask, N.LITERAL_BLOCK)) {
		n && (e.style = N.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = N.LITERAL_BLOCK);
		return;
	}
	let i = Math.max(Math.min(r, 40), r - e.shiftOfContent), a = 0, o = !1;
	for (; a <= t.length;) {
		let e = t.length, n = t.indexOf("\n", a);
		n !== -1 && (e = n);
		let r = t.slice(a, e);
		if (r.length > i && r[0] !== " " && / [^ \t]/.test(r) && (o = !0), n === -1) break;
		a = n + 1;
	}
	o ? e.style = N.FOLDED_BLOCK : n && (e.style = N.LITERAL_BLOCK);
}
function Oi(e) {
	e.style === N.PLAIN && !bi(e.allowedStylesMask, N.PLAIN) && (e.style = Si(e));
}
function ki(e) {
	bi(e.allowedStylesMask, e.style) || (e.style = N.DOUBLE_QUOTED);
}
function Ai(e, t) {
	return e | 1 << t;
}
var ji = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", Mi = "[\\n\\r]", Ni = "\\uFEFF", Pi = "[ \\t]", Fi = `(?:(?!(?:${Mi}|${Ni}))${ji})`, Ii = `(?:(?!${Pi})${Fi})`, Li = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", Ri = "[-?:,\\[\\]{}#&*!|>'\"%@`]", zi = "[,\\[\\]{}]", Bi = Ii, Vi = `(?:(?!${zi})${Ii})`, Hi = `(?:(?:(?!${Ri})${Ii})|[?:-](?=${Bi}))`, Ui = `(?:(?:(?!${Ri})${Ii})|[?:-](?=${Vi}))`, Wi = `(?:(?:(?![:#])${Bi})|:(?=${Bi}))#*`, Gi = `(?:(?:(?![:#])${Vi})|:(?=${Vi}))#*`, Ki = `(?:${Pi}*${Wi})*`, qi = `(?:${Pi}*${Gi})*`, Ji = `${Hi}#*${Ki}`, Yi = `${Ui}#*${qi}`, Xi = Ji, Zi = Yi, Qi = `\\n+${Wi}${Ki}`, $i = `\\n+${Gi}${qi}`, ea = `${Ji}(?:${Qi})*`, ta = `${Yi}(?:${$i})*`, na = RegExp(`^(?:${ea})$`, "u"), ra = RegExp(`^(?:${ta})$`, "u"), ia = RegExp(`^(?:${Xi})$`, "u"), aa = RegExp(`^(?:${Zi})$`, "u"), oa = RegExp(`^(?:${Li})*$`, "u"), sa = RegExp(`^(?:${Li}|\\n)*$`, "u"), ca = RegExp(`^(?:${Fi}|\\n)*$`, "u"), la = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/, ua = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;
function da(e) {
	let t = e.node.value;
	if (t !== "") {
		if (!(e.isKey ? e.flowOnly ? aa : ia : e.flowOnly ? ra : na).test(t) || e.shiftOfFirstLine === 0 && la.test(t)) return !1;
		if (e.shiftOfContent === 0) {
			let e = t.indexOf("\n");
			if (e !== -1) {
				let n = t.slice(e + 1);
				if (ua.test(n)) return !1;
			}
		}
	}
	let n = e.presenterOptions.schema.resolveImplicitScalarTag(t).tag.tagName;
	return !(!e.node.tagged && n !== e.node.tag || !e.node.tagged && t === "=" && n === e.presenterOptions.schema.defaultScalarTag.tagName);
}
function fa(e) {
	let t = e.node.value;
	if (!(e.isKey ? oa : sa).test(t) || /[ \t]\n|\n[ \t]/.test(t)) return !1;
	if (!e.isKey && e.shiftOfContent === 0) {
		let e = t.indexOf("\n");
		if (e !== -1 && ua.test(t.slice(e + 1))) return !1;
	}
	return !0;
}
function pa(e) {
	if (e.flowOnly || !ca.test(e.node.value)) return !1;
	let t = e.shiftOfContent - e.shiftOfParent;
	return !(t < 1 || t > 9 && /^\n* /.test(e.node.value) || e.shiftOfContent === 0 && ua.test(e.node.value));
}
function ma(e) {
	let t = Ai(0, N.DOUBLE_QUOTED);
	da(e) && (t = Ai(t, N.PLAIN)), fa(e) && (t = Ai(t, N.SINGLE_QUOTED)), pa(e) && (t = Ai(Ai(t, N.LITERAL_BLOCK), N.FOLDED_BLOCK)), e.allowedStylesMask = t;
}
function ha(e) {
	switch (e.style) {
		case N.PLAIN: return ga(e);
		case N.SINGLE_QUOTED: return _a(e);
		case N.LITERAL_BLOCK: return va(e);
		case N.FOLDED_BLOCK: return ya(e);
		case N.DOUBLE_QUOTED: return ba(e);
	}
}
function ga(e) {
	return xa(e.node.value, e.shiftOfContent);
}
function _a(e) {
	return `'${xa(e.node.value, e.shiftOfContent).replace(/'/g, "''")}'`;
}
function va(e) {
	let t = e.node.value;
	return "|" + wa(t, e.shiftOfParent, e.shiftOfContent) + Ta(Sa(t, e.shiftOfContent));
}
function ya(e) {
	let t = e.node.value, n = e.presenterOptions.lineWidth, r = 1e400;
	return n !== -1 && (r = Math.max(Math.min(n, 40), n - e.shiftOfContent)), ">" + wa(t, e.shiftOfParent, e.shiftOfContent) + Ta(Sa(Oa(t, r), e.shiftOfContent));
}
function ba(e) {
	return `"${ja(e.node.value)}"`;
}
function xa(e, t) {
	let n = e.indexOf("\n");
	if (n === -1) return e;
	let r = " ".repeat(t), i = e.slice(0, n), a = /(\n+)([^\n]*)/g;
	a.lastIndex = n;
	let o;
	for (; o = a.exec(e);) {
		let e = o[1].length, t = o[2];
		i += "\n".repeat(e + 1) + r + t;
	}
	return i;
}
function Sa(e, t) {
	let n = " ".repeat(t), r = 0, i = "", a = e.length;
	for (; r < a;) {
		let t, o = e.indexOf("\n", r);
		o === -1 ? (t = e.slice(r), r = a) : (t = e.slice(r, o + 1), r = o + 1), t.length && t !== "\n" && (i += n), i += t;
	}
	return i;
}
function Ca(e) {
	return /^\n* /.test(e);
}
function wa(e, t, n) {
	let r = Ca(e) ? String(n - t) : "", i = e[e.length - 1] === "\n";
	return `${r}${i && (e[e.length - 2] === "\n" || e === "\n") ? "+" : i ? "" : "-"}\n`;
}
function Ta(e) {
	return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
}
function Ea(e) {
	return e === " " || e === "	";
}
function Da(e, t) {
	if (e === "" || Ea(e[0])) return e;
	let n = / [^ \t]/g, r, i = 0, a, o = 0, s = 0, c = "";
	for (; r = n.exec(e);) s = r.index, s - i > t && (a = o > i ? o : s, c += `\n${e.slice(i, a)}`, i = a + 1), o = s;
	return c += "\n", e.length - i > t && o > i ? c += `${e.slice(i, o)}\n${e.slice(o + 1)}` : c += e.slice(i), c.slice(1);
}
function Oa(e, t) {
	let n = /(\n+)([^\n]*)/g, r = e.indexOf("\n");
	r === -1 && (r = e.length), n.lastIndex = r;
	let i = Da(e.slice(0, r), t), a = e[0] === "\n" || Ea(e[0]), o, s;
	for (; s = n.exec(e);) {
		let e = s[1], n = s[2];
		o = n !== "" && Ea(n[0]), i += e + (!a && !o && n !== "" ? "\n" : "") + Da(n, t), a = o;
	}
	return i;
}
var ka = /["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;
function Aa(e) {
	switch (e) {
		case "\0": return "\\0";
		case "\x07": return "\\a";
		case "\b": return "\\b";
		case "	": return "\\t";
		case "\n": return "\\n";
		case "\v": return "\\v";
		case "\f": return "\\f";
		case "\r": return "\\r";
		case "\x1B": return "\\e";
		case "\"": return "\\\"";
		case "\\": return "\\\\";
		case "": return "\\N";
		case "\xA0": return "\\_";
		case "\u2028": return "\\L";
		case "\u2029": return "\\P";
	}
	let t = e.charCodeAt(0), n = t.toString(16).toUpperCase();
	return t <= 255 ? `\\x${"0".repeat(2 - n.length)}${n}` : `\\u${"0".repeat(4 - n.length)}${n}`;
}
function ja(e) {
	return e.replace(ka, Aa);
}
var Ma = 10, Na = {
	indent: 2,
	seqNoIndent: !1,
	seqInlineFirst: !0,
	lineWidth: 80,
	flowBracketPadding: !1,
	flowSkipCommaSpace: !1,
	flowSkipColonSpace: !1,
	quoteFlowKeys: !1,
	quoteStyle: "single",
	forceQuotes: !1,
	scalarStyleRules: Object.keys(xi).map((e) => Reflect.get(xi, e)),
	tagBeforeAnchor: !1
};
function Pa(e) {
	return e.tagged ? e.tag : Xn(e.tag);
}
function Fa(e) {
	let t = {
		...Na,
		...e
	};
	return t.flowSkipColonSpace && (t.quoteFlowKeys = !0), {
		...t,
		defaultScalarTagName: t.schema.defaultScalarTag.tagName,
		openEnded: !1
	};
}
function Ia(e, t) {
	return `\n${" ".repeat(e.indent * t)}`;
}
function La(e, t, n, r, i, a) {
	return {
		node: t,
		parent: n,
		level: r,
		isKey: i,
		flowOnly: a,
		shiftOfParent: r === 0 ? -1 : e.indent * (r - 1),
		shiftOfContent: e.indent * Math.max(1, r),
		shiftOfFirstLine: r === 0 ? 0 : e.indent * r,
		presenterOptions: e,
		allowedStylesMask: 0,
		style: t.style
	};
}
function Ra(e, t, n) {
	let r = "";
	for (let i = 0, a = n.items.length; i < a; i += 1) {
		let a = J(e, t, n.items[i], n, {}).text;
		i > 0 && (r += `,${e.flowSkipCommaSpace ? "" : " "}`), r += a;
	}
	let i = e.flowBracketPadding && n.items.length > 0 ? " " : "";
	return `[${i}${r}${i}]`;
}
function za(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = J(e, t + 1, n.items[a], n, {
			block: !0,
			compact: e.seqInlineFirst,
			isblockseq: !0
		}).text;
		r && i === "" || (i += Ia(e, t)), o === "" || Ma === o.charCodeAt(0) ? i += "-" : i += "- ", i += o;
	}
	return i;
}
function Ba(e, t, n) {
	let r = "";
	for (let { key: i, value: a } of n.items) {
		let o = "";
		r !== "" && (o += `,${e.flowSkipCommaSpace ? "" : " "}`);
		let s = J(e, t, i, n, { iskey: !0 }), c = s.text, l = J(e, t, a, n, {}).text, u = e.flowSkipColonSpace || l === "" ? "" : " ", d = i.kind === "scalar" && s.noBody && (i.tagged || i.anchor !== void 0), f = i.kind === "alias" || d ? " " : "";
		o += `${c}${f}:${u}${l}`, r += o;
	}
	let i = e.flowBracketPadding && r !== "" ? " " : "";
	return `{${i}${r}${i}}`;
}
function Va(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = "";
		r && i === "" || (o += Ia(e, t));
		let { key: s, value: c } = n.items[a], l = (s.kind === "mapping" || s.kind === "sequence") && s.style === P.BLOCK && s.items.length !== 0 || s.kind === "scalar" && (s.style === N.LITERAL_BLOCK || s.style === N.FOLDED_BLOCK), u = l ? J(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			isblockseq: !Ha(e, s, t + 1)
		}) : J(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			iskey: !0
		}), d = u.text, f = s.kind === "scalar" && s.value.indexOf("\n") !== -1, p = d.length > 1024 && /^[\s\S]{1025}/u.test(d), m = l || f || p;
		m && (d && Ma === d.charCodeAt(0) ? o += "?" : o += "? "), o += d, m && (o += Ia(e, t));
		let h = J(e, t + 1, c, n, {
			block: !0,
			compact: m,
			isblockseq: m && !Ha(e, c, t + 1)
		}).text, ee = s.kind === "scalar" && u.noBody && (s.tagged || s.anchor !== void 0), te = !m && (s.kind === "alias" || ee) ? " " : "";
		h === "" || Ma === h.charCodeAt(0) ? o += `${te}:` : o += `${te}: `, o += h, i += o;
	}
	return i;
}
function Ha(e, t, n) {
	return t.kind === "alias" || t.tagged || t.anchor !== void 0 || e.indent < 2 && n > 0;
}
function J(e, t, n, r, i) {
	if (n.kind === "alias") return e.openEnded = !1, {
		text: `*${n.anchor}`,
		noBody: !1
	};
	let { block: a = !1, iskey: o = !1, isblockseq: s = !1 } = i, c = i.compact ?? !1, l = n.anchor !== void 0;
	Ha(e, n, t) && (c = !1);
	let u, d = n.tagged, f = a && (n.kind === "mapping" || n.kind === "sequence") && n.style === P.BLOCK && n.items.length !== 0;
	if (n.kind === "mapping") u = f ? Va(e, t, n, c) : Ba(e, t, n);
	else if (n.kind === "sequence") u = f ? e.seqNoIndent && !s && t > 0 ? za(e, t - 1, n, c) : za(e, t, n, c) : Ra(e, t, n);
	else {
		let i = La(e, n, r, t, o, !a);
		ma(i);
		for (let t of e.scalarStyleRules) t(i);
		u = ha(i), e.openEnded = (i.style === N.LITERAL_BLOCK || i.style === N.FOLDED_BLOCK) && (n.value === "\n" || n.value.endsWith("\n\n")), d = n.tagged || u === "" && i.flowOnly && r?.kind === "sequence" && !l || i.style !== N.PLAIN && n.tag !== e.defaultScalarTagName;
	}
	n.kind !== "mapping" && n.kind !== "sequence" || f || (e.openEnded = !1), f && c && t > 0 && e.indent > 2 && (u = `${" ".repeat(e.indent - 2)}${u}`);
	let p = u === "", m = u;
	if (d || l) {
		let t = [], r = d ? Pa(n) : null, i = l ? `&${n.anchor}` : null;
		e.tagBeforeAnchor ? (r !== null && t.push(r), i !== null && t.push(i)) : (i !== null && t.push(i), r !== null && t.push(r));
		let a = u === "" || u.charCodeAt(0) === Ma ? "" : " ";
		m = `${t.join(" ")}${a}${u}`;
	}
	return {
		text: m,
		noBody: p
	};
}
function Ua(e) {
	return (e.kind === "sequence" || e.kind === "mapping") && e.style === P.BLOCK && e.items.length !== 0 && !e.tagged && e.anchor === void 0;
}
function Wa(e) {
	let t = "";
	for (let n of e.directives) {
		if (n.kind === "yaml") {
			t += `%YAML ${n.version}\n`;
			continue;
		}
		let { handle: e, prefix: r } = n;
		t += `%TAG ${e} ${r}\n`;
	}
	return t;
}
function Ga(e, t) {
	let n = Fa(t), r = "", i = !1;
	for (let t = 0; t < e.length; t += 1) {
		let a = e[t];
		n.openEnded = !1;
		let o = Wa(a), s = o !== "", c = a.explicitStart || s || t > 0 && !i;
		if (r += o, a.contents === null) c && (r += "---\n");
		else if (c) {
			let e = J(n, 0, a.contents, null, {
				block: !0,
				compact: !0
			}).text, t = e === "" ? "" : s || Ua(a.contents) ? "\n" : " ";
			r += `---${t}${e}\n`;
		} else r += J(n, 0, a.contents, null, {
			block: !0,
			compact: !0
		}).text + "\n";
		i = a.explicitEnd || n.openEnded, i && (r += "...\n");
	}
	return r;
}
var Ka = {
	...Na,
	schema: Sn,
	skipInvalid: !1,
	noRefs: !1,
	flowLevel: -1,
	sortKeys: !1,
	transform: () => {}
};
function qa(e, t) {
	let n = String(e), r = String(t);
	return n < r ? -1 : +(n > r);
}
function Ja(e, t = {}) {
	let n = {
		...Ka,
		...t
	}, r = hi(e, n.schema, {
		noRefs: n.noRefs,
		skipInvalid: n.skipInvalid
	});
	if (n.flowLevel >= 0 && yi(r, (e, t) => {
		if (!(t.depth < n.flowLevel)) return (e.kind === "sequence" || e.kind === "mapping") && (e.style = P.FLOW), _i;
	}), n.sortKeys) {
		let e = n.sortKeys === !0 ? qa : n.sortKeys;
		yi(r, (t) => {
			t.kind === "mapping" && t.items.sort((t, n) => e(t.key.kind === "scalar" ? t.key.value : "", n.key.kind === "scalar" ? n.key.value : ""));
		});
	}
	return n.transform(r), Ga(r, {
		...dn(n, Object.keys(Na)),
		schema: n.schema
	});
}
M.DOCUMENT, M.SEQUENCE, M.MAPPING, M.SCALAR, M.ALIAS, M.POP, N.PLAIN, N.SINGLE_QUOTED, N.DOUBLE_QUOTED, N.LITERAL_BLOCK, N.FOLDED_BLOCK, P.BLOCK, P.FLOW, F.CLIP, F.STRIP, F.KEEP;
var Ya = "layout-studio-draft", Xa = "main", Y = () => Math.random().toString(36).slice(2, 10);
function Za(e) {
	return {
		name: "Mein Tablet",
		profileId: e,
		model: {
			cols: 4,
			rows: 6,
			gap: 12,
			padding: 12,
			kiosk: !0,
			cells: [
				{
					id: Y(),
					name: "Kopfzeile",
					col: 1,
					row: 1,
					colSpan: 4,
					rowSpan: 1,
					cards: []
				},
				{
					id: Y(),
					name: "Licht",
					col: 1,
					row: 2,
					colSpan: 2,
					rowSpan: 2,
					cards: []
				},
				{
					id: Y(),
					name: "Klima",
					col: 3,
					row: 2,
					colSpan: 2,
					rowSpan: 2,
					cards: []
				},
				{
					id: Y(),
					name: "Medien",
					col: 1,
					row: 4,
					colSpan: 4,
					rowSpan: 2,
					cards: []
				},
				{
					id: Y(),
					name: "Navigation",
					col: 1,
					row: 6,
					colSpan: 4,
					rowSpan: 1,
					cards: []
				}
			]
		}
	};
}
function Qa(e, t) {
	let n = Math.min(Math.max(1, Math.round(e.col)), t.cols), r = Math.min(Math.max(1, Math.round(e.row)), t.rows), i = Math.min(Math.max(1, Math.round(e.colSpan)), t.cols - n + 1), a = Math.min(Math.max(1, Math.round(e.rowSpan)), t.rows - r + 1);
	return {
		...e,
		col: n,
		row: r,
		colSpan: i,
		rowSpan: a
	};
}
function $a(e, t) {
	let n = e.col < t.col + t.colSpan && t.col < e.col + e.colSpan, r = e.row < t.row + t.rowSpan && t.row < e.row + e.rowSpan;
	return n && r;
}
function eo(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n = 0; n < e.length; n++) for (let r = n + 1; r < e.length; r++) $a(e[n], e[r]) && (t.add(e[n].id), t.add(e[r].id));
	return t;
}
function X(e, t) {
	let n = t.height - (e.kiosk ? 0 : 56), r = Math.floor((n - 2 * e.padding - (e.rows - 1) * e.gap) / e.rows);
	return Math.max(r, 20);
}
function to(e, t, n) {
	return n * X(e, t) + (n - 1) * e.gap;
}
function no(e, t, n) {
	let r = X(e, t);
	return Math.max(1, Math.ceil((n + e.gap) / (r + e.gap)));
}
function ro(e) {
	for (let t = 1; t <= e.rows; t++) for (let n = 1; n <= e.cols; n++) {
		let r = {
			id: "_",
			name: "",
			col: n,
			row: t,
			colSpan: 1,
			rowSpan: 1,
			cards: []
		};
		if (!e.cells.some((e) => $a(e, r))) return {
			col: n,
			row: t
		};
	}
	return {
		col: 1,
		row: 1
	};
}
function io(e) {
	let t = (e.model?.cells ?? []).map((e) => ({
		...e,
		cards: Array.isArray(e.cards) ? e.cards.filter((e) => e && typeof e.config?.type == "string").map((e) => ({
			id: e.id || Y(),
			config: e.config
		})) : []
	}));
	return {
		...e,
		model: {
			...e.model,
			cells: t
		}
	};
}
function ao(e) {
	return e.cards.length === 0 ? {
		type: "markdown",
		content: `### ${e.name}`,
		card_mod: { style: "ha-card { height: 100%; box-sizing: border-box; }" }
	} : e.cards.length === 1 ? { ...e.cards[0].config } : {
		type: "vertical-stack",
		cards: e.cards.map((e) => ({ ...e.config }))
	};
}
function oo(e, t, n = t.id) {
	return t.col < 1 || t.row < 1 || t.colSpan < 1 || t.rowSpan < 1 || t.col + t.colSpan - 1 > e.cols || t.row + t.rowSpan - 1 > e.rows ? !1 : !e.cells.some((e) => e.id !== n && $a(e, t));
}
function so(e, t, n) {
	return e.cells.find((e) => t >= e.col && t < e.col + e.colSpan && n >= e.row && n < e.row + e.rowSpan);
}
function co(e, t, n, r) {
	let i = (t.width - 2 * e.padding - (e.cols - 1) * e.gap) / e.cols, a = X(e, t), o = Math.floor((n - e.padding + e.gap / 2) / (i + e.gap)) + 1, s = Math.floor((r - e.padding + e.gap / 2) / (a + e.gap)) + 1;
	return {
		col: Math.min(Math.max(o, 1), e.cols),
		row: Math.min(Math.max(s, 1), e.rows)
	};
}
function lo(e, t, n, r, i) {
	for (let a of [2, 1]) {
		let o = {
			id: Y(),
			name: r,
			col: t,
			row: n,
			colSpan: a,
			rowSpan: 1,
			cards: [i]
		};
		if (oo(e, o)) return o;
	}
	return null;
}
function uo(e) {
	return {
		id: Y(),
		config: {
			type: "tile",
			entity: e
		}
	};
}
var fo = [
	{
		type: "tile",
		label: "Tile (Standard)",
		entity: !0
	},
	{
		type: "button",
		label: "Button",
		entity: !0
	},
	{
		type: "entity",
		label: "Entität",
		entity: !0
	},
	{
		type: "light",
		label: "Licht (Rad)",
		entity: !0,
		domains: ["light"]
	},
	{
		type: "thermostat",
		label: "Thermostat",
		entity: !0,
		domains: ["climate", "water_heater"]
	},
	{
		type: "media-control",
		label: "Medien",
		entity: !0,
		domains: ["media_player"]
	},
	{
		type: "gauge",
		label: "Anzeige (Gauge)",
		entity: !0,
		domains: [
			"sensor",
			"number",
			"input_number",
			"counter"
		]
	},
	{
		type: "sensor",
		label: "Sensor (Verlauf)",
		entity: !0,
		domains: ["sensor", "binary_sensor"]
	},
	{
		type: "picture-entity",
		label: "Bild / Kamera",
		entity: !0,
		domains: [
			"camera",
			"image",
			"person"
		]
	},
	{
		type: "markdown",
		label: "Text (Markdown)",
		entity: !1
	}
];
function po(e, t) {
	let n = fo.find((t) => t.type === e);
	return !n?.domains || typeof t != "string" || !t || n.domains.includes(t.split(".")[0]);
}
function mo(e, t) {
	let n = e.config.entity, r = fo.find((e) => e.type === t), i = { type: t };
	return r?.entity && typeof n == "string" && (i.entity = n), t === "markdown" && (i.content = typeof n == "string" ? `{{ states('${n}') }}` : "Text"), {
		...e,
		config: i
	};
}
function ho(e, t) {
	let n = e.config.entity;
	return typeof n == "string" ? String(t?.states?.[n]?.attributes?.friendly_name ?? n) : e.config.type;
}
function go(e, t) {
	let n = e.entities?.[t];
	return n?.area_id ? n.area_id : (n?.device_id ? e.devices?.[n.device_id] : void 0)?.area_id ?? null;
}
function _o(e, t = "", n = "", r = "") {
	let i = t.trim().toLowerCase(), a = [];
	for (let [t, o] of Object.entries(e.states ?? {})) {
		let s = e.entities?.[t];
		if (s?.hidden || s?.entity_category) continue;
		let c = t.split(".")[0];
		if (n && c !== n) continue;
		let l = go(e, t);
		if (r && (r === "_none" ? l !== null : l !== r)) continue;
		let u = String(o.attributes?.friendly_name ?? t);
		(!i || u.toLowerCase().includes(i) || t.includes(i)) && a.push({
			id: t,
			name: u,
			domain: c,
			areaId: l
		});
	}
	return a.sort((e, t) => e.name.localeCompare(t.name, "de"));
}
function vo(e, t) {
	let n = e.model, r = X(n, t), i = n.cells.map((e) => {
		let t = Qa(e, n);
		return {
			...ao(t),
			view_layout: {
				"grid-column": `${t.col} / span ${t.colSpan}`,
				"grid-row": `${t.row} / span ${t.rowSpan}`
			}
		};
	}), a = {
		title: e.name,
		views: [{
			title: e.name,
			path: Xa,
			type: "custom:grid-layout",
			layout: {
				"grid-template-columns": `repeat(${n.cols}, minmax(0, 1fr))`,
				"grid-template-rows": `repeat(${n.rows}, ${r}px)`,
				"grid-gap": `${n.gap}px`,
				padding: `${n.padding}px`,
				margin: "0"
			},
			cards: i
		}]
	};
	return n.kiosk && (a.kiosk_mode = {
		hide_header: !0,
		hide_sidebar: !0
	}), a;
}
function yo(e) {
	return e.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function bo(e) {
	return /^[a-z0-9]+(-[a-z0-9]+)+$/.test(e) && e !== "layout-studio-draft";
}
// src/api.ts
var xo = (e) => e.callWS({ type: "layout_studio/data" }), So = (e, t) => e.callWS({
	type: "layout_studio/profile/save",
	profile: t
}), Co = (e, t) => e.callWS({
	type: "layout_studio/profile/delete",
	profile_id: t
}), wo = (e, t) => e.callWS({
	type: "layout_studio/measurement/delete",
	measurement_id: t
}), To = (e, t) => e.callWS({
	type: "layout_studio/project/save",
	project: t
}), Eo = (e, t) => e.callWS({
	type: "layout_studio/measurement/submit",
	...t
}), Do = (e) => e.callWS({ type: "lovelace/dashboards/list" });
async function Oo(e, t) {
	return (await Do(e)).some((e) => e.url_path === "layout-studio-draft") || await e.callWS({
		type: "lovelace/dashboards/create",
		url_path: Ya,
		title: "Layout-Studio Entwurf",
		icon: "mdi:pencil-ruler",
		show_in_sidebar: !1,
		require_admin: !0
	}), await e.callWS({
		type: "lovelace/config/save",
		url_path: Ya,
		config: t
	}), (await e.callWS({
		type: "lovelace/config",
		url_path: "layout-studio-draft"
	}))?.views?.[0]?.cards?.length ?? 0;
}
async function ko(e, t, n) {
	return (await Do(e)).some((e) => e.url_path === t) ? n.includes(t) ? "eigenes" : "fremd" : "neu";
}
async function Ao(e, t, n, r, i) {
	let a = await ko(e, t, i);
	if (a === "fremd") throw Error(`„${t}“ gehört nicht dem Studio – wird nicht überschrieben`);
	a === "neu" && await e.callWS({
		type: "lovelace/dashboards/create",
		url_path: t,
		title: n,
		icon: "mdi:tablet-dashboard",
		show_in_sidebar: !0,
		require_admin: !1
	}), await e.callWS({
		type: "layout_studio/published/add",
		url_path: t
	}), await e.callWS({
		type: "lovelace/config/save",
		url_path: t,
		config: r
	});
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function Z(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/cards.ts
var jo;
function Mo(e, t, n = "Zeitüberschreitung") {
	return Promise.race([e, new Promise((e, r) => setTimeout(() => r(Error(n)), t))]);
}
async function No() {
	if (typeof window.loadCardHelpers != "function") try {
		await Mo(customElements.whenDefined("partial-panel-resolver"), 3e3), await Mo(document.createElement("partial-panel-resolver")._getRoutes([{
			component_name: "lovelace",
			url_path: "a"
		}]).routes.a.load(), 8e3, "Lovelace lädt nicht"), await Mo(customElements.whenDefined("hui-view"), 5e3, "hui-view fehlt");
	} catch (e) {
		console.warn("[Layout-Studio] Lovelace nachladen:", e);
	}
}
function Po(e) {
	let t;
	try {
		t = new URL(e, location.origin).pathname;
	} catch {
		return !1;
	}
	return [...[...document.querySelectorAll("script[src], link[href]")].map((e) => e.src || e.href), ...performance.getEntriesByType("resource").map((e) => e.name)].some((e) => {
		try {
			return new URL(e).pathname === t;
		} catch {
			return !1;
		}
	});
}
function Fo(e) {
	if (e.type === "module") return import(
		/* @vite-ignore */
		e.url
);
	if (e.type === "js") return new Promise((t, n) => {
		let r = document.createElement("script");
		r.src = e.url, r.onload = t, r.onerror = n, document.head.appendChild(r);
	});
	if (e.type === "css") {
		let t = document.createElement("link");
		t.rel = "stylesheet", t.href = e.url, document.head.appendChild(t);
	}
	return Promise.resolve();
}
var Io = null;
function Lo(e) {
	return Io || (Io = (async () => {
		await No();
		let t = [];
		try {
			t = await e.callWS({ type: "lovelace/resources" });
		} catch {}
		let n = t.filter((e) => !Po(e.url)), r = await Promise.allSettled(n.map((e) => Mo(Fo(e), 8e3))), i = [];
		return r.forEach((e, t) => {
			e.status === "rejected" && !/already been used/.test(String(e.reason?.message ?? "")) && i.push(n[t].url);
		}), {
			helpers: typeof window.loadCardHelpers == "function",
			loaded: n.length - i.length,
			failed: i
		};
	})(), Io);
}
async function Ro(e) {
	if (typeof window.loadCardHelpers == "function") return (await window.loadCardHelpers()).createCardElement(e);
	let t = String(e.type), n = t.startsWith("custom:") ? t.slice(7) : `hui-${t}-card`;
	await Mo(customElements.whenDefined(n), 5e3, `<${n}> nicht definiert`);
	let r = document.createElement(n);
	return r.setConfig?.(e), r;
}
var zo = class extends w {
	constructor(...e) {
		super(...e), this._error = "", this._key = "", this._gen = 0, this._lastH = -1;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._ro?.disconnect();
	}
	_watch(e) {
		this._ro?.disconnect(), this._lastH = -1, this._ro = new ResizeObserver(() => {
			let t = Math.round(e.offsetHeight);
			t !== this._lastH && t !== 0 && (this._lastH = t, this.dispatchEvent(new CustomEvent("ls-size", {
				detail: { height: t },
				bubbles: !0,
				composed: !0
			})));
		}), this._ro.observe(e);
	}
	updated(e) {
		if (e.has("config") || e.has("hass")) {
			let e = JSON.stringify(this.config ?? null);
			e !== this._key && this.hass ? (this._key = e, this._build()) : this._el && this.hass && (this._el.hass = this.hass);
		}
	}
	async _build() {
		let e = ++this._gen, t = this.config;
		if (t && this.hass) try {
			await Lo(this.hass);
			let n = await Ro(t);
			if (e !== this._gen) return;
			n.hass = this.hass, n.addEventListener("ll-rebuild", (e) => {
				e.stopPropagation(), this._key = "", this.requestUpdate("config");
			}, { once: !0 }), this._error = "", this._el = n, this.renderRoot.querySelector(".box")?.replaceChildren(n), this._watch(n);
		} catch (t) {
			e === this._gen && (this._error = t?.message || String(t));
		}
	}
	render() {
		return y`<div class="box"></div>${this._error ? y`<div class="err">✖ ${this._error}</div>` : ""}`;
	}
};
jo = zo, jo.styles = o`
    :host { display: block; }
    .box { display: block; }
    .err { font-size: 12px; color: var(--error-color, #db4437); padding: 8px; }
  `, Z([T({ attribute: !1 })], zo.prototype, "hass", void 0), Z([T({ attribute: !1 })], zo.prototype, "config", void 0), Z([E()], zo.prototype, "_error", void 0);
// src/panel.ts
var Bo, Vo = "text/x-layout-studio-entity", Ho = 150, Q = class extends w {
	constructor(...e) {
		super(...e), this.narrow = !1, this._error = "", this._selected = null, this._tab = "raster", this._mode = "bearbeiten", this._left = "ebenen", this._selCard = null, this._q = "", this._domain = "", this._area = "", this._drag = null, this._dropSlot = null, this._yaml = "", this._yamlErr = "", this._confirmDel = !1, this._cardsReady = !1, this._heights = {}, this._autoGrow = /* @__PURE__ */ new Map(), this._zoom = .6, this._status = "", this._busy = !1, this._publishOpen = !1, this._publishState = "", this._confirmOverwrite = !1, this._frameKey = 0, this._loading = !1;
	}
	updated(e) {
		e.has("hass") && this.hass && !this._data && !this._loading && this._load();
	}
	async _load() {
		this._loading = !0;
		try {
			let e = await xo(this.hass);
			e.project || (e.project = Za(e.profiles[0]?.id ?? ""), await To(this.hass, e.project)), e.project = io(e.project), this._data = e, Lo(this.hass).then((e) => {
				this._cardsReady = !0, e.helpers ? e.failed.length && this._flash(`! ${e.failed.length} Ressource(n) nicht ladbar: ${e.failed.join(", ")}`) : this._flash("! Karten-Helfer fehlen – Karten werden direkt erzeugt (Fallback)");
			});
		} catch (e) {
			this._error = `Daten nicht lesbar: ${e?.message || e}`;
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
		let e = this._data.profiles;
		return e.find((e) => e.id === this._project.profileId) ?? e[0] ?? {
			id: "_",
			name: "Standard",
			width: 600,
			height: 960
		};
	}
	_setProject(e) {
		this._data = {
			...this._data,
			project: {
				...this._project,
				...e
			}
		}, window.clearTimeout(this._saveTimer), this._saveTimer = window.setTimeout(() => {
			To(this.hass, this._project).catch((e) => this._flash(`✖ Speichern: ${e?.message || e}`));
		}, 600);
	}
	_setModel(e) {
		let t = {
			...this._model,
			...e
		};
		t.cells = t.cells.map((e) => Qa(e, t)), this._setProject({
			model: t,
			draftSaved: !1
		});
	}
	_setCell(e, t) {
		this._setModel({ cells: this._model.cells.map((n) => n.id === e ? {
			...n,
			...t
		} : n) });
	}
	_flash(e) {
		this._status = e;
	}
	_addCell() {
		let { col: e, row: t } = ro(this._model), n = {
			id: Y(),
			name: `Zelle ${this._model.cells.length + 1}`,
			col: e,
			row: t,
			colSpan: 1,
			rowSpan: 1,
			cards: []
		};
		this._setModel({ cells: [...this._model.cells, n] }), this._select(n.id);
	}
	_deleteCell(e) {
		this._setModel({ cells: this._model.cells.filter((t) => t.id !== e) }), this._selected = null, this._selCard = null, this._confirmDel = !1, this._tab = "raster";
	}
	_select(e, t = null) {
		this._selected !== e && (this._confirmDel = !1), this._selected = e;
		let n = this._model.cells.find((t) => t.id === e);
		this._selCard = t ?? n?.cards[0]?.id ?? null, this._tab = "zelle", this._syncYaml();
	}
	_selectedCard() {
		return this._model.cells.find((e) => e.id === this._selected)?.cards.find((e) => e.id === this._selCard);
	}
	_syncYaml() {
		let e = this._selectedCard();
		this._yaml = e ? Ja(e.config, {
			lineWidth: 120,
			noRefs: !0
		}) : "", this._yamlErr = "";
	}
	_setCards(e, t) {
		this._setCell(e, { cards: t }), this._autoGrow.set(e, Date.now() + 4e3), this._syncYaml();
	}
	_onSize(e, t) {
		if (this._heights[e] === t) return;
		this._heights = {
			...this._heights,
			[e]: t
		};
		let n = this._autoGrow.get(e);
		n && Date.now() < n ? this._fit(e, !0) : this._autoGrow.delete(e);
	}
	_fit(e, t = !1) {
		let n = this._model.cells.find((t) => t.id === e), r = this._heights[e];
		if (!n || !r) return;
		let i = Math.min(no(this._model, this._profile, r), this._model.rows);
		if (i === n.rowSpan || t && i < n.rowSpan) return;
		let a = {
			...n,
			rowSpan: i
		};
		oo(this._model, a) ? (this._setCell(e, { rowSpan: i }), this._flash(`✔ „${n.name}“ ist jetzt ${i} Zeile${i === 1 ? "" : "n"} hoch`)) : (this._autoGrow.delete(e), this._flash(`! „${n.name}“ braucht ${i} Zeilen – darunter ist belegt. Platz schaffen, dann „Höhe anpassen“.`));
	}
	_tooTall(e) {
		let t = this._heights[e.id];
		return !!t && e.cards.length > 0 && t > to(this._model, this._profile, e.rowSpan) + 2;
	}
	_updateCard(e, t) {
		let n = this._model.cells.find((t) => t.id === e);
		n && this._setCards(e, n.cards.map((e) => e.id === t.id ? t : e));
	}
	_moveCard(e, t, n) {
		let r = this._model.cells.find((t) => t.id === e);
		if (!r) return;
		let i = r.cards.findIndex((e) => e.id === t), a = i + n;
		if (i < 0 || a < 0 || a >= r.cards.length) return;
		let o = [...r.cards];
		[o[i], o[a]] = [o[a], o[i]], this._setCards(e, o);
	}
	_removeCard(e, t) {
		let n = this._model.cells.find((t) => t.id === e);
		if (!n) return;
		let r = n.cards.filter((e) => e.id !== t);
		this._selCard === t && (this._selCard = r[0]?.id ?? null), this._setCards(e, r);
	}
	_applyYaml(e, t) {
		try {
			let n = ui(this._yaml);
			if (!n || typeof n != "object" || Array.isArray(n) || typeof n.type != "string") throw Error("Muss eine Karte mit „type:“ sein");
			this._updateCard(e, {
				...t,
				config: n
			}), this._flash("✔ Karte übernommen");
		} catch (e) {
			this._yamlErr = e?.message || String(e);
		}
	}
	_dropEntity(e, t) {
		if (!this.hass?.states?.[e]) return;
		let n = uo(e), r = String(this.hass.states[e].attributes?.friendly_name ?? e), i = this._model, a = t ? so(i, t.col, t.row) : i.cells.find((e) => e.id === this._selected);
		if (a) {
			this._setCards(a.id, [...a.cards, n]), this._select(a.id, n.id), this._flash(`✔ „${r}“ in „${a.name}“ gestapelt`);
			return;
		}
		let o = t ?? ro(i), s = so(i, o.col, o.row) ? null : lo(i, o.col, o.row, r, n);
		s ? (this._setModel({ cells: [...i.cells, s] }), this._select(s.id, n.id), this._flash(`✔ „${r}“ als neue Zelle angelegt`)) : this._flash("✖ Kein freier Platz im Raster – Zelle auswählen oder Raster vergrößern");
	}
	_slotFromEvent(e) {
		let t = this.renderRoot.querySelector(".grid");
		if (!t) return null;
		let n = t.getBoundingClientRect();
		return co(this._model, this._profile, (e.clientX - n.left) / this._zoom, (e.clientY - n.top) / this._zoom);
	}
	_dragStart(e, t, n) {
		if (e.button !== 0) return;
		e.preventDefault(), e.stopPropagation(), this._select(t.id, this._selected === t.id ? this._selCard : null);
		let r = this._slotFromEvent(e);
		r && (e.currentTarget.setPointerCapture(e.pointerId), this._drag = {
			kind: n,
			id: t.id,
			orig: t,
			start: r,
			ghost: t,
			ok: !0
		});
	}
	_dragMove(e) {
		let t = this._drag;
		if (!t) return;
		let n = this._slotFromEvent(e);
		if (!n) return;
		let r = this._model, i = t.orig, a;
		if (t.kind === "move") {
			let e = Math.min(Math.max(i.col + n.col - t.start.col, 1), r.cols - i.colSpan + 1), o = Math.min(Math.max(i.row + n.row - t.start.row, 1), r.rows - i.rowSpan + 1);
			a = {
				...i,
				col: e,
				row: o
			};
		} else a = {
			...i,
			colSpan: Math.min(Math.max(1, n.col - i.col + 1), r.cols - i.col + 1),
			rowSpan: Math.min(Math.max(1, n.row - i.row + 1), r.rows - i.row + 1)
		};
		(a.col !== t.ghost.col || a.row !== t.ghost.row || a.colSpan !== t.ghost.colSpan || a.rowSpan !== t.ghost.rowSpan) && (this._drag = {
			...t,
			ghost: a,
			ok: oo(r, a)
		});
	}
	_dragEnd() {
		let e = this._drag;
		if (this._drag = null, !e) return;
		let t = e.ghost;
		(t.col !== e.orig.col || t.row !== e.orig.row || t.colSpan !== e.orig.colSpan || t.rowSpan !== e.orig.rowSpan) && (e.ok ? this._setCell(e.id, {
			col: t.col,
			row: t.row,
			colSpan: t.colSpan,
			rowSpan: t.rowSpan
		}) : this._flash("✖ Platz belegt – Zelle bleibt, wo sie war"));
	}
	_onDragOver(e) {
		if (!e.dataTransfer?.types.includes(Vo)) return;
		e.preventDefault(), e.dataTransfer.dropEffect = "copy";
		let t = this._slotFromEvent(e);
		t && (t.col !== this._dropSlot?.col || t.row !== this._dropSlot?.row) && (this._dropSlot = t);
	}
	_onDrop(e) {
		let t = e.dataTransfer?.getData(Vo), n = this._slotFromEvent(e);
		this._dropSlot = null, t && (e.preventDefault(), this._dropEntity(t, n));
	}
	async _saveDraft() {
		this._busy = !0;
		try {
			let e = await Oo(this.hass, vo(this._project, this._profile)), t = e === this._model.cells.length;
			this._setProject({ draftSaved: t }), this._frameKey++, this._flash(t ? `✔ Entwurf gespeichert (${e} Zellen, Gegenprobe ok)` : `✖ Gegenprobe: ${e} statt ${this._model.cells.length} Zellen`), t && (this._mode = "vorschau");
		} catch (e) {
			this._flash(`✖ Entwurf: ${e?.message || e}`);
		} finally {
			this._busy = !1;
		}
	}
	async _openPublish() {
		if (!this._project.publishTarget) {
			let e = this._project.name;
			this._setProject({ publishTarget: {
				title: e,
				urlPath: this._suggestUrl(e)
			} });
		}
		this._publishOpen = !0, this._confirmOverwrite = !1, await this._checkTarget();
	}
	_suggestUrl(e) {
		let t = yo(e);
		return t.includes("-") ? t : `${t || "tablet"}-dashboard`;
	}
	async _checkTarget() {
		let e = this._project.publishTarget;
		if (this._publishState = "", bo(e.urlPath)) try {
			this._publishState = await ko(this.hass, e.urlPath, this._data.published);
		} catch (e) {
			this._flash(`✖ ${e?.message || e}`);
		}
	}
	async _publish() {
		let e = this._project.publishTarget;
		if (this._publishState === "eigenes" && !this._confirmOverwrite) this._confirmOverwrite = !0;
		else {
			this._busy = !0;
			try {
				await Ao(this.hass, e.urlPath, e.title, vo(this._project, this._profile), this._data.published), this._data.published.includes(e.urlPath) || (this._data = {
					...this._data,
					published: [...this._data.published, e.urlPath]
				}), this._publishOpen = !1, this._flash(`✔ Veröffentlicht: /${e.urlPath}/${Xa}`);
			} catch (e) {
				this._flash(`✖ Veröffentlichen: ${e?.message || e}`);
			} finally {
				this._busy = !1;
			}
		}
	}
	async _saveProfile(e) {
		try {
			let t = await So(this.hass, e);
			this._data = {
				...this._data,
				profiles: t
			};
		} catch (e) {
			this._flash(`✖ Profil: ${e?.message || e}`);
		}
	}
	async _newProfile() {
		let e = {
			id: `eigen-${Y()}`,
			name: "Neues Gerät",
			width: 800,
			height: 1280
		};
		await this._saveProfile(e), this._setProject({
			profileId: e.id,
			draftSaved: !1
		});
	}
	async _deleteProfile(e) {
		try {
			let t = await Co(this.hass, e.id);
			this._data = {
				...this._data,
				profiles: t
			}, this._project.profileId === e.id && this._setProject({ profileId: t[0]?.id ?? "" });
		} catch (e) {
			this._flash(`✖ ${e?.message || e}`);
		}
	}
	async _applyMeasurement(e) {
		let t = this._profile;
		await this._saveProfile({
			...t,
			width: e.width,
			height: e.height,
			dpr: e.dpr,
			measured: !0
		}), this._setProject({ draftSaved: !1 }), this._flash(`✔ ${t.name}: jetzt ${e.width} × ${e.height} (gemessen)`);
	}
	async _measurementAsNew(e) {
		let t = {
			id: `${yo(e.label) || "geraet"}-${e.orientation}-${Y().slice(0, 4)}`,
			name: `${e.label} ${e.orientation}`,
			width: e.width,
			height: e.height,
			dpr: e.dpr,
			measured: !0
		};
		await this._saveProfile(t), this._setProject({
			profileId: t.id,
			draftSaved: !1
		}), this._flash(`✔ Neues Profil „${t.name}“`);
	}
	async _deleteMeasurement(e) {
		try {
			let t = await wo(this.hass, e.id);
			this._data = {
				...this._data,
				measurements: t
			};
		} catch (e) {
			this._flash(`✖ ${e?.message || e}`);
		}
	}
	render() {
		return this._error ? y`${this._header()}<div class="center">✖ ${this._error}</div>` : this._data ? y`
      ${this._header()}
      <div class="status ${this._status.startsWith("✖") ? "err" : ""}">${this._status}</div>
      <div class="body">
        ${this._layers()}
        <section class="canvas">${this._mode === "vorschau" ? this._preview() : this._grid()}</section>
        ${this._inspector()}
      </div>
      ${this._publishOpen ? this._publishDialog() : x}
    ` : y`${this._header()}<div class="center">Lade …</div>`;
	}
	_header() {
		let e = !!this._data;
		return y`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio</h1><span class="rev">Rev. ${7} · E1b</span>
        ${e ? y`
          <div class="spacer"></div>
          <select title="Gerät" @change=${(e) => this._setProject({
			profileId: e.target.value,
			draftSaved: !1
		})}>
            ${this._data.profiles.map((e) => y`<option value=${e.id} ?selected=${e.id === this._profile.id}>${e.name} · ${e.width}×${e.height}</option>`)}
          </select>
          <div class="seg">
            ${[
			[
				"bearbeiten",
				"Bearbeiten",
				"Zellen ziehen, Größe ändern, Entitäten ablegen"
			],
			[
				"bedienen",
				"Bedienen",
				"Karten sind echt bedienbar"
			],
			[
				"vorschau",
				"Vorschau",
				"Gespeicherter Entwurf als echtes Dashboard"
			]
		].map(([e, t, n]) => y`<button title=${n} class=${this._mode === e ? "on" : ""} @click=${() => this._mode = e}>${t}</button>`)}
          </div>
          <label class="zoom">Zoom
            <input type="range" min="0.25" max="1" step="0.05" .value=${String(this._zoom)}
              @input=${(e) => this._zoom = parseFloat(e.target.value)} />
          </label>
          <button class="primary" ?disabled=${this._busy} @click=${this._saveDraft}>Entwurf speichern</button>
          <button class="primary" ?disabled=${this._busy} @click=${this._openPublish}>Veröffentlichen …</button>
        ` : x}
      </header>
    `;
	}
	_layers() {
		return y`
      <aside class="layers">
        <nav>
          <button class=${this._left === "ebenen" ? "on" : ""} @click=${() => this._left = "ebenen"}>Ebenen</button>
          <button class=${this._left === "entitaeten" ? "on" : ""} @click=${() => this._left = "entitaeten"}>Entitäten</button>
        </nav>
        <div class="pane">${this._left === "ebenen" ? this._paneLayers() : this._paneLibrary()}</div>
      </aside>
    `;
	}
	_paneLayers() {
		let e = eo(this._model.cells);
		return y`
      <ul>
        ${this._model.cells.map((t) => y`
          <li class="${t.id === this._selected ? "sel" : ""} ${e.has(t.id) || this._tooTall(t) ? "bad" : ""}" @click=${() => this._select(t.id)}>
            <span>${t.name}</span><small>${t.col},${t.row} · ${t.colSpan}×${t.rowSpan}</small>
          </li>
          ${t.cards.map((e) => y`
            <li class="sub ${e.id === this._selCard && t.id === this._selected ? "sel" : ""}"
              @click=${() => this._select(t.id, e.id)}><span>↳ ${ho(e, this.hass)}</span><small>${e.config.type}</small></li>`)}`)}
      </ul>
      <button @click=${this._addCell}>+ Leere Zelle</button>
      ${e.size || this._model.cells.some((e) => this._tooTall(e)) ? y`<p class="warn">Rot = überlappt sich oder Inhalt zu hoch</p>` : x}
    `;
	}
	_paneLibrary() {
		let e = this.hass, t = _o(e), n = _o(e, this._q, this._domain, this._area), r = [...new Set(t.map((e) => e.domain))].sort(), i = Object.values(e.areas ?? {}).sort((e, t) => e.name.localeCompare(t.name, "de")), a = (t) => t ? e.areas?.[t]?.name ?? t : "";
		return y`
      <input type="search" placeholder="Suchen …" .value=${this._q}
        @input=${(e) => this._q = e.target.value} />
      <div class="two">
        <select title="Raum" @change=${(e) => this._area = e.target.value}>
          <option value="" ?selected=${!this._area}>Alle Räume</option>
          ${i.map((e) => y`<option value=${e.area_id} ?selected=${this._area === e.area_id}>${e.name}</option>`)}
          <option value="_none" ?selected=${this._area === "_none"}>Ohne Raum</option>
        </select>
        <select title="Domain" @change=${(e) => this._domain = e.target.value}>
          <option value="" ?selected=${!this._domain}>Alle Typen</option>
          ${r.map((e) => y`<option value=${e} ?selected=${this._domain === e}>${e}</option>`)}
        </select>
      </div>
      <p class="hint">${n.length} von ${t.length} · auf die Leinwand ziehen oder ＋ (→ ausgewählte Zelle)</p>
      <ul class="lib">
        ${n.slice(0, Ho).map((e) => y`
          <li draggable="true" title=${e.id}
            @dragstart=${(t) => {
			t.dataTransfer?.setData(Vo, e.id), t.dataTransfer?.setData("text/plain", e.id), t.dataTransfer && (t.dataTransfer.effectAllowed = "copy");
		}}
            @dragend=${() => this._dropSlot = null}>
            <span><b>${e.name}</b><small>${e.id}${e.areaId ? ` · ${a(e.areaId)}` : ""}</small></span>
            <button class="small" title="Hinzufügen" @click=${() => this._dropEntity(e.id, null)}>＋</button>
          </li>`)}
      </ul>
      ${n.length > Ho ? y`<p class="hint">Nur die ersten ${Ho} – Suche eingrenzen.</p>` : x}
    `;
	}
	_deviceBox(e) {
		let t = this._profile, n = this._zoom;
		return y`
      <div class="device-title">${t.name} · ${t.width} × ${t.height} CSS-px ${t.measured ? "· gemessen ✔" : "· geschätzt"}</div>
      <div class="device-outer" style="width:${t.width * n}px;height:${t.height * n}px">
        <div class="device" style="width:${t.width}px;height:${t.height}px;transform:scale(${n})">${e}</div>
      </div>
    `;
	}
	_grid() {
		let e = this._model, t = X(e, this._profile), n = eo(e.cells), r = this._mode === "bearbeiten", i = this._drag, a = [];
		for (let t = 1; t <= e.rows; t++) for (let n = 1; n <= e.cols; n++) {
			let e = this._dropSlot?.col === n && this._dropSlot?.row === t;
			a.push(y`<div class="slot ${e ? "hot" : ""}" style="grid-column:${n};grid-row:${t}"></div>`);
		}
		let o = (e) => `grid-column:${e.col} / span ${e.colSpan};grid-row:${e.row} / span ${e.rowSpan}`;
		return this._deviceBox(y`
      ${e.kiosk ? x : y`<div class="fake-header" style="height:${56}px">HA-Kopfzeile</div>`}
      <div class="grid ${r ? "edit" : "use"}"
        style="grid-template-columns:repeat(${e.cols},minmax(0,1fr));grid-template-rows:repeat(${e.rows},${t}px);gap:${e.gap}px;padding:${e.padding}px"
        @dragover=${this._onDragOver} @drop=${this._onDrop}
        @dragleave=${(e) => {
			e.target === e.currentTarget && (this._dropSlot = null);
		}}>
        ${a}
        ${et(e.cells, (e) => e.id, (e) => {
			let t = e.id === this._selected, a = i?.id === e.id;
			return y`
            <div class="cell ${e.cards.length ? "live" : "ph"} ${t ? "sel" : ""} ${n.has(e.id) || this._tooTall(e) ? "bad" : ""} ${a ? "dragging" : ""}"
              style=${o(e)} @click=${() => {
				r || this._select(e.id, this._selected === e.id ? this._selCard : null);
			}}>
              ${e.cards.length ? this._cardsReady ? y`<ls-card .hass=${this.hass} .config=${ao(e)}
                        @ls-size=${(t) => this._onSize(e.id, t.detail.height)}></ls-card>` : y`<div class="loading">Karten laden …</div>` : y`<span class="label">${e.name}</span>`}
              ${r ? y`
                <div class="overlay" title=${`${e.name} – ziehen zum Verschieben`}
                  @pointerdown=${(t) => this._dragStart(t, e, "move")}
                  @pointermove=${this._dragMove} @pointerup=${this._dragEnd} @pointercancel=${this._dragEnd}>
                  ${e.cards.length ? y`<span class="tag">${e.name}${e.cards.length > 1 ? ` · ${e.cards.length}` : ""}</span>` : x}
                  ${this._tooTall(e) ? y`<span class="over" title="Inhalt ragt über die Zelle – Zelle auswählen → „Höhe anpassen“">⚠ zu hoch</span>` : x}
                  <div class="handle" title="Größe ändern"
                    @pointerdown=${(t) => this._dragStart(t, e, "resize")}
                    @pointermove=${this._dragMove} @pointerup=${this._dragEnd} @pointercancel=${this._dragEnd}></div>
                </div>` : x}
            </div>`;
		})}
        ${i ? y`<div class="ghost ${i.ok ? "" : "no"}" style=${o(i.ghost)}></div>` : x}
      </div>
    `);
	}
	_preview() {
		return this._project.draftSaved ? y`
      ${this._deviceBox(y`<iframe src="/${Ya}/${Xa}?ls=${this._frameKey}"></iframe>`)}
      <button class="small" @click=${() => this._frameKey++}>Neu laden</button>
    ` : y`<div class="center">Erst „Entwurf speichern“ – die Vorschau zeigt das echte Entwurfs-Dashboard.</div>`;
	}
	_inspector() {
		return y`
      <aside class="inspector">
        <nav>${[
			["raster", "Raster"],
			["zelle", "Zelle"],
			["profile", "Profile"],
			["code", "Code"]
		].map(([e, t]) => y`<button class=${this._tab === e ? "on" : ""} @click=${() => this._tab = e}>${t}</button>`)}</nav>
        <div class="pane">
          ${this._tab === "raster" ? this._paneRaster() : x}
          ${this._tab === "zelle" ? this._paneCell() : x}
          ${this._tab === "profile" ? this._paneProfiles() : x}
          ${this._tab === "code" ? this._paneCode() : x}
        </div>
      </aside>
    `;
	}
	_num(e, t, n, r, i) {
		return y`<label>${e}<input type="number" min=${n} max=${r} .value=${String(t)}
      @change=${(e) => {
			let t = parseInt(e.target.value, 10);
			Number.isNaN(t) || i(Math.min(Math.max(t, n), r)), this.requestUpdate();
		}} /></label>`;
	}
	_paneRaster() {
		let e = this._model;
		return y`
      <label>Projektname<input .value=${this._project.name}
        @change=${(e) => this._setProject({ name: e.target.value || "Mein Tablet" })} /></label>
      <div class="two">
        ${this._num("Spalten", e.cols, 1, 24, (e) => this._setModel({ cols: e }))}
        ${this._num("Zeilen", e.rows, 1, 24, (e) => this._setModel({ rows: e }))}
        ${this._num("Abstand px", e.gap, 0, 64, (e) => this._setModel({ gap: e }))}
        ${this._num("Rand px", e.padding, 0, 64, (e) => this._setModel({ padding: e }))}
      </div>
      <label class="check"><input type="checkbox" .checked=${e.kiosk}
        @change=${(e) => this._setModel({ kiosk: e.target.checked })} />
        Kiosk: Kopf- und Seitenleiste im Dashboard ausblenden</label>
      <p class="hint">Zeilenhöhe ergibt sich aus der Gerätehöhe: ${X(e, this._profile)} px.</p>
    `;
	}
	_paneCell() {
		let e = this._model.cells.find((e) => e.id === this._selected);
		if (!e) return y`<p class="hint">Zelle auf der Leinwand oder in den Ebenen anklicken – oder eine Entität aus der Bibliothek auf die Leinwand ziehen.</p>`;
		let t = this._model, n = e.cards.find((e) => e.id === this._selCard);
		return y`
      <label>Name<input .value=${e.name}
        @change=${(t) => this._setCell(e.id, { name: t.target.value || "Zelle" })} /></label>
      <div class="two">
        ${this._num("Spalte", e.col, 1, t.cols, (t) => this._setCell(e.id, { col: t }))}
        ${this._num("Zeile", e.row, 1, t.rows, (t) => this._setCell(e.id, { row: t }))}
        ${this._num("Breite", e.colSpan, 1, t.cols, (t) => this._setCell(e.id, { colSpan: t }))}
        ${this._num("Höhe", e.rowSpan, 1, t.rows, (t) => this._setCell(e.id, { rowSpan: t }))}
      </div>

      ${e.cards.length ? y`
        <div class="row">
          <button class="small" @click=${() => this._fit(e.id)}
            title="Zellhöhe auf den Inhalt setzen (wächst oder schrumpft)">Höhe anpassen</button>
          ${this._tooTall(e) ? y`<span class="hint err">Inhalt ist höher als die Zelle</span>` : x}
        </div>` : x}

      <h3>Karten ${e.cards.length > 1 ? y`<small class="hint">(Stapel, oben → unten)</small>` : x}</h3>
      ${e.cards.length === 0 ? y`<p class="hint">Leer = Platzhalter. Entität aus der Bibliothek hierher ziehen oder dort ＋ tippen.</p>` : x}
      <ul class="cards">
        ${e.cards.map((t, n) => y`
          <li class=${t.id === this._selCard ? "sel" : ""} @click=${() => {
			this._selCard = t.id, this._syncYaml();
		}}>
            <span>${ho(t, this.hass)}<small>${t.config.type}</small></span>
            <span class="row">
              <button class="small" ?disabled=${n === 0} title="Nach oben" @click=${(n) => {
			n.stopPropagation(), this._moveCard(e.id, t.id, -1);
		}}>↑</button>
              <button class="small" ?disabled=${n === e.cards.length - 1} title="Nach unten" @click=${(n) => {
			n.stopPropagation(), this._moveCard(e.id, t.id, 1);
		}}>↓</button>
              <button class="small danger" title="Karte entfernen" @click=${(n) => {
			n.stopPropagation(), this._removeCard(e.id, t.id);
		}}>✕</button>
            </span>
          </li>`)}
      </ul>
      ${n ? this._cardEditor(e, n) : x}

      <button class="danger" @click=${() => this._confirmDel || e.cards.length === 0 ? this._deleteCell(e.id) : this._confirmDel = !0}>
        ${this._confirmDel ? `Wirklich löschen (${e.cards.length} Karte${e.cards.length === 1 ? "" : "n"})?` : "Zelle löschen"}
      </button>
    `;
	}
	_cardEditor(e, t) {
		let n = t.config.type, r = fo.find((e) => e.type === n), i = this.hass?.states ?? {}, a = typeof t.config.entity == "string" ? t.config.entity : "";
		return y`
      <div class="editor">
        <div class="two">
          <label>Kartentyp
            <select @change=${(n) => this._updateCard(e.id, mo(t, n.target.value))}>
              ${r ? x : y`<option selected value=${n}>${n} (eigener)</option>`}
              ${fo.map((e) => {
			let t = po(e.type, a);
			return y`<option value=${e.type} ?selected=${e.type === n} ?disabled=${!t && e.type !== n}>
                  ${e.label}${t ? "" : ` – braucht ${e.domains.join("/")}`}</option>`;
		})}
            </select>
          </label>
          ${r?.entity || a ? y`
            <label>Entität
              <input list="ls-entities" .value=${a}
                @change=${(n) => {
			let r = n.target.value.trim();
			r && !this.hass?.states?.[r] ? (this._flash(`✖ Entität „${r}“ gibt es nicht`), this.requestUpdate()) : this._updateCard(e.id, {
				...t,
				config: {
					...t.config,
					entity: r
				}
			});
		}} />
            </label>` : x}
        </div>
        ${po(n, a) ? x : y`<p class="hint err">✖ „${r?.label ?? n}“ funktioniert nur mit ${r?.domains?.join(" / ")}-Entitäten – „${a}“ ist ${a.split(".")[0]}. Anderen Kartentyp wählen.</p>`}
        <datalist id="ls-entities">${nt([Object.keys(i).length], () => Object.keys(i).sort().map((e) => y`<option value=${e}></option>`))}</datalist>
        <label>YAML (für alles, was oben fehlt – auch HACS-Karten)
          <textarea rows="8" spellcheck="false" .value=${this._yaml}
            @input=${(e) => {
			this._yaml = e.target.value, this._yamlErr = "";
		}}></textarea>
        </label>
        ${this._yamlErr ? y`<p class="hint err">✖ ${this._yamlErr}</p>` : x}
        <div class="row end">
          <button class="small" @click=${() => this._syncYaml()}>Zurücksetzen</button>
          <button class="small primary" @click=${() => this._applyYaml(e.id, t)}>YAML übernehmen</button>
        </div>
      </div>
    `;
	}
	_paneProfiles() {
		let e = this._profile, t = this._data.measurements;
		return y`
      <h3>Aktuelles Profil</h3>
      <label>Name<input .value=${e.name}
        @change=${(t) => this._saveProfile({
			...e,
			name: t.target.value || e.name
		})} /></label>
      <div class="two">
        ${this._num("Breite CSS-px", e.width, 200, 4e3, (t) => {
			this._saveProfile({
				...e,
				width: t,
				measured: !1
			}), this._setProject({ draftSaved: !1 });
		})}
        ${this._num("Höhe CSS-px", e.height, 200, 4e3, (t) => {
			this._saveProfile({
				...e,
				height: t,
				measured: !1
			}), this._setProject({ draftSaved: !1 });
		})}
      </div>
      <div class="row">
        <button @click=${this._newProfile}>+ Neues Profil</button>
        ${e.builtin ? x : y`<button class="danger" @click=${() => this._deleteProfile(e)}>Löschen</button>`}
      </div>

      <h3>Messungen</h3>
      <p class="hint">Auf dem Gerät <code>/layout-studio-messen</code> öffnen (geht auch mit normalem Benutzer) und „An Studio senden“ tippen.</p>
      ${t.length === 0 ? y`<p class="hint">Noch keine Messungen.</p>` : x}
      ${t.map((t) => y`
        <div class="meas">
          <div><b>${t.label}</b> · ${t.width} × ${t.height} · ${t.orientation} · DPR ${t.dpr}
            <small>${t.user ?? ""} · ${new Date(t.time).toLocaleString("de-DE")}</small></div>
          <div class="row">
            <button class="small" @click=${() => this._applyMeasurement(t)}>→ „${e.name}“</button>
            <button class="small" @click=${() => this._measurementAsNew(t)}>Als neues Profil</button>
            <button class="small danger" @click=${() => this._deleteMeasurement(t)}>✕</button>
          </div>
        </div>`)}
    `;
	}
	_paneCode() {
		return y`
      <p class="hint">Erzeugter Dashboard-Code (nur lesen). Läuft mit layout-card auch ohne Studio.</p>
      <pre>${Ja(vo(this._project, this._profile), {
			lineWidth: 120,
			noRefs: !0
		})}</pre>
    `;
	}
	_publishDialog() {
		let e = this._project.publishTarget, t = bo(e.urlPath), n = {
			neu: "Neues Dashboard wird angelegt.",
			eigenes: "Existiert schon (vom Studio angelegt) – wird überschrieben.",
			fremd: "Existiert schon und gehört NICHT dem Studio – wird nicht angefasst. Anderen Pfad wählen."
		}, r = t && (this._publishState === "neu" || this._publishState === "eigenes") && !this._busy;
		return y`
      <div class="backdrop" @click=${(e) => {
			e.target === e.currentTarget && (this._publishOpen = !1);
		}}>
        <div class="dialog">
          <h2>Veröffentlichen</h2>
          <p class="hint">Schreibt das Raster für „${this._profile.name}“ in ein eigenes Dashboard. Bestehende Dashboards, die nicht vom Studio stammen, werden nie überschrieben.</p>
          <label>Titel<input .value=${e.title}
            @input=${(t) => this._setProject({ publishTarget: {
			...e,
			title: t.target.value
		} })} /></label>
          <label>URL-Pfad<input .value=${e.urlPath}
            @change=${async (t) => {
			this._setProject({ publishTarget: {
				...e,
				urlPath: t.target.value.trim().toLowerCase()
			} }), this._confirmOverwrite = !1, await this._checkTarget();
		}} /></label>
          <p class="hint ${this._publishState === "fremd" || !t ? "err" : ""}">
            ${t ? n[this._publishState] ?? "prüfe …" : "Nur Kleinbuchstaben/Ziffern, mindestens ein Bindestrich (z. B. flur-tablet)."}
          </p>
          <div class="row end">
            <button @click=${() => this._publishOpen = !1}>Abbrechen</button>
            <button class="primary ${this._confirmOverwrite ? "danger" : ""}" ?disabled=${!r} @click=${this._publish}>
              ${this._confirmOverwrite ? "Wirklich überschreiben" : "Veröffentlichen"}
            </button>
          </div>
        </div>
      </div>
    `;
	}
};
Bo = Q, Bo.styles = o`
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
    .layers { border-right: 1px solid var(--divider-color); display: flex; flex-direction: column; padding: 0; }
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
    .slot.hot { background: rgba(3, 169, 244, .25); border-color: rgba(3, 169, 244, .9); }
    .cell { z-index: 1; position: relative; border-radius: 12px; min-width: 0; min-height: 0; }
    .cell.ph { background: rgba(3, 169, 244, .18); border: 2px solid rgba(3, 169, 244, .5); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; overflow: hidden; text-align: center; }
    .cell.live { overflow: hidden; }
    .cell.live > ls-card { height: 100%; }
    .cell .loading { opacity: .6; font-size: 13px; padding: 8px; color: #fff; }
    .use .cell { cursor: default; }
    .edit .cell.live > ls-card { pointer-events: none; }
    .overlay { position: absolute; inset: 0; border-radius: 12px; cursor: grab; touch-action: none; z-index: 2; }
    .edit .cell.live .overlay { outline: 1px dashed rgba(255, 255, 255, .25); outline-offset: -1px; }
    .cell.sel .overlay { outline: 2px solid #fff !important; outline-offset: -2px; }
    .cell.sel.ph { background: rgba(3, 169, 244, .35); }
    .cell.bad .overlay, .cell.bad.ph { outline: 2px solid var(--error-color, #db4437) !important; }
    .cell.dragging { opacity: .4; }
    .tag { position: absolute; top: 4px; left: 4px; font-size: 11px; padding: 1px 6px; border-radius: 6px; background: rgba(0, 0, 0, .55); color: #fff; pointer-events: none; }
    .tag { opacity: 0; transition: opacity .15s; }
    .cell:hover .tag, .cell.sel .tag { opacity: 1; }
    .handle { position: absolute; right: 0; bottom: 0; width: 22px; height: 22px; cursor: nwse-resize; touch-action: none;
      background: linear-gradient(135deg, transparent 50%, rgba(255, 255, 255, .7) 50%); border-bottom-right-radius: 12px; opacity: 0; }
    .cell:hover .handle, .cell.sel .handle { opacity: 1; }
    .over { position: absolute; bottom: 4px; left: 4px; font-size: 11px; padding: 1px 6px; border-radius: 6px; background: var(--error-color, #db4437); color: #fff; pointer-events: none; }
    .ghost { z-index: 3; border-radius: 12px; border: 2px dashed #fff; background: rgba(3, 169, 244, .25); pointer-events: none; }
    .ghost.no { border-color: var(--error-color, #db4437); background: rgba(219, 68, 55, .3); }
    li.sub { padding-left: 18px; font-size: 13px; }
    .lib li { cursor: grab; align-items: center; }
    .lib li b { font-weight: 500; display: block; }
    .lib li > span { min-width: 0; overflow: hidden; }
    .lib small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    ul.cards li { align-items: center; border: 1px solid var(--divider-color); margin-bottom: 4px; }
    ul.cards small { opacity: .6; display: block; }
    .editor { display: grid; gap: 8px; padding: 8px; border-radius: 10px; background: var(--secondary-background-color); }
    textarea { font: 12px/1.4 ui-monospace, Menlo, Consolas, monospace; padding: 8px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--primary-background-color); color: inherit; resize: vertical; }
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
  `, Z([T({ attribute: !1 })], Q.prototype, "hass", void 0), Z([T({ type: Boolean })], Q.prototype, "narrow", void 0), Z([E()], Q.prototype, "_data", void 0), Z([E()], Q.prototype, "_error", void 0), Z([E()], Q.prototype, "_selected", void 0), Z([E()], Q.prototype, "_tab", void 0), Z([E()], Q.prototype, "_mode", void 0), Z([E()], Q.prototype, "_left", void 0), Z([E()], Q.prototype, "_selCard", void 0), Z([E()], Q.prototype, "_q", void 0), Z([E()], Q.prototype, "_domain", void 0), Z([E()], Q.prototype, "_area", void 0), Z([E()], Q.prototype, "_drag", void 0), Z([E()], Q.prototype, "_dropSlot", void 0), Z([E()], Q.prototype, "_yaml", void 0), Z([E()], Q.prototype, "_yamlErr", void 0), Z([E()], Q.prototype, "_confirmDel", void 0), Z([E()], Q.prototype, "_cardsReady", void 0), Z([E()], Q.prototype, "_heights", void 0), Z([E()], Q.prototype, "_zoom", void 0), Z([E()], Q.prototype, "_status", void 0), Z([E()], Q.prototype, "_busy", void 0), Z([E()], Q.prototype, "_publishOpen", void 0), Z([E()], Q.prototype, "_publishState", void 0), Z([E()], Q.prototype, "_confirmOverwrite", void 0), Z([E()], Q.prototype, "_frameKey", void 0);
// src/measure.ts
var Uo, Wo = "layout-studio-measure-label";
function Go() {
	try {
		return localStorage.getItem(Wo) || "";
	} catch {
		return "";
	}
}
function Ko(e) {
	try {
		localStorage.setItem(Wo, e);
	} catch {}
}
var $ = class extends w {
	constructor(...e) {
		super(...e), this.narrow = !1, this._w = window.innerWidth, this._h = window.innerHeight, this._label = Go(), this._msg = "", this._busy = !1, this._onResize = () => {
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
		let e = this._label.trim() || "Unbenannt";
		Ko(e), this._busy = !0, this._msg = "";
		try {
			await Eo(this.hass, {
				label: e,
				width: this._w,
				height: this._h,
				dpr: Math.round(window.devicePixelRatio * 100) / 100,
				screen_width: screen.width,
				screen_height: screen.height,
				orientation: this._orientation
			}), this._msg = "✔ Gesendet – im Studio unter „Profile → Messungen“ übernehmen.";
		} catch (e) {
			this._msg = `✖ Senden fehlgeschlagen: ${e?.message || e}`;
		} finally {
			this._busy = !1;
		}
	}
	render() {
		return y`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio · Messen</h1><span class="rev">Rev. ${7}</span>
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
            @input=${(e) => this._label = e.target.value} />
        </label>
        <button ?disabled=${this._busy} @click=${this._send}>An Studio senden</button>
        <div class="msg">${this._msg}</div>
      </main>
    `;
	}
};
Uo = $, Uo.styles = o`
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
  `, Z([T({ attribute: !1 })], $.prototype, "hass", void 0), Z([T({ type: Boolean })], $.prototype, "narrow", void 0), Z([E()], $.prototype, "_w", void 0), Z([E()], $.prototype, "_h", void 0), Z([E()], $.prototype, "_label", void 0), Z([E()], $.prototype, "_msg", void 0), Z([E()], $.prototype, "_busy", void 0), customElements.get("ls-card") || customElements.define("ls-card", zo), customElements.get("layout-studio-panel") || customElements.define("layout-studio-panel", Q), customElements.get("layout-studio-measure") || customElements.define("layout-studio-measure", $);
