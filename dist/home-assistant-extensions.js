// node_modules/@lit/reactive-element/css-tag.js
var m = globalThis, ee = m.ShadowRoot && (m.ShadyCSS === void 0 || m.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ne = Symbol(), ie = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== ne) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (ee && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = ie.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ie.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, ne), o = (e, t) => {
	if (ee) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = m.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, s = ee ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, 
// node_modules/@lit/reactive-element/reactive-element.js
{ is: c, defineProperty: l, getOwnPropertyDescriptor: u, getOwnPropertyNames: d, getOwnPropertySymbols: f, getPrototypeOf: p } = Object, e = globalThis, t = e.trustedTypes, te = t ? t.emptyScript : "", n = e.reactiveElementPolyfillSupport, h = (e, t) => e, g = {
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
}, _ = (e, t) => !c(e, t), re = {
	attribute: !0,
	type: String,
	converter: g,
	reflect: !1,
	useDefault: !1,
	hasChanged: _
};
Symbol.metadata ??= Symbol("metadata"), e.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var v = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = re) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && l(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = u(this.prototype, e) ?? {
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
		return this.elementProperties.get(e) ?? re;
	}
	static _$Ei() {
		if (this.hasOwnProperty(h("elementProperties"))) return;
		let e = p(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(h("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(h("properties"))) {
			let e = this.properties, t = [...d(e), ...f(e)];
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
			for (let e of n) t.unshift(s(e));
		} else e !== void 0 && t.push(s(e));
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
		return o(e, this.constructor.elementStyles), e;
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
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? _)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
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
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[h("elementProperties")] = /* @__PURE__ */ new Map(), v[h("finalized")] = /* @__PURE__ */ new Map(), n?.({ ReactiveElement: v }), (e.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var r = globalThis, ae = (e) => e, y = r.trustedTypes, oe = y ? y.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, b = "$lit$", x = `lit$${Math.random().toFixed(9).slice(2)}$`, se = "?" + x, ce = `<${se}>`, S = document, C = () => S.createComment(""), w = (e) => e === null || typeof e != "object" && typeof e != "function", T = Array.isArray, le = (e) => T(e) || typeof e?.[Symbol.iterator] == "function", E = "[ 	\n\f\r]", D = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ue = /-->/g, de = />/g, O = RegExp(`>|${E}(?:([^\\s"'>=/]+)(${E}*=${E}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), et = /'/g, tt = /"/g, nt = /^(?:script|style|textarea|title)$/i, k = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), A = Symbol.for("lit-noChange"), j = Symbol.for("lit-nothing"), rt = /* @__PURE__ */ new WeakMap(), M = S.createTreeWalker(S, 129);
function it(e, t) {
	if (!T(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return oe === void 0 ? t : oe.createHTML(t);
}
var at = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = D;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === D ? c[1] === "!--" ? o = ue : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = O) : (nt.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = O) : o = de : o === O ? c[0] === ">" ? (o = i ?? D, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? O : c[3] === "\"" ? tt : et) : o === tt || o === et ? o = O : o === ue || o === de ? o = D : (o = O, i = void 0);
		let d = o === O && e[t + 1].startsWith("/>") ? " " : "";
		a += o === D ? n + ce : l >= 0 ? (r.push(s), n.slice(0, l) + b + n.slice(l) + x + d) : n + x + (l === -2 ? t : d);
	}
	return [it(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, N = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = at(t, n);
		if (this.el = e.createElement(l, r), M.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = M.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(b)) {
					let t = u[o++], n = i.getAttribute(e).split(x), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? st : r[1] === "?" ? ct : r[1] === "@" ? lt : I
					}), i.removeAttribute(e);
				} else e.startsWith(x) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (nt.test(i.tagName)) {
					let e = i.textContent.split(x), t = e.length - 1;
					if (t > 0) {
						i.textContent = y ? y.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], C()), M.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], C());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === se) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(x, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += x.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = S.createElement("template");
		return n.innerHTML = e, n;
	}
};
function P(e, t, n = e, r) {
	if (t === A) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = w(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = P(e, i._$AS(e, t.values), i, r)), t;
}
var ot = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? S).importNode(t, !0);
		M.currentNode = r;
		let i = M.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new F(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ut(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = M.nextNode(), a++);
		}
		return M.currentNode = S, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, F = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = j, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = P(this, e, t), w(e) ? e === j || e == null || e === "" ? (this._$AH !== j && this._$AR(), this._$AH = j) : e !== this._$AH && e !== A && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? le(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== j && w(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = N.createElement(it(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ot(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = rt.get(e.strings);
		return t === void 0 && rt.set(e.strings, t = new N(e)), t;
	}
	k(t) {
		T(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(C()), this.O(C()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ae(e).nextSibling;
			ae(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, I = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = j, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = j;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = P(this, e, t, 0), (a = !w(e) || e !== this._$AH && e !== A) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = P(this, r[n + o], t, o)) === A && (s = this._$AH[o]), a ||= !w(s) || s !== this._$AH[o], s === j ? e = j : e !== j && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === j ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, st = class extends I {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === j ? void 0 : e;
	}
}, ct = class extends I {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== j);
	}
}, lt = class extends I {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = P(this, e, t, 0) ?? j) === A) return;
		let n = this._$AH, r = e === j && n !== j || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== j && (n === j || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ut = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		P(this, e);
	}
}, dt = {
	M: b,
	P: x,
	A: se,
	C: 1,
	L: at,
	R: ot,
	D: le,
	V: P,
	I: F,
	H: I,
	N: ct,
	U: lt,
	B: st,
	F: ut
};
(0, r.litHtmlPolyfillSupport)?.(N, F), (r.litHtmlVersions ??= []).push("3.3.3");
var en = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new F(t.insertBefore(C(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// node_modules/lit-element/lit-element.js
L = globalThis, R = class extends v {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = en(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return A;
	}
};
R._$litElement$ = !0, R.finalized = !0, L.litElementHydrateSupport?.({ LitElement: R }), (0, L.litElementPolyfillSupport)?.({ LitElement: R }), (L.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var z = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, 
// node_modules/@lit/reactive-element/decorators/property.js
tn = {
	attribute: !0,
	type: String,
	converter: g,
	reflect: !1,
	hasChanged: _
}, nn = (e = tn, t, n) => {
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
function B(e) {
	return (t, n) => typeof n == "object" ? nn(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function V(e) {
	return B({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/shared/utils.ts
function H(e = 0, t = /* @__PURE__ */ new Date()) {
	let n = new Date(t.getFullYear(), t.getMonth(), t.getDate() + e), r = (e) => String(e).padStart(2, "0");
	return `${n.getFullYear()}-${r(n.getMonth() + 1)}-${r(n.getDate())}`;
}
function rn(e) {
	return e && typeof e == "object" && "message" in e ? String(e.message) : String(e);
}
// src/todo-today-card/translations/de.ts
var an = {
	views: {
		today: "Heute",
		tomorrow: "Morgen",
		all: "Alle"
	},
	empty: "Nichts offen 🎉",
	error: "Fehler",
	newItem: "Neue Aufgabe",
	list: "Liste",
	complete: "Erledigt",
	dueToday: "Heute fällig",
	dueTomorrow: "Morgen fällig",
	otherDate: "Anderes Datum",
	removeDate: "Datum entfernen",
	today: "heute",
	tomorrow: "morgen",
	overdue: (e) => `überfällig (${e})`
}, 
// src/todo-today-card/translations/en.ts
on = {
	views: {
		today: "Today",
		tomorrow: "Tomorrow",
		all: "All"
	},
	empty: "Nothing to do 🎉",
	error: "Error",
	newItem: "New item",
	list: "List",
	complete: "Complete",
	dueToday: "Due today",
	dueTomorrow: "Due tomorrow",
	otherDate: "Other date",
	removeDate: "Remove date",
	today: "today",
	tomorrow: "tomorrow",
	overdue: (e) => `overdue (${e})`
}, 
// src/todo-today-card/translations/index.ts
sn = {
	de: an,
	en: on
};
function U(e = "en") {
	let t = sn[e.split("-")[0]];
	return t ? {
		language: e,
		texts: t
	} : {
		language: "en",
		texts: on
	};
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/decorate.js
function W(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/todo-today-card/components/add-item-form/add-item-form.ts
var G = class extends R {
	constructor(...e) {
		super(...e), this.translation = U(), this.lists = [], this.selectedId = "";
	}
	static {
		this.styles = a(":host{display:block}form{flex-wrap:wrap;gap:6px;margin-top:12px;display:flex}input,select{font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:8px}input{flex:1;min-width:120px}button{font:inherit;color:var(--text-primary-color,#fff);background:var(--primary-color,#03a9f4);cursor:pointer;border:0;border-radius:6px;padding:8px 14px}");
	}
	render() {
		if (!this.lists.length) return j;
		let e = this.listId(), { texts: t } = this.translation;
		return k`
      <form @submit=${this.submit}>
        <input type="text" placeholder=${t.newItem} />
        <select title=${t.list} @change=${this.selectList}>
          ${this.lists.map(({ id: t, name: n }) => k`<option .value=${t} .selected=${t === e}>${n}</option>`)}
        </select>
        <button type="submit">+</button>
      </form>
    `;
	}
	listId() {
		return this.lists.some(({ id: e }) => e === this.selectedId) ? this.selectedId : this.lists[0].id;
	}
	selectList(e) {
		this.selectedId = e.target.value;
	}
	async submit(e) {
		e.preventDefault();
		let { input: t } = this, n = t.value.trim();
		n && await this.onAdd?.(this.listId(), n) && (t.value = "");
	}
};
W([B({ attribute: !1 })], G.prototype, "translation", void 0), W([B({ attribute: !1 })], G.prototype, "lists", void 0), W([B({ attribute: !1 })], G.prototype, "onAdd", void 0), W([V()], G.prototype, "selectedId", void 0), W([(
// node_modules/@lit/reactive-element/decorators/query.js
function(e, t) {
	return (t, n, r) => ((e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n))(t, n, { get() {
		return ((t) => t.renderRoot?.querySelector(e) ?? null)(this);
	} });
})("input")], G.prototype, "input", void 0), G = W([z("todo-today-add-item-form")], G);
// node_modules/lit-html/directive.js
var K = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, cn = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), ln = class {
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
}, 
// node_modules/lit-html/directive-helpers.js
{ I: un } = dt, dn = (e) => e, er = () => document.createComment(""), q = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new un(r.insertBefore(er(), i), r.insertBefore(er(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = dn(e).nextSibling;
				dn(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, J = (e, t, n = e) => (e._$AI(t, n), e), tr = {}, nr = (e, t = tr) => e._$AH = t, Y = (e) => {
	e._$AR(), e._$AA.remove();
}, 
// node_modules/lit-html/directives/repeat.js
rr = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, ir = cn(class extends ln {
	constructor(e) {
		if (super(e), e.type !== K.CHILD) throw Error("repeat() can only be used in text expressions");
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
		let i = e._$AH, { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = J(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = J(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = J(i[d], a[m]), q(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = J(i[f], a[p]), q(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = rr(o, p, m), u = rr(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = q(e, i[d]);
					J(t, a[p]), c[p] = t;
				} else c[p] = J(n, a[p]), q(e, i[d], n), i[t] = null;
				p++;
			} else Y(i[f]), f--;
		} else Y(i[d]), d++;
		for (; p <= m;) {
			let t = q(e, c[m + 1]);
			J(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && Y(e);
		}
		return this.ut = o, nr(e, c), A;
	}
}), 
// node_modules/lit-html/directives/live.js
ar = cn(class extends ln {
	constructor(e) {
		if (super(e), e.type !== K.PROPERTY && e.type !== K.ATTRIBUTE && e.type !== K.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
		if (e.strings !== void 0) throw Error("`live` bindings can only contain a single expression");
	}
	render(e) {
		return e;
	}
	update(e, [t]) {
		if (t === A || t === j) return t;
		let n = e.element, r = e.name;
		if (e.type === K.PROPERTY) {
			if (t === n[r]) return A;
		} else if (e.type === K.BOOLEAN_ATTRIBUTE) {
			if (!!t === n.hasAttribute(r)) return A;
		} else if (e.type === K.ATTRIBUTE && n.getAttribute(r) === t + "") return A;
		return nr(e), t;
	}
}), 
// src/todo-today-card/components/due-buttons/due-buttons.ts
X = class extends R {
	constructor(...e) {
		super(...e), this.translation = U(), this.day = null;
	}
	static {
		this.styles = a(":host{flex:none;display:flex}.due-button{box-sizing:border-box;width:36px;height:36px;font:inherit;color:var(--secondary-text-color,#777);cursor:pointer;background:0 0;border:0;border-radius:50%;padding:6px;position:relative;overflow:hidden}.due-button:hover{background:var(--secondary-background-color,#eee)}.due-button.on{color:var(--text-primary-color,#fff);background:var(--primary-color,#03a9f4)}input{opacity:0;cursor:pointer;width:100%;height:100%;position:absolute;inset:0}");
	}
	render() {
		let { texts: e } = this.translation, t = this.day !== null && this.day !== H() && this.day !== H(1);
		return k`
      ${this.dayButton("mdi:white-balance-sunny", e.dueToday, H())}
      ${this.dayButton("mdi:arrow-right", e.dueTomorrow, H(1))}
      <div class=${or(t)}>
        <ha-icon icon="mdi:calendar"></ha-icon>
        <input
          type="date"
          title=${e.otherDate}
          .value=${ar(this.day ?? "")}
          @click=${this.openPicker}
          @change=${this.selectDate}
        />
      </div>
    `;
	}
	dayButton(e, t, n) {
		let r = this.day === n;
		return k`
      <button
        type="button"
        class=${or(r)}
        title=${r ? this.translation.texts.removeDate : t}
        @click=${() => this.onSelect?.(r ? null : n)}
      >
        <ha-icon icon=${e}></ha-icon>
      </button>
    `;
	}
	openPicker(e) {
		try {
			e.target.showPicker();
		} catch {}
	}
	selectDate(e) {
		this.onSelect?.(e.target.value || null);
	}
};
W([B({ attribute: !1 })], X.prototype, "translation", void 0), W([B({ attribute: !1 })], X.prototype, "day", void 0), W([B({ attribute: !1 })], X.prototype, "onSelect", void 0), X = W([z("todo-today-due-buttons")], X);
function or(e) {
	return e ? "due-button on" : "due-button";
}
// src/todo-today-card/components/item-row/item-row.ts
var Z = class extends R {
	constructor(...e) {
		super(...e), this.translation = U(), this.showListName = !1;
	}
	static {
		this.styles = a(":host{border-bottom:1px solid var(--divider-color,#ddd);align-items:center;gap:8px;padding:6px 0;display:flex}input{width:20px;height:20px;accent-color:var(--primary-color,#03a9f4);flex:none}.text{overflow-wrap:anywhere;flex:1;min-width:0}.details{color:var(--secondary-text-color,#777);font-size:.8em}.late{color:var(--error-color,#db4437)}");
	}
	render() {
		let { item: e } = this, { canUpdate: t, canSetDue: n } = e.list;
		return k`
      <input
        type="checkbox"
        title=${this.translation.texts.complete}
        .checked=${ar(!1)}
        ?disabled=${!t}
        @change=${() => this.actions?.complete(e)}
      />
      <div class="text">
        <div>${e.summary}</div>
        <div class="details">${this.details()}</div>
      </div>
      ${t && n ? k`
            <todo-today-due-buttons
              .translation=${this.translation}
              .day=${e.day}
              .onSelect=${(t) => this.actions?.setDue(e, t)}
            ></todo-today-due-buttons>
          ` : j}
    `;
	}
	details() {
		let { list: e, day: t } = this.item, n = this.showListName ? e.name : j;
		if (!t) return n;
		let r = this.showListName ? " · " : j, i = sr(t, this.translation);
		return t < H() ? k`${n}${r}<span class="late">${this.translation.texts.overdue(i)}</span>` : k`${n}${r}${i}`;
	}
};
W([B({ attribute: !1 })], Z.prototype, "translation", void 0), W([B({ attribute: !1 })], Z.prototype, "item", void 0), W([B({ attribute: !1 })], Z.prototype, "actions", void 0), W([B({ type: Boolean })], Z.prototype, "showListName", void 0), Z = W([z("todo-today-item-row")], Z);
function sr(e, { language: t, texts: n }) {
	return e === H() ? n.today : e === H(1) ? n.tomorrow : (/* @__PURE__ */ new Date(`${e}T00:00`)).toLocaleDateString(t, {
		weekday: "short",
		day: "numeric",
		month: "numeric"
	});
}
// src/todo-today-card/components/item-list/item-list.ts
var Q = class extends R {
	constructor(...e) {
		super(...e), this.translation = U(), this.items = [], this.lists = [], this.grouped = !1;
	}
	static {
		this.styles = a(":host{display:block}h3{color:var(--primary-color,#03a9f4);margin:16px 0 4px;font-size:1em;font-weight:500}.empty{color:var(--secondary-text-color,#777);padding:16px 0}");
	}
	render() {
		return this.items.length ? this.grouped ? this.lists.map((e) => this.group(e)) : this.rows(this.items) : k`<div class="empty">${this.translation.texts.empty}</div>`;
	}
	group(e) {
		let t = this.items.filter((t) => t.list.id === e.id);
		return t.length ? k`<section><h3>${e.name}</h3>${this.rows(t)}</section>` : j;
	}
	rows(e) {
		return ir(e, (e) => `${e.list.id}/${e.uid}`, (e) => k`
        <todo-today-item-row
          .translation=${this.translation}
          .item=${e}
          .actions=${this.actions}
          .showListName=${!this.grouped}
        ></todo-today-item-row>
      `);
	}
};
W([B({ attribute: !1 })], Q.prototype, "translation", void 0), W([B({ attribute: !1 })], Q.prototype, "items", void 0), W([B({ attribute: !1 })], Q.prototype, "lists", void 0), W([B({ attribute: !1 })], Q.prototype, "actions", void 0), W([B({ type: Boolean })], Q.prototype, "grouped", void 0), Q = W([z("todo-today-item-list")], Q);
// src/todo-today-card/todo-store.ts
var cr = {
	create: 1,
	update: 4,
	dueDate: 16
}, lr = class {
	constructor(e, t) {
		this.onChange = e, this.onError = t, this.lists = [], this.items = {}, this.subscriptions = {}, this.syncKey = null;
	}
	sync(e, t) {
		this.ha = e;
		let n = (t ?? Object.keys(e.states).filter((e) => e.startsWith("todo.")).sort()).map((e) => typeof e == "string" ? e : e.entity).filter((t) => e.states[t] && e.states[t].state !== "unavailable").map((t) => ur(t, e.states[t])), r = JSON.stringify(n);
		if (r !== this.syncKey) {
			this.syncKey = r, this.lists = n;
			for (let e of Object.keys(this.subscriptions)) n.some((t) => t.id === e) || this.unsubscribe(e);
			for (let { id: t } of n) t in this.subscriptions || this.subscribe(e, t);
			this.onChange();
		}
	}
	stop() {
		Object.keys(this.subscriptions).forEach((e) => this.unsubscribe(e)), this.syncKey = null;
	}
	openItems() {
		return this.lists.flatMap((e) => (this.items[e.id] ?? []).filter((e) => e.status === "needs_action").map((t) => {
			var n;
			return {
				...t,
				list: e,
				day: (n = t.due) ? n.includes("T") ? H(0, new Date(n)) : n : null
			};
		}));
	}
	add(e, t, n) {
		return this.call("add_item", e, n ? {
			item: t,
			due_date: n
		} : { item: t });
	}
	complete(e) {
		return this.call("update_item", e.list.id, {
			item: e.uid,
			status: "completed"
		});
	}
	setDue(e, t) {
		return this.call("update_item", e.list.id, {
			item: e.uid,
			due_date: t
		});
	}
	subscribe(e, t) {
		this.subscriptions[t] = e.connection.subscribeMessage((e) => {
			this.items[t] = e.items ?? [], this.onChange();
		}, {
			type: "todo/item/subscribe",
			entity_id: t
		}).catch((e) => this.onError(`${t}: ${rn(e)}`));
	}
	unsubscribe(e) {
		this.subscriptions[e].then((e) => e?.()).catch(() => {}), delete this.subscriptions[e], delete this.items[e];
	}
	async call(e, t, n) {
		if (!this.ha) return !1;
		try {
			return this.onError(""), await this.ha.callService("todo", e, n, { entity_id: t }), !0;
		} catch (e) {
			return this.onError(rn(e)), this.onChange(), !1;
		}
	}
};
function ur(e, { attributes: t }) {
	let n = t.supported_features ?? 0;
	return {
		id: e,
		name: t.friendly_name ?? e,
		canCreate: (n & cr.create) !== 0,
		canUpdate: (n & cr.update) !== 0,
		canSetDue: (n & cr.dueDate) !== 0
	};
}
// src/todo-today-card/todo-today-card.ts
var dr = [
	"today",
	"tomorrow",
	"all"
], $ = class extends R {
	constructor(...e) {
		super(...e), this.translation = U(), this.error = "", this.today = H(), this.store = new lr(() => this.requestUpdate(), (e) => this.error = e), this.actions = {
			complete: (e) => void this.store.complete(e),
			setDue: (e, t) => void this.store.setDue(e, t)
		}, this.addItem = (e, t) => this.store.add(e, t, this.newItemDay());
	}
	static {
		this.styles = a(".content{padding:12px 16px 16px}h2{margin:4px 0 12px;font-size:1.3em;font-weight:500}.error{color:var(--error-color,#db4437);padding-top:8px}");
	}
	static getStubConfig() {
		return { view: "all" };
	}
	getCardSize() {
		return 6;
	}
	setConfig(e) {
		if (e.entities && !Array.isArray(e.entities)) throw Error("entities must be a list");
		if (e.view && !dr.includes(e.view)) throw Error("view must be today, tomorrow or all");
		this.config = e, this.sync();
	}
	set hass(e) {
		e.language !== this.ha?.language && (this.translation = U(e.language)), this.ha = e, this.sync();
	}
	connectedCallback() {
		super.connectedCallback(), this.sync(), this.today = H(), this.timer = window.setInterval(() => this.today = H(), 6e4);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.clearInterval(this.timer), this.store.stop();
	}
	render() {
		if (!this.config) return j;
		let e = this.visibleItems(), { texts: t } = this.translation;
		return k`
      <ha-card>
        <div class="content">
          <h2>${this.config.title || t.views[this.view]} (${e.length})</h2>
          <todo-today-item-list
            .translation=${this.translation}
            .items=${e}
            .lists=${this.store.lists}
            .actions=${this.actions}
            .grouped=${this.view === "all"}
          ></todo-today-item-list>
          <todo-today-add-item-form
            .translation=${this.translation}
            .lists=${this.listsForNewItems()}
            .onAdd=${this.addItem}
          ></todo-today-add-item-form>
          ${this.error ? k`<div class="error">${t.error}: ${this.error}</div>` : j}
        </div>
      </ha-card>
    `;
	}
	get view() {
		return this.config?.view ?? "all";
	}
	sync() {
		this.ha && this.config && this.isConnected && this.store.sync(this.ha, this.config.entities);
	}
	visibleItems() {
		return this.store.openItems().filter((e) => this.inView(e.day)).sort((e, t) => (e.day ?? "9999").localeCompare(t.day ?? "9999"));
	}
	inView(e) {
		return this.view === "all" ? !0 : e ? this.view === "today" ? e <= this.today : e === H(1) : !1;
	}
	listsForNewItems() {
		return this.store.lists.filter((e) => e.canCreate && (this.view === "all" || e.canSetDue));
	}
	newItemDay() {
		return this.view === "all" ? null : this.view === "today" ? H() : H(1);
	}
};
W([V()], $.prototype, "config", void 0), W([V()], $.prototype, "translation", void 0), W([V()], $.prototype, "error", void 0), W([V()], $.prototype, "today", void 0), (
// src/shared/home-assistant.ts
function(e, t, n) {
	customElements.get(e) || (customElements.define(e, t), (window.customCards ??= []).push({
		type: e,
		...n
	}));
})("todo-today-card", $, {
	name: "Todo Today",
	description: "All to-do lists together, with buttons for today and tomorrow"
});
