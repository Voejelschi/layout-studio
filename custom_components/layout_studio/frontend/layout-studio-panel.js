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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: p } = Object, m = globalThis, te = m.trustedTypes, ne = te ? te.emptyScript : "", re = m.reactiveElementPolyfillSupport, h = (e, t) => e, g = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ne : null;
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
}, ie = (e, t) => !l(e, t), ae = {
	attribute: !0,
	type: String,
	converter: g,
	reflect: !1,
	useDefault: !1,
	hasChanged: ie
};
Symbol.metadata ??= Symbol("metadata"), m.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ae) {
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
		return this.elementProperties.get(e) ?? ae;
	}
	static _$Ei() {
		if (this.hasOwnProperty(h("elementProperties"))) return;
		let e = p(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(h("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(h("properties"))) {
			let e = this.properties, t = [...f(e), ...ee(e)];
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
			let i = (n.converter?.toAttribute === void 0 ? g : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? g : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ie)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[h("elementProperties")] = /* @__PURE__ */ new Map(), _[h("finalized")] = /* @__PURE__ */ new Map(), re?.({ ReactiveElement: _ }), (m.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var oe = globalThis, se = (e) => e, v = oe.trustedTypes, ce = v ? v.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, le = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, ue = "?" + y, de = `<${ue}>`, b = document, x = () => b.createComment(""), S = (e) => e === null || typeof e != "object" && typeof e != "function", fe = Array.isArray, pe = (e) => fe(e) || typeof e?.[Symbol.iterator] == "function", me = "[ 	\n\f\r]", C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, he = /-->/g, ge = />/g, w = RegExp(`>|${me}(?:([^\\s"'>=/]+)(${me}*=${me}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), _e = /'/g, ve = /"/g, ye = /^(?:script|style|textarea|title)$/i, T = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), E = Symbol.for("lit-noChange"), D = Symbol.for("lit-nothing"), be = /* @__PURE__ */ new WeakMap(), O = b.createTreeWalker(b, 129);
function xe(e, t) {
	if (!fe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ce === void 0 ? t : ce.createHTML(t);
}
var Se = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = C;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === C ? c[1] === "!--" ? o = he : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = w) : (ye.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = w) : o = ge : o === w ? c[0] === ">" ? (o = i ?? C, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? w : c[3] === "\"" ? ve : _e) : o === ve || o === _e ? o = w : o === he || o === ge ? o = C : (o = w, i = void 0);
		let d = o === w && e[t + 1].startsWith("/>") ? " " : "";
		a += o === C ? n + de : l >= 0 ? (r.push(s), n.slice(0, l) + le + n.slice(l) + y + d) : n + y + (l === -2 ? t : d);
	}
	return [xe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Ce = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Se(t, n);
		if (this.el = e.createElement(l, r), O.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = O.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(le)) {
					let t = u[o++], n = i.getAttribute(e).split(y), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ee : r[1] === "?" ? De : r[1] === "@" ? Oe : A
					}), i.removeAttribute(e);
				} else e.startsWith(y) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ye.test(i.tagName)) {
					let e = i.textContent.split(y), t = e.length - 1;
					if (t > 0) {
						i.textContent = v ? v.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], x()), O.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], x());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ue) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(y, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += y.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = b.createElement("template");
		return n.innerHTML = e, n;
	}
};
function k(e, t, n = e, r) {
	if (t === E) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = S(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = k(e, i._$AS(e, t.values), i, r)), t;
}
var we = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? b).importNode(t, !0);
		O.currentNode = r;
		let i = O.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new Te(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ke(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = O.nextNode(), a++);
		}
		return O.currentNode = b, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, Te = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = D, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = k(this, e, t), S(e) ? e === D || e == null || e === "" ? (this._$AH !== D && this._$AR(), this._$AH = D) : e !== this._$AH && e !== E && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? pe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== D && S(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ce.createElement(xe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new we(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = be.get(e.strings);
		return t === void 0 && be.set(e.strings, t = new Ce(e)), t;
	}
	k(t) {
		fe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(x()), this.O(x()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = se(e).nextSibling;
			se(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, A = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = D, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = D;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = k(this, e, t, 0), a = !S(e) || e !== this._$AH && e !== E, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = k(this, r[n + o], t, o), s === E && (s = this._$AH[o]), a ||= !S(s) || s !== this._$AH[o], s === D ? e = D : e !== D && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === D ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ee = class extends A {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === D ? void 0 : e;
	}
}, De = class extends A {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== D);
	}
}, Oe = class extends A {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = k(this, e, t, 0) ?? D) === E) return;
		let n = this._$AH, r = e === D && n !== D || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== D && (n === D || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ke = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		k(this, e);
	}
};
(0, oe.litHtmlPolyfillSupport)?.(Ce, Te), (oe.litHtmlVersions ??= []).push("3.3.3");
var Ae = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new Te(t.insertBefore(x(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, je = globalThis, j = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ae(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return E;
	}
};
j._$litElement$ = !0, j.finalized = !0, je.litElementHydrateSupport?.({ LitElement: j }), (0, je.litElementPolyfillSupport)?.({ LitElement: j }), (je.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/property.js
var Me = {
	attribute: !0,
	type: String,
	converter: g,
	reflect: !1,
	hasChanged: ie
}, Ne = (e = Me, t, n) => {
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
function M(e) {
	return (t, n) => typeof n == "object" ? Ne(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function N(e) {
	return M({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/typeof.js
function P(e) {
	"@babel/helpers - typeof";
	return P = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, P(e);
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/toPrimitive.js
function Pe(e, t) {
	if (P(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (P(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/toPropertyKey.js
function Fe(e) {
	var t = Pe(e, "string");
	return P(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/defineProperty.js
function F(e, t, n) {
	return (t = Fe(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/js-yaml/dist/js-yaml.mjs
var I = Symbol("NOT_RESOLVED");
function L(e, t) {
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
function Ie(e, t) {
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
function Le(e, t) {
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
var Re = L("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), ze = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], Be = L("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => ze.indexOf(e) === -1 ? I : null,
	identify: (e) => e === null,
	represent: () => "null"
}), Ve = L("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : I,
	identify: (e) => e === null,
	represent: () => "null"
}), He = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], Ue = L("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => He.indexOf(e) === -1 ? I : null,
	identify: (e) => e === null,
	represent: () => "null"
}), We = [
	"true",
	"True",
	"TRUE"
], Ge = [
	"false",
	"False",
	"FALSE"
], Ke = L("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => We.indexOf(e) !== -1 || Ge.indexOf(e) === -1 && I,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), qe = ["true"], Je = ["false"], Ye = L("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => qe.indexOf(e) !== -1 || Je.indexOf(e) === -1 && I,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), Xe = [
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
], Ze = [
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
], Qe = L("tag:yaml.org,2002:bool", {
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
	resolve: (e) => Xe.indexOf(e) !== -1 || Ze.indexOf(e) === -1 && I,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), $e = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), et = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function tt(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function nt(e, t) {
	if (t) {
		if (!et.test(e)) return I;
	} else if (!$e.test(e)) return I;
	let n = tt(e);
	return Number.isFinite(n) ? n : I;
}
var rt = L("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: nt,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), it = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), at = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function ot(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function st(e, t) {
	if (t) {
		if (!at.test(e)) return I;
	} else if (!it.test(e)) return I;
	let n = ot(e);
	return Number.isFinite(n) ? n : I;
}
var ct = L("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: st,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), lt = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function ut(e) {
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
function dt(e) {
	if (!lt.test(e)) return I;
	let t = ut(e);
	return Number.isFinite(t) ? t : I;
}
var ft = L("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: dt,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), pt = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), mt = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function ht(e) {
	if (!pt.test(e)) return I;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || mt.test(e) ? r : I;
}
function gt(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var _t = L("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: ht,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: gt
}), vt = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), yt = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function bt(e, t) {
	if (t) {
		if (!yt.test(e)) return I;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : I;
	}
	if (!vt.test(e)) return I;
	let n = Number(e);
	return Number.isFinite(n) ? n : I;
}
function xt(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var St = L("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: bt,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: xt
}), Ct = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), wt = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Tt(e) {
	if (!Ct.test(e)) return I;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || wt.test(e) ? r : I;
}
function Et(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Dt = L("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Tt,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Et
}), Ot = L("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : I,
	identify: () => !1
}), kt = /^[A-Za-z0-9+/]*={0,2}$/;
function At(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !kt.test(t)) return I;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function jt(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var Mt = L("tag:yaml.org,2002:binary", {
	resolve: At,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: jt
}), Nt = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), Pt = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function Ft(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function It(e) {
	let t = Nt.exec(e);
	if (t === null && (t = Pt.exec(e)), t === null) return I;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = Ft(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? I : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return I;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = Ft(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return I;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return I;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var Lt = L("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: It,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), Rt = Ie("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function R(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
function zt(e, t) {
	let n = {};
	for (let r of t) e[r] !== void 0 && (n[r] = e[r]);
	return n;
}
var Bt = Ie("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (R(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), Vt = Ie("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), Ht = Le("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: R,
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
}), Ut = Le("tag:yaml.org,2002:set", {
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
function Wt() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function Gt() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function Kt(e) {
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
var z = class e {
	constructor(e) {
		F(this, "tags", void 0), F(this, "implicitScalarTags", void 0), F(this, "implicitScalarByFirstChar", void 0), F(this, "implicitScalarAnyFirstChar", void 0), F(this, "defaultScalarTag", void 0), F(this, "defaultSequenceTag", void 0), F(this, "defaultMappingTag", void 0), F(this, "exact", void 0), F(this, "prefix", void 0);
		let t = Kt(e), n = [], r = Wt(), i = Gt();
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
			if (t !== I) return {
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
}, qt = new z([
	Re,
	Rt,
	Ht
]);
new z([
	...qt.tags,
	Ve,
	Ye,
	ct,
	St
]);
var Jt = new z([
	...qt.tags,
	Be,
	Ke,
	rt,
	_t
]), Yt = new z([
	...qt.tags,
	Ue,
	Qe,
	ft,
	Dt,
	Lt,
	Ot,
	Mt,
	Bt,
	Vt,
	Ut
]).withTags({
	...ft,
	resolve: (e, t, n) => {
		let r = ft.resolve(e, t, n);
		return r === I ? rt.resolve(e, t, n) : r;
	}
}, {
	...Dt,
	resolve: (e, t, n) => {
		let r = Dt.resolve(e, t, n);
		return r === I ? _t.resolve(e, t, n) : r;
	}
});
Le("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || R(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function Xt(e) {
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
Le("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: R,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = Xt(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = Xt(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var Zt = {
	maxLength: 79,
	indent: 1,
	linesBefore: 3,
	linesAfter: 2
};
function Qt(e, t, n, r, i) {
	let a = "", o = "", s = Math.floor(i / 2) - 1;
	return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
		str: a + e.slice(t, n).replace(/\t/g, "→") + o,
		pos: r - t + a.length
	};
}
function $t(e, t) {
	return " ".repeat(Math.max(t - e.length, 0)) + e;
}
function en(e, t) {
	if (!e.buffer) return null;
	let n = {
		...Zt,
		...t
	}, r = /\r?\n|\r|\0/g, i = [0], a = [], o, s = -1;
	for (; o = r.exec(e.buffer);) a.push(o.index), i.push(o.index + o[0].length), e.position <= o.index && s < 0 && (s = i.length - 2);
	s < 0 && (s = i.length - 1);
	let c = "", l = Math.min(e.line + n.linesAfter, a.length).toString().length, u = n.maxLength - (n.indent + l + 3);
	for (let t = 1; t <= n.linesBefore && !(s - t < 0); t++) {
		let r = Qt(e.buffer, i[s - t], a[s - t], e.position - (i[s] - i[s - t]), u);
		c = `${" ".repeat(n.indent)}${$t((e.line - t + 1).toString(), l)} | ${r.str}\n${c}`;
	}
	let d = Qt(e.buffer, i[s], a[s], e.position, u);
	c += `${" ".repeat(n.indent)}${$t((e.line + 1).toString(), l)} | ${d.str}\n`, c += `${"-".repeat(n.indent + l + 3 + d.pos)}^\n`;
	for (let t = 1; t <= n.linesAfter && !(s + t >= a.length); t++) {
		let r = Qt(e.buffer, i[s + t], a[s + t], e.position - (i[s] - i[s + t]), u);
		c += `${" ".repeat(n.indent)}${$t((e.line + t + 1).toString(), l)} | ${r.str}\n`;
	}
	return c.replace(/\n$/, "");
}
function tn(e, t) {
	let n = "";
	return e.mark ? (e.mark.name && (n += `in "${e.mark.name}" `), n += `(${e.mark.line + 1}:${e.mark.column + 1})`, !t && e.mark.snippet && (n += `\n\n${e.mark.snippet}`), `${e.reason} ${n}`) : e.reason;
}
var nn = class e extends Error {
	constructor(e, t) {
		super(), F(this, "reason", void 0), F(this, "mark", void 0), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = tn(this, !1), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
	}
	toString(e) {
		return `${this.name}: ${tn(this, e)}`;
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
		throw s.snippet = en(s), new e(r, s);
	}
}, B = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, V = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, H = {
	BLOCK: 1,
	FLOW: 2
}, rn = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function an(e) {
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
var on = Array(256), sn = Array(256);
for (let e = 0; e < 256; e++) on[e] = +!!an(e), sn[e] = an(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var cn = "-#;/?:@&=+$_.~*'()", ln = cn + "!,[]", un = "0123456789ABCDEF";
function U(e) {
	return "%" + un[e >> 4] + un[e & 15];
}
function dn(e, t) {
	let n = t ? cn : ln, r = "";
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		i >= 48 && i <= 57 || i >= 65 && i <= 90 || i >= 97 && i <= 122 || n.includes(e[t]) ? r += e[t] : (i >= 55296 && i <= 56319 && (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++t) & 1023)), r += i < 128 ? U(i) : i < 2048 ? U(192 | i >> 6) + U(128 | i & 63) : i < 65536 ? U(224 | i >> 12) + U(128 | i >> 6 & 63) + U(128 | i & 63) : U(240 | i >> 18) + U(128 | i >> 12 & 63) + U(128 | i >> 6 & 63) + U(128 | i & 63));
	}
	return r;
}
function fn(e) {
	let t = e;
	return t.charCodeAt(0) === 33 ? (t = t.slice(1), `!${dn(t, !0)}`) : t.slice(0, 18) === "tag:yaml.org,2002:" ? `!!${dn(t.slice(18), !0)}` : `!<${dn(t, !1)}>`;
}
var pn = {
	filename: "",
	schema: Jt,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, mn = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, hn = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${mn})*$`), RegExp(`^(?:${hn})+$`), RegExp(`^(?:!(?:${mn})*|${hn}(?:${mn})*)$`), { ...pn };
var W = Symbol("INVALID");
function gn(e) {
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
function _n(e, t) {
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
function G(e, t) {
	if (!e.noRefs && typeof t == "object" && t) {
		let n = e.refs.get(t);
		if (n) return n.anchor === void 0 && (n.anchor = `ref_${e.refCounter++}`), {
			kind: "alias",
			anchor: n.anchor
		};
	}
	let n = _n(e, t);
	if (!n) {
		if (t === void 0 || e.skipInvalid) return W;
		throw new nn(`unacceptable kind of an object to dump ${Object.prototype.toString.call(t)}`);
	}
	let { tag: r, tagName: i, implicitTag: a } = n, o = a ? i : fn(i);
	if (r.nodeKind === "scalar") return {
		kind: "scalar",
		tag: o,
		tagged: !a,
		style: V.PLAIN,
		value: r.represent(t)
	};
	if (r.nodeKind === "sequence") {
		let n = r.represent(t), i = {
			kind: "sequence",
			tag: o,
			tagged: !a,
			style: H.BLOCK,
			items: []
		};
		e.noRefs || e.refs.set(t, i);
		for (let t = 0, r = n.length; t < r; t += 1) {
			let r = G(e, n[t]);
			r === W && n[t] === void 0 && (r = G(e, null)), r !== W && i.items.push(r);
		}
		return i;
	}
	let s = r.represent(t), c = {
		kind: "mapping",
		tag: o,
		tagged: !a,
		style: H.BLOCK,
		items: []
	};
	e.noRefs || e.refs.set(t, c);
	for (let [t, n] of s) {
		let r = G(e, t);
		if (r === W) continue;
		let i = G(e, n);
		i !== W && c.items.push({
			key: r,
			value: i
		});
	}
	return c;
}
function vn(e, t, n = {}) {
	let r = G({
		representTypes: gn(t),
		noRefs: n.noRefs ?? !1,
		skipInvalid: n.skipInvalid ?? !1,
		refs: /* @__PURE__ */ new Map(),
		refCounter: 0
	}, e);
	return [{
		contents: r === W ? null : r,
		directives: []
	}];
}
var yn = Symbol("visit:break"), bn = Symbol("visit:skip");
function K(e, t, n) {
	let r = t(e, n);
	if (r === yn) return !0;
	if (r === bn) return !1;
	let i = n.depth + 1;
	switch (e.kind) {
		case "sequence":
			for (let n of e.items) if (K(n, t, {
				depth: i,
				parent: e,
				isKey: !1
			})) return !0;
			break;
		case "mapping": for (let { key: n, value: r } of e.items) if (K(n, t, {
			depth: i,
			parent: e,
			isKey: !0
		}) || K(r, t, {
			depth: i,
			parent: e,
			isKey: !1
		})) return !0;
	}
	return !1;
}
function xn(e, t) {
	for (let n of e) if (n.contents && K(n.contents, t, {
		depth: 0,
		parent: null,
		isKey: !1
	})) return;
}
function Sn(e, t) {
	return !!(e & 1 << t);
}
var Cn = {
	applyQuoteFlowKeysOption: Tn,
	doubleQuoteForInvisibles: En,
	doubleQuoteWhitespaceOnly: Dn,
	applyForceQuotesOption: On,
	tryLongOrMultilineAsBlock: kn,
	quoteInvalidPlain: An,
	fallbackToDoubleQuoted: jn
};
function wn(e) {
	return e.presenterOptions.quoteStyle === "single" && Sn(e.allowedStylesMask, V.SINGLE_QUOTED) ? V.SINGLE_QUOTED : V.DOUBLE_QUOTED;
}
function Tn(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === V.PLAIN && (e.style = V.DOUBLE_QUOTED);
}
function En(e) {
	e.style === V.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = V.DOUBLE_QUOTED);
}
function Dn(e) {
	e.style === V.PLAIN && /^\s+$/.test(e.node.value) && (e.style = V.DOUBLE_QUOTED);
}
function On(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== V.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? V.DOUBLE_QUOTED : wn(e)));
}
function kn(e) {
	if (e.style !== V.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!Sn(e.allowedStylesMask, V.LITERAL_BLOCK)) {
		n && (e.style = V.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = V.LITERAL_BLOCK);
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
	o ? e.style = V.FOLDED_BLOCK : n && (e.style = V.LITERAL_BLOCK);
}
function An(e) {
	e.style === V.PLAIN && !Sn(e.allowedStylesMask, V.PLAIN) && (e.style = wn(e));
}
function jn(e) {
	Sn(e.allowedStylesMask, e.style) || (e.style = V.DOUBLE_QUOTED);
}
function q(e, t) {
	return e | 1 << t;
}
var Mn = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", Nn = "[\\n\\r]", Pn = "\\uFEFF", Fn = "[ \\t]", In = `(?:(?!(?:${Nn}|${Pn}))${Mn})`, Ln = `(?:(?!${Fn})${In})`, Rn = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", zn = "[-?:,\\[\\]{}#&*!|>'\"%@`]", Bn = "[,\\[\\]{}]", Vn = Ln, Hn = `(?:(?!${Bn})${Ln})`, Un = `(?:(?:(?!${zn})${Ln})|[?:-](?=${Vn}))`, Wn = `(?:(?:(?!${zn})${Ln})|[?:-](?=${Hn}))`, Gn = `(?:(?:(?![:#])${Vn})|:(?=${Vn}))#*`, Kn = `(?:(?:(?![:#])${Hn})|:(?=${Hn}))#*`, qn = `(?:${Fn}*${Gn})*`, Jn = `(?:${Fn}*${Kn})*`, Yn = `${Un}#*${qn}`, Xn = `${Wn}#*${Jn}`, Zn = Yn, Qn = Xn, $n = `\\n+${Gn}${qn}`, er = `\\n+${Kn}${Jn}`, tr = `${Yn}(?:${$n})*`, nr = `${Xn}(?:${er})*`, rr = RegExp(`^(?:${tr})$`, "u"), ir = RegExp(`^(?:${nr})$`, "u"), ar = RegExp(`^(?:${Zn})$`, "u"), or = RegExp(`^(?:${Qn})$`, "u"), sr = RegExp(`^(?:${Rn})*$`, "u"), cr = RegExp(`^(?:${Rn}|\\n)*$`, "u"), lr = RegExp(`^(?:${In}|\\n)*$`, "u"), ur = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/, dr = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;
function fr(e) {
	let t = e.node.value;
	if (t !== "") {
		if (!(e.isKey ? e.flowOnly ? or : ar : e.flowOnly ? ir : rr).test(t) || e.shiftOfFirstLine === 0 && ur.test(t)) return !1;
		if (e.shiftOfContent === 0) {
			let e = t.indexOf("\n");
			if (e !== -1) {
				let n = t.slice(e + 1);
				if (dr.test(n)) return !1;
			}
		}
	}
	let n = e.presenterOptions.schema.resolveImplicitScalarTag(t).tag.tagName;
	return !(!e.node.tagged && n !== e.node.tag || !e.node.tagged && t === "=" && n === e.presenterOptions.schema.defaultScalarTag.tagName);
}
function pr(e) {
	let t = e.node.value;
	if (!(e.isKey ? sr : cr).test(t) || /[ \t]\n|\n[ \t]/.test(t)) return !1;
	if (!e.isKey && e.shiftOfContent === 0) {
		let e = t.indexOf("\n");
		if (e !== -1 && dr.test(t.slice(e + 1))) return !1;
	}
	return !0;
}
function mr(e) {
	if (e.flowOnly || !lr.test(e.node.value)) return !1;
	let t = e.shiftOfContent - e.shiftOfParent;
	return !(t < 1 || t > 9 && /^\n* /.test(e.node.value) || e.shiftOfContent === 0 && dr.test(e.node.value));
}
function hr(e) {
	let t = q(0, V.DOUBLE_QUOTED);
	fr(e) && (t = q(t, V.PLAIN)), pr(e) && (t = q(t, V.SINGLE_QUOTED)), mr(e) && (t = q(q(t, V.LITERAL_BLOCK), V.FOLDED_BLOCK)), e.allowedStylesMask = t;
}
function gr(e) {
	switch (e.style) {
		case V.PLAIN: return _r(e);
		case V.SINGLE_QUOTED: return vr(e);
		case V.LITERAL_BLOCK: return yr(e);
		case V.FOLDED_BLOCK: return br(e);
		case V.DOUBLE_QUOTED: return xr(e);
	}
}
function _r(e) {
	return Sr(e.node.value, e.shiftOfContent);
}
function vr(e) {
	return `'${Sr(e.node.value, e.shiftOfContent).replace(/'/g, "''")}'`;
}
function yr(e) {
	let t = e.node.value;
	return "|" + Tr(t, e.shiftOfParent, e.shiftOfContent) + Er(Cr(t, e.shiftOfContent));
}
function br(e) {
	let t = e.node.value, n = e.presenterOptions.lineWidth, r = 1e400;
	return n !== -1 && (r = Math.max(Math.min(n, 40), n - e.shiftOfContent)), ">" + Tr(t, e.shiftOfParent, e.shiftOfContent) + Er(Cr(kr(t, r), e.shiftOfContent));
}
function xr(e) {
	return `"${Mr(e.node.value)}"`;
}
function Sr(e, t) {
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
function Cr(e, t) {
	let n = " ".repeat(t), r = 0, i = "", a = e.length;
	for (; r < a;) {
		let t, o = e.indexOf("\n", r);
		o === -1 ? (t = e.slice(r), r = a) : (t = e.slice(r, o + 1), r = o + 1), t.length && t !== "\n" && (i += n), i += t;
	}
	return i;
}
function wr(e) {
	return /^\n* /.test(e);
}
function Tr(e, t, n) {
	let r = wr(e) ? String(n - t) : "", i = e[e.length - 1] === "\n";
	return `${r}${i && (e[e.length - 2] === "\n" || e === "\n") ? "+" : i ? "" : "-"}\n`;
}
function Er(e) {
	return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
}
function Dr(e) {
	return e === " " || e === "	";
}
function Or(e, t) {
	if (e === "" || Dr(e[0])) return e;
	let n = / [^ \t]/g, r, i = 0, a, o = 0, s = 0, c = "";
	for (; r = n.exec(e);) s = r.index, s - i > t && (a = o > i ? o : s, c += `\n${e.slice(i, a)}`, i = a + 1), o = s;
	return c += "\n", e.length - i > t && o > i ? c += `${e.slice(i, o)}\n${e.slice(o + 1)}` : c += e.slice(i), c.slice(1);
}
function kr(e, t) {
	let n = /(\n+)([^\n]*)/g, r = e.indexOf("\n");
	r === -1 && (r = e.length), n.lastIndex = r;
	let i = Or(e.slice(0, r), t), a = e[0] === "\n" || Dr(e[0]), o, s;
	for (; s = n.exec(e);) {
		let e = s[1], n = s[2];
		o = n !== "" && Dr(n[0]), i += e + (!a && !o && n !== "" ? "\n" : "") + Or(n, t), a = o;
	}
	return i;
}
var Ar = /["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;
function jr(e) {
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
function Mr(e) {
	return e.replace(Ar, jr);
}
var J = 10, Nr = {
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
	scalarStyleRules: Object.keys(Cn).map((e) => Reflect.get(Cn, e)),
	tagBeforeAnchor: !1
};
function Pr(e) {
	return e.tagged ? e.tag : fn(e.tag);
}
function Fr(e) {
	let t = {
		...Nr,
		...e
	};
	return t.flowSkipColonSpace && (t.quoteFlowKeys = !0), {
		...t,
		defaultScalarTagName: t.schema.defaultScalarTag.tagName,
		openEnded: !1
	};
}
function Ir(e, t) {
	return `\n${" ".repeat(e.indent * t)}`;
}
function Lr(e, t, n, r, i, a) {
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
function Rr(e, t, n) {
	let r = "";
	for (let i = 0, a = n.items.length; i < a; i += 1) {
		let a = Y(e, t, n.items[i], n, {}).text;
		i > 0 && (r += `,${e.flowSkipCommaSpace ? "" : " "}`), r += a;
	}
	let i = e.flowBracketPadding && n.items.length > 0 ? " " : "";
	return `[${i}${r}${i}]`;
}
function zr(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = Y(e, t + 1, n.items[a], n, {
			block: !0,
			compact: e.seqInlineFirst,
			isblockseq: !0
		}).text;
		r && i === "" || (i += Ir(e, t)), o === "" || J === o.charCodeAt(0) ? i += "-" : i += "- ", i += o;
	}
	return i;
}
function Br(e, t, n) {
	let r = "";
	for (let { key: i, value: a } of n.items) {
		let o = "";
		r !== "" && (o += `,${e.flowSkipCommaSpace ? "" : " "}`);
		let s = Y(e, t, i, n, { iskey: !0 }), c = s.text, l = Y(e, t, a, n, {}).text, u = e.flowSkipColonSpace || l === "" ? "" : " ", d = i.kind === "scalar" && s.noBody && (i.tagged || i.anchor !== void 0), f = i.kind === "alias" || d ? " " : "";
		o += `${c}${f}:${u}${l}`, r += o;
	}
	let i = e.flowBracketPadding && r !== "" ? " " : "";
	return `{${i}${r}${i}}`;
}
function Vr(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = "";
		r && i === "" || (o += Ir(e, t));
		let { key: s, value: c } = n.items[a], l = (s.kind === "mapping" || s.kind === "sequence") && s.style === H.BLOCK && s.items.length !== 0 || s.kind === "scalar" && (s.style === V.LITERAL_BLOCK || s.style === V.FOLDED_BLOCK), u = l ? Y(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			isblockseq: !Hr(e, s, t + 1)
		}) : Y(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			iskey: !0
		}), d = u.text, f = s.kind === "scalar" && s.value.indexOf("\n") !== -1, ee = d.length > 1024 && /^[\s\S]{1025}/u.test(d), p = l || f || ee;
		p && (d && J === d.charCodeAt(0) ? o += "?" : o += "? "), o += d, p && (o += Ir(e, t));
		let m = Y(e, t + 1, c, n, {
			block: !0,
			compact: p,
			isblockseq: p && !Hr(e, c, t + 1)
		}).text, te = s.kind === "scalar" && u.noBody && (s.tagged || s.anchor !== void 0), ne = !p && (s.kind === "alias" || te) ? " " : "";
		m === "" || J === m.charCodeAt(0) ? o += `${ne}:` : o += `${ne}: `, o += m, i += o;
	}
	return i;
}
function Hr(e, t, n) {
	return t.kind === "alias" || t.tagged || t.anchor !== void 0 || e.indent < 2 && n > 0;
}
function Y(e, t, n, r, i) {
	if (n.kind === "alias") return e.openEnded = !1, {
		text: `*${n.anchor}`,
		noBody: !1
	};
	let { block: a = !1, iskey: o = !1, isblockseq: s = !1 } = i, c = i.compact ?? !1, l = n.anchor !== void 0;
	Hr(e, n, t) && (c = !1);
	let u, d = n.tagged, f = a && (n.kind === "mapping" || n.kind === "sequence") && n.style === H.BLOCK && n.items.length !== 0;
	if (n.kind === "mapping") u = f ? Vr(e, t, n, c) : Br(e, t, n);
	else if (n.kind === "sequence") u = f ? e.seqNoIndent && !s && t > 0 ? zr(e, t - 1, n, c) : zr(e, t, n, c) : Rr(e, t, n);
	else {
		let i = Lr(e, n, r, t, o, !a);
		hr(i);
		for (let t of e.scalarStyleRules) t(i);
		u = gr(i), e.openEnded = (i.style === V.LITERAL_BLOCK || i.style === V.FOLDED_BLOCK) && (n.value === "\n" || n.value.endsWith("\n\n")), d = n.tagged || u === "" && i.flowOnly && r?.kind === "sequence" && !l || i.style !== V.PLAIN && n.tag !== e.defaultScalarTagName;
	}
	n.kind !== "mapping" && n.kind !== "sequence" || f || (e.openEnded = !1), f && c && t > 0 && e.indent > 2 && (u = `${" ".repeat(e.indent - 2)}${u}`);
	let ee = u === "", p = u;
	if (d || l) {
		let t = [], r = d ? Pr(n) : null, i = l ? `&${n.anchor}` : null;
		e.tagBeforeAnchor ? (r !== null && t.push(r), i !== null && t.push(i)) : (i !== null && t.push(i), r !== null && t.push(r));
		let a = u === "" || u.charCodeAt(0) === J ? "" : " ";
		p = `${t.join(" ")}${a}${u}`;
	}
	return {
		text: p,
		noBody: ee
	};
}
function Ur(e) {
	return (e.kind === "sequence" || e.kind === "mapping") && e.style === H.BLOCK && e.items.length !== 0 && !e.tagged && e.anchor === void 0;
}
function Wr(e) {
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
function Gr(e, t) {
	let n = Fr(t), r = "", i = !1;
	for (let t = 0; t < e.length; t += 1) {
		let a = e[t];
		n.openEnded = !1;
		let o = Wr(a), s = o !== "", c = a.explicitStart || s || t > 0 && !i;
		if (r += o, a.contents === null) c && (r += "---\n");
		else if (c) {
			let e = Y(n, 0, a.contents, null, {
				block: !0,
				compact: !0
			}).text, t = e === "" ? "" : s || Ur(a.contents) ? "\n" : " ";
			r += `---${t}${e}\n`;
		} else r += Y(n, 0, a.contents, null, {
			block: !0,
			compact: !0
		}).text + "\n";
		i = a.explicitEnd || n.openEnded, i && (r += "...\n");
	}
	return r;
}
var Kr = {
	...Nr,
	schema: Yt,
	skipInvalid: !1,
	noRefs: !1,
	flowLevel: -1,
	sortKeys: !1,
	transform: () => {}
};
function qr(e, t) {
	let n = String(e), r = String(t);
	return n < r ? -1 : +(n > r);
}
function Jr(e, t = {}) {
	let n = {
		...Kr,
		...t
	}, r = vn(e, n.schema, {
		noRefs: n.noRefs,
		skipInvalid: n.skipInvalid
	});
	if (n.flowLevel >= 0 && xn(r, (e, t) => {
		if (!(t.depth < n.flowLevel)) return (e.kind === "sequence" || e.kind === "mapping") && (e.style = H.FLOW), bn;
	}), n.sortKeys) {
		let e = n.sortKeys === !0 ? qr : n.sortKeys;
		xn(r, (t) => {
			t.kind === "mapping" && t.items.sort((t, n) => e(t.key.kind === "scalar" ? t.key.value : "", n.key.kind === "scalar" ? n.key.value : ""));
		});
	}
	return n.transform(r), Gr(r, {
		...zt(n, Object.keys(Nr)),
		schema: n.schema
	});
}
B.DOCUMENT, B.SEQUENCE, B.MAPPING, B.SCALAR, B.ALIAS, B.POP, V.PLAIN, V.SINGLE_QUOTED, V.DOUBLE_QUOTED, V.LITERAL_BLOCK, V.FOLDED_BLOCK, H.BLOCK, H.FLOW, rn.CLIP, rn.STRIP, rn.KEEP;
var Yr = "layout-studio-draft", Xr = "main", X = () => Math.random().toString(36).slice(2, 10);
function Zr(e) {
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
					id: X(),
					name: "Kopfzeile",
					col: 1,
					row: 1,
					colSpan: 4,
					rowSpan: 1
				},
				{
					id: X(),
					name: "Licht",
					col: 1,
					row: 2,
					colSpan: 2,
					rowSpan: 2
				},
				{
					id: X(),
					name: "Klima",
					col: 3,
					row: 2,
					colSpan: 2,
					rowSpan: 2
				},
				{
					id: X(),
					name: "Medien",
					col: 1,
					row: 4,
					colSpan: 4,
					rowSpan: 2
				},
				{
					id: X(),
					name: "Navigation",
					col: 1,
					row: 6,
					colSpan: 4,
					rowSpan: 1
				}
			]
		}
	};
}
function Qr(e, t) {
	let n = Math.min(Math.max(1, Math.round(e.col)), t.cols), r = Math.min(Math.max(1, Math.round(e.row)), t.rows), i = Math.min(Math.max(1, Math.round(e.colSpan)), t.cols - n + 1), a = Math.min(Math.max(1, Math.round(e.rowSpan)), t.rows - r + 1);
	return {
		...e,
		col: n,
		row: r,
		colSpan: i,
		rowSpan: a
	};
}
function $r(e, t) {
	let n = e.col < t.col + t.colSpan && t.col < e.col + e.colSpan, r = e.row < t.row + t.rowSpan && t.row < e.row + e.rowSpan;
	return n && r;
}
function ei(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n = 0; n < e.length; n++) for (let r = n + 1; r < e.length; r++) $r(e[n], e[r]) && (t.add(e[n].id), t.add(e[r].id));
	return t;
}
function ti(e, t) {
	let n = t.height - (e.kiosk ? 0 : 56), r = Math.floor((n - 2 * e.padding - (e.rows - 1) * e.gap) / e.rows);
	return Math.max(r, 20);
}
function ni(e) {
	for (let t = 1; t <= e.rows; t++) for (let n = 1; n <= e.cols; n++) {
		let r = {
			id: "_",
			name: "",
			col: n,
			row: t,
			colSpan: 1,
			rowSpan: 1
		};
		if (!e.cells.some((e) => $r(e, r))) return {
			col: n,
			row: t
		};
	}
	return {
		col: 1,
		row: 1
	};
}
function ri(e, t) {
	let n = e.model, r = ti(n, t), i = n.cells.map((e) => {
		let t = Qr(e, n);
		return {
			type: "markdown",
			content: `### ${t.name}`,
			view_layout: {
				"grid-column": `${t.col} / span ${t.colSpan}`,
				"grid-row": `${t.row} / span ${t.rowSpan}`
			},
			card_mod: { style: "ha-card { height: 100%; box-sizing: border-box; }" }
		};
	}), a = {
		title: e.name,
		views: [{
			title: e.name,
			path: Xr,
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
function ii(e) {
	return e.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function ai(e) {
	return /^[a-z0-9]+(-[a-z0-9]+)+$/.test(e) && e !== "layout-studio-draft";
}
// src/api.ts
var oi = (e) => e.callWS({ type: "layout_studio/data" }), si = (e, t) => e.callWS({
	type: "layout_studio/profile/save",
	profile: t
}), ci = (e, t) => e.callWS({
	type: "layout_studio/profile/delete",
	profile_id: t
}), li = (e, t) => e.callWS({
	type: "layout_studio/measurement/delete",
	measurement_id: t
}), ui = (e, t) => e.callWS({
	type: "layout_studio/project/save",
	project: t
}), di = (e, t) => e.callWS({
	type: "layout_studio/measurement/submit",
	...t
}), fi = (e) => e.callWS({ type: "lovelace/dashboards/list" });
async function pi(e, t) {
	return (await fi(e)).some((e) => e.url_path === "layout-studio-draft") || await e.callWS({
		type: "lovelace/dashboards/create",
		url_path: Yr,
		title: "Layout-Studio Entwurf",
		icon: "mdi:pencil-ruler",
		show_in_sidebar: !1,
		require_admin: !0
	}), await e.callWS({
		type: "lovelace/config/save",
		url_path: Yr,
		config: t
	}), (await e.callWS({
		type: "lovelace/config",
		url_path: "layout-studio-draft"
	}))?.views?.[0]?.cards?.length ?? 0;
}
async function mi(e, t, n) {
	return (await fi(e)).some((e) => e.url_path === t) ? n.includes(t) ? "eigenes" : "fremd" : "neu";
}
async function hi(e, t, n, r, i) {
	let a = await mi(e, t, i);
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
// src/panel.ts
var gi, Q = class extends j {
	constructor(...e) {
		super(...e), this.narrow = !1, this._error = "", this._selected = null, this._tab = "raster", this._mode = "raster", this._zoom = .6, this._status = "", this._busy = !1, this._publishOpen = !1, this._publishState = "", this._confirmOverwrite = !1, this._frameKey = 0, this._loading = !1;
	}
	updated(e) {
		e.has("hass") && this.hass && !this._data && !this._loading && this._load();
	}
	async _load() {
		this._loading = !0;
		try {
			let e = await oi(this.hass);
			e.project || (e.project = Zr(e.profiles[0]?.id ?? ""), await ui(this.hass, e.project)), this._data = e;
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
			ui(this.hass, this._project).catch((e) => this._flash(`✖ Speichern: ${e?.message || e}`));
		}, 600);
	}
	_setModel(e) {
		let t = {
			...this._model,
			...e
		};
		t.cells = t.cells.map((e) => Qr(e, t)), this._setProject({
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
		let { col: e, row: t } = ni(this._model), n = {
			id: X(),
			name: `Zelle ${this._model.cells.length + 1}`,
			col: e,
			row: t,
			colSpan: 1,
			rowSpan: 1
		};
		this._setModel({ cells: [...this._model.cells, n] }), this._selected = n.id, this._tab = "zelle";
	}
	_deleteCell(e) {
		this._setModel({ cells: this._model.cells.filter((t) => t.id !== e) }), this._selected = null, this._tab = "raster";
	}
	async _saveDraft() {
		this._busy = !0;
		try {
			let e = await pi(this.hass, ri(this._project, this._profile)), t = e === this._model.cells.length;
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
		let t = ii(e);
		return t.includes("-") ? t : `${t || "tablet"}-dashboard`;
	}
	async _checkTarget() {
		let e = this._project.publishTarget;
		if (this._publishState = "", ai(e.urlPath)) try {
			this._publishState = await mi(this.hass, e.urlPath, this._data.published);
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
				await hi(this.hass, e.urlPath, e.title, ri(this._project, this._profile), this._data.published), this._data.published.includes(e.urlPath) || (this._data = {
					...this._data,
					published: [...this._data.published, e.urlPath]
				}), this._publishOpen = !1, this._flash(`✔ Veröffentlicht: /${e.urlPath}/${Xr}`);
			} catch (e) {
				this._flash(`✖ Veröffentlichen: ${e?.message || e}`);
			} finally {
				this._busy = !1;
			}
		}
	}
	async _saveProfile(e) {
		try {
			let t = await si(this.hass, e);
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
			id: `eigen-${X()}`,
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
			let t = await ci(this.hass, e.id);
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
			id: `${ii(e.label) || "geraet"}-${e.orientation}-${X().slice(0, 4)}`,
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
			let t = await li(this.hass, e.id);
			this._data = {
				...this._data,
				measurements: t
			};
		} catch (e) {
			this._flash(`✖ ${e?.message || e}`);
		}
	}
	render() {
		return this._error ? T`${this._header()}<div class="center">✖ ${this._error}</div>` : this._data ? T`
      ${this._header()}
      <div class="status ${this._status.startsWith("✖") ? "err" : ""}">${this._status}</div>
      <div class="body">
        ${this._layers()}
        <section class="canvas">${this._mode === "raster" ? this._grid() : this._preview()}</section>
        ${this._inspector()}
      </div>
      ${this._publishOpen ? this._publishDialog() : D}
    ` : T`${this._header()}<div class="center">Lade …</div>`;
	}
	_header() {
		let e = !!this._data;
		return T`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio</h1><span class="rev">Rev. ${5} · E1a</span>
        ${e ? T`
          <div class="spacer"></div>
          <select title="Gerät" @change=${(e) => this._setProject({
			profileId: e.target.value,
			draftSaved: !1
		})}>
            ${this._data.profiles.map((e) => T`<option value=${e.id} ?selected=${e.id === this._profile.id}>${e.name} · ${e.width}×${e.height}</option>`)}
          </select>
          <div class="seg">
            <button class=${this._mode === "raster" ? "on" : ""} @click=${() => this._mode = "raster"}>Raster</button>
            <button class=${this._mode === "vorschau" ? "on" : ""} @click=${() => this._mode = "vorschau"}>Vorschau</button>
          </div>
          <label class="zoom">Zoom
            <input type="range" min="0.25" max="1" step="0.05" .value=${String(this._zoom)}
              @input=${(e) => this._zoom = parseFloat(e.target.value)} />
          </label>
          <button class="primary" ?disabled=${this._busy} @click=${this._saveDraft}>Entwurf speichern</button>
          <button class="primary" ?disabled=${this._busy} @click=${this._openPublish}>Veröffentlichen …</button>
        ` : D}
      </header>
    `;
	}
	_layers() {
		let e = ei(this._model.cells);
		return T`
      <aside class="layers">
        <h2>Ebenen</h2>
        <ul>
          ${this._model.cells.map((t) => T`
            <li class="${t.id === this._selected ? "sel" : ""} ${e.has(t.id) ? "bad" : ""}"
              @click=${() => {
			this._selected = t.id, this._tab = "zelle";
		}}>
              <span>${t.name}</span><small>${t.col},${t.row} · ${t.colSpan}×${t.rowSpan}</small>
            </li>`)}
        </ul>
        <button @click=${this._addCell}>+ Zelle</button>
        ${e.size ? T`<p class="warn">Rot = überlappt sich</p>` : D}
      </aside>
    `;
	}
	_deviceBox(e) {
		let t = this._profile, n = this._zoom;
		return T`
      <div class="device-title">${t.name} · ${t.width} × ${t.height} CSS-px ${t.measured ? "· gemessen ✔" : "· geschätzt"}</div>
      <div class="device-outer" style="width:${t.width * n}px;height:${t.height * n}px">
        <div class="device" style="width:${t.width}px;height:${t.height}px;transform:scale(${n})">${e}</div>
      </div>
    `;
	}
	_grid() {
		let e = this._model, t = ti(e, this._profile), n = ei(e.cells), r = [];
		for (let t = 1; t <= e.rows; t++) for (let n = 1; n <= e.cols; n++) r.push(T`<div class="slot" style="grid-column:${n};grid-row:${t}"></div>`);
		return this._deviceBox(T`
      ${e.kiosk ? D : T`<div class="fake-header" style="height:${56}px">HA-Kopfzeile</div>`}
      <div class="grid" style="grid-template-columns:repeat(${e.cols},minmax(0,1fr));grid-template-rows:repeat(${e.rows},${t}px);gap:${e.gap}px;padding:${e.padding}px">
        ${r}
        ${e.cells.map((e) => T`
          <div class="cell ${e.id === this._selected ? "sel" : ""} ${n.has(e.id) ? "bad" : ""}"
            style="grid-column:${e.col} / span ${e.colSpan};grid-row:${e.row} / span ${e.rowSpan}"
            @click=${() => {
			this._selected = e.id, this._tab = "zelle";
		}}>${e.name}</div>`)}
      </div>
    `);
	}
	_preview() {
		return this._project.draftSaved ? T`
      ${this._deviceBox(T`<iframe src="/${Yr}/${Xr}?ls=${this._frameKey}"></iframe>`)}
      <button class="small" @click=${() => this._frameKey++}>Neu laden</button>
    ` : T`<div class="center">Erst „Entwurf speichern“ – die Vorschau zeigt das echte Entwurfs-Dashboard.</div>`;
	}
	_inspector() {
		return T`
      <aside class="inspector">
        <nav>${[
			["raster", "Raster"],
			["zelle", "Zelle"],
			["profile", "Profile"],
			["code", "Code"]
		].map(([e, t]) => T`<button class=${this._tab === e ? "on" : ""} @click=${() => this._tab = e}>${t}</button>`)}</nav>
        <div class="pane">
          ${this._tab === "raster" ? this._paneRaster() : D}
          ${this._tab === "zelle" ? this._paneCell() : D}
          ${this._tab === "profile" ? this._paneProfiles() : D}
          ${this._tab === "code" ? this._paneCode() : D}
        </div>
      </aside>
    `;
	}
	_num(e, t, n, r, i) {
		return T`<label>${e}<input type="number" min=${n} max=${r} .value=${String(t)}
      @change=${(e) => {
			let t = parseInt(e.target.value, 10);
			Number.isNaN(t) || i(Math.min(Math.max(t, n), r)), this.requestUpdate();
		}} /></label>`;
	}
	_paneRaster() {
		let e = this._model;
		return T`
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
      <p class="hint">Zeilenhöhe ergibt sich aus der Gerätehöhe: ${ti(e, this._profile)} px.</p>
    `;
	}
	_paneCell() {
		let e = this._model.cells.find((e) => e.id === this._selected);
		if (!e) return T`<p class="hint">Zelle links in den Ebenen oder auf der Leinwand anklicken.</p>`;
		let t = this._model;
		return T`
      <label>Name<input .value=${e.name}
        @change=${(t) => this._setCell(e.id, { name: t.target.value || "Zelle" })} /></label>
      <div class="two">
        ${this._num("Spalte", e.col, 1, t.cols, (t) => this._setCell(e.id, { col: t }))}
        ${this._num("Zeile", e.row, 1, t.rows, (t) => this._setCell(e.id, { row: t }))}
        ${this._num("Breite", e.colSpan, 1, t.cols, (t) => this._setCell(e.id, { colSpan: t }))}
        ${this._num("Höhe", e.rowSpan, 1, t.rows, (t) => this._setCell(e.id, { rowSpan: t }))}
      </div>
      <p class="hint">In E1a sind Zellen Platzhalter. Echte Karten + Ziehen kommen in E1b.</p>
      <button class="danger" @click=${() => this._deleteCell(e.id)}>Zelle löschen</button>
    `;
	}
	_paneProfiles() {
		let e = this._profile, t = this._data.measurements;
		return T`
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
        ${e.builtin ? D : T`<button class="danger" @click=${() => this._deleteProfile(e)}>Löschen</button>`}
      </div>

      <h3>Messungen</h3>
      <p class="hint">Auf dem Gerät <code>/layout-studio-messen</code> öffnen (geht auch mit normalem Benutzer) und „An Studio senden“ tippen.</p>
      ${t.length === 0 ? T`<p class="hint">Noch keine Messungen.</p>` : D}
      ${t.map((t) => T`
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
		return T`
      <p class="hint">Erzeugter Dashboard-Code (nur lesen). Läuft mit layout-card auch ohne Studio.</p>
      <pre>${Jr(ri(this._project, this._profile), {
			lineWidth: 120,
			noRefs: !0
		})}</pre>
    `;
	}
	_publishDialog() {
		let e = this._project.publishTarget, t = ai(e.urlPath), n = {
			neu: "Neues Dashboard wird angelegt.",
			eigenes: "Existiert schon (vom Studio angelegt) – wird überschrieben.",
			fremd: "Existiert schon und gehört NICHT dem Studio – wird nicht angefasst. Anderen Pfad wählen."
		}, r = t && (this._publishState === "neu" || this._publishState === "eigenes") && !this._busy;
		return T`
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
gi = Q, gi.styles = o`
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
  `, Z([M({ attribute: !1 })], Q.prototype, "hass", void 0), Z([M({ type: Boolean })], Q.prototype, "narrow", void 0), Z([N()], Q.prototype, "_data", void 0), Z([N()], Q.prototype, "_error", void 0), Z([N()], Q.prototype, "_selected", void 0), Z([N()], Q.prototype, "_tab", void 0), Z([N()], Q.prototype, "_mode", void 0), Z([N()], Q.prototype, "_zoom", void 0), Z([N()], Q.prototype, "_status", void 0), Z([N()], Q.prototype, "_busy", void 0), Z([N()], Q.prototype, "_publishOpen", void 0), Z([N()], Q.prototype, "_publishState", void 0), Z([N()], Q.prototype, "_confirmOverwrite", void 0), Z([N()], Q.prototype, "_frameKey", void 0);
// src/measure.ts
var _i, vi = "layout-studio-measure-label";
function yi() {
	try {
		return localStorage.getItem(vi) || "";
	} catch {
		return "";
	}
}
function bi(e) {
	try {
		localStorage.setItem(vi, e);
	} catch {}
}
var $ = class extends j {
	constructor(...e) {
		super(...e), this.narrow = !1, this._w = window.innerWidth, this._h = window.innerHeight, this._label = yi(), this._msg = "", this._busy = !1, this._onResize = () => {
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
		bi(e), this._busy = !0, this._msg = "";
		try {
			await di(this.hass, {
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
		return T`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio · Messen</h1><span class="rev">Rev. ${5}</span>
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
_i = $, _i.styles = o`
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
  `, Z([M({ attribute: !1 })], $.prototype, "hass", void 0), Z([M({ type: Boolean })], $.prototype, "narrow", void 0), Z([N()], $.prototype, "_w", void 0), Z([N()], $.prototype, "_h", void 0), Z([N()], $.prototype, "_label", void 0), Z([N()], $.prototype, "_msg", void 0), Z([N()], $.prototype, "_busy", void 0), customElements.get("layout-studio-panel") || customElements.define("layout-studio-panel", Q), customElements.get("layout-studio-measure") || customElements.define("layout-studio-measure", $);
