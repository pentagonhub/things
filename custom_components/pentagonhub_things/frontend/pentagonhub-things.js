// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n & 1 || t(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, l = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, u = (n, r, o) => (o = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), d, f, p, m, h, g, _, v, y, b = o((() => {
	d = globalThis, f = d.ShadowRoot && (d.ShadyCSS === void 0 || d.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, p = Symbol(), m = /* @__PURE__ */ new WeakMap(), h = class {
		constructor(e, t, n) {
			if (this._$cssResult$ = !0, n !== p) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
			this.cssText = e, this.t = t;
		}
		get styleSheet() {
			let e = this.o, t = this.t;
			if (f && e === void 0) {
				let n = t !== void 0 && t.length === 1;
				n && (e = m.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && m.set(t, e));
			}
			return e;
		}
		toString() {
			return this.cssText;
		}
	}, g = (e) => new h(typeof e == "string" ? e : e + "", void 0, p), _ = (e, ...t) => {
		let n = e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
			if (!0 === e._$cssResult$) return e.cssText;
			if (typeof e == "number") return e;
			throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
		})(n) + e[r + 1], e[0]);
		return new h(n, e, p);
	}, v = (e, t) => {
		if (f) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
		else for (let n of t) {
			let t = document.createElement("style"), r = d.litNonce;
			r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
		}
	}, y = f ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
		let t = "";
		for (let n of e.cssRules) t += n.cssText;
		return g(t);
	})(e) : e;
})), x, S, ee, te, C, w, ne, re, ie, T, ae, E, oe, D, O, k = o((() => {
	b(), {is: x, defineProperty: S, getOwnPropertyDescriptor: ee, getOwnPropertyNames: te, getOwnPropertySymbols: C, getPrototypeOf: w} = Object, ne = globalThis, re = ne.trustedTypes, ie = re ? re.emptyScript : "", T = ne.reactiveElementPolyfillSupport, ae = (e, t) => e, E = {
		toAttribute(e, t) {
			switch (t) {
				case Boolean:
					e = e ? ie : null;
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
	}, oe = (e, t) => !x(e, t), D = {
		attribute: !0,
		type: String,
		converter: E,
		reflect: !1,
		useDefault: !1,
		hasChanged: oe
	}, Symbol.metadata ??= Symbol("metadata"), ne.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap(), O = class extends HTMLElement {
		static addInitializer(e) {
			this._$Ei(), (this.l ??= []).push(e);
		}
		static get observedAttributes() {
			return this.finalize(), this._$Eh && [...this._$Eh.keys()];
		}
		static createProperty(e, t = D) {
			if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
				let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
				r !== void 0 && S(this.prototype, e, r);
			}
		}
		static getPropertyDescriptor(e, t, n) {
			let { get: r, set: i } = ee(this.prototype, e) ?? {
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
			return this.elementProperties.get(e) ?? D;
		}
		static _$Ei() {
			if (this.hasOwnProperty(ae("elementProperties"))) return;
			let e = w(this);
			e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
		}
		static finalize() {
			if (this.hasOwnProperty(ae("finalized"))) return;
			if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ae("properties"))) {
				let e = this.properties, t = [...te(e), ...C(e)];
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
				for (let e of n) t.unshift(y(e));
			} else e !== void 0 && t.push(y(e));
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
			return v(e, this.constructor.elementStyles), e;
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
				let i = (n.converter?.toAttribute === void 0 ? E : n.converter).toAttribute(t, n.type);
				this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
			}
		}
		_$AK(e, t) {
			let n = this.constructor, r = n._$Eh.get(e);
			if (r !== void 0 && this._$Em !== r) {
				let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? E : e.converter;
				this._$Em = r;
				let a = i.fromAttribute(t, e.type);
				this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
			}
		}
		requestUpdate(e, t, n, r = !1, i) {
			if (e !== void 0) {
				let a = this.constructor;
				if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? oe)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
	}, O.elementStyles = [], O.shadowRootOptions = { mode: "open" }, O[ae("elementProperties")] = /* @__PURE__ */ new Map(), O[ae("finalized")] = /* @__PURE__ */ new Map(), T?.({ ReactiveElement: O }), (ne.reactiveElementVersions ??= []).push("2.1.2");
}));
// node_modules/lit-html/lit-html.js
function se(e, t) {
	if (!_e(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return le === void 0 ? t : le.createHTML(t);
}
function A(e, t, n = e, r) {
	if (t === De) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ge(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = A(e, i._$AS(e, t.values), i, r)), t;
}
var j, M, ce, le, ue, de, fe, pe, me, he, ge, _e, N, ve, ye, be, P, xe, Se, Ce, we, Te, F, Ee, De, I, Oe, ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re, ze, Be, Ve = o((() => {
	j = globalThis, M = (e) => e, ce = j.trustedTypes, le = ce ? ce.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ue = "$lit$", de = `lit$${Math.random().toFixed(9).slice(2)}$`, fe = "?" + de, pe = `<${fe}>`, me = document, he = () => me.createComment(""), ge = (e) => e === null || typeof e != "object" && typeof e != "function", _e = Array.isArray, N = (e) => _e(e) || typeof e?.[Symbol.iterator] == "function", ve = "[ 	\n\f\r]", ye = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, be = /-->/g, P = />/g, xe = RegExp(`>|${ve}(?:([^\\s"'>=/]+)(${ve}*=${ve}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), Se = /'/g, Ce = /"/g, we = /^(?:script|style|textarea|title)$/i, Te = (e) => (t, ...n) => ({
		_$litType$: e,
		strings: t,
		values: n
	}), F = Te(1), Ee = Te(2), Te(3), De = Symbol.for("lit-noChange"), I = Symbol.for("lit-nothing"), Oe = /* @__PURE__ */ new WeakMap(), ke = me.createTreeWalker(me, 129), Ae = (e, t) => {
		let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ye;
		for (let t = 0; t < n; t++) {
			let n = e[t], s, c, l = -1, u = 0;
			for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === ye ? c[1] === "!--" ? o = be : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = xe) : (we.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = xe) : o = P : o === xe ? c[0] === ">" ? (o = i ?? ye, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? xe : c[3] === "\"" ? Ce : Se) : o === Ce || o === Se ? o = xe : o === be || o === P ? o = ye : (o = xe, i = void 0);
			let d = o === xe && e[t + 1].startsWith("/>") ? " " : "";
			a += o === ye ? n + pe : l >= 0 ? (r.push(s), n.slice(0, l) + ue + n.slice(l) + de + d) : n + de + (l === -2 ? t : d);
		}
		return [se(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
	}, je = class e {
		constructor({ strings: t, _$litType$: n }, r) {
			let i;
			this.parts = [];
			let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Ae(t, n);
			if (this.el = e.createElement(l, r), ke.currentNode = this.el.content, n === 2 || n === 3) {
				let e = this.el.content.firstChild;
				e.replaceWith(...e.childNodes);
			}
			for (; (i = ke.nextNode()) !== null && c.length < s;) {
				if (i.nodeType === 1) {
					if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ue)) {
						let t = u[o++], n = i.getAttribute(e).split(de), r = /([.?@])?(.*)/.exec(t);
						c.push({
							type: 1,
							index: a,
							name: r[2],
							strings: n,
							ctor: r[1] === "." ? Fe : r[1] === "?" ? Ie : r[1] === "@" ? Le : Pe
						}), i.removeAttribute(e);
					} else e.startsWith(de) && (c.push({
						type: 6,
						index: a
					}), i.removeAttribute(e));
					if (we.test(i.tagName)) {
						let e = i.textContent.split(de), t = e.length - 1;
						if (t > 0) {
							i.textContent = ce ? ce.emptyScript : "";
							for (let n = 0; n < t; n++) i.append(e[n], he()), ke.nextNode(), c.push({
								type: 2,
								index: ++a
							});
							i.append(e[t], he());
						}
					}
				} else if (i.nodeType === 8) {
					if (i.data === fe) c.push({
						type: 2,
						index: a
					});
					else {
						let e = -1;
						for (; (e = i.data.indexOf(de, e + 1)) !== -1;) c.push({
							type: 7,
							index: a
						}), e += de.length - 1;
					}
				}
				a++;
			}
		}
		static createElement(e, t) {
			let n = me.createElement("template");
			return n.innerHTML = e, n;
		}
	}, Me = class {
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
			let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? me).importNode(t, !0);
			ke.currentNode = r;
			let i = ke.nextNode(), a = 0, o = 0, s = n[0];
			for (; s !== void 0;) {
				if (a === s.index) {
					let t;
					s.type === 2 ? t = new Ne(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Re(i, this, e)), this._$AV.push(t), s = n[++o];
				}
				a !== s?.index && (i = ke.nextNode(), a++);
			}
			return ke.currentNode = me, r;
		}
		p(e) {
			let t = 0;
			for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
		}
	}, Ne = class e {
		get _$AU() {
			return this._$AM?._$AU ?? this._$Cv;
		}
		constructor(e, t, n, r) {
			this.type = 2, this._$AH = I, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
			e = A(this, e, t), ge(e) ? e === I || e == null || e === "" ? (this._$AH !== I && this._$AR(), this._$AH = I) : e !== this._$AH && e !== De && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? N(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
		}
		O(e) {
			return this._$AA.parentNode.insertBefore(e, this._$AB);
		}
		T(e) {
			this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
		}
		_(e) {
			this._$AH !== I && ge(this._$AH) ? this._$AA.nextSibling.data = e : this.T(me.createTextNode(e)), this._$AH = e;
		}
		$(e) {
			let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = je.createElement(se(n.h, n.h[0]), this.options)), n);
			if (this._$AH?._$AD === r) this._$AH.p(t);
			else {
				let e = new Me(r, this), n = e.u(this.options);
				e.p(t), this.T(n), this._$AH = e;
			}
		}
		_$AC(e) {
			let t = Oe.get(e.strings);
			return t === void 0 && Oe.set(e.strings, t = new je(e)), t;
		}
		k(t) {
			_e(this._$AH) || (this._$AH = [], this._$AR());
			let n = this._$AH, r, i = 0;
			for (let a of t) i === n.length ? n.push(r = new e(this.O(he()), this.O(he()), this, this.options)) : r = n[i], r._$AI(a), i++;
			i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
		}
		_$AR(e = this._$AA.nextSibling, t) {
			for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
				let t = M(e).nextSibling;
				M(e).remove(), e = t;
			}
		}
		setConnected(e) {
			this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
		}
	}, Pe = class {
		get tagName() {
			return this.element.tagName;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		constructor(e, t, n, r, i) {
			this.type = 1, this._$AH = I, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = I;
		}
		_$AI(e, t = this, n, r) {
			let i = this.strings, a = !1;
			if (i === void 0) e = A(this, e, t, 0), a = !ge(e) || e !== this._$AH && e !== De, a && (this._$AH = e);
			else {
				let r = e, o, s;
				for (e = i[0], o = 0; o < i.length - 1; o++) s = A(this, r[n + o], t, o), s === De && (s = this._$AH[o]), a ||= !ge(s) || s !== this._$AH[o], s === I ? e = I : e !== I && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
			}
			a && !r && this.j(e);
		}
		j(e) {
			e === I ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
		}
	}, Fe = class extends Pe {
		constructor() {
			super(...arguments), this.type = 3;
		}
		j(e) {
			this.element[this.name] = e === I ? void 0 : e;
		}
	}, Ie = class extends Pe {
		constructor() {
			super(...arguments), this.type = 4;
		}
		j(e) {
			this.element.toggleAttribute(this.name, !!e && e !== I);
		}
	}, Le = class extends Pe {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, i), this.type = 5;
		}
		_$AI(e, t = this) {
			if ((e = A(this, e, t, 0) ?? I) === De) return;
			let n = this._$AH, r = e === I && n !== I || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== I && (n === I || r);
			r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
		}
		handleEvent(e) {
			typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
		}
	}, Re = class {
		constructor(e, t, n) {
			this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		_$AI(e) {
			A(this, e);
		}
	}, ze = {
		M: ue,
		P: de,
		A: fe,
		C: 1,
		L: Ae,
		R: Me,
		D: N,
		V: A,
		I: Ne,
		H: Pe,
		N: Ie,
		U: Le,
		B: Fe,
		F: Re
	}, (0, j.litHtmlPolyfillSupport)?.(je, Ne), (j.litHtmlVersions ??= []).push("3.3.3"), Be = (e, t, n) => {
		let r = n?.renderBefore ?? t, i = r._$litPart$;
		if (i === void 0) {
			let e = n?.renderBefore ?? null;
			r._$litPart$ = i = new Ne(t.insertBefore(he(), e), e, void 0, n ?? {});
		}
		return i._$AI(e), i;
	};
})), He, Ue, We = o((() => {
	k(), k(), Ve(), Ve(), He = globalThis, Ue = class extends O {
		constructor() {
			super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
		}
		createRenderRoot() {
			let e = super.createRenderRoot();
			return this.renderOptions.renderBefore ??= e.firstChild, e;
		}
		update(e) {
			let t = this.render();
			this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Be(t, this.renderRoot, this.renderOptions);
		}
		connectedCallback() {
			super.connectedCallback(), this._$Do?.setConnected(!0);
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this._$Do?.setConnected(!1);
		}
		render() {
			return De;
		}
	}, Ue._$litElement$ = !0, Ue.finalized = !0, He.litElementHydrateSupport?.({ LitElement: Ue }), (0, He.litElementPolyfillSupport)?.({ LitElement: Ue }), (He.litElementVersions ??= []).push("4.2.2");
})), Ge = o((() => {})), R = o((() => {
	k(), Ve(), We(), Ge();
}));
// src/client/contracts/validation.ts
function z(e, t = "invalid_payload") {
	if (!e) throw Error(t);
}
function B(e) {
	z(e && typeof e == "object" && !Array.isArray(e));
}
function V(e) {
	z(typeof e == "string" && e.length > 0);
}
function Ke(e) {
	z(Array.isArray(e)), e.forEach(V), z(new Set(e).size === e.length);
}
function qe(e) {
	z(Array.isArray(e));
	for (let t of e) {
		B(t), V(t.site_id), V(t.instance), B(t.placements), z(typeof t.name == "string" && typeof t.readable == "boolean"), B(t.indicators);
		for (let e of Object.values(t.indicators)) z(t.readable), B(e), e.views !== void 0 && (Ke(e.views), z(e.views.length));
	}
	return Ke(e.map((e) => e.site_id)), e;
}
function H(e) {
	B(e), V(e.node), V(e.indicator), e.view !== null && V(e.view);
	let t = e.value;
	return e.status === "value" ? z(typeof t == "string" || typeof t == "boolean" || Number.isFinite(t) || Array.isArray(t) && t.length === 2 && t.every((e) => typeof e == "string" || typeof e == "boolean" || Number.isFinite(e))) : z(typeof e.status == "string" && [
		"unknown",
		"absent",
		"error"
	].includes(e.status) && !Object.hasOwn(e, "value")), "unit" in e && z(typeof e.unit == "string"), "format" in e && z(e.format === "range"), "detail" in e && B(e.detail), e;
}
function Je(e, t) {
	return B(e), z(e.site_id === t && typeof e.locked == "boolean" && Object.hasOwn(e, "detail")), {
		locked: e.locked,
		detail: e.detail
	};
}
function Ye(e, t) {
	switch (e.op) {
		case "access_get":
		case "schedule_get":
		case "field_options_get":
		case "setting_list":
		case "schedule_list":
		case "schedule_preview": return st(e, t), t;
	}
	if (e.op === "shared_schedule_list" ? z(Array.isArray(t)) : B(t), e.op === "preview") {
		B(t), z(Array.isArray(t.recipients) && Array.isArray(t.unavailable)), B(t.reviews), Object.values(t.reviews).forEach(V);
		for (let e of [...t.recipients, ...t.unavailable]) B(e), V(e.thing_id), V(e.control_id), Ke(e.fields);
	}
	return t;
}
var Xe = o((() => {
	ct();
}));
// src/client/contracts/intervals.ts
function Ze(e, t = "value") {
	let n = e?.attributes.fields;
	if (!n || typeof n != "object" || Array.isArray(n)) return;
	let r = n[t];
	if (r && typeof r == "object" && !Array.isArray(r) && typeof r.locked == "boolean") {
		if (r.schedule != null) {
			let e = r.schedule;
			B(e), V(e.id), z(typeof e.compatible == "boolean"), z(e.next_change === null && e.next_value === null || typeof e.next_change == "string" && Qe(e.next_value));
		}
		return r;
	}
}
function Qe(e) {
	return typeof e == "boolean" || typeof e == "string" || typeof e == "number" && Number.isFinite(e);
}
function $e(e, t) {
	for (let n of Object.values(e.nodes)) {
		let e = Object.values(n.controls).find((e) => e.entity_id === t.entity_id);
		if (e && n.readable) return e.fields?.[t.field ?? "value"];
	}
}
function et(e, t) {
	B(t), V(t.token), z("data" in t), e.op === "schedule_save" && z(t.id === e.id);
	let n = e.op === "schedule_save" ? { id: e.id } : e.op === "access_save" ? { user: e.user } : tt(e);
	return structuredClone({
		op: e.op,
		...n,
		token: t.token,
		data: t.data
	});
}
function tt({ entity_id: e, field: t }) {
	return t === void 0 ? { entity_id: e } : {
		entity_id: e,
		field: t
	};
}
function nt() {
	return "user_" + crypto.randomUUID().replaceAll("-", "");
}
function rt(e, t, n = nt()) {
	let r = e.variant === void 0 ? tt(e) : {
		...tt(e),
		variant: e.variant
	};
	return structuredClone({
		op: "schedule_create",
		...r,
		id: n,
		data: t
	});
}
function it(e, t) {
	if (e === t) return !0;
	if (!e || !t || typeof e != "object" || typeof t != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && it(Reflect.get(e, n), Reflect.get(t, n)));
}
function at(e, t) {
	return t === null ? "retry" : t === void 0 ? "unconfirmed" : (B(t), B(t.meta), t.id === e.id && t.meta.scope === "local" && it(e.data, t.data) ? "saved" : "conflict");
}
function ot(e, t, n) {
	z(t.schema_version === 6 && Number.isSafeInteger(t.owner_epoch)), z($e(t, n)?.can_assign_schedule === !0);
	let r = structuredClone(n), { site_id: i, instance: a, owner_epoch: o } = t, s = {
		op: "schedule_list",
		...tt(r),
		...r.variant === void 0 ? {} : { variant: r.variant }
	}, c = {
		op: "schedule_get",
		id: r.id
	};
	return (t, n, l, u) => {
		if (t !== e) return "discard";
		if (!n) return "unconfirmed";
		if (i !== n.site_id || a !== n.instance || o !== n.owner_epoch || !$e(n, r)?.can_assign_schedule) return "discard";
		if (l === void 0) return s;
		if (!Array.isArray(l)) return "unconfirmed";
		st(s, l);
		let d = l.find((e) => e.id === r.id);
		return d ? d.scope === "local" ? u === void 0 ? c : u === null ? "unconfirmed" : at(r, u) : "conflict" : "retry";
	};
}
function st(e, t) {
	if (e.op === "schedule_list" || e.op === "setting_list" || e.op === "schedule_preview") {
		z(Array.isArray(t));
		for (let n of t) B(n), e.op === "schedule_list" ? (V(n.id), V(n.name), z(typeof n.compatible == "boolean")) : e.op === "setting_list" ? (B(n.data), B(n.meta), z(n.entity_id === e.entity_id && n.field === e.field), z(typeof n.variant == "boolean" || typeof n.variant == "string"), z(typeof n.meta.active == "boolean" && Qe(n.data.value)), n.data.schedule_id !== null && (V(n.data.schedule_id), z(typeof n.meta.compatible == "boolean"))) : (V(n.start), V(n.end), z(Qe(n.value)));
	} else {
		if (B(t), B(t.meta), e.op === "schedule_get") {
			if (B(t.data), z(t.id === e.id && t.data.editor === "intervals"), B(t.data.program), z(Array.isArray(t.data.program.rules) && Qe(t.data.program.default)), !t.meta.editable) return;
		} else e.op === "field_options_get" ? z(Array.isArray(t.data)) : B(t.data);
		V(t.token);
	}
}
var ct = o((() => {
	Xe();
})), lt, ut, dt, ft, pt = o((() => {
	lt = class extends Error {}, ut = class extends Error {
		code;
		constructor(e) {
			super(e), this.code = e;
		}
	}, dt = (e, t = {}) => ({
		type: "pentagonhub_things/" + e,
		...t
	}), ft = (e, t) => t.op === "access_users" ? dt("access_users") : dt("request", {
		site_id: e,
		request: t
	});
}));
// src/client/state/keys.ts
function mt({ scope: e, read: t, workspace: n }) {
	let r = [
		e.session,
		e.site_id,
		e.instance,
		t.op
	];
	switch (t.op) {
		case "access_users": return JSON.stringify([
			e.session,
			t.op,
			n
		]);
		case "access_get": return JSON.stringify([...r, t.user]);
		case "setting_list":
		case "field_options_get": return JSON.stringify([
			...r,
			t.entity_id,
			t.field
		]);
		case "schedule_list": return JSON.stringify([
			...r,
			t.entity_id,
			t.field,
			t.variant
		]);
		case "schedule_get": return JSON.stringify([...r, t.id]);
		case "schedule_preview": return JSON.stringify([
			...r,
			n,
			t
		]);
		case "access_review": return JSON.stringify([...r, t.user]);
		case "schedule_info": return JSON.stringify([
			...r,
			t.node,
			t.control,
			t.field
		]);
		case "shared_schedule_usage": return JSON.stringify([...r, t.id]);
		case "shared_schedule_list": return JSON.stringify(r);
		case "preview": return JSON.stringify([
			...r,
			n,
			t.domain,
			t.dashboard ?? null,
			t.root ?? null,
			W(t.filters) ?? null,
			W(t.things) ?? null
		]);
	}
}
var U, ht, gt, _t, W, G = o((() => {
	U = (e) => JSON.stringify([
		e.session,
		e.site_id,
		e.instance
	]), ht = (e) => JSON.stringify([
		e.node,
		e.indicator,
		e.view
	]), gt = (e, t) => JSON.stringify([e, t]), _t = (e) => JSON.stringify([
		e.node,
		e.control,
		e.field
	]), W = (e) => e && [...new Set(e)].sort();
}));
// src/client/state/plans.ts
function vt(e) {
	let t = bt.get(e);
	if (t) return t;
	let { nodes: n, geometry: { plans: r, markers: i } } = e, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
	function s(t) {
		let c = n[t];
		if (!c || o.has(t) || t !== e.root && c.kind !== "space") return !1;
		o.add(t);
		let l = !1, u = [];
		for (let e of c.children) n[e]?.kind === "space" && (s(e) && (l = !0), (a.has(e) || Object.hasOwn(r, e)) && u.push(e)), Object.hasOwn(i, e) && (l = !0);
		return !Object.hasOwn(r, t) && (!l && u.length && a.set(t, u), l);
	}
	return s(e.root), bt.set(e, a), a;
}
function yt(e, t) {
	return Object.hasOwn(e.geometry.plans, t) || vt(e).has(t);
}
var bt, xt = o((() => {
	bt = /* @__PURE__ */ new WeakMap();
}));
// src/client/state/bindings.ts
function K(e, t) {
	z(typeof e == "string" && e.split(".").length <= 2 && e.split(".").every((e) => Dt.test(e)), t);
}
function q(e, t, n) {
	z(e && typeof e == "object" && !Array.isArray(e), t), B(e);
	for (let r of Object.keys(e)) z(r === "label" || n && [
		"icon",
		"map",
		"views"
	].includes(r), t + "." + r);
	"icon" in e && z(typeof e.icon == "string", t + ".icon"), "map" in e && B(e.map), "label" in e && z(typeof e.label == "string", t + ".label");
}
function St(e) {
	z(!(e.group && e.space) && (!(e.group || e.space) || e.site), "site");
	for (let t of [
		"site",
		"space",
		"group"
	]) t in e && z(Dt.test(e[t] ?? ""), t);
	if ("plan" in e) {
		B(e.plan);
		let { placement: t, image: n, coordinates: r } = e.plan;
		z(typeof t == "string" && Dt.test(t), "plan.placement"), z(kt(n), "plan.image"), B(r);
		for (let e of ["width", "height"]) z(J(r[e]) && r[e] > 0, `plan.coordinates.${e}`);
	}
	if ("tiles" in e && e.tiles !== !1) {
		B(e.tiles);
		let { url: t, attribution: n } = e.tiles;
		z(kt(t) && /^(?:https:\/\/[^/]|\/(?!\/))/i.test(t) && [
			"{z}",
			"{x}",
			"{y}"
		].every((e) => t.includes(e)), "tiles.url"), z(kt(n), "tiles.attribution");
	}
	"sites" in e && B(e.sites), "indicators" in e && B(e.indicators);
	for (let [t, n] of Object.entries(e.indicators ?? {})) {
		let e = "indicators." + t;
		z(Dt.test(t), e), q(n, e, !0), "views" in n && B(n.views);
		for (let [t, r] of Object.entries(n.views ?? {})) z(Dt.test(t), e + ".views." + t), q(r, e + ".views." + t, !1);
	}
	for (let [t, n] of Object.entries(e.sites ?? {})) {
		z(Dt.test(t), "sites." + t), B(n), "point" in n && z(Ot(n.point), `sites.${t}.point`), "indicators" in n && B(n.indicators);
		for (let [r, i] of Object.entries(n.indicators ?? {})) {
			let n = "sites." + t + ".indicators." + r, a = e.indicators?.[r]?.views;
			if (a === void 0) K(i, n);
			else {
				z(i && typeof i == "object" && !Array.isArray(i), n);
				for (let [e, t] of Object.entries(i)) z(Object.hasOwn(a, e), n + "." + e), K(t, n + "." + e);
			}
		}
	}
}
function Ct(e, t) {
	let n = e.space ?? e.group;
	return n ? t + "." + n : void 0;
}
function wt(e, t, n) {
	let { binding: r, indicatorViews: i } = e, a = r.sites?.[t.site_id]?.indicators, o = t.indicators;
	function s(e) {
		return o[e]?.views?.flatMap((e) => typeof e == "string" ? [e] : e.id === null ? [] : [e.id]) ?? [];
	}
	return Object.keys(r.indicators ?? o).map((e) => {
		let c = r.indicators?.[e], l = a?.[e], [u, d] = (typeof l == "string" ? l : e).split("."), f = c?.views ? Object.keys(c.views) : d ? [] : s(u), p = i[e] ?? f[0], [m, h] = (c?.views && p ? typeof l == "object" && l[p] || e + "." + p : u).split("."), g = s(m), _ = h ?? d ?? (c?.views ? void 0 : p) ?? g[0] ?? null, v = Object.hasOwn(o, m) && (_ === null || g.includes(_)) && (!c?.views || f.includes(p)) && (!p || !!d || f.includes(p)), y = "nodes" in t ? t.indicators[u] : void 0;
		return {
			id: e,
			label: c?.label ?? y?.label ?? e,
			icon: c?.icon ?? y?.icon,
			map: c?.map ?? y?.map,
			views: f.map((e) => ({
				id: e,
				label: c?.views?.[e]?.label ?? y?.views.find((t) => t.id === e)?.label ?? e
			})),
			selection: v ? {
				node: n,
				indicator: m,
				view: _
			} : void 0
		};
	});
}
function Tt(e, t) {
	if (!e.plan) {
		let e = t.placements.default;
		if (!e || typeof e != "object" || Array.isArray(e)) return;
		let { latitude: n, longitude: r } = e;
		return J(n) && J(r) && Math.abs(n) <= 90 && Math.abs(r) <= 180 ? {
			latitude: n,
			longitude: r
		} : void 0;
	}
	let n = e.sites?.[t.site_id]?.point;
	if (Ot(n)) return n;
	let r = t.placements[e.plan.placement];
	if (r && typeof r == "object" && "point" in r && Ot(r.point)) return r.point;
}
function Et(e, t) {
	let n = Ct(e.binding, t.root) ?? t.root, r = t.nodes[n];
	if (!r || e.binding.space && r.kind !== "space" || e.binding.group && r.kind !== "group") return;
	let { plans: i, markers: a } = t.geometry, o = !e.binding.group && (n === t.root ? Object.keys(i).length > 0 : yt(t, n) || Object.hasOwn(a, n));
	return {
		root: n,
		hasMap: o,
		view: !o && e.view === "map" ? "table" : e.view
	};
}
var Dt, J, Ot, kt, At = o((() => {
	Xe(), xt(), Dt = /^[a-z][a-z0-9_]*$/, J = (e) => typeof e == "number" && Number.isFinite(e), Ot = (e) => Array.isArray(e) && e.length === 2 && e.every(J), kt = (e) => typeof e == "string" && !!e.trim();
}));
// src/client/state/selectors.ts
function jt(e, t, n) {
	return e.sites[t]?.readings[ht(n)];
}
function Mt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { siteKey: n } of Object.values(e.workspaces)) n && e.sites[n] && t.set(n, e.sites[n].scope);
	for (let { scope: n, submission: r } of Object.values(e.requests)) r && e.sites[U(n)] && t.set(U(n), n);
	return t;
}
function Nt(e, t) {
	let n = Et(e, t);
	return n ? e.visibleNodes ?? [n.root] : [];
}
function Pt(e, t) {
	return e.find((e) => e.selection?.indicator === t)?.id ?? "@marker:" + t;
}
function* Ft(e, t) {
	let n = e.panels.explanation && ht(e.panels.explanation);
	for (let r of Nt(e, t)) {
		if (!t.nodes[r]?.readable) continue;
		let i = wt(e, t, r);
		for (let { id: e, selection: t } of i) t && (n && ht(t) === n && (t.details = !0), yield {
			id: e,
			selection: t
		});
		let a = t.nodes[r].marker;
		if (!a || e.view !== "map" && e.view !== "blocks") continue;
		let o = new Set(a.indicators.flatMap((e) => typeof e.icon == "object" ? [e.id, e.icon.source] : [e.id]));
		for (let e of o) {
			let n = Pt(i, e);
			n.startsWith("@marker:") && (yield {
				id: n,
				selection: {
					node: r,
					indicator: e,
					view: t.indicators[e].views[0].id
				}
			});
		}
	}
}
function It(e) {
	let t = /* @__PURE__ */ new Map();
	function n(e, n) {
		let r = U(e.scope), i = ht(n);
		t.has(r) || t.set(r, {
			scope: e.scope,
			selections: /* @__PURE__ */ new Map()
		});
		let { selections: a } = t.get(r);
		a.get(i)?.details || a.set(i, n);
	}
	for (let t of Object.values(e.workspaces)) {
		let r = e.servers[t.session];
		if (!r) continue;
		if (!t.siteKey) {
			if (t.binding.site || t.selected) continue;
			for (let i of Object.values(r.summaries)) {
				if (!i.readable) continue;
				let r = e.sites[U({
					...i,
					session: t.session
				})];
				for (let e of wt(t, i, i.site_id)) e.selection && n(r, e.selection);
			}
			continue;
		}
		let i = e.sites[t.siteKey], a = i?.directory;
		if (a) for (let { selection: e } of Ft(t, a)) n(i, e);
	}
	return t;
}
function Lt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { panels: n, siteKey: r } of Object.values(e.workspaces)) {
		let i = n.lock, a = r && e.sites[r];
		a && i && a.directory?.nodes[i.node]?.controls[i.control]?.fields?.[i.field]?.locked && t.set(JSON.stringify([r, _t(i)]), {
			scope: a.scope,
			setting: i
		});
	}
	return t;
}
function Rt(e, t) {
	let n = [], r = e.workspaces[t], i = r?.siteKey && e.sites[r.siteKey];
	if (!i || !i.directory) return n;
	let { directory: a, scope: o } = i, s = r.editor;
	if (s?.kind === "resources" && a.schema_version === 6) for (let e of s.reads) (e.op !== "access_get" || a.admin) && n.push({
		scope: o,
		read: e,
		...e.op === "schedule_preview" && { workspace: t }
	});
	if (s?.kind === "administration" && a.admin && (n.push({
		scope: o,
		workspace: t,
		read: { op: "access_users" }
	}), a.schema_version === 6 ? s.user && n.push({
		scope: o,
		read: {
			op: "access_get",
			user: s.user
		}
	}) : (s.user && n.push({
		scope: o,
		read: {
			op: "access_review",
			user: s.user
		}
	}), n.push({
		scope: o,
		read: { op: "shared_schedule_list" }
	}), s.usage && n.push({
		scope: o,
		read: {
			op: "shared_schedule_usage",
			id: s.usage
		}
	}))), s?.kind === "field") {
		let { node: e, control: t, field: r } = s;
		a.nodes[e]?.can_edit && a.nodes[e].settings?.[t]?.[r] && n.push({
			scope: o,
			read: {
				op: "schedule_info",
				node: e,
				control: t,
				field: r
			}
		});
	}
	if (r.preview && !r.invalidSelection && !a.readonly && Et(r, a)) {
		let { domain: e, root: i, things: s } = r.preview, c = Ct(r.binding, o.site_id);
		[
			i,
			c,
			...r.filters,
			...s ?? []
		].every((e) => e === void 0 || Object.hasOwn(a.nodes, e)) && n.push({
			scope: o,
			workspace: t,
			read: {
				op: "preview",
				domain: e,
				instance: o.instance,
				...c && { dashboard: c },
				...i && { root: i },
				...s && { things: W(s) },
				...r.filters.length && { filters: W(r.filters) }
			}
		});
	}
	return n;
}
function zt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of Object.keys(e.workspaces)) for (let r of Rt(e, n)) t.set(mt(r), r);
	return t;
}
function Bt(e, t, n) {
	let r = Rt(e, t).find((e) => e.read.op === n);
	return r && e.queries[mt(r)];
}
function Vt(e, t) {
	let n = Bt(e, t, "preview");
	if (n?.status === "ready" && !n.invalidated) return n.data;
}
var Y = o((() => {
	G(), At();
}));
// src/core/attempt.ts
function Ht(e, t, n) {
	let r = new AbortController(), { signal: i } = r, a;
	function o(e) {
		try {
			let n = e();
			n && n.catch(t);
		} catch (e) {
			t(e);
		}
	}
	function s() {
		i.aborted || (n?.removeEventListener("abort", s), r.abort(), a && o(a), a = void 0);
	}
	function c(e) {
		e && (i.aborted ? o(e) : a = e);
	}
	function l(e) {
		i.aborted || (s(), t(e));
	}
	if (n?.aborted) return s(), s;
	n?.addEventListener("abort", s, { once: !0 });
	try {
		let t = e({
			signal: i,
			guard: (e) => (...t) => {
				i.aborted || e(...t);
			}
		});
		typeof t == "function" ? c(t) : t && t.then(c, l);
	} catch (e) {
		l(e);
	}
	return s;
}
// src/core/resources.ts
function X(e, t, n = Object.is) {
	let r = [], i = [], a = [];
	for (let n of e.keys()) t.has(n) || i.push(n);
	for (let [i, o] of t) e.has(i) ? n(e.get(i), o) || a.push(i) : r.push(i);
	return {
		added: r,
		removed: i,
		changed: a
	};
}
function Ut(e) {
	let t = e.equal ?? Object.is, n = /* @__PURE__ */ new Map(), r, i = !1, a = !1;
	function o(a) {
		if (r = a, i) {
			for (let [e, t] of n) a.has(e) || (t.retired = !0, t.controller.abort());
			return;
		}
		let o = [];
		function s(t, n) {
			if (!e.onError) o.push(t);
			else try {
				e.onError(t, n);
			} catch (e) {
				o.push(e);
			}
		}
		function c(e, t) {
			t.controller.abort();
			let n = t.resource;
			t.resource = void 0;
			try {
				n?.dispose();
			} catch (t) {
				s(t, e);
			}
		}
		i = !0;
		try {
			for (; r;) {
				let i = r;
				r = void 0;
				let { removed: a, changed: o, added: l } = X(n, i, (e, n) => !e.retired && t(e.requested, n));
				for (let e of a) n.get(e).controller.abort();
				for (let e of a) {
					let t = n.get(e);
					n.delete(e), c(e, t);
				}
				for (let t of [...o, ...l]) {
					if (r) break;
					let a = i.get(t), o = n.get(t);
					try {
						if (o && !o.retired && o.resource?.update) o.requested = a, o.resource.update(a);
						else {
							if (o && (n.delete(t), c(t, o), r)) break;
							o = {
								requested: a,
								controller: new AbortController(),
								retired: !1
							}, n.set(t, o), o.resource = e.create(t, a, o.controller.signal);
						}
					} catch (e) {
						o && c(t, o), s(e, t);
					}
				}
			}
		} finally {
			i = !1;
		}
		if (o.length) throw AggregateError(o, "Resource reconciliation failed");
	}
	return {
		sync(e) {
			a || o(e);
		},
		dispose() {
			a || (a = !0, o(/* @__PURE__ */ new Map()));
		}
	};
}
// src/core/sequence.ts
function Wt(e, t, n) {
	let r = 0, i = !1, a = [];
	return (o) => {
		if (!(i || n.aborted) && (a.push(o), !(a.length > 1))) try {
			for (let t of a) {
				let { sequence: i } = t;
				if (!Number.isSafeInteger(i) || i !== r + 1) throw new Gt(r + 1, i);
				if (e(t), n.aborted) return;
				r = i;
			}
		} catch (e) {
			i = !0, n.aborted || t(e);
		} finally {
			a.length = 0;
		}
	};
}
var Gt, Kt = o((() => {
	Gt = class extends Error {
		expected;
		received;
		constructor(e, t) {
			super(`Expected sequence ${e}, received ${t}`), this.name = "SequenceError", this.expected = e, this.received = t;
		}
	};
}));
// src/core/store.ts
function qt() {
	return {
		children: /* @__PURE__ */ new Map(),
		listeners: /* @__PURE__ */ new Set()
	};
}
function Jt(e, t) {
	if (e != null && Object.hasOwn(e, t)) return e[t];
}
function Yt(e, t, n, r) {
	if (!Object.is(t, n)) {
		for (let t of e.listeners) r.add(t);
		for (let [i, a] of e.children) Yt(a, Jt(t, i), Jt(n, i), r);
	}
}
function Xt(e) {
	let t = qt(), n = /* @__PURE__ */ new Set(), r, i, a = !1, o = 0, s = 0;
	function c() {
		let i = e.getState();
		if (Yt(t, r, i, n), r = i, a) return;
		a = !0;
		let o = [];
		try {
			for (let e of n) {
				n.delete(e);
				try {
					e();
				} catch (e) {
					o.push(e);
				}
			}
		} finally {
			a = !1;
		}
		if (o.length) throw AggregateError(o, "Store observer failed");
	}
	function l(a, l) {
		if (!a.length) throw Error("Expected at least one path. Use [[]] for the root.");
		i ||= (r = e.getState(), e.subscribe(c));
		let u = () => l(), d = [], f = /* @__PURE__ */ new Set();
		for (let e of a) {
			let n = t;
			for (let t of e) {
				let e = String(t), r = n.children.get(e);
				r || (r = qt(), n.children.set(e, r), o++), d.push([
					n,
					e,
					r
				]), n = r;
			}
			n.listeners.add(u), f.add(n);
		}
		return s++, () => {
			if (f.size) {
				n.delete(u);
				for (let e of f) e.listeners.delete(u);
				f.clear();
				for (let [e, t, n] of d.reverse()) !n.listeners.size && !n.children.size && e.children.delete(t) && o--;
				d.length = 0, --s === 0 && (i?.(), i = void 0, r = void 0);
			}
		};
	}
	return {
		getState: () => e.getState(),
		subscribe: l,
		get size() {
			return {
				branches: o,
				listeners: s
			};
		}
	};
}
function Zt(e, t, n) {
	let r = t.equal ?? Object.is, i, a, o = !0, s = !1, c = !1;
	function l() {
		if (s) c = !0;
		else {
			s = !0;
			try {
				do {
					c = !1;
					let s = e.getState(), l = t.select(s);
					if (i && r(i.value, l)) continue;
					i = void 0;
					let u = a;
					if (a = void 0, u?.(), !o) return;
					if (u && !Object.is(s, e.getState()) && (c = !0), c) continue;
					let d = n(l);
					if (!o) {
						d?.();
						return;
					}
					i = { value: l }, a = d;
				} while (c);
			} finally {
				s = !1;
			}
		}
	}
	let u = e.subscribe(t.paths, l);
	function d() {
		if (!o) return;
		o = !1, u(), i = void 0;
		let e = a;
		a = void 0, e?.();
	}
	try {
		l();
	} catch (e) {
		throw d(), e;
	}
	return d;
}
var Qt = o((() => {
	Kt();
}));
// node_modules/redux/dist/redux.mjs
function $t(e) {
	return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
function en(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function tn(e) {
	if (e === void 0) return "undefined";
	if (e === null) return "null";
	let t = typeof e;
	switch (t) {
		case "boolean":
		case "string":
		case "number":
		case "symbol":
		case "function": return t;
	}
	if (Array.isArray(e)) return "array";
	if (an(e)) return "date";
	if (rn(e)) return "error";
	let n = nn(e);
	switch (n) {
		case "Symbol":
		case "Promise":
		case "WeakMap":
		case "WeakSet":
		case "Map":
		case "Set": return n;
	}
	return Object.prototype.toString.call(e).slice(8, -1).toLowerCase().replace(/\s/g, "");
}
function nn(e) {
	return typeof e.constructor == "function" ? e.constructor.name : null;
}
function rn(e) {
	return e instanceof Error || typeof e.message == "string" && e.constructor && typeof e.constructor.stackTraceLimit == "number";
}
function an(e) {
	return e instanceof Date || typeof e.toDateString == "function" && typeof e.getDate == "function" && typeof e.setDate == "function";
}
function Z(e) {
	let t = typeof e;
	return process.env.NODE_ENV !== "production" && (t = tn(e)), t;
}
function on(e, t, n) {
	if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? $t(2) : `Expected the root reducer to be a function. Instead, received: '${Z(e)}'`);
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(process.env.NODE_ENV === "production" ? $t(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(process.env.NODE_ENV === "production" ? $t(1) : `Expected the enhancer to be a function. Instead, received: '${Z(n)}'`);
		return n(on)(e, t);
	}
	let r = e, i = t, a = /* @__PURE__ */ new Map(), o = a, s = 0, c = !1;
	function l() {
		o === a && (o = /* @__PURE__ */ new Map(), a.forEach((e, t) => {
			o.set(t, e);
		}));
	}
	function u() {
		if (c) throw Error(process.env.NODE_ENV === "production" ? $t(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
		return i;
	}
	function d(e) {
		if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? $t(4) : `Expected the listener to be a function. Instead, received: '${Z(e)}'`);
		if (c) throw Error(process.env.NODE_ENV === "production" ? $t(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
		let t = !0;
		l();
		let n = s++;
		return o.set(n, e), function() {
			if (t) {
				if (c) throw Error(process.env.NODE_ENV === "production" ? $t(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
				t = !1, l(), o.delete(n), a = null;
			}
		};
	}
	function f(e) {
		if (!en(e)) throw Error(process.env.NODE_ENV === "production" ? $t(7) : `Actions must be plain objects. Instead, the actual type was: '${Z(e)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`);
		if (e.type === void 0) throw Error(process.env.NODE_ENV === "production" ? $t(8) : "Actions may not have an undefined \"type\" property. You may have misspelled an action type string constant.");
		if (typeof e.type != "string") throw Error(process.env.NODE_ENV === "production" ? $t(17) : `Action "type" property must be a string. Instead, the actual type was: '${Z(e.type)}'. Value was: '${e.type}' (stringified)`);
		if (c) throw Error(process.env.NODE_ENV === "production" ? $t(9) : "Reducers may not dispatch actions.");
		try {
			c = !0, i = r(i, e);
		} finally {
			c = !1;
		}
		return (a = o).forEach((e) => {
			e();
		}), e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? $t(10) : `Expected the nextReducer to be a function. Instead, received: '${Z(e)}`);
		r = e, f({ type: un.REPLACE });
	}
	function m() {
		let e = d;
		return {
			subscribe(t) {
				if (typeof t != "object" || !t) throw Error(process.env.NODE_ENV === "production" ? $t(11) : `Expected the observer to be an object. Instead, received: '${Z(t)}'`);
				function n() {
					let e = t;
					e.next && e.next(u());
				}
				return n(), { unsubscribe: e(n) };
			},
			[cn]() {
				return this;
			}
		};
	}
	return f({ type: un.INIT }), {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p,
		[cn]: m
	};
}
function sn(e, t, n) {
	return on(e, t, n);
}
var cn, ln, un, dn = o((() => {
	cn = typeof Symbol == "function" && Symbol.observable || "@@observable", ln = () => Math.random().toString(36).substring(7).split("").join("."), un = {
		INIT: `@@redux/INIT${/* @__PURE__ */ ln()}`,
		REPLACE: `@@redux/REPLACE${/* @__PURE__ */ ln()}`,
		PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${ln()}`
	};
}));
// src/client/state/records.ts
function fn(e, t, n) {
	if (n !== void 0) return e[t] === n ? e : {
		...e,
		[t]: n
	};
	if (!Object.hasOwn(e, t)) return e;
	let r = { ...e };
	return delete r[t], r;
}
function pn(e, t) {
	let n = e;
	for (let [r, i] of Object.entries(e)) t(r, i) || (e === n && (n = { ...e }), delete n[r]);
	return n;
}
// src/client/state/requests.ts
function mn(e, t) {
	return U(e.scope) === U(t.scope) && (!e.targets || !t.targets || e.targets.some((e) => t.targets.includes(e)));
}
function hn(e) {
	return Object.entries(e.requests).filter(([, e]) => e.submission).sort((e, t) => e[1].order - t[1].order);
}
function gn(e) {
	let t = new Set(Object.values(e.workspaces).flatMap((e) => Object.values(e.latestRequestBySlot))), n = pn(e.requests, (e, n) => !!n.submission || t.has(e));
	return n === e.requests ? e : {
		...e,
		requests: n
	};
}
function _n(e, t, n) {
	return gn({
		...e,
		workspaces: fn(e.workspaces, t, n)
	});
}
function vn(e, t) {
	if (U(e.scope) !== U(t.scope)) return !1;
	let n = e.submission, { read: r } = t;
	switch (n.op) {
		case "access_save": return r.op === "access_get" && r.user === n.user;
		case "field_options_save": return r.op === "field_options_get" && r.entity_id === n.entity_id || r.op === "setting_list" || r.op === "schedule_list";
		case "setting_save": return (r.op === "schedule_list" || r.op === "setting_list") && r.entity_id === n.entity_id && r.field === n.field || r.op === "preview" || r.op === "schedule_get";
		case "schedule_create":
		case "schedule_save":
		case "schedule_delete":
		case "schedule_promote": return r.op === "schedule_list" || r.op === "setting_list" || r.op === "schedule_get" && r.id === n.id || r.op === "preview";
		case "grant": return r.op === "access_review" && n.user === r.user;
		case "schedule":
		case "schedule_rules": return r.op === "shared_schedule_usage" || r.op === "schedule_info" && _t(n) === _t(r);
		case "shared_schedule_update":
		case "shared_schedule_delete":
		case "shared_schedule_create": return r.op === "shared_schedule_list" || r.op === "schedule_info";
		default: return r.op === "preview";
	}
}
function yn(e, t) {
	let n = e.queries;
	for (let [r, i] of Object.entries(e.queries)) !i.invalidated && t(i, r) && (n === e.queries && (n = { ...n }), n[r] = {
		...i,
		invalidated: !0
	});
	return n === e.queries ? e : {
		...e,
		queries: n
	};
}
function bn(e, t, n, r) {
	let i = e.requests[t];
	if (!i?.submission) return e;
	let { scope: a, order: o, operation: s, submission: c } = i, l = {
		...e.requests,
		[t]: {
			scope: a,
			order: o,
			operation: s,
			status: n,
			outcome: r
		}
	};
	if (n === "unconfirmed") {
		let t = [i];
		for (let [n, r] of hn(e)) r.status !== "pending" || r.order <= o || !t.some((e) => mn(e, r)) || (t.push(r), l[n] = {
			scope: r.scope,
			order: r.order,
			operation: r.operation,
			status: "failed",
			outcome: "previous_unconfirmed"
		});
	}
	if (e = gn({
		...e,
		requests: l
	}), n === "success" && c.op === "schedule_delete") for (let [t, n] of Object.entries(e.workspaces)) {
		if (n.siteKey !== U(a) || n.editor?.kind !== "resources") continue;
		let r = n.editor.reads.filter((e) => !("id" in e && e.id === c.id));
		r.length !== n.editor.reads.length && (e = _n(e, t, {
			...n,
			editor: {
				kind: "resources",
				reads: r
			},
			draft: void 0
		}));
	}
	if (n === "success" && c.op === "shared_schedule_delete") for (let [t, n] of Object.entries(e.workspaces)) n.siteKey === U(a) && n.editor?.kind === "administration" && n.editor.usage === c.id && (e = _n(e, t, {
		...n,
		editor: {
			kind: "administration",
			user: n.editor.user
		},
		draft: void 0
	}));
	return (n !== "failed" || r === "stale_review" || r === "stale_group_preview") && (e = yn(e, (e) => vn(i, e))), e;
}
var xn = o((() => {
	G();
}));
// src/client/state/scope.ts
function Sn(e) {
	return {
		scope: e,
		modelStatus: "idle",
		indexes: { entityIds: [] },
		entities: {},
		readings: {},
		explanations: {},
		locks: {},
		errors: {}
	};
}
function Cn(e, t, n, r) {
	let i = n.site ?? r ?? (e?.siteOrder.length === 1 ? e.siteOrder[0] : void 0), a = i && e?.summaries[i];
	return {
		session: t,
		binding: n,
		selected: r,
		siteKey: a ? U({
			...a,
			session: t
		}) : void 0,
		view: n.view ?? (n.group ? "table" : "map"),
		path: [],
		filters: [],
		panels: {},
		planCameras: {},
		indicatorViews: {},
		latestRequestBySlot: {}
	};
}
function wn(e) {
	return {
		...e,
		editor: void 0,
		draft: void 0,
		panels: {},
		preview: void 0,
		latestRequestBySlot: {}
	};
}
function Tn(e, t) {
	for (let [n, r] of Object.entries(e.workspaces)) r.siteKey === t && (e = _n(e, n, wn(r)));
	return {
		...e,
		queries: pn(e.queries, (e, n) => U(n.scope) !== t),
		requests: pn(e.requests, (e, n) => U(n.scope) !== t)
	};
}
function En(e, t, n) {
	let r = { ...e.requests };
	for (let [e, n] of Object.entries(r)) if (n.scope.session === t) {
		if (n.status !== "sending" && n.status !== "pending" && n.status !== "unconfirmed") delete r[e];
		else {
			let t = n.status === "pending";
			r[e] = {
				scope: n.scope,
				operation: n.operation,
				order: n.order,
				status: t ? "failed" : "unconfirmed",
				outcome: "disconnected"
			};
		}
	}
	let i = { ...e.workspaces };
	for (let [e, n] of Object.entries(i)) n.session === t && (i[e] = {
		...n,
		draft: void 0,
		editor: n.editor?.kind === "resources" ? void 0 : n.editor,
		latestRequestBySlot: pn(n.latestRequestBySlot, (e, t) => !!r[t])
	});
	return gn({
		servers: fn(e.servers, t, n),
		workspaces: i,
		requests: r,
		sites: pn(e.sites, (e, n) => n.scope.session !== t),
		queries: pn(e.queries, (e, n) => n.scope.session !== t)
	});
}
function Dn(e, t) {
	let n = U(t);
	if (!e.sites[n]) return e;
	let r = e.servers[t.session];
	return e = Tn(e, n), {
		...e,
		sites: fn(e.sites, n, void 0),
		servers: fn(e.servers, t.session, {
			...r,
			catalogStatus: "loading",
			siteOrder: r.siteOrder.filter((e) => e !== t.site_id),
			summaries: fn(r.summaries, t.site_id, void 0)
		})
	};
}
function On(e, t, n, r = []) {
	let i = {
		connectionStatus: n === "offline" ? "offline" : "online",
		catalogStatus: n === "ready" ? "ready" : n === "error" ? "error" : "loading",
		siteOrder: r.map((e) => e.site_id),
		summaries: Object.fromEntries(r.map((e) => [e.site_id, e]))
	}, a = e.servers[t];
	if (n === "offline") return En(e, t, i);
	if (n === "loading" && a?.connectionStatus === "offline") return {
		...e,
		servers: fn(e.servers, t, i)
	};
	let o = { ...e.sites };
	for (let [n, r] of Object.entries(o)) {
		if (r.scope.session !== t) continue;
		let s = r.scope.site_id, c = i.summaries[s];
		(c?.instance !== r.scope.instance || c?.readable !== a?.summaries[s]?.readable) && (e = Tn(e, n), delete o[n]);
	}
	for (let { site_id: e, instance: n } of r) {
		let r = {
			session: t,
			site_id: e,
			instance: n
		};
		o[U(r)] ??= Sn(r);
	}
	for (let [r, a] of Object.entries(e.workspaces)) if (a.session === t) {
		if (n === "retired") e = _n(e, r);
		else {
			let n = Cn(i, t, a.binding, a.selected);
			if (a.siteKey !== n.siteKey) {
				let t = a.siteKey ? e.sites[a.siteKey]?.scope.site_id : void 0, i = n.siteKey ? o[n.siteKey]?.scope.site_id : void 0;
				e = _n(e, r, {
					...n,
					indicatorViews: a.indicatorViews,
					planCameras: t && t === i ? a.planCameras : {}
				});
			}
		}
	}
	return {
		...e,
		servers: fn(e.servers, t, n === "retired" ? void 0 : i),
		sites: o
	};
}
function kn(e, t, n) {
	return {
		...e,
		sites: fn(e.sites, t, n)
	};
}
function An(e, t, n) {
	let r = e.sites[t];
	if (!r) return e;
	if (n === "idle") return kn(e, t, {
		...Sn(r.scope),
		readings: r.readings,
		explanations: r.explanations
	});
	if (e = Tn(e, t), n === "error") for (let [n, r] of Object.entries(e.workspaces)) r.siteKey === t && Object.keys(r.planCameras).length && (e = _n(e, n, {
		...r,
		planCameras: {}
	}));
	return kn(e, t, {
		...Sn({ ...r.scope }),
		modelStatus: n
	});
}
function jn(e, t, n, r) {
	let i = e.sites[t];
	if (!i) return e;
	r && i.directory && (e = Tn(e, t), i = Sn({ ...i.scope }));
	let a = /* @__PURE__ */ new Set();
	for (let e of Object.values(n.nodes)) for (let t of [...Object.values(e.controls), ...Object.values(e.readouts ?? {})]) e.readable && t.entity_id && a.add(t.entity_id);
	let o = i.indexes.entityIds, s = o.length === a.size && o.every((e) => a.has(e)) ? i.indexes : { entityIds: [...a] }, c = s === i.indexes ? i.entities : pn(i.entities, (e) => a.has(e));
	for (let [r, i] of Object.entries(e.workspaces)) {
		if (i.siteKey !== t) continue;
		let a = (e) => !Object.hasOwn(n.nodes, e), o = pn(i.planCameras, (e) => yt(n, e)), s = i.editor, c = !i.invalidSelection && i.filters.some(a);
		c || i.path.some(a) || i.visibleNodes?.some(a) || i.tree && a(i.tree) || s?.kind === "field" && !n.nodes[s.node]?.settings?.[s.control]?.[s.field] ? e = _n(e, r, {
			...wn(i),
			planCameras: o,
			tree: i.tree && !a(i.tree) ? i.tree : void 0,
			invalidSelection: i.invalidSelection || c,
			path: i.path.filter((e) => !a(e)),
			visibleNodes: i.visibleNodes?.filter((e) => !a(e))
		}) : o !== i.planCameras && (e = _n(e, r, {
			...i,
			planCameras: o
		}));
	}
	return yn(kn(e, t, {
		...i,
		directory: n,
		indexes: s,
		entities: c,
		modelStatus: "ready"
	}), (e) => U(e.scope) === t && e.read.op === "preview");
}
var Mn = o((() => {
	G(), xt(), xn();
}));
// src/client/state/store.ts
function Nn(e, t) {
	if (e?.status !== t.status || e.unit !== t.unit || e.format !== t.format) return !1;
	if (e.status !== "value" || t.status !== "value") return !0;
	let n = e.value, r = t.value;
	return n === r || Array.isArray(n) && Array.isArray(r) && n[0] === r[0] && n[1] === r[1];
}
function Pn(e = In, t) {
	switch (t.type) {
		case "dispose": return In;
		case "session": return On(e, t.session, t.status, t.items);
		case "retireSite": return Dn(e, t.scope);
		case "mount": return _n(e, t.id, Cn(e.servers[t.session], t.session, t.binding));
		case "choose": {
			let n = e.workspaces[t.id], r = Cn(e.servers[n.session], n.session, n.binding, t.site);
			return _n(e, t.id, {
				...r,
				indicatorViews: n.indicatorViews
			});
		}
		case "unmount": return _n(e, t.id);
		case "navigate": {
			let n = e.workspaces[t.id], r = t.intent, i = {
				...n,
				...r
			};
			return r.filters && (i.invalidSelection = !1), "editor" in r && !("draft" in r) && (i.draft = void 0), i.latestRequestBySlot = pn(n.latestRequestBySlot, (t, n) => {
				let i = e.requests[n]?.operation;
				return i === "apply" ? !("preview" in r || "filters" in r || "path" in r) : i === "native" ? !("panels" in r || "path" in r) : !("editor" in r);
			}), _n(e, t.id, i);
		}
		case "directory": return jn(e, t.key, t.directory, t.replace);
		case "clear": return An(e, t.key, t.status);
		case "entities": {
			let n = e.sites[t.key], r = n.entities;
			for (let [e, i] of Object.entries(t.batch)) r[e] !== (i ?? void 0) && (r === n.entities && (r = { ...r }), i === null ? delete r[e] : r[e] = i);
			if (r === n.entities) return e;
			let i = kn(e, t.key, {
				...n,
				entities: r
			}), a = new Set(Object.keys(t.batch));
			return yn(i, (e) => e.scope === n.scope && e.read.op === "preview" && (!e.data || e.data.recipients.some((e) => e.entity_id && a.has(e.entity_id))));
		}
		case "retain": {
			let n = e.sites[t.key], r = new Map(t.selections.map((e) => [ht(e), e.details])), i = pn(n.readings, (e) => r.has(e)), a = pn(n.explanations, (e) => !!r.get(e));
			return i === n.readings && a === n.explanations ? e : kn(e, t.key, {
				...n,
				readings: i,
				explanations: a
			});
		}
		case "readings": {
			let n = e.sites[t.key], r = n.readings, i = n.explanations, a = new Set(t.details);
			for (let { detail: e, ...o } of t.items) {
				let t = ht(o);
				Nn(r[t], o) || (r === n.readings && (r = { ...r }), r[t] = o), a.has(t) && (i = fn(i, t, e));
			}
			return r === n.readings && i === n.explanations ? e : kn(e, t.key, {
				...n,
				readings: r,
				explanations: i
			});
		}
		case "lock": {
			let n = e.sites[t.key];
			return kn(e, t.key, {
				...n,
				locks: fn(n.locks, t.field, t.lock)
			});
		}
		case "fault": {
			let n = e.sites[t.key];
			return kn(e, t.key, {
				...n,
				errors: fn(n.errors, t.source, t.message)
			});
		}
		case "query": return {
			...e,
			queries: fn(e.queries, t.key, t.query)
		};
		case "invalidate": return yn(e, (e, n) => n === t.key);
		case "submit": {
			let n = e.workspaces[t.workspace];
			return _n({
				...e,
				requests: fn(e.requests, t.id, t.ticket)
			}, t.workspace, {
				...n,
				latestRequestBySlot: fn(n.latestRequestBySlot, t.slot, t.id)
			});
		}
		case "dismiss": {
			let n = e.workspaces[t.workspace];
			return _n(e, t.workspace, {
				...n,
				latestRequestBySlot: fn(n.latestRequestBySlot, t.slot, void 0)
			});
		}
		case "sending": return {
			...e,
			requests: fn(e.requests, t.id, {
				...e.requests[t.id],
				status: "sending"
			})
		};
		case "finish": return bn(e, t.id, t.status, t.outcome);
		default: return e;
	}
}
function Fn() {
	let e = sn(Pn);
	return {
		getState: e.getState,
		dispatch: e.dispatch,
		observer: Xt(e)
	};
}
var In, Ln = o((() => {
	dn(), Qt(), G(), xn(), Mn(), In = {
		servers: {},
		sites: {},
		workspaces: {},
		queries: {},
		requests: {}
	};
}));
// src/client/actors/submissions.ts
function Rn(e, t) {
	let n = e.split(".")[0], r = Object.keys(t).sort().join(",");
	if (n === "switch" || n === "light") {
		let i = n === "switch" ? "value" : "is_on";
		return z(r === i && typeof t[i] == "boolean", "invalid_value"), {
			domain: n,
			entity_id: e,
			service: t[i] ? "turn_on" : "turn_off"
		};
	}
	if (n === "select") return z(r === "value" && typeof t.value == "string", "invalid_value"), {
		domain: n,
		entity_id: e,
		service: "select_option",
		data: { option: t.value }
	};
	if (n === "climate") {
		let { hvac_mode: i, target_temperature: a } = t;
		return "hvac_mode" in t && V(i), r === "hvac_mode" ? {
			domain: n,
			entity_id: e,
			service: "set_hvac_mode",
			data: { hvac_mode: i }
		} : (z(["target_temperature", "hvac_mode,target_temperature"].includes(r) && Number.isFinite(a), "invalid_value"), {
			domain: n,
			entity_id: e,
			service: "set_temperature",
			data: {
				temperature: a,
				...i !== void 0 && { hvac_mode: i }
			}
		});
	}
	throw Error("unsupported_control");
}
function zn(e, t, n) {
	if (n.op === "access_save" || n.op === "field_options_save" || n.op === "schedule_save" || n.op === "schedule_promote" || n.op === "schedule_delete") {
		let r = Bt(e, t, n.op === "access_save" ? "access_get" : n.op === "field_options_save" ? "field_options_get" : "schedule_get");
		z(r?.status === "ready" && !r.invalidated, "stale_review"), B(r.data), "id" in n && z(r.read.op === "schedule_get" && r.read.id === n.id), "user" in n && z(r.read.op === "access_get" && r.read.user === n.user), "entity_id" in n && z(r.read.op === "field_options_get" && r.read.entity_id === n.entity_id && r.read.field === n.field);
		let i = r.data.meta;
		B(i);
		let a = n.op === "schedule_promote" ? i.promotion_token : n.op === "schedule_delete" ? i.delete_token : r.data.token;
		V(a), z(a === n.token, "stale_review");
	}
	if (n.op === "grant") {
		let r = Bt(e, t, "access_review");
		z(r?.read.op === "access_review" && r.read.user === n.user && r.status === "ready" && !r.invalidated, "stale_review"), B(r.data), z(r.data.access_version === n.access_version, "stale_review");
	}
	if (n.op === "schedule_rules") {
		let r = Bt(e, t, "schedule_info");
		z(r?.read.op === "schedule_info" && _t(r.read) === _t(n) && r.status === "ready" && !r.invalidated, "stale_review"), B(r.data), z(r.data.token === n.token, "stale_review");
	}
	if (n.op === "shared_schedule_update" || n.op === "shared_schedule_delete") {
		let r = Bt(e, t, "shared_schedule_list");
		z(r && !r.invalidated && Array.isArray(r.data), "stale_review");
		let i = r.data.find((e) => e && typeof e == "object" && "id" in e && e.id === n.id);
		z(i, "stale_review"), B(i), z(i[n.op === "shared_schedule_update" ? "update_token" : "delete_token"] === n.token, "stale_review");
	}
}
function Bn(e, t) {
	let n = e.nodes[t.node], r = n?.controls[t.control];
	return n?.readable && n.can_edit && r?.writable && r.entity_id === t.action.entity_id && t.fields.every((e) => r.writable_fields?.includes(e) && !r.fields?.[e]?.locked && r.fields?.[e]?.writable !== !1);
}
function Vn(e, t) {
	if (!e || e.readonly || e.instance !== t.scope.instance) return !1;
	let n = t.submission;
	if (e.schema_version === 6) switch (n.op) {
		case "setting_save": {
			let t = $e(e, n);
			return "schedule_id" in n.data ? t?.can_assign_schedule === !0 : n.variant !== void 0 && t?.variants && t.writable !== !1 && !t.locked;
		}
		case "schedule_create": return $e(e, n)?.can_assign_schedule === !0;
		case "field_options_save": return $e(e, n)?.can_edit_options === !0;
		case "schedule_save":
		case "schedule_promote":
		case "schedule_delete": return !0;
		case "access_save": return e.admin;
		case "native":
		case "apply": break;
		default: return !1;
	}
	switch (n.op) {
		case "native": return Bn(e, n);
		case "apply": return t.targets?.every((t) => {
			let [r, i] = JSON.parse(t), a = e.nodes[r];
			return a?.can_edit && a.actions?.includes(n.domain) && a.group_settings?.[i];
		});
		case "schedule":
		case "schedule_rules": {
			let t = e.nodes[n.node]?.settings?.[n.control]?.[n.field];
			return e.nodes[n.node]?.can_edit && t && (n.op === "schedule" ? !("selected" in n) || t.selectable : t.editable);
		}
		case "preset": return e.nodes[n.node]?.can_edit && (n.id === null || Object.hasOwn(e.presets ?? {}, n.id));
		case "grant": return e.admin && Object.hasOwn(e.nodes, n.node);
		case "new_preset":
		case "shared_schedule_create":
		case "shared_schedule_update":
		case "shared_schedule_delete": return e.admin;
		default: return !1;
	}
}
function Hn(e, t, n, r) {
	let i = e.workspaces[t], a = i?.siteKey && e.sites[i.siteKey];
	z(a && a.directory, "not_ready");
	let { scope: o, directory: s } = a, c, l;
	if (n.op === "native") {
		let { node: e, control: t, values: r } = n, i = s.nodes[e]?.controls[t]?.entity_id;
		z(i, "unpublished"), c = {
			op: "native",
			node: e,
			control: t,
			fields: Object.keys(r),
			action: Rn(i, r)
		}, l = [gt(e, t)];
	} else if (n.op === "apply") {
		let r = Bt(e, t, "preview"), i = Vt(e, t);
		z(r?.read.op === "preview" && i, "preview_required");
		let a = Object.keys(n.values).sort();
		V(n.token), z(i.reviews[a.join(",")] === n.token, "stale_group_preview"), l = i.recipients.filter((e) => e.fields.some((e) => a.includes(e))).map((e) => gt(e.thing_id, e.control_id)), z(l.length, "no_recipients"), c = {
			...r.read,
			op: "apply",
			token: n.token,
			values: n.values
		};
	} else zn(e, t, n), c = n;
	let u = {
		scope: o,
		order: r,
		operation: n.op,
		status: "pending",
		submission: structuredClone(c),
		...l && { targets: l }
	};
	return z(Vn(s, u), "unavailable"), u;
}
var Un = o((() => {
	ct(), Xe(), Y(), G();
}));
// src/client/actors/commands.ts
function Wn(e, t) {
	return e === "native" ? null : (e === "apply" ? (B(t), z(Array.isArray(t.results))) : e === "new_preset" ? V(t) : z(t === null), t);
}
function Gn(e) {
	let t = /* @__PURE__ */ new Map();
	function n(n, r) {
		let { scope: i, submission: a } = r, o = () => Vn(e.getState().sites[U(i)]?.directory, r);
		if (!a || !o()) {
			e.dispatch({
				type: "finish",
				id: n,
				status: "failed",
				outcome: "unavailable"
			});
			return;
		}
		if (e.dispatch({
			type: "sending",
			id: n
		}), e.getState().requests[n]?.status !== "sending") return;
		if (!o()) {
			e.dispatch({
				type: "finish",
				id: n,
				status: "failed",
				outcome: "unavailable"
			});
			return;
		}
		let s = new AbortController(), c = e.clock.after(3e4, () => l("unconfirmed", "reply_timeout"));
		t.set(n, () => {
			c(), s.abort();
		});
		function l(r, i) {
			s.signal.aborted || (t.get(n)?.(), t.delete(n), e.dispatch({
				type: "finish",
				id: n,
				status: r,
				outcome: i
			}));
		}
		Ht(async (t) => {
			let n = e.ports(i.session), r = a.op === "native" ? await n.action(a.action, t.signal) : await n.call(ft(i.site_id, a), t.signal);
			t.signal.aborted || l("success", Wn(a.op, r));
		}, (t) => {
			t instanceof ut ? t.code === "unauthorized" ? e.rediscover(i) : l("failed", t.code) : l("unconfirmed", "reply_lost");
		}, s.signal);
	}
	return {
		sync() {
			for (let [n, r] of t) e.getState().requests[n]?.status !== "sending" && (t.delete(n), r());
			let r = [];
			for (let [t, i] of hn(e.getState())) i.status === "pending" && !r.some((e) => mn(e, i)) && e.getState().requests[t] === i && n(t, i), r.push(i);
		},
		dispose() {
			for (let e of t.values()) e();
			t.clear();
		}
	};
}
var Kn = o((() => {
	Qt(), pt(), Xe(), G(), xn(), Un();
}));
// src/client/actors/context.ts
function qn(e, t) {
	return e.getState().sites[U(t)]?.scope === t;
}
function Jn(e, t, n, r) {
	if (!qn(e, t)) return;
	let i = U(t), a = r instanceof Error ? r.message : r === void 0 ? void 0 : "transport_error";
	e.getState().sites[i].errors[n] !== a && e.dispatch({
		type: "fault",
		key: i,
		source: n,
		message: a
	});
}
function Yn(e) {
	return !!e && typeof e == "object" && "retired" in e && e.retired === !0;
}
var Xn = o((() => {
	G();
}));
// src/client/contracts/model.ts
function Zn(e) {
	return rr.some((t) => t === e);
}
function Qn(e, t) {
	if (e === "presets") return z(typeof t == "string");
	if (e === "node.actions") return Ke(t);
	switch (B(t), e) {
		case "controls": if (z(typeof t.writable == "boolean"), Ke(t.writable_fields), t.fields !== void 0) {
			B(t.fields);
			for (let e of Object.values(t.fields)) {
				B(e);
				for (let t of [
					"locked",
					"writable",
					"unsupported",
					"can_assign_schedule",
					"variants",
					"can_edit_options"
				]) t in e && z(typeof e[t] == "boolean");
			}
		}
		case "readouts":
			V(t.entity_id), z(typeof t.label == "string");
			break;
		case "settings":
			for (let e of [
				"editable",
				"selectable",
				"active"
			]) z(typeof t[e] == "boolean");
			t.selected !== null && V(t.selected);
			break;
		case "node.preset": t.id !== null && V(t.id);
	}
}
function $n(e, t) {
	B(t);
	for (let n of Object.values(t)) Qn(e, n);
}
function er(e, t, n) {
	B(e), z(Array.isArray(e.indicators) && e.indicators.length);
	for (let r of e.indicators) {
		if (B(r), V(r.id), z(Object.hasOwn(t, r.id)), "targets" in r) {
			z(r === e.indicators[0] && Array.isArray(r.targets));
			let t = /* @__PURE__ */ new Set();
			for (let e of r.targets) B(e), V(e.control), e.view !== null && V(e.view), z(Object.hasOwn(n, e.control) && !t.has(e.view)), t.add(e.view);
		}
		"label" in r && z(typeof r.label == "string"), "icon" in r && (typeof r.icon == "string" ? V(r.icon) : (B(r.icon), V(r.icon.source), z(Object.hasOwn(t, r.icon.source))));
	}
}
function tr(e) {
	B(e), V(e.site_id), V(e.instance), z(e.root === e.site_id && typeof e.readonly == "boolean" && typeof e.admin == "boolean"), B(e.geometry), B(e.geometry.plans), B(e.geometry.markers), B(e.nodes), z(Object.hasOwn(e.nodes, e.root)), e.schema_version === 6 ? z(!("presets" in e)) : $n("presets", e.presets), B(e.indicators);
	for (let t of Object.values(e.indicators)) {
		if (B(t), "color" in t && V(t.color), "states" in t) {
			B(t.states);
			for (let e of Object.values(t.states)) {
				B(e);
				for (let t of [
					"icon",
					"color",
					"label"
				]) t in e && V(e[t]);
			}
		}
		z(Array.isArray(t.views) && t.views.length);
		for (let e of t.views) B(e), (e.id !== null || t.views.length !== 1) && V(e.id);
	}
	let t = e.nodes;
	for (let n of Object.values(t)) if (B(n), V(n.kind), "can_edit" in n && z(typeof n.can_edit == "boolean"), z(typeof n.readable == "boolean" && typeof n.name == "string"), Ke(n.parents), Ke(n.children), z([...n.parents, ...n.children].every((e) => Object.hasOwn(t, e))), B(n.controls), "marker" in n && (z(n.readable && n.kind === "thing"), er(n.marker, e.indicators, n.controls)), !n.readable) z(!Object.keys(n.controls).length && !n.readouts && !n.settings && !n.can_edit);
	else {
		for (let e of rr) e in n && $n(e, n[e]);
		if (e.schema_version === 6) z(!("settings" in n || "preset" in n));
		else {
			B(n.settings);
			for (let e of Object.values(n.settings)) $n("settings", e);
		}
		"preset" in n && Qn("node.preset", n.preset), "actions" in n && Qn("node.actions", n.actions);
	}
	return e;
}
function nr(e, t) {
	if (z(Array.isArray(t) && t.length), t.length === 1 && t[0]?.type === "model_loaded") return {
		directory: tr(t[0].model),
		replace: !0
	};
	z(e);
	let n = { ...e }, r = /* @__PURE__ */ new Set();
	for (let i of t) {
		B(i), V(i.type), z(i.type.endsWith("_changed"));
		let t = i.type.slice(0, -8);
		n.schema_version === 6 && z(t !== "presets" && t !== "settings"), z([
			"presets",
			"node",
			"settings",
			...rr
		].includes(t)), z(Object.keys(i).every((e) => [
			"type",
			"node",
			"control",
			"set",
			"remove"
		].includes(e)));
		let { node: a, control: o, set: s = {}, remove: c = [] } = i;
		B(s), Ke(c);
		let l = [...Object.keys(s), ...c];
		z(l.length);
		for (let e of l) {
			V(e), t === "node" && z(e === "actions" || e === "preset");
			let n = JSON.stringify([
				t,
				a,
				o,
				e
			]);
			z(!r.has(n)), r.add(n), Object.hasOwn(s, e) && Qn(t === "node" ? t + "." + e : t, s[e]);
		}
		function u(e = {}) {
			let t = {
				...e,
				...s
			};
			for (let e of c) delete t[e];
			return t;
		}
		if (t === "presets") {
			z(a === void 0 && o === void 0), n.presets = u(n.presets ?? {});
			continue;
		}
		V(a);
		let d = n.nodes[a];
		if (z(d?.readable), n.nodes === e.nodes && (n.nodes = { ...e.nodes }), t === "settings") {
			V(o);
			let e = { ...d.settings }, t = u(e[o]);
			Object.keys(t).length ? e[o] = t : delete e[o], n.nodes[a] = {
				...d,
				settings: e
			};
		} else if (z(o === void 0), t === "node") n.nodes[a] = u(d);
		else {
			z(Zn(t));
			let e = u(d[t]), r = {
				...d,
				[t]: e
			};
			t !== "controls" && !Object.keys(e).length && delete r[t], n.nodes[a] = r;
		}
	}
	return {
		directory: n,
		replace: !1
	};
}
var rr, ir = o((() => {
	Xe(), rr = [
		"controls",
		"readouts",
		"group_settings",
		"group_feedback"
	];
}));
// src/client/actors/streams.ts
function ar(e, t, n) {
	let r, i = 0, a = !1, o = !1;
	function s() {
		if (e.aborted || o) return;
		let c = ++i;
		function l(t) {
			e.aborted || c !== i || (i++, r?.(), n(t), a || (a = !0, queueMicrotask(s)));
		}
		let u = Ht((e) => t(e, l, () => {
			a = !1;
		}), (t) => {
			!e.aborted && i === c && n(t);
		}, e);
		i === c ? r = u : u();
	}
	return s(), () => {
		o = !0, i++, r?.();
	};
}
function or(e, t, n) {
	return { dispose: ar(n, (n, r, i) => e.ports(t).subscribe(dt("subscribe_sites"), n.guard((n) => {
		try {
			let r = qe(n);
			e.dispatch({
				type: "session",
				session: t,
				status: "ready",
				items: r
			}), i();
		} catch (e) {
			r(e);
		}
	}), n.signal), () => e.dispatch({
		type: "session",
		session: t,
		status: "error"
	})) };
}
function sr(e, t, n, r) {
	let { session: i, site_id: a, instance: o } = n, s = ar(r, (r, s, c) => {
		let l = Wt((r) => {
			let i = e.getState().sites[t];
			if (!i) return;
			let s = nr(r.sequence === 1 ? void 0 : i.directory, r.changes);
			s.directory.site_id !== a || s.directory.instance !== o ? e.rediscover(n) : (e.dispatch({
				type: "directory",
				key: t,
				...s
			}), c());
		}, s, r.signal);
		return e.ports(i).subscribe(dt("subscribe_model", { site_id: a }), r.guard((t) => {
			Yn(t) ? e.rediscover(n) : l(t);
		}), r.signal);
	}, () => e.dispatch({
		type: "clear",
		key: t,
		status: "error"
	}));
	return { dispose() {
		s(), e.getState().sites[t]?.modelStatus !== "idle" && e.dispatch({
			type: "clear",
			key: t,
			status: "idle"
		});
	} };
}
function cr(e, t, n, r) {
	let { session: i, site_id: a } = t, o = U(t), s = _t(n), c = () => {
		qn(e, t) && e.dispatch({
			type: "lock",
			key: o,
			field: s
		});
	}, l = ar(r, (r, c, l) => e.ports(i).subscribe(dt("subscribe_lock", {
		site_id: a,
		setting: n
	}), r.guard((n) => {
		if (qn(e, t)) {
			if (Yn(n)) return c(/* @__PURE__ */ Error("lock_retired"));
			try {
				e.dispatch({
					type: "lock",
					key: o,
					field: s,
					lock: Je(n, a)
				}), Jn(e, t, s), l();
			} catch (e) {
				c(e);
			}
		}
	}), r.signal), (n) => {
		c(), Jn(e, t, s, n);
	});
	return { dispose() {
		l(), c(), Jn(e, t, s);
	} };
}
function lr(e, t, n, r) {
	let i = U(t), a = new Set(n);
	return { dispose: Ht((r) => e.ports(t.session).observe(n, r.guard((r) => {
		if (!qn(e, t) || e.getState().sites[i].indexes.entityIds !== n) return;
		let o = Object.entries(r).filter(([e]) => a.has(e));
		o.length && e.dispatch({
			type: "entities",
			key: i,
			batch: Object.fromEntries(o)
		});
	}), r.signal), (n) => Jn(e, t, "entities", n), r) };
}
var ur = o((() => {
	Qt(), pt(), Xe(), ir(), G(), Xn();
}));
// src/client/actors/indicators.ts
function dr(e, t) {
	if (e.scope !== t.scope || e.selections.size !== t.selections.size) return !1;
	for (let [n, r] of t.selections) {
		let t = e.selections.get(n);
		if (!t || !mr(t, r)) return !1;
	}
	return !0;
}
function fr(e, t, n) {
	let { scope: r } = t, { site_id: i, session: a } = r, o = e.ports(a), s = U(r), c = t.selections, l = () => {}, u = (e) => {}, d = (t) => {
		qn(e, r) && e.dispatch({
			type: "retain",
			key: s,
			selections: t
		});
	}, f = ar(n, async (t, n, a) => {
		let d = c, f = /* @__PURE__ */ new Set(), p, m, h, g = !1, _, v, y = () => {
			v?.(), v = e.clock.after(3e4, t.guard(() => n(/* @__PURE__ */ Error("indicator_timeout"))));
		};
		y(), t.signal.addEventListener("abort", () => v?.(), { once: !0 }), l = () => {
			if (!g || !p || m || t.signal.aborted || !qn(e, r) || _ === c) return;
			for (let e of f) {
				if (c.has(e) && p.has(e)) return n(/* @__PURE__ */ Error("selection_reopened"));
				p.has(e) || f.delete(e);
			}
			let i = X(p, c, mr), a = [...i.added, ...i.changed].map((e) => c.get(e)), s = i.removed.map((e) => {
				let { node: t, indicator: n, view: r } = p.get(e);
				return {
					node: t,
					indicator: n,
					view: r
				};
			});
			if (!a.length && !s.length) return;
			let u = m = c, d = dt("update_indicators", {
				subscription_id: h,
				...a.length && { set: a },
				...s.length && { remove: s }
			});
			y();
			function b(t) {
				if (v?.(), t instanceof ut && t.code === "unauthorized") return e.rediscover(r);
				t instanceof ut && t.code !== "invalid_subscription" ? (m = void 0, _ = u, Jn(e, r, "indicators", t), l()) : n(t);
			}
			try {
				o.call(d, t.signal).then(t.guard((t) => {
					if (t !== null) return n(/* @__PURE__ */ Error("invalid_ack"));
					v?.(), p = u, m = _ = void 0, Jn(e, r, "indicators"), l();
				}), t.guard(b));
			} catch (e) {
				b(e);
			}
		};
		function b() {
			g && p && !m && (v?.(), a(), Jn(e, r, "indicators"), l());
		}
		let x = Wt((t) => {
			V(t.subscription_id), z(!h || t.subscription_id === h), z(Array.isArray(t.items) && t.items.length);
			let n = /* @__PURE__ */ new Set(), r = [], i = [];
			for (let e of t.items.map(H)) {
				let t = ht(e);
				z(!n.has(t)), n.add(t), p || z(d.has(t));
				let a = c.get(t);
				a ? (f.delete(t), r.push(e), a.details && i.push(t)) : (p?.has(t) || m?.has(t) || d.has(t)) && f.add(t);
			}
			let a = !p;
			p ||= (z(n.size === d.size), h = t.subscription_id, d), r.length && e.dispatch({
				type: "readings",
				key: s,
				items: r,
				details: i
			}), a && b();
		}, n, t.signal);
		u = (e) => {
			((p ?? d).has(e) || m?.has(e)) && f.add(e);
		};
		let S = await o.subscribe(dt("subscribe_indicators", {
			site_id: i,
			selections: [...d.values()]
		}), t.guard((t) => {
			if (qn(e, r)) {
				if (!Yn(t)) return x(t);
				e.getState().sites[s]?.directory ? n(/* @__PURE__ */ Error("indicator_retired")) : e.rediscover(r);
			}
		}), t.signal);
		return t.signal.aborted || (g = !0, b()), S;
	}, (t) => {
		d([]), Jn(e, r, "indicators", t);
	});
	return {
		update(e) {
			for (let t of c.keys()) e.selections.has(t) || u(t);
			c = e.selections, d([...c.values()]), l();
		},
		dispose() {
			f(), d([]), Jn(e, r, "indicators");
		}
	};
}
function pr(e, t, n) {
	let r = t.scope, i = fr(e, t, n);
	return {
		update(t) {
			r === t.scope ? i.update(t) : (i.dispose(), r = t.scope, i = fr(e, t, n));
		},
		dispose() {
			i.dispose();
		}
	};
}
var mr, hr = o((() => {
	Qt(), pt(), Xe(), G(), Xn(), ur(), mr = (e, t) => !!e.details == !!t.details;
}));
// src/client/actors/queries.ts
function gr(e) {
	let t = /* @__PURE__ */ new Map();
	function n(r, i) {
		let { scope: a, read: o } = i, s = new AbortController();
		t.set(r, s), e.dispatch({
			type: "query",
			key: r,
			query: {
				...i,
				status: "loading",
				invalidated: !1
			}
		});
		function c(o) {
			if (t.get(r) !== s) return;
			t.delete(r);
			let c = e.getState().queries[r];
			c && qn(e, a) && (c.invalidated ? zt(e.getState()).has(r) && n(r, i) : e.dispatch({
				type: "query",
				key: r,
				query: {
					...i,
					...o,
					invalidated: !1
				}
			}));
		}
		Ht(async (t) => {
			let n = await e.ports(a.session).call(ft(a.site_id, o), t.signal);
			t.signal.aborted || c({
				status: "ready",
				data: Ye(o, n)
			});
		}, (t) => {
			t instanceof ut && t.code === "unauthorized" ? e.rediscover(a) : c({
				status: "failed",
				error: t instanceof Error ? t.message : "read_failed"
			});
		}, s.signal);
	}
	return {
		sync() {
			let r = e.getState(), i = zt(r), a = new Map(Object.entries(r.queries)), { removed: o } = X(a, i, () => !0);
			for (let [e, n] of t) i.has(e) && a.get(e)?.scope === i.get(e)?.scope || (t.delete(e), n.abort());
			for (let t of o) e.dispatch({
				type: "query",
				key: t
			});
			for (let [r, a] of i) {
				let i = e.getState().queries[r];
				!t.has(r) && qn(e, a.scope) && (!i || i.invalidated || i.scope !== a.scope) && n(r, a);
			}
		},
		dispose() {
			for (let e of t.values()) e.abort();
			t.clear();
		}
	};
}
var _r = o((() => {
	Qt(), pt(), Xe(), Y(), Xn();
}));
// src/client/actors/client.ts
function vr(e, t) {
	if (e.workspaces !== t.workspaces || e.servers !== t.servers || e.requests !== t.requests) return !1;
	if (e.sites === t.sites) return !0;
	let n = Object.keys(e.sites);
	return n.length === Object.keys(t.sites).length && n.every((n) => e.sites[n].scope === t.sites[n]?.scope && e.sites[n].directory === t.sites[n]?.directory);
}
function yr(e) {
	let t = Ut({
		equal: (e, t) => e.readable === t.readable,
		create: (t, { scope: n }, r) => sr(e, t, n, r)
	}), n = Ut({
		equal: (e, t) => e.scope === t.scope && e.ids === t.ids,
		create: (t, { scope: n, ids: r }, i) => lr(e, n, r, i)
	}), r = Ut({
		equal: dr,
		create: (t, n, r) => pr(e, n, r)
	}), i = Ut({
		equal: (e, t) => e.scope === t.scope,
		create: (t, n, r) => cr(e, n.scope, n.setting, r)
	}), a = gr(e), o = Gn(e), s = [
		Zt(e.observer, {
			paths: [
				["workspaces"],
				["sites"],
				["servers"],
				["requests"]
			],
			select: (e) => e,
			equal: vr
		}, () => {
			let a = e.getState();
			t.sync(new Map([...Mt(a)].map(([e, t]) => [e, {
				scope: t,
				readable: a.servers[t.session].summaries[t.site_id].readable
			}])));
			let o = Object.entries(e.getState().sites).filter(([, e]) => e.indexes.entityIds.length);
			n.sync(new Map(o.map(([e, t]) => [e, {
				scope: t.scope,
				ids: t.indexes.entityIds
			}]))), r.sync(It(e.getState())), i.sync(Lt(e.getState()));
		}),
		Zt(e.observer, {
			paths: [
				["workspaces"],
				["sites"],
				["queries"]
			],
			select: (e) => e,
			equal: (e, t) => e.queries === t.queries && vr(e, t)
		}, a.sync),
		Zt(e.observer, {
			paths: [["requests"]],
			select: (e) => e.requests
		}, o.sync)
	];
	return () => {
		for (let e of s) e();
		for (let e of [
			o,
			a,
			i,
			r,
			n,
			t
		]) e.dispose();
	};
}
function br(e) {
	let t = Fn(), { getState: n, observer: r, dispatch: i } = t, a = /* @__PURE__ */ new Map(), o = 0, s = !1, c = {
		...t,
		clock: e,
		ports: (e) => a.get(e).ports,
		rediscover(e) {
			let t = a.get(e.session);
			t && !s && (i({
				type: "retireSite",
				scope: e
			}), a.set(e.session, { ...t }), l.sync(new Map(a)));
		}
	}, l = Ut({ create: (e, t, n) => or(c, e, n) }), u = yr(c);
	function d(e, t) {
		V(e), z(!s, "disposed"), a.has(e) && f(e), a.set(e, { ports: t }), i({
			type: "session",
			session: e,
			status: "loading"
		}), l.sync(new Map(a));
	}
	function f(e, t = !1) {
		s || (a.delete(e), l.sync(new Map(a)), i({
			type: "session",
			session: e,
			status: t ? "retired" : "offline"
		}));
	}
	return {
		getState: n,
		observer: r,
		connect: d,
		disconnect: f,
		mount(e, t, r = {}) {
			V(e), z(!s && !Object.hasOwn(n().workspaces, e), "invalid_workspace"), St(r), i({
				type: "mount",
				id: e,
				session: t,
				binding: structuredClone(r)
			});
		},
		choose(e, t) {
			let r = n().workspaces[e];
			z(r && !r.binding.site && (!t || n().servers[r.session]?.siteOrder.includes(t)), "invalid_site"), i({
				type: "choose",
				id: e,
				site: t
			});
		},
		navigate(e, t) {
			z(Object.hasOwn(n().workspaces, e), "invalid_workspace"), i({
				type: "navigate",
				id: e,
				intent: structuredClone(t)
			});
		},
		unmount(e) {
			i({
				type: "unmount",
				id: e
			});
		},
		invalidate(e) {
			i({
				type: "invalidate",
				key: e
			});
		},
		submit(e, t, r, a = r.op !== "native") {
			let s = n(), c = s.workspaces[e]?.latestRequestBySlot[t];
			z(!a || !s.requests[c]?.submission, "busy");
			let l = Hn(s, e, r, ++o), u = String(o);
			return i({
				type: "submit",
				id: u,
				workspace: e,
				slot: t,
				ticket: l
			}), u;
		},
		dismiss(e, t) {
			n().workspaces[e] && i({
				type: "dismiss",
				workspace: e,
				slot: t
			});
		},
		dispose() {
			s || (s = !0, l.dispose(), u(), a.clear(), i({ type: "dispose" }));
		}
	};
}
var xr = o((() => {
	Qt(), Xe(), At(), Y(), Ln(), Kn(), hr(), Un(), _r(), ur();
})), Sr = o((() => {
	ct(), pt(), G(), Y(), xt(), At(), xr();
})), Cr, wr = o((() => {
	Ve(), Cr = (e) => e ?? I;
})), Tr = o((() => {
	wr();
})), Er, Dr, Or, kr = o((() => {
	Er = {
		ATTRIBUTE: 1,
		CHILD: 2,
		PROPERTY: 3,
		BOOLEAN_ATTRIBUTE: 4,
		EVENT: 5,
		ELEMENT: 6
	}, Dr = (e) => (...t) => ({
		_$litDirective$: e,
		values: t
	}), Or = class {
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
	};
})), Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr, zr, Br = o((() => {
	Ve(), {I: Ar} = ze, jr = (e) => e, Mr = (e) => e.strings === void 0, Nr = () => document.createComment(""), Pr = (e, t, n) => {
		let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
		if (n === void 0) {
			let t = r.insertBefore(Nr(), i), a = r.insertBefore(Nr(), i);
			n = new Ar(t, a, e, e.options);
		} else {
			let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
			if (o) {
				let t;
				n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
			}
			if (t !== i || o) {
				let e = n._$AA;
				for (; e !== t;) {
					let t = jr(e).nextSibling;
					jr(r).insertBefore(e, i), e = t;
				}
			}
		}
		return n;
	}, Fr = (e, t, n = e) => (e._$AI(t, n), e), Ir = {}, Lr = (e, t = Ir) => e._$AH = t, Rr = (e) => e._$AH, zr = (e) => {
		e._$AR(), e._$AA.remove();
	};
})), Vr, Hr = o((() => {
	Ve(), kr(), Br(), Vr = Dr(class extends Or {
		constructor(e) {
			if (super(e), e.type !== Er.PROPERTY && e.type !== Er.ATTRIBUTE && e.type !== Er.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
			if (!Mr(e)) throw Error("`live` bindings can only contain a single expression");
		}
		render(e) {
			return e;
		}
		update(e, [t]) {
			if (t === De || t === I) return t;
			let n = e.element, r = e.name;
			if (e.type === Er.PROPERTY) {
				if (t === n[r]) return De;
			} else if (e.type === Er.BOOLEAN_ATTRIBUTE) {
				if (!!t === n.hasAttribute(r)) return De;
			} else if (e.type === Er.ATTRIBUTE && n.getAttribute(r) === t + "") return De;
			return Lr(e), t;
		}
	});
})), Ur = o((() => {
	Hr();
}));
// src/ha-controls.ts
function Q(e, t, n = {}) {
	let { className: r = "", label: i, title: a, dialog: o, disabled: s, pressed: c, expanded: l, appearance: u = "outlined" } = n, d = o ? "dialog" : void 0;
	return customElements.get("ha-button") ? F`<ha-button class=${r} appearance=${u} variant=${u === "accent" ? "brand" : "neutral"}
        title=${Cr(a)} aria-label=${Cr(i)} aria-haspopup=${Cr(d)} aria-pressed=${Cr(c)} aria-expanded=${Cr(l)}
        ?disabled=${s} @click=${t}>${i ? F`<span class="button-accessible-name">${i}</span><span aria-hidden="true">${e}</span>` : e}</ha-button>` : F`<button type="button" class=${r} title=${Cr(a)} aria-label=${Cr(i)} aria-haspopup=${Cr(d)}
        aria-pressed=${Cr(c)} aria-expanded=${Cr(l)} ?disabled=${s} @click=${t}>${e}</button>`;
}
function Wr(e, t, n, r, i, a) {
	return customElements.get("ha-select") ? F`<ha-select label=${e} .options=${t} .value=${n || void 0} ?disabled=${i}
        @selected=${(e) => {
		e.detail.value !== void 0 && r(e.detail.value);
	}}></ha-select>` : F`<label class="input">${e}<select .value=${Vr(n)} ?disabled=${i}
        @change=${(e) => r(e.currentTarget.value)}>
        <option value="" disabled ?selected=${!n}>${a}</option>
        ${t.map((e) => F`<option value=${e.value} ?selected=${e.value === n}>${e.label}</option>`)}
      </select></label>`;
}
function Gr(e, t) {
	return t ? Object.hasOwn(Kr, t) ? e(Kr[t]) : t : e("noData");
}
var Kr, qr = o((() => {
	R(), Tr(), Ur(), Kr = {
		off: "lightOff",
		heat: "hvacHeat",
		cool: "hvacCool",
		heat_cool: "hvacHeatCool",
		auto: "hvacAuto",
		dry: "hvacDry",
		fan_only: "hvacFan"
	};
}));
Sr(), qr();
// src/localize.ts
var Jr = {
	en: {
		calcDetails: "Calculation details",
		intervalToday: "Today",
		intervalTomorrow: "Tomorrow",
		intervalAssigned: "Schedule “{name}”",
		intervalHours: "{hours} h",
		intervalMinutes: "{minutes} min",
		intervalInvalidTime: "Choose an end later than the start. Check the end day.",
		intervalMissingDays: "Select at least one start day.",
		intervalMissingName: "Enter a name.",
		intervalSameName: "This name is already in use.",
		intervalMore: "More actions for {name}",
		intervalStart: "From",
		intervalEnd: "To",
		intervalDayLater: "Next day",
		intervalInDays: "In {days} days",
		intervalPreview: "Seven-day preview",
		intervalNow: "Now",
		intervalDefault: "Default",
		intervalMoveUp: "Move up",
		intervalMoveDown: "Move down",
		intervalStartDays: "Start days",
		intervalStartDate: "Start date",
		intervalStartTime: "Start time",
		intervalEndDate: "End date",
		intervalEndTime: "End time",
		intervalEndDay: "End day",
		intervalSameDay: "Same day",
		intervalDaysLater: "+{days} d",
		intervalDuration: "{hours} h {minutes} min",
		intervalUndo: "Undo deletion",
		intervalOnce: "One-time",
		intervalWeekly: "Every week",
		intervalReadOnly: "Advanced recurrence · read only",
		intervalLocal: "Local",
		intervalSystem: "System",
		intervalShared: "Shared on this site",
		intervalLocalSchedule: "Local schedule",
		intervalSystemSchedule: "System schedule",
		intervalSharedSchedule: "Shared schedule",
		intervalConfigure: "Configure",
		intervalConflict: "This data changed while you were editing. Reload it and review your changes.",
		intervalInUse: "This schedule is assigned to a field. Remove the assignment before deleting it.",
		intervalDuplicate: "A schedule with this ID already exists.",
		intervalVariants: "Variants",
		intervalResidents: "Residents",
		intervalUnconfirmed: "Saving has not been confirmed. Check whether the schedule was created.",
		intervalRetryCreate: "The schedule was not found. You can save it again.",
		intervalConfirmShare: "Make this schedule available to other fields of the same type?",
		intervalConfirmDelete: "Delete this schedule?",
		intervalShareChanged: "The schedule changed. Review it before sharing.",
		intervalDiscard: "Discard unsaved changes?",
		intervalDiscardChanges: "Discard changes",
		intervalKeepEditing: "Keep editing",
		intervalDeleteSchedule: "Delete schedule",
		intervalWithout: "No schedule",
		intervalOpen: "Open {name}",
		intervalScheduleFallback: "Schedule unavailable. Using the saved value.",
		intervalInvalidProgram: "The preview is unavailable. Check the interval values and times.",
		intervalCopy: "Make a copy",
		intervalCreateNew: "Create new",
		intervalShare: "Share schedule",
		intervalOptionName: "Resident name",
		intervalEditOption: "Edit {name}",
		intervalRemoveOption: "Remove “{name}”? Saving will delete this resident’s preferences and private schedules.",
		intervalSummer: "Summer",
		intervalWinter: "Winter",
		intervalWorking: "Working hours",
		intervalAfterHours: "After hours",
		intervalDuty: "On duty",
		intervalBreak: "Break",
		intervalAddOption: "Add resident",
		intervalCheckAgain: "Check again",
		intervalNext: "{when} at {time} · {value}",
		intervalLocked: "This field is locked",
		calcMean: "Average",
		calcMinimum: "Minimum",
		calcMaximum: "Maximum",
		calcKnown: "Available readings",
		calcAny: "At least one",
		calcAll: "All",
		calcCommon: "Common value",
		calcSum: "Sum",
		calcCount: "Count",
		calcRange: "Range",
		calcCondition: "Condition",
		calcAnd: "And",
		calcOr: "Or",
		calcNot: "Negation",
		calcRecovery: "Fallback rule",
		calcConstant: "Constant",
		calcThen: "Then branch selected",
		calcElse: "Else branch selected",
		calcFallback: "Fallback used",
		calcDivisionByZero: "Division by zero",
		calcInvalidComparison: "Values cannot be compared",
		calcComparison: "Comparison {operator}",
		calcStep: "Calculation step",
		calcWeight: "Weight {weight}%",
		calcDecisive: "Determines the result",
		calcResult: "Result",
		lockReason: "Why locked · {name}",
		blockedSetting: "Locked setting",
		ruleBlocksWrite: "The write condition evaluated to No.",
		accessAccount: "Home Assistant user",
		accessScopeHint: "These assignments apply in Things. Home Assistant manages dashboard and entity permissions.",
		adminFullAccess: "HA administrator · Full access to all models",
		directGrant: "{permission} · Direct grant to {scope}",
		inheritedFrom: "From {sources}",
		refreshAccess: "Reload assignments",
		accessReviewConflict: "Assignments changed while you were editing. Reload assignments and review them before saving.",
		scheduleReviewConflict: "The schedule changed while you were editing. Reload to replace your draft with the latest schedule.",
		reloadSchedule: "Reload schedule",
		groups: "Groups",
		savedSettings: "Saved settings",
		savedValue: "Saved value",
		targetTemperature: "Target temperature",
		conflictDetails: "Conflict details",
		unusedSettings: "Unused settings",
		conflictSource: "Source",
		conflictExpected: "Expected",
		conflictInitial: "YAML default",
		conflictActive: "Affects the current field",
		conflictInactive: "Stored choice outside the current field value",
		conflictNumber: "Number",
		conflictMin: "Min. {value}",
		conflictMax: "Max. {value}",
		conflictStep: "Step {value}",
		conflictPresetSource: "Preset · {name}",
		conflictScheduleSource: "Schedule · {name}",
		conflictWrongType: "The saved value has the wrong type.",
		conflictUnknownOption: "The saved option is absent from the current model.",
		conflictOutOfRange: "The saved value is outside the YAML limits.",
		conflictOffStep: "The saved value does not match the YAML step.",
		conflictMissingSchedule: "The selected timetable is unavailable.",
		conflictInvalidSchedule: "The timetable does not match the current model.",
		conflictScheduleType: "The timetable type is incompatible with this field.",
		conflictInvalidScheduleCopy: "The individual timetable has rules incompatible with the current field.",
		conflictInvalidValue: "The saved choice is incompatible with the current model.",
		acceptedRecipients: "Accepted by {accepted} of {total}",
		accessRights: "Access rights",
		action: "Action",
		actual: "Actual · {value}",
		actualState: "Actual state",
		addRule: "Add rule",
		addSchedule: "Add schedule",
		apply: "Apply",
		back: "Back",
		backTo: "Back · {name}",
		blocks: "Blocks",
		calculationError: "Calculation error",
		cancel: "Cancel",
		centerGroup: "Center · {name}",
		changeFailed: "Unable to perform the action",
		choose: "Select",
		clearSelection: "Clear selection",
		climate: "Climate",
		close: "Close",
		collapseGroup: "Collapse · {name}",
		commandProblem: "The device could not confirm the command",
		connecting: "Connecting…",
		chooseSite: "Choose site",
		siteGeography: "Geographic site overview",
		siteIllustration: "Site plan overview",
		fitSites: "Fit all sites",
		baseMapUnavailable: "Base map unavailable",
		reportMapIssue: "Report a map issue",
		modeAndSetpoint: "Mode and setpoint",
		controlsAndState: "Controls and status",
		create: "Create",
		currentTemperature: "Current temperature",
		defaultPreset: "Default",
		deleteSchedule: "Check usage and delete",
		detailLevel: "Level of detail",
		detailsFor: "Details · {name}",
		device: "Device",
		deviceCardUnavailable: "Device card unavailable",
		deviceFilter: "Device filter",
		devicePage: "Device page",
		deviceSettingUnsupported: "The device does not support this setting",
		deviceTable: "Device table",
		devices: "Devices",
		diagnostics: "Diagnostics",
		disconnectedModel: "Model connection unavailable",
		done: "Done",
		enableSchedule: "Enable schedule",
		excluded: "excluded",
		excludedRecipients: "Unavailable for changes ({count})",
		expandGroup: "Expand · {name}",
		filter: "Filter",
		filterChanged: "The filter has changed. Close this dialog and open the action again.",
		filterDeviceCount: "Devices: {count}",
		filterPlacedCount: "with locations: {count}",
		filtered: "Filtered",
		frameGroup: "Fit to view · {name}",
		friday: "Fri",
		groupActions: "Group actions · {domain}",
		groupDetails: "About the group",
		groupDetailsFor: "About the group “{name}”",
		groupDevice: "Group / device",
		groupReadings: "Current group readings",
		groupUnavailable: "Group unavailable",
		hierarchyPath: "Hierarchy path",
		hvacAuto: "Auto",
		hvacCool: "Cool",
		hvacDry: "Dry",
		hvacFan: "Fan only",
		hvacHeat: "Heat",
		hvacHeatCool: "Heat and cool",
		individualSchedule: "Individual",
		invalidDiscovery: "Unsupported Things model response",
		invalidGridValue: "Value outside the allowed range or step",
		knownRecipients: "Known for {known} of {total}",
		level: "Level {number}",
		light: "Light",
		lightIsOn: "{label} · {name} · on",
		lightOff: "Off",
		lightOn: "On",
		lightOnShort: "on",
		liveControls: "Controls / data",
		loading: "Loading…",
		lockedByRule: "Changes blocked by a rule",
		loadingDevice: "Loading device…",
		loadingModel: "Loading model…",
		loadingRecipients: "Loading recipients…",
		location: "Location",
		locationOf: "Location · {name}",
		maintenance: "Model maintenance",
		manage: "Controls",
		manual: "Manual",
		map: "Map",
		mapDetail: "Map detail",
		mapLocation: "Location on the plan",
		mapZoom: "Map zoom",
		mapZoomIn: "Zoom in on map",
		mapZoomOut: "Zoom out on map",
		missingModel: "Specify model_id",
		mixedTemperatureUnits: "Different temperature units",
		mixedValues: "Different values",
		mode: "Mode",
		modelIssues: "Incompatible settings · {conflicts} · Unused · {unused}",
		modelNode: "Model node",
		monday: "Mon",
		more: "Details",
		moreInHA: "More in HA",
		nearby: "Nearby devices",
		nearbyCount: "Nearby devices: {count}",
		newMode: "New mode",
		newSetpoint: "New setpoint",
		no: "No",
		noAccess: "No access",
		noCommonGrid: "No shared setpoint range",
		noCommonMode: "No shared climate mode",
		noData: "No data",
		noDeviceData: "No device data is available.",
		noFilteredGroupDevices: "No devices in this group match the current filter.",
		noFilteredTreeDevices: "No devices in this tree match the current filter.",
		noGroup: "No group",
		noGroupDevicesOnPlan: "No devices in the selected group match the current filter on this plan.",
		noHierarchies: "No hierarchies available",
		noMapDevices: "No devices on the plan match this filter.",
		noNodeData: "This node has no available settings or states.",
		noReading: "No reading",
		noRecipients: "No eligible recipients",
		nodeUnavailable: "Node unavailable",
		notWritable: "Changes unavailable",
		onPlan: "On the plan · {name}",
		openEntity: "Open entity",
		openEntityFor: "Open entity · {name}",
		operatingConditions: "Operating conditions",
		parentGroup: "Up one level",
		parentGroupFor: "Up one level · {name}",
		pathToGroup: "Path to group",
		plan: "Plan",
		planUnavailable: "Plan unavailable",
		preset: "Preset",
		presetName: "Preset name",
		problem: "Problem",
		problemPresent: "Problem detected",
		readAccess: "Read",
		reading: "Reading",
		readingError: "Reading error",
		readings: "Readings",
		recipientListUnavailable: "Recipient list unavailable",
		recipients: "Recipients",
		recipientsChanged: "The recipients, permissions or limits changed. Review the updated action before applying.",
		confirmGroupReview: "Confirm updated action",
		recipientsCount: "Recipients · {count}",
		recipientsRefreshFailed: "Unable to refresh recipients",
		refreshModel: "Refresh the model data and try again",
		rejectedChange: "Change rejected",
		rejectedChanges: "Rejected changes",
		rejectedFields: "Rejected fields · {fields}",
		remove: "Remove",
		requestState: "Request · {value}",
		reset: "Reset",
		resetInIntegration: "Reset and cleanup are available in the integration options.",
		retry: "Retry",
		returnManual: "Return to manual",
		returnShared: "Return to shared",
		ruleDays: "Days",
		ruleEnabled: "Enabled",
		ruleTime: "Time",
		ruleValue: "Value",
		saturday: "Sat",
		save: "Save",
		saveAccess: "Save permissions",
		saveForField: "Save for this field",
		saved: "Saved",
		savedMode: "Saved mode",
		savedModes: "Saved modes",
		savedRequest: "Saved request",
		savedRequests: "Saved requests",
		savedSetpoint: "Saved setpoint",
		savedSetpoints: "Saved setpoints",
		savedSettingUnsupported: "The device does not support the saved setting",
		saving: "Saving…",
		schedule: "Schedule",
		scheduleBoolean: "On / off",
		scheduleDeleteQuestion: "Delete {name}?",
		scheduleEnum: "List of values",
		scheduleFor: "Schedule · {name}",
		scheduleName: "Schedule name",
		scheduleNeeded: "Install Easy Schedule to edit the schedule.",
		scheduleOptions: "Values separated by commas",
		scheduleRule: "Rule {number}",
		scheduleType: "Value type",
		scheduleUsage: "Schedule usage",
		scheduled: "Scheduled",
		selectGroup: "Select · {name}",
		selectMode: "Select mode",
		sensor: "Sensor",
		setpoint: "Setpoint",
		setpointValue: "Setpoint · {value}",
		settings: "Settings",
		settingsRefusedFor: "refused for {count}",
		settingsSavedFor: "Settings saved for {count} of {total} controls",
		setup: "Settings",
		sharedSchedules: "Shared schedules",
		singleTemperatureUnit: "Select a group with one temperature unit.",
		sourceFor: "Source · {name}",
		state: "Status",
		stepFrom: "step {step} from {min}",
		storageReview: "Storage requires review",
		sunday: "Sun",
		table: "Table",
		temperature: "Temperature",
		temperatureHint: "{min}–{max} {unit} · step {step}",
		temperatureSet: "Set temperature",
		temporarilyUnavailable: "Changes temporarily unavailable",
		thermometer: "Thermometer",
		thursday: "Thu",
		tree: "Tree",
		tuesday: "Tue",
		turnOff: "Turn off",
		turnOn: "Turn on",
		unassigned: "Unassigned",
		unavailableFilter: "{id} · unavailable",
		unavailableReadings: "Readings unavailable",
		unconfirmedSave: "Saving was not confirmed. Check readings before retrying.",
		unsupportedMode: "The device does not support this mode",
		updateCount: "Devices updated: {count}",
		view: "View",
		viewLabel: "View",
		viewSettings: "View settings",
		waiting: "Waiting for response…",
		waitingForDevice: "Waiting for device confirmation",
		wednesday: "Wed",
		wholeGroupNotice: "Changes apply to the entire group, including devices outside the filter.",
		wholeModel: "Entire model",
		yes: "Yes",
		zoomIn: "Zoom in",
		zoomOut: "Zoom out"
	},
	ru: {
		calcDetails: "Подробности расчёта",
		intervalToday: "Сегодня",
		intervalTomorrow: "Завтра",
		intervalAssigned: "Расписание «{name}»",
		intervalHours: "{hours} ч",
		intervalMinutes: "{minutes} мин",
		intervalInvalidTime: "Окончание должно быть позже начала. Проверьте день окончания.",
		intervalMissingDays: "Выберите хотя бы один день начала.",
		intervalMissingName: "Введите имя.",
		intervalSameName: "Такое имя уже есть в списке.",
		intervalMore: "Другие действия для {name}",
		intervalStart: "С",
		intervalEnd: "До",
		intervalDayLater: "На следующий день",
		intervalInDays: "Через {days} дн.",
		intervalPreview: "Предпросмотр на 7 дней",
		intervalNow: "Сейчас",
		intervalDefault: "По умолчанию",
		intervalMoveUp: "Поднять",
		intervalMoveDown: "Опустить",
		intervalStartDays: "Дни начала",
		intervalStartDate: "Дата начала",
		intervalStartTime: "Время начала",
		intervalEndDate: "Дата окончания",
		intervalEndTime: "Время окончания",
		intervalEndDay: "День окончания",
		intervalSameDay: "В тот же день",
		intervalDaysLater: "+{days} дн.",
		intervalDuration: "{hours} ч {minutes} мин",
		intervalUndo: "Отменить удаление",
		intervalOnce: "Разовый",
		intervalWeekly: "Еженедельный",
		intervalReadOnly: "Сложный повтор · только просмотр",
		intervalLocal: "Локальные",
		intervalSystem: "Системные",
		intervalShared: "Общие для объекта",
		intervalLocalSchedule: "Локальное расписание",
		intervalSystemSchedule: "Системное расписание",
		intervalSharedSchedule: "Общее расписание",
		intervalConfigure: "Настройка",
		intervalConflict: "Данные изменились во время редактирования. Обновите их и проверьте изменения.",
		intervalInUse: "Расписание назначено полю. Сначала снимите назначение.",
		intervalDuplicate: "Расписание с таким идентификатором уже существует.",
		intervalVariants: "Варианты",
		intervalResidents: "Жильцы",
		intervalUnconfirmed: "Сохранение не подтверждено. Проверьте, создалось ли расписание.",
		intervalRetryCreate: "Расписание не найдено. Можно повторить сохранение.",
		intervalConfirmShare: "Сделать расписание доступным другим полям этого типа?",
		intervalConfirmDelete: "Удалить это расписание?",
		intervalShareChanged: "Расписание изменилось. Проверьте его перед тем, как сделать общим.",
		intervalDiscard: "Отбросить несохранённые изменения?",
		intervalDiscardChanges: "Отбросить изменения",
		intervalKeepEditing: "Продолжить редактирование",
		intervalDeleteSchedule: "Удалить расписание",
		intervalWithout: "Без расписания",
		intervalOpen: "Открыть «{name}»",
		intervalScheduleFallback: "Расписание временно недоступно. Действует сохранённое значение.",
		intervalInvalidProgram: "Предпросмотр недоступен. Проверьте время и значения интервалов.",
		intervalCopy: "Создать копию",
		intervalCreateNew: "Создать новое",
		intervalShare: "Сделать общим",
		intervalOptionName: "Имя жильца",
		intervalEditOption: "Изменить «{name}»",
		intervalRemoveOption: "Удалить «{name}»? При сохранении будут удалены все связанные настройки и личные расписания этого жильца.",
		intervalSummer: "Лето",
		intervalWinter: "Зима",
		intervalWorking: "Рабочее время",
		intervalAfterHours: "Нерабочее время",
		intervalDuty: "Дежурство",
		intervalBreak: "Перерыв",
		intervalAddOption: "Добавить жильца",
		intervalCheckAgain: "Проверить снова",
		intervalNext: "{when} в {time} · {value}",
		intervalLocked: "Поле заблокировано",
		calcMean: "Среднее",
		calcMinimum: "Минимум",
		calcMaximum: "Максимум",
		calcKnown: "Доступные показания",
		calcAny: "Хотя бы одно",
		calcAll: "Все",
		calcCommon: "Общее значение",
		calcSum: "Сумма",
		calcCount: "Количество",
		calcRange: "Диапазон",
		calcCondition: "Условие",
		calcAnd: "И",
		calcOr: "Или",
		calcNot: "Отрицание",
		calcRecovery: "Резервное правило",
		calcConstant: "Константа",
		calcThen: "Выбрана ветвь «если»",
		calcElse: "Выбрана ветвь «иначе»",
		calcFallback: "Использовано резервное значение",
		calcDivisionByZero: "Деление на ноль",
		calcInvalidComparison: "Значения нельзя сравнить",
		calcComparison: "Сравнение {operator}",
		calcStep: "Шаг расчёта",
		calcWeight: "Вес {weight} %",
		calcDecisive: "Определяет результат",
		calcResult: "Результат",
		lockReason: "Почему заблокировано · {name}",
		blockedSetting: "Настройка заблокирована",
		ruleBlocksWrite: "Условие изменения настройки не выполнено.",
		accessAccount: "Пользователь Home Assistant",
		accessScopeHint: "Назначения действуют в Things. Правами на дашборды и сущности управляет Home Assistant.",
		adminFullAccess: "Администратор HA · Полный доступ ко всем моделям",
		directGrant: "{permission} · Прямое назначение для «{scope}»",
		inheritedFrom: "От: {sources}",
		refreshAccess: "Обновить назначения",
		accessReviewConflict: "Назначения изменились. Обновите их и проверьте права перед сохранением.",
		scheduleReviewConflict: "Расписание изменилось во время редактирования. Загрузите актуальное расписание, чтобы заменить черновик.",
		reloadSchedule: "Загрузить расписание заново",
		groups: "Группы",
		savedSettings: "Сохранённые настройки",
		savedValue: "Сохранённое значение",
		targetTemperature: "Уставка",
		conflictDetails: "Подробности конфликтов",
		unusedSettings: "Неиспользуемые настройки",
		conflictSource: "Источник",
		conflictExpected: "Ожидается",
		conflictInitial: "Начальное значение в YAML",
		conflictActive: "Влияет на текущее поле",
		conflictInactive: "Сохранённый выбор сейчас не используется",
		conflictNumber: "Число",
		conflictMin: "Мин. {value}",
		conflictMax: "Макс. {value}",
		conflictStep: "Шаг {value}",
		conflictPresetSource: "Пресет · {name}",
		conflictScheduleSource: "Расписание · {name}",
		conflictWrongType: "Тип сохранённого значения не подходит полю.",
		conflictUnknownOption: "Сохранённого варианта нет в текущей модели.",
		conflictOutOfRange: "Сохранённое значение выходит за границы из YAML.",
		conflictOffStep: "Сохранённое значение не соответствует шагу из YAML.",
		conflictMissingSchedule: "Выбранное расписание недоступно.",
		conflictInvalidSchedule: "Расписание несовместимо с текущей моделью.",
		conflictScheduleType: "Тип расписания несовместим с этим полем.",
		conflictInvalidScheduleCopy: "Правила индивидуального расписания несовместимы с текущим полем.",
		conflictInvalidValue: "Сохранённый выбор несовместим с текущей моделью.",
		acceptedRecipients: "Настройку примут {accepted} из {total}",
		accessRights: "Права доступа",
		action: "Действие",
		actual: "Фактически · {value}",
		actualState: "Фактическое состояние",
		addRule: "Добавить правило",
		addSchedule: "Добавить расписание",
		apply: "Применить",
		back: "Назад",
		backTo: "Назад · {name}",
		blocks: "Блоки",
		calculationError: "Ошибка вычисления",
		cancel: "Отмена",
		centerGroup: "Центрировать · {name}",
		changeFailed: "Не удалось выполнить действие",
		choose: "Выберите",
		clearSelection: "Снять выбор",
		climate: "Климат",
		close: "Закрыть",
		collapseGroup: "Свернуть · {name}",
		commandProblem: "Проблема с выполнением команды",
		connecting: "Подключение…",
		chooseSite: "Выбрать объект",
		siteGeography: "Географический обзор объектов",
		siteIllustration: "Объекты на схеме",
		fitSites: "Показать все объекты",
		baseMapUnavailable: "Подложка карты недоступна",
		reportMapIssue: "Сообщить об ошибке на карте",
		modeAndSetpoint: "Режим и уставка",
		controlsAndState: "Управление и состояние",
		create: "Создать",
		currentTemperature: "Текущая температура",
		defaultPreset: "Обычный",
		deleteSchedule: "Проверить использование и удалить",
		detailLevel: "Детализация",
		detailsFor: "Подробнее · {name}",
		device: "Устройство",
		deviceCardUnavailable: "Карточка устройства недоступна",
		deviceFilter: "Фильтр устройств",
		devicePage: "Страница устройства",
		deviceSettingUnsupported: "Устройство не поддерживает эту настройку",
		deviceTable: "Таблица устройств",
		devices: "Устройства",
		diagnostics: "Диагностика",
		disconnectedModel: "Нет соединения с моделью",
		done: "Готово",
		enableSchedule: "Включить расписание",
		excluded: "пропущено",
		excludedRecipients: "Недоступны для изменения ({count})",
		expandGroup: "Развернуть · {name}",
		filter: "Фильтр",
		filterChanged: "Фильтр изменился. Закройте окно и откройте действие снова.",
		filterDeviceCount: "Устройств: {count}",
		filterPlacedCount: "с координатами: {count}",
		filtered: "с учётом фильтра",
		frameGroup: "Развернуть · {name}",
		friday: "Пт",
		groupActions: "Групповые действия · {domain}",
		groupDetails: "Подробнее о группе",
		groupDetailsFor: "Подробнее о группе «{name}»",
		groupDevice: "Группа / устройство",
		groupReadings: "Показания текущей группы",
		groupUnavailable: "Группа недоступна",
		hierarchyPath: "Путь в иерархии",
		hvacAuto: "Авто",
		hvacCool: "Охлаждение",
		hvacDry: "Осушение",
		hvacFan: "Вентиляция",
		hvacHeat: "Обогрев",
		hvacHeatCool: "Обогрев и охлаждение",
		individualSchedule: "Индивидуальное",
		invalidDiscovery: "Ответ модели Things не поддерживается",
		invalidGridValue: "Значение вне доступного диапазона или шага",
		knownRecipients: "Известно для {known} из {total}",
		level: "Уровень {number}",
		light: "Свет",
		lightIsOn: "{label} · {name} · включён",
		lightOff: "Выкл.",
		lightOn: "Вкл.",
		lightOnShort: "вкл.",
		liveControls: "Управление / данные",
		loading: "Загрузка…",
		lockedByRule: "Изменение заблокировано правилом",
		loadingDevice: "Загрузка устройства…",
		loadingModel: "Загрузка модели…",
		loadingRecipients: "Загрузка получателей…",
		location: "Расположение",
		locationOf: "Расположение · {name}",
		maintenance: "Обслуживание модели",
		manage: "Управление",
		manual: "Вручную",
		map: "Карта",
		mapDetail: "Детализация карты",
		mapLocation: "Положение на плане",
		mapZoom: "Масштаб карты",
		mapZoomIn: "Приблизить карту",
		mapZoomOut: "Отдалить карту",
		missingModel: "Укажите model_id",
		mixedTemperatureUnits: "Разные единицы температуры",
		mixedValues: "Разные значения",
		mode: "Режим",
		modelIssues: "Несовместимые настройки · {conflicts} · Неиспользуемые · {unused}",
		modelNode: "Узел модели",
		monday: "Пн",
		more: "Подробнее",
		moreInHA: "Подробнее в HA",
		nearby: "Устройства рядом",
		nearbyCount: "Устройств рядом: {count}",
		newMode: "Новый режим",
		newSetpoint: "Новая уставка",
		no: "Нет",
		noAccess: "Нет доступа",
		noCommonGrid: "Общая сетка уставок недоступна",
		noCommonMode: "Общий режим климата недоступен",
		noData: "Нет данных",
		noDeviceData: "Нет доступных данных устройства.",
		noFilteredGroupDevices: "В этой группе нет устройств по текущему отбору.",
		noFilteredTreeDevices: "В этом дереве нет устройств по текущему отбору.",
		noGroup: "Без группы",
		noGroupDevicesOnPlan: "На этом плане нет устройств выбранной группы по текущему отбору.",
		noHierarchies: "Нет доступных иерархий",
		noMapDevices: "По этому фильтру нет устройств на плане.",
		noNodeData: "У этого узла нет доступных настроек и состояний.",
		noReading: "Нет показаний",
		noRecipients: "Нет доступных получателей",
		nodeUnavailable: "Узел недоступен",
		notWritable: "Изменение недоступно",
		onPlan: "На плане · {name}",
		openEntity: "Открыть сущность",
		openEntityFor: "Открыть сущность · {name}",
		operatingConditions: "Условия работы",
		parentGroup: "На уровень выше",
		parentGroupFor: "На уровень выше · {name}",
		pathToGroup: "Путь к группе",
		plan: "План",
		planUnavailable: "План недоступен",
		preset: "Набор настроек",
		presetName: "Имя набора настроек",
		problem: "Проблема",
		problemPresent: "Есть проблема",
		readAccess: "Чтение",
		reading: "Показание",
		readingError: "Ошибка показания",
		readings: "Показатели",
		recipientListUnavailable: "Список получателей недоступен",
		recipients: "Получатели",
		recipientsChanged: "Получатели, права или ограничения изменились. Проверьте обновлённое действие перед применением.",
		confirmGroupReview: "Подтвердить обновлённое действие",
		recipientsCount: "Получатели · {count}",
		recipientsRefreshFailed: "Не удалось обновить получателей",
		refreshModel: "Загрузите актуальные данные модели и повторите действие",
		rejectedChange: "Изменение отклонено",
		rejectedChanges: "Отклонённые изменения",
		rejectedFields: "Отклонены поля · {fields}",
		remove: "Удалить",
		requestState: "Запрос · {value}",
		reset: "Сбросить",
		resetInIntegration: "Сброс и очистка доступны в параметрах интеграции.",
		retry: "Повторить",
		returnManual: "Вернуться к ручному",
		returnShared: "Вернуть общие правила",
		ruleDays: "Дни",
		ruleEnabled: "Включено",
		ruleTime: "Время",
		ruleValue: "Значение",
		saturday: "Сб",
		save: "Сохранить",
		saveAccess: "Сохранить права",
		saveForField: "Сохранить для этого поля",
		saved: "Сохранено",
		savedMode: "Сохранённый режим",
		savedModes: "Сохранённые режимы",
		savedRequest: "Сохранённый запрос",
		savedRequests: "Сохранённые запросы",
		savedSetpoint: "Сохранённая уставка",
		savedSetpoints: "Сохранённые уставки",
		savedSettingUnsupported: "Сохранённая настройка не поддерживается устройством",
		saving: "Сохраняем…",
		schedule: "Расписание",
		scheduleBoolean: "Вкл. / выкл.",
		scheduleDeleteQuestion: "Удалить {name}?",
		scheduleEnum: "Список значений",
		scheduleFor: "Расписание · {name}",
		scheduleName: "Имя расписания",
		scheduleNeeded: "Подключите Easy Schedule для редактирования расписания.",
		scheduleOptions: "Значения через запятую",
		scheduleRule: "Правило {number}",
		scheduleType: "Тип значения",
		scheduleUsage: "Использование расписания",
		scheduled: "По расписанию",
		selectGroup: "Выбрать · {name}",
		selectMode: "Выбрать режим",
		sensor: "Датчик",
		setpoint: "Уставка",
		setpointValue: "Уставка · {value}",
		settings: "Настройки",
		settingsRefusedFor: "отклонены для {count}",
		settingsSavedFor: "Настройки сохранены для {count} из {total} контролов",
		setup: "Настройка",
		sharedSchedules: "Общие расписания",
		singleTemperatureUnit: "Выберите группу с одной единицей температуры.",
		sourceFor: "Источник · {name}",
		state: "Состояние",
		stepFrom: "шаг {step} от {min}",
		storageReview: "Хранилище требует проверки",
		sunday: "Вс",
		table: "Таблица",
		temperature: "Температура",
		temperatureHint: "{min}–{max} {unit} · шаг {step}",
		temperatureSet: "Задать температуру",
		temporarilyUnavailable: "Изменение временно недоступно",
		thermometer: "Термометр",
		thursday: "Чт",
		tree: "Дерево",
		tuesday: "Вт",
		turnOff: "Выключить",
		turnOn: "Включить",
		unassigned: "Без назначения",
		unavailableFilter: "{id} · недоступна",
		unavailableReadings: "Показатели недоступны",
		unconfirmedSave: "Сохранение не подтверждено. Проверьте показания перед новой попыткой.",
		unsupportedMode: "Режим не поддерживается устройством",
		updateCount: "Обновлено устройств: {count}",
		view: "Вид",
		viewLabel: "Представление",
		viewSettings: "Настройки представления",
		waiting: "Ожидание ответа…",
		waitingForDevice: "Ждём подтверждения устройства",
		wednesday: "Ср",
		wholeGroupNotice: "Изменения действуют на всю группу, включая устройства за пределами отбора.",
		wholeModel: "Вся модель",
		yes: "Да",
		zoomIn: "Приблизить",
		zoomOut: "Отдалить"
	},
	uk: {
		calcDetails: "Деталі розрахунку",
		intervalToday: "Сьогодні",
		intervalTomorrow: "Завтра",
		intervalAssigned: "Розклад «{name}»",
		intervalHours: "{hours} год",
		intervalMinutes: "{minutes} хв",
		intervalInvalidTime: "Завершення має бути пізніше за початок. Перевірте день завершення.",
		intervalMissingDays: "Виберіть принаймні один день початку.",
		intervalMissingName: "Введіть ім’я.",
		intervalSameName: "Таке ім’я вже є в списку.",
		intervalMore: "Інші дії для {name}",
		intervalStart: "З",
		intervalEnd: "До",
		intervalDayLater: "Наступного дня",
		intervalInDays: "Через {days} дн.",
		intervalPreview: "Перегляд на 7 днів",
		intervalNow: "Зараз",
		intervalDefault: "За замовчуванням",
		intervalMoveUp: "Підняти",
		intervalMoveDown: "Опустити",
		intervalStartDays: "Дні початку",
		intervalStartDate: "Дата початку",
		intervalStartTime: "Час початку",
		intervalEndDate: "Дата завершення",
		intervalEndTime: "Час завершення",
		intervalEndDay: "День завершення",
		intervalSameDay: "Того самого дня",
		intervalDaysLater: "+{days} дн.",
		intervalDuration: "{hours} год {minutes} хв",
		intervalUndo: "Скасувати видалення",
		intervalOnce: "Одноразовий",
		intervalWeekly: "Щотижневий",
		intervalReadOnly: "Складний повтор · лише перегляд",
		intervalLocal: "Локальні",
		intervalSystem: "Системні",
		intervalShared: "Спільні для об’єкта",
		intervalLocalSchedule: "Локальний розклад",
		intervalSystemSchedule: "Системний розклад",
		intervalSharedSchedule: "Спільний розклад",
		intervalConfigure: "Налаштування",
		intervalConflict: "Дані змінилися під час редагування. Оновіть їх і перевірте зміни.",
		intervalInUse: "Розклад призначено полю. Спочатку зніміть призначення.",
		intervalDuplicate: "Розклад із таким ідентифікатором уже існує.",
		intervalVariants: "Варіанти",
		intervalResidents: "Мешканці",
		intervalUnconfirmed: "Збереження не підтверджено. Перевірте, чи створено розклад.",
		intervalRetryCreate: "Розклад не знайдено. Можна повторити збереження.",
		intervalConfirmShare: "Зробити розклад доступним для інших полів цього типу?",
		intervalConfirmDelete: "Видалити цей розклад?",
		intervalShareChanged: "Розклад змінився. Перевірте його, перш ніж зробити спільним.",
		intervalDiscard: "Скасувати незбережені зміни?",
		intervalDiscardChanges: "Відкинути зміни",
		intervalKeepEditing: "Продовжити редагування",
		intervalDeleteSchedule: "Видалити розклад",
		intervalWithout: "Без розкладу",
		intervalOpen: "Відкрити «{name}»",
		intervalScheduleFallback: "Розклад тимчасово недоступний. Діє збережене значення.",
		intervalInvalidProgram: "Попередній перегляд недоступний. Перевірте час і значення інтервалів.",
		intervalCopy: "Створити копію",
		intervalCreateNew: "Створити новий",
		intervalShare: "Зробити спільним",
		intervalOptionName: "Ім’я мешканця",
		intervalEditOption: "Змінити «{name}»",
		intervalRemoveOption: "Видалити «{name}»? Після збереження буде видалено всі пов’язані налаштування й особисті розклади цього мешканця.",
		intervalSummer: "Літо",
		intervalWinter: "Зима",
		intervalWorking: "Робочий час",
		intervalAfterHours: "Неробочий час",
		intervalDuty: "Чергування",
		intervalBreak: "Перерва",
		intervalAddOption: "Додати мешканця",
		intervalCheckAgain: "Перевірити знову",
		intervalNext: "{when} о {time} · {value}",
		intervalLocked: "Поле заблоковано",
		calcMean: "Середнє",
		calcMinimum: "Мінімум",
		calcMaximum: "Максимум",
		calcKnown: "Доступні показники",
		calcAny: "Хоча б один",
		calcAll: "Усі",
		calcCommon: "Спільне значення",
		calcSum: "Сума",
		calcCount: "Кількість",
		calcRange: "Діапазон",
		calcCondition: "Умова",
		calcAnd: "І",
		calcOr: "Або",
		calcNot: "Заперечення",
		calcRecovery: "Резервне правило",
		calcConstant: "Константа",
		calcThen: "Вибрано гілку «якщо»",
		calcElse: "Вибрано гілку «інакше»",
		calcFallback: "Використано резервне значення",
		calcDivisionByZero: "Ділення на нуль",
		calcInvalidComparison: "Значення неможливо порівняти",
		calcComparison: "Порівняння {operator}",
		calcStep: "Крок розрахунку",
		calcWeight: "Вага {weight} %",
		calcDecisive: "Визначає результат",
		calcResult: "Результат",
		lockReason: "Чому заблоковано · {name}",
		blockedSetting: "Налаштування заблоковано",
		ruleBlocksWrite: "Умову зміни налаштування не виконано.",
		accessAccount: "Користувач Home Assistant",
		accessScopeHint: "Призначення діють у Things. Правами на панелі й сутності керує Home Assistant.",
		adminFullAccess: "Адміністратор HA · Повний доступ до всіх моделей",
		directGrant: "{permission} · Пряме призначення для «{scope}»",
		inheritedFrom: "Від: {sources}",
		refreshAccess: "Оновити призначення",
		accessReviewConflict: "Призначення змінилися. Оновіть їх і перевірте права перед збереженням.",
		scheduleReviewConflict: "Розклад змінився під час редагування. Завантажте актуальний розклад, щоб замінити чернетку.",
		reloadSchedule: "Завантажити розклад знову",
		groups: "Групи",
		savedSettings: "Збережені налаштування",
		savedValue: "Збережене значення",
		targetTemperature: "Уставка",
		conflictDetails: "Подробиці конфліктів",
		unusedSettings: "Невикористані налаштування",
		conflictSource: "Джерело",
		conflictExpected: "Очікується",
		conflictInitial: "Початкове значення в YAML",
		conflictActive: "Впливає на поточне поле",
		conflictInactive: "Збережений вибір зараз не використовується",
		conflictNumber: "Число",
		conflictMin: "Мін. {value}",
		conflictMax: "Макс. {value}",
		conflictStep: "Крок {value}",
		conflictPresetSource: "Набір · {name}",
		conflictScheduleSource: "Розклад · {name}",
		conflictWrongType: "Тип збереженого значення не підходить полю.",
		conflictUnknownOption: "Збереженого варіанта немає в поточній моделі.",
		conflictOutOfRange: "Збережене значення виходить за межі з YAML.",
		conflictOffStep: "Збережене значення не відповідає кроку з YAML.",
		conflictMissingSchedule: "Вибраний розклад недоступний.",
		conflictInvalidSchedule: "Розклад несумісний із поточною моделлю.",
		conflictScheduleType: "Тип розкладу несумісний із цим полем.",
		conflictInvalidScheduleCopy: "Правила індивідуального розкладу несумісні з поточним полем.",
		conflictInvalidValue: "Збережений вибір несумісний із поточною моделлю.",
		acceptedRecipients: "Налаштування приймуть {accepted} із {total}",
		accessRights: "Права доступу",
		action: "Дія",
		actual: "Фактично · {value}",
		actualState: "Фактичний стан",
		addRule: "Додати правило",
		addSchedule: "Додати розклад",
		apply: "Застосувати",
		back: "Назад",
		backTo: "Назад · {name}",
		blocks: "Блоки",
		calculationError: "Помилка обчислення",
		cancel: "Скасувати",
		centerGroup: "Центрувати · {name}",
		changeFailed: "Не вдалося виконати дію",
		choose: "Виберіть",
		clearSelection: "Очистити вибір",
		climate: "Клімат",
		close: "Закрити",
		collapseGroup: "Згорнути · {name}",
		commandProblem: "Проблема з виконанням команди",
		connecting: "Підключення…",
		chooseSite: "Вибрати об’єкт",
		siteGeography: "Географічний огляд об’єктів",
		siteIllustration: "Об’єкти на схемі",
		fitSites: "Показати всі об’єкти",
		baseMapUnavailable: "Підкладка мапи недоступна",
		reportMapIssue: "Повідомити про помилку на мапі",
		modeAndSetpoint: "Режим і уставка",
		controlsAndState: "Керування і стан",
		create: "Створити",
		currentTemperature: "Поточна температура",
		defaultPreset: "Типовий",
		deleteSchedule: "Перевірити використання й видалити",
		detailLevel: "Рівень деталізації",
		detailsFor: "Докладніше · {name}",
		device: "Пристрій",
		deviceCardUnavailable: "Картка пристрою недоступна",
		deviceFilter: "Фільтр пристроїв",
		devicePage: "Сторінка пристрою",
		deviceSettingUnsupported: "Пристрій не підтримує це налаштування",
		deviceTable: "Таблиця пристроїв",
		devices: "Пристрої",
		diagnostics: "Діагностика",
		disconnectedModel: "Немає зв’язку з моделлю",
		done: "Готово",
		enableSchedule: "Увімкнути розклад",
		excluded: "пропущено",
		excludedRecipients: "Недоступні для зміни ({count})",
		expandGroup: "Розгорнути · {name}",
		filter: "Фільтр",
		filterChanged: "Фільтр змінився. Закрийте вікно й відкрийте дію знову.",
		filterDeviceCount: "Пристроїв: {count}",
		filterPlacedCount: "з координатами: {count}",
		filtered: "з урахуванням фільтра",
		frameGroup: "Умістити на карті · {name}",
		friday: "Пт",
		groupActions: "Групові дії · {domain}",
		groupDetails: "Про групу",
		groupDetailsFor: "Про групу «{name}»",
		groupDevice: "Група / пристрій",
		groupReadings: "Показники поточної групи",
		groupUnavailable: "Група недоступна",
		hierarchyPath: "Шлях в ієрархії",
		hvacAuto: "Авто",
		hvacCool: "Охолодження",
		hvacDry: "Осушення",
		hvacFan: "Вентиляція",
		hvacHeat: "Обігрів",
		hvacHeatCool: "Обігрів та охолодження",
		individualSchedule: "Індивідуальний",
		invalidDiscovery: "Відповідь моделі Things не підтримується",
		invalidGridValue: "Значення поза дозволеним діапазоном або кроком",
		knownRecipients: "Відомо для {known} із {total}",
		level: "Рівень {number}",
		light: "Світло",
		lightIsOn: "{label} · {name} · увімкнено",
		lightOff: "Вимк.",
		lightOn: "Увімк.",
		lightOnShort: "увімк.",
		liveControls: "Керування / дані",
		loading: "Завантаження…",
		lockedByRule: "Зміну заблоковано правилом",
		loadingDevice: "Завантаження пристрою…",
		loadingModel: "Завантаження моделі…",
		loadingRecipients: "Завантаження отримувачів…",
		location: "Розташування",
		locationOf: "Розташування · {name}",
		maintenance: "Обслуговування моделі",
		manage: "Керування",
		manual: "Вручну",
		map: "Карта",
		mapDetail: "Деталізація мапи",
		mapLocation: "Розташування на плані",
		mapZoom: "Масштаб карти",
		mapZoomIn: "Наблизити мапу",
		mapZoomOut: "Віддалити мапу",
		missingModel: "Укажіть model_id",
		mixedTemperatureUnits: "Різні одиниці температури",
		mixedValues: "Різні значення",
		mode: "Режим",
		modelIssues: "Несумісні налаштування · {conflicts} · Невикористані · {unused}",
		modelNode: "Вузол моделі",
		monday: "Пн",
		more: "Докладніше",
		moreInHA: "Докладніше в HA",
		nearby: "Пристрої поруч",
		nearbyCount: "Пристроїв поруч: {count}",
		newMode: "Новий режим",
		newSetpoint: "Нова задана температура",
		no: "Ні",
		noAccess: "Немає доступу",
		noCommonGrid: "Спільний діапазон заданих температур недоступний",
		noCommonMode: "Спільний режим клімату недоступний",
		noData: "Немає даних",
		noDeviceData: "Немає доступних даних пристрою.",
		noFilteredGroupDevices: "У цій групі немає пристроїв за поточним фільтром.",
		noFilteredTreeDevices: "У цьому дереві немає пристроїв за поточним фільтром.",
		noGroup: "Без групи",
		noGroupDevicesOnPlan: "На цьому плані немає пристроїв вибраної групи за поточним фільтром.",
		noHierarchies: "Немає доступних ієрархій",
		noMapDevices: "На плані немає пристроїв за цим фільтром.",
		noNodeData: "Для цього вузла немає доступних налаштувань і станів.",
		noReading: "Немає показників",
		noRecipients: "Немає доступних отримувачів",
		nodeUnavailable: "Вузол недоступний",
		notWritable: "Зміна недоступна",
		onPlan: "На плані · {name}",
		openEntity: "Відкрити сутність",
		openEntityFor: "Відкрити сутність · {name}",
		operatingConditions: "Умови роботи",
		parentGroup: "На рівень вище",
		parentGroupFor: "На рівень вище · {name}",
		pathToGroup: "Шлях до групи",
		plan: "План",
		planUnavailable: "План недоступний",
		preset: "Набір налаштувань",
		presetName: "Назва набору налаштувань",
		problem: "Проблема",
		problemPresent: "Є проблема",
		readAccess: "Перегляд",
		reading: "Показник",
		readingError: "Помилка показання",
		readings: "Показники",
		recipientListUnavailable: "Список одержувачів недоступний",
		recipients: "Отримувачі",
		recipientsChanged: "Одержувачі, права або обмеження змінилися. Перевірте оновлену дію перед застосуванням.",
		confirmGroupReview: "Підтвердити оновлену дію",
		recipientsCount: "Отримувачі · {count}",
		recipientsRefreshFailed: "Не вдалося оновити одержувачів",
		refreshModel: "Оновіть дані моделі й повторіть дію",
		rejectedChange: "Зміну відхилено",
		rejectedChanges: "Відхилені зміни",
		rejectedFields: "Відхилені поля · {fields}",
		remove: "Видалити",
		requestState: "Запит · {value}",
		reset: "Скинути",
		resetInIntegration: "Скидання й очищення доступні в параметрах інтеграції.",
		retry: "Повторити",
		returnManual: "Повернутися до ручного керування",
		returnShared: "Повернути спільні правила",
		ruleDays: "Дні",
		ruleEnabled: "Увімкнено",
		ruleTime: "Час",
		ruleValue: "Значення",
		saturday: "Сб",
		save: "Зберегти",
		saveAccess: "Зберегти дозволи",
		saveForField: "Зберегти для цього поля",
		saved: "Збережено",
		savedMode: "Збережений режим",
		savedModes: "Збережені режими",
		savedRequest: "Збережений запит",
		savedRequests: "Збережені запити",
		savedSetpoint: "Збережена уставка",
		savedSetpoints: "Збережені задані температури",
		savedSettingUnsupported: "Пристрій не підтримує збережене налаштування",
		saving: "Зберігаємо…",
		schedule: "Розклад",
		scheduleBoolean: "Увімк. / вимк.",
		scheduleDeleteQuestion: "Видалити {name}?",
		scheduleEnum: "Список значень",
		scheduleFor: "Розклад · {name}",
		scheduleName: "Назва розкладу",
		scheduleNeeded: "Підключіть Easy Schedule, щоб редагувати розклад.",
		scheduleOptions: "Значення через кому",
		scheduleRule: "Правило {number}",
		scheduleType: "Тип значення",
		scheduleUsage: "Використання розкладу",
		scheduled: "За розкладом",
		selectGroup: "Вибрати · {name}",
		selectMode: "Вибрати режим",
		sensor: "Датчик",
		setpoint: "Задана температура",
		setpointValue: "Задана температура · {value}",
		settings: "Налаштування",
		settingsRefusedFor: "відхилено для {count}",
		settingsSavedFor: "Налаштування збережено для {count} із {total} елементів керування",
		setup: "Налаштування",
		sharedSchedules: "Спільні розклади",
		singleTemperatureUnit: "Виберіть групу з однією одиницею температури.",
		sourceFor: "Джерело · {name}",
		state: "Стан",
		stepFrom: "крок {step} від {min}",
		storageReview: "Сховище потребує перевірки",
		sunday: "Нд",
		table: "Таблиця",
		temperature: "Температура",
		temperatureHint: "{min}–{max} {unit} · крок {step}",
		temperatureSet: "Задати температуру",
		temporarilyUnavailable: "Зміна тимчасово недоступна",
		thermometer: "Термометр",
		thursday: "Чт",
		tree: "Дерево",
		tuesday: "Вт",
		turnOff: "Вимкнути",
		turnOn: "Увімкнути",
		unassigned: "Без призначення",
		unavailableFilter: "{id} · недоступна",
		unavailableReadings: "Показники недоступні",
		unconfirmedSave: "Збереження не підтверджено. Перевірте показання перед повторною спробою.",
		unsupportedMode: "Пристрій не підтримує цей режим",
		updateCount: "Оновлено пристроїв: {count}",
		view: "Вигляд",
		viewLabel: "Подання",
		viewSettings: "Налаштування вигляду",
		waiting: "Очікування відповіді…",
		waitingForDevice: "Очікуємо підтвердження пристрою",
		wednesday: "Ср",
		wholeGroupNotice: "Зміни застосовуються до всієї групи, зокрема до пристроїв поза фільтром.",
		wholeModel: "Уся модель",
		yes: "Так",
		zoomIn: "Збільшити масштаб",
		zoomOut: "Зменшити масштаб"
	}
};
function Yr(e) {
	let t = e?.toLowerCase().split(/[-_]/, 1)[0], n = t === "ru" ? Jr.ru : t === "uk" ? Jr.uk : Jr.en;
	return (e, t) => t ? n[e].replace(/\{(\w+)\}/g, (e, n) => Object.hasOwn(t, n) ? String(t[n]) : e) : n[e];
}
var Xr = {
	comma_decimal: "en-US",
	decimal_comma: "de-DE",
	space_comma: "fr-FR",
	quote_decimal: "de-CH"
}, Zr = /* @__PURE__ */ new Map();
function Qr(e, t, n) {
	let r = t?.number_format;
	if (r === "none") return n === void 0 ? String(e) : e.toFixed(n);
	let i = r === "system" ? void 0 : r && Xr[r] || t?.language || "en", a = `${i}/${n}`, o = Zr.get(a);
	return o || (o = new Intl.NumberFormat(i, n === void 0 ? { maximumFractionDigits: 12 } : {
		minimumFractionDigits: n,
		maximumFractionDigits: n
	}), Zr.set(a, o)), o.format(e);
}
Ve(), kr();
var $r = "important", ei = " !" + $r, ti = Dr(class extends Or {
	constructor(e) {
		if (super(e), e.type !== Er.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return Object.keys(e).reduce((t, n) => {
			let r = e[n];
			return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
		}, "");
	}
	update(e, [t]) {
		let { style: n } = e.element;
		if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
		for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
		for (let e in t) {
			let r = t[e];
			if (r != null) {
				this.ft.add(e);
				let t = typeof r == "string" && r.endsWith(ei);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? $r : "") : n[e] = r;
			}
		}
		return De;
	}
}), ni = {
	blue: "#0288d1",
	orange: "#ed8000",
	grey: "#78858c"
};
function ri(e, t) {
	let n = typeof t == "string" || typeof t == "boolean" || typeof t == "number" ? String(t) : void 0, r = n !== void 0 && e.states && Object.hasOwn(e.states, n) ? e.states[n] : void 0, i = r?.color ?? e.color;
	return {
		icon: r?.icon ?? e.icon,
		label: r?.label,
		color: i && Object.hasOwn(ni, i) ? `var(--${i}-color, ${ni[i]})` : i
	};
}
function ii(e, t) {
	return e.indicators.map((e) => {
		let n = t(e.id), r = typeof e.icon == "object" ? t(e.icon.source) : void 0, i = typeof e.icon == "string" ? e.icon : r?.icon ?? n.icon;
		return {
			id: e.id,
			icon: i,
			color: r ? r.color : n.color,
			label: e.label,
			...e.targetControl && { targetControl: e.targetControl },
			text: n.missing ? "—" : n.iconOnly && i ? "" : n.text,
			description: [r && `${r.name} · ${r.text}`, `${e.label || n.name} · ${n.text}`].filter(Boolean).join(", "),
			error: n.error || !!r?.error
		};
	});
}
// src/v4-client.ts
function ai(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e)) for (let e of r.parents) {
		let r = t.get(e) ?? [];
		r.push(n), t.set(e, r);
	}
	return {
		roots: Object.keys(e).filter((t) => !e[t].parents.length),
		children: t,
		under: (n) => {
			let r = /* @__PURE__ */ new Set(), i = (n) => {
				if (!r.has(n) && e[n]) {
					e[n].kind === "thing" && r.add(n);
					for (let e of t.get(n) ?? []) i(e);
				}
			};
			return i(n), r;
		},
		groupPath: (t) => {
			let n = [];
			for (; e[t]?.kind === "group";) n.unshift(t), t = e[t].parents[0];
			return n;
		}
	};
}
// node_modules/leaflet/dist/leaflet.css?inline
var $ = /* @__PURE__ */ u((/* @__PURE__ */ s(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? i(e) : typeof r == "function" && r.amd ? r(["exports"], i) : (n = typeof globalThis < "u" ? globalThis : n || self, i(n.leaflet = {}));
	})(n, (function(e) {
		var t = "1.9.4";
		function n(e) {
			for (var t, n = 1, r = arguments.length, i; n < r; n++) for (t in i = arguments[n]) e[t] = i[t];
			return e;
		}
		var r = Object.create || (function() {
			function e() {}
			return function(t) {
				return e.prototype = t, new e();
			};
		})();
		function i(e, t) {
			var n = Array.prototype.slice;
			if (e.bind) return e.bind.apply(e, n.call(arguments, 1));
			var r = n.call(arguments, 2);
			return function() {
				return e.apply(t, r.length ? r.concat(n.call(arguments)) : arguments);
			};
		}
		var a = 0;
		function o(e) {
			return "_leaflet_id" in e || (e._leaflet_id = ++a), e._leaflet_id;
		}
		function s(e, t, n) {
			var r, i, a, o = function() {
				r = !1, i &&= (a.apply(n, i), !1);
			};
			return a = function() {
				r ? i = arguments : (e.apply(n, arguments), setTimeout(o, t), r = !0);
			};
		}
		function c(e, t, n) {
			var r = t[1], i = t[0], a = r - i;
			return e === r && n ? e : ((e - i) % a + a) % a + i;
		}
		function l() {
			return !1;
		}
		function u(e, t) {
			if (t === !1) return e;
			var n = 10 ** (t === void 0 ? 6 : t);
			return Math.round(e * n) / n;
		}
		function d(e) {
			return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "");
		}
		function f(e) {
			return d(e).split(/\s+/);
		}
		function p(e, t) {
			for (var n in Object.prototype.hasOwnProperty.call(e, "options") || (e.options = e.options ? r(e.options) : {}), t) e.options[n] = t[n];
			return e.options;
		}
		function m(e, t, n) {
			var r = [];
			for (var i in e) r.push(encodeURIComponent(n ? i.toUpperCase() : i) + "=" + encodeURIComponent(e[i]));
			return (!t || t.indexOf("?") === -1 ? "?" : "&") + r.join("&");
		}
		var h = /\{ *([\w_ -]+) *\}/g;
		function g(e, t) {
			return e.replace(h, function(e, n) {
				var r = t[n];
				if (r === void 0) throw Error("No value provided for variable " + e);
				return typeof r == "function" && (r = r(t)), r;
			});
		}
		var _ = Array.isArray || function(e) {
			return Object.prototype.toString.call(e) === "[object Array]";
		};
		function v(e, t) {
			for (var n = 0; n < e.length; n++) if (e[n] === t) return n;
			return -1;
		}
		var y = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
		function b(e) {
			return window["webkit" + e] || window["moz" + e] || window["ms" + e];
		}
		var x = 0;
		function S(e) {
			var t = +/* @__PURE__ */ new Date(), n = Math.max(0, 16 - (t - x));
			return x = t + n, window.setTimeout(e, n);
		}
		var ee = window.requestAnimationFrame || b("RequestAnimationFrame") || S, te = window.cancelAnimationFrame || b("CancelAnimationFrame") || b("CancelRequestAnimationFrame") || function(e) {
			window.clearTimeout(e);
		};
		function C(e, t, n) {
			if (n && ee === S) e.call(t);
			else return ee.call(window, i(e, t));
		}
		function w(e) {
			e && te.call(window, e);
		}
		var ne = {
			__proto__: null,
			extend: n,
			create: r,
			bind: i,
			get lastId() {
				return a;
			},
			stamp: o,
			throttle: s,
			wrapNum: c,
			falseFn: l,
			formatNum: u,
			trim: d,
			splitWords: f,
			setOptions: p,
			getParamString: m,
			template: g,
			isArray: _,
			indexOf: v,
			emptyImageUrl: y,
			requestFn: ee,
			cancelFn: te,
			requestAnimFrame: C,
			cancelAnimFrame: w
		};
		function re() {}
		re.extend = function(e) {
			var t = function() {
				p(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
			}, i = t.__super__ = this.prototype, a = r(i);
			for (var o in a.constructor = t, t.prototype = a, this) Object.prototype.hasOwnProperty.call(this, o) && o !== "prototype" && o !== "__super__" && (t[o] = this[o]);
			return e.statics && n(t, e.statics), e.includes && (ie(e.includes), n.apply(null, [a].concat(e.includes))), n(a, e), delete a.statics, delete a.includes, a.options && (a.options = i.options ? r(i.options) : {}, n(a.options, e.options)), a._initHooks = [], a.callInitHooks = function() {
				if (!this._initHooksCalled) {
					i.callInitHooks && i.callInitHooks.call(this), this._initHooksCalled = !0;
					for (var e = 0, t = a._initHooks.length; e < t; e++) a._initHooks[e].call(this);
				}
			}, t;
		}, re.include = function(e) {
			var t = this.prototype.options;
			return n(this.prototype, e), e.options && (this.prototype.options = t, this.mergeOptions(e.options)), this;
		}, re.mergeOptions = function(e) {
			return n(this.prototype.options, e), this;
		}, re.addInitHook = function(e) {
			var t = Array.prototype.slice.call(arguments, 1), n = typeof e == "function" ? e : function() {
				this[e].apply(this, t);
			};
			return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(n), this;
		};
		function ie(e) {
			if (typeof L < "u" && L && L.Mixin) {
				e = _(e) ? e : [e];
				for (var t = 0; t < e.length; t++) e[t] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", (/* @__PURE__ */ Error()).stack);
			}
		}
		var T = {
			on: function(e, t, n) {
				if (typeof e == "object") for (var r in e) this._on(r, e[r], t);
				else {
					e = f(e);
					for (var i = 0, a = e.length; i < a; i++) this._on(e[i], t, n);
				}
				return this;
			},
			off: function(e, t, n) {
				if (!arguments.length) delete this._events;
				else if (typeof e == "object") for (var r in e) this._off(r, e[r], t);
				else {
					e = f(e);
					for (var i = arguments.length === 1, a = 0, o = e.length; a < o; a++) i ? this._off(e[a]) : this._off(e[a], t, n);
				}
				return this;
			},
			_on: function(e, t, n, r) {
				if (typeof t != "function") console.warn("wrong listener type: " + typeof t);
				else if (this._listens(e, t, n) === !1) {
					n === this && (n = void 0);
					var i = {
						fn: t,
						ctx: n
					};
					r && (i.once = !0), this._events = this._events || {}, this._events[e] = this._events[e] || [], this._events[e].push(i);
				}
			},
			_off: function(e, t, n) {
				var r, i, a;
				if (this._events && (r = this._events[e], r)) {
					if (arguments.length === 1) {
						if (this._firingCount) for (i = 0, a = r.length; i < a; i++) r[i].fn = l;
						delete this._events[e];
					} else if (typeof t != "function") console.warn("wrong listener type: " + typeof t);
					else {
						var o = this._listens(e, t, n);
						if (o !== !1) {
							var s = r[o];
							this._firingCount && (s.fn = l, this._events[e] = r = r.slice()), r.splice(o, 1);
						}
					}
				}
			},
			fire: function(e, t, r) {
				if (!this.listens(e, r)) return this;
				var i = n({}, t, {
					type: e,
					target: this,
					sourceTarget: t && t.sourceTarget || this
				});
				if (this._events) {
					var a = this._events[e];
					if (a) {
						this._firingCount = this._firingCount + 1 || 1;
						for (var o = 0, s = a.length; o < s; o++) {
							var c = a[o], l = c.fn;
							c.once && this.off(e, l, c.ctx), l.call(c.ctx || this, i);
						}
						this._firingCount--;
					}
				}
				return r && this._propagateEvent(i), this;
			},
			listens: function(e, t, n, r) {
				typeof e != "string" && console.warn("\"string\" type argument expected");
				var i = t;
				typeof t != "function" && (r = !!t, i = void 0, n = void 0);
				var a = this._events && this._events[e];
				if (a && a.length && this._listens(e, i, n) !== !1) return !0;
				if (r) {
					for (var o in this._eventParents) if (this._eventParents[o].listens(e, t, n, r)) return !0;
				}
				return !1;
			},
			_listens: function(e, t, n) {
				if (!this._events) return !1;
				var r = this._events[e] || [];
				if (!t) return !!r.length;
				n === this && (n = void 0);
				for (var i = 0, a = r.length; i < a; i++) if (r[i].fn === t && r[i].ctx === n) return i;
				return !1;
			},
			once: function(e, t, n) {
				if (typeof e == "object") for (var r in e) this._on(r, e[r], t, !0);
				else {
					e = f(e);
					for (var i = 0, a = e.length; i < a; i++) this._on(e[i], t, n, !0);
				}
				return this;
			},
			addEventParent: function(e) {
				return this._eventParents = this._eventParents || {}, this._eventParents[o(e)] = e, this;
			},
			removeEventParent: function(e) {
				return this._eventParents && delete this._eventParents[o(e)], this;
			},
			_propagateEvent: function(e) {
				for (var t in this._eventParents) this._eventParents[t].fire(e.type, n({
					layer: e.target,
					propagatedFrom: e.target
				}, e), !0);
			}
		};
		T.addEventListener = T.on, T.removeEventListener = T.clearAllEventListeners = T.off, T.addOneTimeEventListener = T.once, T.fireEvent = T.fire, T.hasEventListeners = T.listens;
		var ae = re.extend(T);
		function E(e, t, n) {
			this.x = n ? Math.round(e) : e, this.y = n ? Math.round(t) : t;
		}
		var oe = Math.trunc || function(e) {
			return e > 0 ? Math.floor(e) : Math.ceil(e);
		};
		E.prototype = {
			clone: function() {
				return new E(this.x, this.y);
			},
			add: function(e) {
				return this.clone()._add(D(e));
			},
			_add: function(e) {
				return this.x += e.x, this.y += e.y, this;
			},
			subtract: function(e) {
				return this.clone()._subtract(D(e));
			},
			_subtract: function(e) {
				return this.x -= e.x, this.y -= e.y, this;
			},
			divideBy: function(e) {
				return this.clone()._divideBy(e);
			},
			_divideBy: function(e) {
				return this.x /= e, this.y /= e, this;
			},
			multiplyBy: function(e) {
				return this.clone()._multiplyBy(e);
			},
			_multiplyBy: function(e) {
				return this.x *= e, this.y *= e, this;
			},
			scaleBy: function(e) {
				return new E(this.x * e.x, this.y * e.y);
			},
			unscaleBy: function(e) {
				return new E(this.x / e.x, this.y / e.y);
			},
			round: function() {
				return this.clone()._round();
			},
			_round: function() {
				return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
			},
			floor: function() {
				return this.clone()._floor();
			},
			_floor: function() {
				return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
			},
			ceil: function() {
				return this.clone()._ceil();
			},
			_ceil: function() {
				return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
			},
			trunc: function() {
				return this.clone()._trunc();
			},
			_trunc: function() {
				return this.x = oe(this.x), this.y = oe(this.y), this;
			},
			distanceTo: function(e) {
				e = D(e);
				var t = e.x - this.x, n = e.y - this.y;
				return Math.sqrt(t * t + n * n);
			},
			equals: function(e) {
				return e = D(e), e.x === this.x && e.y === this.y;
			},
			contains: function(e) {
				return e = D(e), Math.abs(e.x) <= Math.abs(this.x) && Math.abs(e.y) <= Math.abs(this.y);
			},
			toString: function() {
				return "Point(" + u(this.x) + ", " + u(this.y) + ")";
			}
		};
		function D(e, t, n) {
			return e instanceof E ? e : _(e) ? new E(e[0], e[1]) : e == null ? e : typeof e == "object" && "x" in e && "y" in e ? new E(e.x, e.y) : new E(e, t, n);
		}
		function O(e, t) {
			if (e) for (var n = t ? [e, t] : e, r = 0, i = n.length; r < i; r++) this.extend(n[r]);
		}
		O.prototype = {
			extend: function(e) {
				var t, n;
				if (!e) return this;
				if (e instanceof E || typeof e[0] == "number" || "x" in e) t = n = D(e);
				else if (e = k(e), t = e.min, n = e.max, !t || !n) return this;
				return !this.min && !this.max ? (this.min = t.clone(), this.max = n.clone()) : (this.min.x = Math.min(t.x, this.min.x), this.max.x = Math.max(n.x, this.max.x), this.min.y = Math.min(t.y, this.min.y), this.max.y = Math.max(n.y, this.max.y)), this;
			},
			getCenter: function(e) {
				return D((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, e);
			},
			getBottomLeft: function() {
				return D(this.min.x, this.max.y);
			},
			getTopRight: function() {
				return D(this.max.x, this.min.y);
			},
			getTopLeft: function() {
				return this.min;
			},
			getBottomRight: function() {
				return this.max;
			},
			getSize: function() {
				return this.max.subtract(this.min);
			},
			contains: function(e) {
				var t, n;
				return e = typeof e[0] == "number" || e instanceof E ? D(e) : k(e), e instanceof O ? (t = e.min, n = e.max) : t = n = e, t.x >= this.min.x && n.x <= this.max.x && t.y >= this.min.y && n.y <= this.max.y;
			},
			intersects: function(e) {
				e = k(e);
				var t = this.min, n = this.max, r = e.min, i = e.max, a = i.x >= t.x && r.x <= n.x, o = i.y >= t.y && r.y <= n.y;
				return a && o;
			},
			overlaps: function(e) {
				e = k(e);
				var t = this.min, n = this.max, r = e.min, i = e.max, a = i.x > t.x && r.x < n.x, o = i.y > t.y && r.y < n.y;
				return a && o;
			},
			isValid: function() {
				return !!(this.min && this.max);
			},
			pad: function(e) {
				var t = this.min, n = this.max, r = Math.abs(t.x - n.x) * e, i = Math.abs(t.y - n.y) * e;
				return k(D(t.x - r, t.y - i), D(n.x + r, n.y + i));
			},
			equals: function(e) {
				return e ? (e = k(e), this.min.equals(e.getTopLeft()) && this.max.equals(e.getBottomRight())) : !1;
			}
		};
		function k(e, t) {
			return !e || e instanceof O ? e : new O(e, t);
		}
		function se(e, t) {
			if (e) for (var n = t ? [e, t] : e, r = 0, i = n.length; r < i; r++) this.extend(n[r]);
		}
		se.prototype = {
			extend: function(e) {
				var t = this._southWest, n = this._northEast, r, i;
				if (e instanceof j) r = e, i = e;
				else if (e instanceof se) {
					if (r = e._southWest, i = e._northEast, !r || !i) return this;
				} else return e ? this.extend(M(e) || A(e)) : this;
				return !t && !n ? (this._southWest = new j(r.lat, r.lng), this._northEast = new j(i.lat, i.lng)) : (t.lat = Math.min(r.lat, t.lat), t.lng = Math.min(r.lng, t.lng), n.lat = Math.max(i.lat, n.lat), n.lng = Math.max(i.lng, n.lng)), this;
			},
			pad: function(e) {
				var t = this._southWest, n = this._northEast, r = Math.abs(t.lat - n.lat) * e, i = Math.abs(t.lng - n.lng) * e;
				return new se(new j(t.lat - r, t.lng - i), new j(n.lat + r, n.lng + i));
			},
			getCenter: function() {
				return new j((this._southWest.lat + this._northEast.lat) / 2, (this._southWest.lng + this._northEast.lng) / 2);
			},
			getSouthWest: function() {
				return this._southWest;
			},
			getNorthEast: function() {
				return this._northEast;
			},
			getNorthWest: function() {
				return new j(this.getNorth(), this.getWest());
			},
			getSouthEast: function() {
				return new j(this.getSouth(), this.getEast());
			},
			getWest: function() {
				return this._southWest.lng;
			},
			getSouth: function() {
				return this._southWest.lat;
			},
			getEast: function() {
				return this._northEast.lng;
			},
			getNorth: function() {
				return this._northEast.lat;
			},
			contains: function(e) {
				e = typeof e[0] == "number" || e instanceof j || "lat" in e ? M(e) : A(e);
				var t = this._southWest, n = this._northEast, r, i;
				return e instanceof se ? (r = e.getSouthWest(), i = e.getNorthEast()) : r = i = e, r.lat >= t.lat && i.lat <= n.lat && r.lng >= t.lng && i.lng <= n.lng;
			},
			intersects: function(e) {
				e = A(e);
				var t = this._southWest, n = this._northEast, r = e.getSouthWest(), i = e.getNorthEast(), a = i.lat >= t.lat && r.lat <= n.lat, o = i.lng >= t.lng && r.lng <= n.lng;
				return a && o;
			},
			overlaps: function(e) {
				e = A(e);
				var t = this._southWest, n = this._northEast, r = e.getSouthWest(), i = e.getNorthEast(), a = i.lat > t.lat && r.lat < n.lat, o = i.lng > t.lng && r.lng < n.lng;
				return a && o;
			},
			toBBoxString: function() {
				return [
					this.getWest(),
					this.getSouth(),
					this.getEast(),
					this.getNorth()
				].join(",");
			},
			equals: function(e, t) {
				return e ? (e = A(e), this._southWest.equals(e.getSouthWest(), t) && this._northEast.equals(e.getNorthEast(), t)) : !1;
			},
			isValid: function() {
				return !!(this._southWest && this._northEast);
			}
		};
		function A(e, t) {
			return e instanceof se ? e : new se(e, t);
		}
		function j(e, t, n) {
			if (isNaN(e) || isNaN(t)) throw Error("Invalid LatLng object: (" + e + ", " + t + ")");
			this.lat = +e, this.lng = +t, n !== void 0 && (this.alt = +n);
		}
		j.prototype = {
			equals: function(e, t) {
				return e ? (e = M(e), Math.max(Math.abs(this.lat - e.lat), Math.abs(this.lng - e.lng)) <= (t === void 0 ? 1e-9 : t)) : !1;
			},
			toString: function(e) {
				return "LatLng(" + u(this.lat, e) + ", " + u(this.lng, e) + ")";
			},
			distanceTo: function(e) {
				return le.distance(this, M(e));
			},
			wrap: function() {
				return le.wrapLatLng(this);
			},
			toBounds: function(e) {
				var t = 180 * e / 40075017, n = t / Math.cos(Math.PI / 180 * this.lat);
				return A([this.lat - t, this.lng - n], [this.lat + t, this.lng + n]);
			},
			clone: function() {
				return new j(this.lat, this.lng, this.alt);
			}
		};
		function M(e, t, n) {
			return e instanceof j ? e : _(e) && typeof e[0] != "object" ? e.length === 3 ? new j(e[0], e[1], e[2]) : e.length === 2 ? new j(e[0], e[1]) : null : e == null ? e : typeof e == "object" && "lat" in e ? new j(e.lat, "lng" in e ? e.lng : e.lon, e.alt) : t === void 0 ? null : new j(e, t, n);
		}
		var ce = {
			latLngToPoint: function(e, t) {
				var n = this.projection.project(e), r = this.scale(t);
				return this.transformation._transform(n, r);
			},
			pointToLatLng: function(e, t) {
				var n = this.scale(t), r = this.transformation.untransform(e, n);
				return this.projection.unproject(r);
			},
			project: function(e) {
				return this.projection.project(e);
			},
			unproject: function(e) {
				return this.projection.unproject(e);
			},
			scale: function(e) {
				return 256 * 2 ** e;
			},
			zoom: function(e) {
				return Math.log(e / 256) / Math.LN2;
			},
			getProjectedBounds: function(e) {
				if (this.infinite) return null;
				var t = this.projection.bounds, n = this.scale(e);
				return new O(this.transformation.transform(t.min, n), this.transformation.transform(t.max, n));
			},
			infinite: !1,
			wrapLatLng: function(e) {
				var t = this.wrapLng ? c(e.lng, this.wrapLng, !0) : e.lng;
				return new j(this.wrapLat ? c(e.lat, this.wrapLat, !0) : e.lat, t, e.alt);
			},
			wrapLatLngBounds: function(e) {
				var t = e.getCenter(), n = this.wrapLatLng(t), r = t.lat - n.lat, i = t.lng - n.lng;
				if (r === 0 && i === 0) return e;
				var a = e.getSouthWest(), o = e.getNorthEast();
				return new se(new j(a.lat - r, a.lng - i), new j(o.lat - r, o.lng - i));
			}
		}, le = n({}, ce, {
			wrapLng: [-180, 180],
			R: 6371e3,
			distance: function(e, t) {
				var n = Math.PI / 180, r = e.lat * n, i = t.lat * n, a = Math.sin((t.lat - e.lat) * n / 2), o = Math.sin((t.lng - e.lng) * n / 2), s = a * a + Math.cos(r) * Math.cos(i) * o * o, c = 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
				return this.R * c;
			}
		}), ue = 6378137, de = {
			R: ue,
			MAX_LATITUDE: 85.0511287798,
			project: function(e) {
				var t = Math.PI / 180, n = this.MAX_LATITUDE, r = Math.max(Math.min(n, e.lat), -n), i = Math.sin(r * t);
				return new E(this.R * e.lng * t, this.R * Math.log((1 + i) / (1 - i)) / 2);
			},
			unproject: function(e) {
				var t = 180 / Math.PI;
				return new j((2 * Math.atan(Math.exp(e.y / this.R)) - Math.PI / 2) * t, e.x * t / this.R);
			},
			bounds: (function() {
				var e = ue * Math.PI;
				return new O([-e, -e], [e, e]);
			})()
		};
		function fe(e, t, n, r) {
			_(e) ? (this._a = e[0], this._b = e[1], this._c = e[2], this._d = e[3]) : (this._a = e, this._b = t, this._c = n, this._d = r);
		}
		fe.prototype = {
			transform: function(e, t) {
				return this._transform(e.clone(), t);
			},
			_transform: function(e, t) {
				return t ||= 1, e.x = t * (this._a * e.x + this._b), e.y = t * (this._c * e.y + this._d), e;
			},
			untransform: function(e, t) {
				return t ||= 1, new E((e.x / t - this._b) / this._a, (e.y / t - this._d) / this._c);
			}
		};
		function pe(e, t, n, r) {
			return new fe(e, t, n, r);
		}
		var me = n({}, le, {
			code: "EPSG:3857",
			projection: de,
			transformation: function() {
				var e = .5 / (Math.PI * de.R);
				return pe(e, .5, -e, .5);
			}()
		}), he = n({}, me, { code: "EPSG:900913" });
		function ge(e) {
			return document.createElementNS("http://www.w3.org/2000/svg", e);
		}
		function _e(e, t) {
			for (var n = "", r = 0, i, a = e.length, o, s, c; r < a; r++) {
				for (s = e[r], i = 0, o = s.length; i < o; i++) c = s[i], n += (i ? "L" : "M") + c.x + " " + c.y;
				n += t ? H.svg ? "z" : "x" : "";
			}
			return n || "M0 0";
		}
		var N = document.documentElement.style, ve = "ActiveXObject" in window, ye = ve && !document.addEventListener, be = "msLaunchUri" in navigator && !("documentMode" in document), P = qe("webkit"), xe = qe("android"), Se = qe("android 2") || qe("android 3"), Ce = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), we = xe && qe("Google") && Ce < 537 && !("AudioNode" in window), Te = !!window.opera, F = !be && qe("chrome"), Ee = qe("gecko") && !P && !Te && !ve, De = !F && qe("safari"), I = qe("phantom"), Oe = "OTransition" in N, ke = navigator.platform.indexOf("Win") === 0, Ae = ve && "transition" in N, je = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Se, Me = "MozPerspective" in N, Ne = !window.L_DISABLE_3D && (Ae || je || Me) && !Oe && !I, Pe = typeof orientation < "u" || qe("mobile"), Fe = Pe && P, Ie = Pe && je, Le = !window.PointerEvent && window.MSPointerEvent, Re = !!(window.PointerEvent || Le), ze = "ontouchstart" in window || !!window.TouchEvent, Be = !window.L_NO_TOUCH && (ze || Re), Ve = Pe && Te, He = Pe && Ee, Ue = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, We = function() {
			var e = !1;
			try {
				var t = Object.defineProperty({}, "passive", { get: function() {
					e = !0;
				} });
				window.addEventListener("testPassiveEventSupport", l, t), window.removeEventListener("testPassiveEventSupport", l, t);
			} catch {}
			return e;
		}(), Ge = function() {
			return !!document.createElement("canvas").getContext;
		}(), R = !!(document.createElementNS && ge("svg").createSVGRect), z = !!R && (function() {
			var e = document.createElement("div");
			return e.innerHTML = "<svg/>", (e.firstChild && e.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
		})(), B = !R && function() {
			try {
				var e = document.createElement("div");
				e.innerHTML = "<v:shape adj=\"1\"/>";
				var t = e.firstChild;
				return t.style.behavior = "url(#default#VML)", t && typeof t.adj == "object";
			} catch {
				return !1;
			}
		}(), V = navigator.platform.indexOf("Mac") === 0, Ke = navigator.platform.indexOf("Linux") === 0;
		function qe(e) {
			return navigator.userAgent.toLowerCase().indexOf(e) >= 0;
		}
		var H = {
			ie: ve,
			ielt9: ye,
			edge: be,
			webkit: P,
			android: xe,
			android23: Se,
			androidStock: we,
			opera: Te,
			chrome: F,
			gecko: Ee,
			safari: De,
			phantom: I,
			opera12: Oe,
			win: ke,
			ie3d: Ae,
			webkit3d: je,
			gecko3d: Me,
			any3d: Ne,
			mobile: Pe,
			mobileWebkit: Fe,
			mobileWebkit3d: Ie,
			msPointer: Le,
			pointer: Re,
			touch: Be,
			touchNative: ze,
			mobileOpera: Ve,
			mobileGecko: He,
			retina: Ue,
			passiveEvents: We,
			canvas: Ge,
			svg: R,
			vml: B,
			inlineSvg: z,
			mac: V,
			linux: Ke
		}, Je = H.msPointer ? "MSPointerDown" : "pointerdown", Ye = H.msPointer ? "MSPointerMove" : "pointermove", Xe = H.msPointer ? "MSPointerUp" : "pointerup", Ze = H.msPointer ? "MSPointerCancel" : "pointercancel", Qe = {
			touchstart: Je,
			touchmove: Ye,
			touchend: Xe,
			touchcancel: Ze
		}, $e = {
			touchstart: lt,
			touchmove: ct,
			touchend: ct,
			touchcancel: ct
		}, et = {}, tt = !1;
		function nt(e, t, n) {
			return t === "touchstart" && st(), $e[t] ? (n = $e[t].bind(this, n), e.addEventListener(Qe[t], n, !1), n) : (console.warn("wrong event specified:", t), l);
		}
		function rt(e, t, n) {
			Qe[t] ? e.removeEventListener(Qe[t], n, !1) : console.warn("wrong event specified:", t);
		}
		function it(e) {
			et[e.pointerId] = e;
		}
		function at(e) {
			et[e.pointerId] && (et[e.pointerId] = e);
		}
		function ot(e) {
			delete et[e.pointerId];
		}
		function st() {
			tt ||= (document.addEventListener(Je, it, !0), document.addEventListener(Ye, at, !0), document.addEventListener(Xe, ot, !0), document.addEventListener(Ze, ot, !0), !0);
		}
		function ct(e, t) {
			if (t.pointerType !== (t.MSPOINTER_TYPE_MOUSE || "mouse")) {
				for (var n in t.touches = [], et) t.touches.push(et[n]);
				t.changedTouches = [t], e(t);
			}
		}
		function lt(e, t) {
			t.MSPOINTER_TYPE_TOUCH && t.pointerType === t.MSPOINTER_TYPE_TOUCH && Xt(t), ct(e, t);
		}
		function ut(e) {
			var t = {}, n, r;
			for (r in e) n = e[r], t[r] = n && n.bind ? n.bind(e) : n;
			return e = t, t.type = "dblclick", t.detail = 2, t.isTrusted = !1, t._simulated = !0, t;
		}
		var dt = 200;
		function ft(e, t) {
			e.addEventListener("dblclick", t);
			var n = 0, r;
			function i(e) {
				if (e.detail !== 1) r = e.detail;
				else if (!(e.pointerType === "mouse" || e.sourceCapabilities && !e.sourceCapabilities.firesTouchEvents)) {
					var i = Qt(e);
					if (!i.some(function(e) {
						return e instanceof HTMLLabelElement && e.attributes.for;
					}) || i.some(function(e) {
						return e instanceof HTMLInputElement || e instanceof HTMLSelectElement;
					})) {
						var a = Date.now();
						a - n <= dt ? (r++, r === 2 && t(ut(e))) : r = 1, n = a;
					}
				}
			}
			return e.addEventListener("click", i), {
				dblclick: t,
				simDblclick: i
			};
		}
		function pt(e, t) {
			e.removeEventListener("dblclick", t.dblclick), e.removeEventListener("click", t.simDblclick);
		}
		var mt = Et([
			"transform",
			"webkitTransform",
			"OTransform",
			"MozTransform",
			"msTransform"
		]), U = Et([
			"webkitTransition",
			"transition",
			"OTransition",
			"MozTransition",
			"msTransition"
		]), ht = U === "webkitTransition" || U === "OTransition" ? U + "End" : "transitionend";
		function gt(e) {
			return typeof e == "string" ? document.getElementById(e) : e;
		}
		function _t(e, t) {
			var n = e.style[t] || e.currentStyle && e.currentStyle[t];
			if ((!n || n === "auto") && document.defaultView) {
				var r = document.defaultView.getComputedStyle(e, null);
				n = r ? r[t] : null;
			}
			return n === "auto" ? null : n;
		}
		function W(e, t, n) {
			var r = document.createElement(e);
			return r.className = t || "", n && n.appendChild(r), r;
		}
		function G(e) {
			var t = e.parentNode;
			t && t.removeChild(e);
		}
		function vt(e) {
			for (; e.firstChild;) e.removeChild(e.firstChild);
		}
		function yt(e) {
			var t = e.parentNode;
			t && t.lastChild !== e && t.appendChild(e);
		}
		function bt(e) {
			var t = e.parentNode;
			t && t.firstChild !== e && t.insertBefore(e, t.firstChild);
		}
		function xt(e, t) {
			if (e.classList !== void 0) return e.classList.contains(t);
			var n = Ct(e);
			return n.length > 0 && RegExp("(^|\\s)" + t + "(\\s|$)").test(n);
		}
		function K(e, t) {
			if (e.classList !== void 0) for (var n = f(t), r = 0, i = n.length; r < i; r++) e.classList.add(n[r]);
			else if (!xt(e, t)) {
				var a = Ct(e);
				St(e, (a ? a + " " : "") + t);
			}
		}
		function q(e, t) {
			e.classList === void 0 ? St(e, d((" " + Ct(e) + " ").replace(" " + t + " ", " "))) : e.classList.remove(t);
		}
		function St(e, t) {
			e.className.baseVal === void 0 ? e.className = t : e.className.baseVal = t;
		}
		function Ct(e) {
			return e.correspondingElement && (e = e.correspondingElement), e.className.baseVal === void 0 ? e.className : e.className.baseVal;
		}
		function wt(e, t) {
			"opacity" in e.style ? e.style.opacity = t : "filter" in e.style && Tt(e, t);
		}
		function Tt(e, t) {
			var n = !1, r = "DXImageTransform.Microsoft.Alpha";
			try {
				n = e.filters.item(r);
			} catch {
				if (t === 1) return;
			}
			t = Math.round(t * 100), n ? (n.Enabled = t !== 100, n.Opacity = t) : e.style.filter += " progid:" + r + "(opacity=" + t + ")";
		}
		function Et(e) {
			for (var t = document.documentElement.style, n = 0; n < e.length; n++) if (e[n] in t) return e[n];
			return !1;
		}
		function Dt(e, t, n) {
			var r = t || new E(0, 0);
			e.style[mt] = (H.ie3d ? "translate(" + r.x + "px," + r.y + "px)" : "translate3d(" + r.x + "px," + r.y + "px,0)") + (n ? " scale(" + n + ")" : "");
		}
		function J(e, t) {
			e._leaflet_pos = t, H.any3d ? Dt(e, t) : (e.style.left = t.x + "px", e.style.top = t.y + "px");
		}
		function Ot(e) {
			return e._leaflet_pos || new E(0, 0);
		}
		var kt, At, jt;
		if ("onselectstart" in document) kt = function() {
			Y(window, "selectstart", Xt);
		}, At = function() {
			X(window, "selectstart", Xt);
		};
		else {
			var Mt = Et([
				"userSelect",
				"WebkitUserSelect",
				"OUserSelect",
				"MozUserSelect",
				"msUserSelect"
			]);
			kt = function() {
				if (Mt) {
					var e = document.documentElement.style;
					jt = e[Mt], e[Mt] = "none";
				}
			}, At = function() {
				Mt && (document.documentElement.style[Mt] = jt, jt = void 0);
			};
		}
		function Nt() {
			Y(window, "dragstart", Xt);
		}
		function Pt() {
			X(window, "dragstart", Xt);
		}
		var Ft, It;
		function Lt(e) {
			for (; e.tabIndex === -1;) e = e.parentNode;
			e.style && (Rt(), Ft = e, It = e.style.outlineStyle, e.style.outlineStyle = "none", Y(window, "keydown", Rt));
		}
		function Rt() {
			Ft && (Ft.style.outlineStyle = It, Ft = void 0, It = void 0, X(window, "keydown", Rt));
		}
		function zt(e) {
			do
				e = e.parentNode;
			while ((!e.offsetWidth || !e.offsetHeight) && e !== document.body);
			return e;
		}
		function Bt(e) {
			var t = e.getBoundingClientRect();
			return {
				x: t.width / e.offsetWidth || 1,
				y: t.height / e.offsetHeight || 1,
				boundingClientRect: t
			};
		}
		var Vt = {
			__proto__: null,
			TRANSFORM: mt,
			TRANSITION: U,
			TRANSITION_END: ht,
			get: gt,
			getStyle: _t,
			create: W,
			remove: G,
			empty: vt,
			toFront: yt,
			toBack: bt,
			hasClass: xt,
			addClass: K,
			removeClass: q,
			setClass: St,
			getClass: Ct,
			setOpacity: wt,
			testProp: Et,
			setTransform: Dt,
			setPosition: J,
			getPosition: Ot,
			get disableTextSelection() {
				return kt;
			},
			get enableTextSelection() {
				return At;
			},
			disableImageDrag: Nt,
			enableImageDrag: Pt,
			preventOutline: Lt,
			restoreOutline: Rt,
			getSizedParentNode: zt,
			getScale: Bt
		};
		function Y(e, t, n, r) {
			if (t && typeof t == "object") for (var i in t) Gt(e, i, t[i], n);
			else {
				t = f(t);
				for (var a = 0, o = t.length; a < o; a++) Gt(e, t[a], n, r);
			}
			return this;
		}
		var Ht = "_leaflet_events";
		function X(e, t, n, r) {
			if (arguments.length === 1) Ut(e), delete e[Ht];
			else if (t && typeof t == "object") for (var i in t) Kt(e, i, t[i], n);
			else if (t = f(t), arguments.length === 2) Ut(e, function(e) {
				return v(t, e) !== -1;
			});
			else for (var a = 0, o = t.length; a < o; a++) Kt(e, t[a], n, r);
			return this;
		}
		function Ut(e, t) {
			for (var n in e[Ht]) {
				var r = n.split(/\d/)[0];
				(!t || t(r)) && Kt(e, r, null, null, n);
			}
		}
		var Wt = {
			mouseenter: "mouseover",
			mouseleave: "mouseout",
			wheel: !("onwheel" in window) && "mousewheel"
		};
		function Gt(e, t, n, r) {
			var i = t + o(n) + (r ? "_" + o(r) : "");
			if (e[Ht] && e[Ht][i]) return this;
			var a = function(t) {
				return n.call(r || e, t || window.event);
			}, s = a;
			!H.touchNative && H.pointer && t.indexOf("touch") === 0 ? a = nt(e, t, a) : H.touch && t === "dblclick" ? a = ft(e, a) : "addEventListener" in e ? t === "touchstart" || t === "touchmove" || t === "wheel" || t === "mousewheel" ? e.addEventListener(Wt[t] || t, a, H.passiveEvents ? { passive: !1 } : !1) : t === "mouseenter" || t === "mouseleave" ? (a = function(t) {
				t ||= window.event, nn(e, t) && s(t);
			}, e.addEventListener(Wt[t], a, !1)) : e.addEventListener(t, s, !1) : e.attachEvent("on" + t, a), e[Ht] = e[Ht] || {}, e[Ht][i] = a;
		}
		function Kt(e, t, n, r, i) {
			i ||= t + o(n) + (r ? "_" + o(r) : "");
			var a = e[Ht] && e[Ht][i];
			if (!a) return this;
			!H.touchNative && H.pointer && t.indexOf("touch") === 0 ? rt(e, t, a) : H.touch && t === "dblclick" ? pt(e, a) : "removeEventListener" in e ? e.removeEventListener(Wt[t] || t, a, !1) : e.detachEvent("on" + t, a), e[Ht][i] = null;
		}
		function qt(e) {
			return e.stopPropagation ? e.stopPropagation() : e.originalEvent ? e.originalEvent._stopped = !0 : e.cancelBubble = !0, this;
		}
		function Jt(e) {
			return Gt(e, "wheel", qt), this;
		}
		function Yt(e) {
			return Y(e, "mousedown touchstart dblclick contextmenu", qt), e._leaflet_disable_click = !0, this;
		}
		function Xt(e) {
			return e.preventDefault ? e.preventDefault() : e.returnValue = !1, this;
		}
		function Zt(e) {
			return Xt(e), qt(e), this;
		}
		function Qt(e) {
			if (e.composedPath) return e.composedPath();
			for (var t = [], n = e.target; n;) t.push(n), n = n.parentNode;
			return t;
		}
		function $t(e, t) {
			if (!t) return new E(e.clientX, e.clientY);
			var n = Bt(t), r = n.boundingClientRect;
			return new E((e.clientX - r.left) / n.x - t.clientLeft, (e.clientY - r.top) / n.y - t.clientTop);
		}
		var en = H.linux && H.chrome ? window.devicePixelRatio : H.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
		function tn(e) {
			return H.edge ? e.wheelDeltaY / 2 : e.deltaY && e.deltaMode === 0 ? -e.deltaY / en : e.deltaY && e.deltaMode === 1 ? -e.deltaY * 20 : e.deltaY && e.deltaMode === 2 ? -e.deltaY * 60 : e.deltaX || e.deltaZ ? 0 : e.wheelDelta ? (e.wheelDeltaY || e.wheelDelta) / 2 : e.detail && Math.abs(e.detail) < 32765 ? -e.detail * 20 : e.detail ? e.detail / -32765 * 60 : 0;
		}
		function nn(e, t) {
			var n = t.relatedTarget;
			if (!n) return !0;
			try {
				for (; n && n !== e;) n = n.parentNode;
			} catch {
				return !1;
			}
			return n !== e;
		}
		var rn = {
			__proto__: null,
			on: Y,
			off: X,
			stopPropagation: qt,
			disableScrollPropagation: Jt,
			disableClickPropagation: Yt,
			preventDefault: Xt,
			stop: Zt,
			getPropagationPath: Qt,
			getMousePosition: $t,
			getWheelDelta: tn,
			isExternalTarget: nn,
			addListener: Y,
			removeListener: X
		}, an = ae.extend({
			run: function(e, t, n, r) {
				this.stop(), this._el = e, this._inProgress = !0, this._duration = n || .25, this._easeOutPower = 1 / Math.max(r || .5, .2), this._startPos = Ot(e), this._offset = t.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
			},
			stop: function() {
				this._inProgress && (this._step(!0), this._complete());
			},
			_animate: function() {
				this._animId = C(this._animate, this), this._step();
			},
			_step: function(e) {
				var t = +/* @__PURE__ */ new Date() - this._startTime, n = this._duration * 1e3;
				t < n ? this._runFrame(this._easeOut(t / n), e) : (this._runFrame(1), this._complete());
			},
			_runFrame: function(e, t) {
				var n = this._startPos.add(this._offset.multiplyBy(e));
				t && n._round(), J(this._el, n), this.fire("step");
			},
			_complete: function() {
				w(this._animId), this._inProgress = !1, this.fire("end");
			},
			_easeOut: function(e) {
				return 1 - (1 - e) ** this._easeOutPower;
			}
		}), Z = ae.extend({
			options: {
				crs: me,
				center: void 0,
				zoom: void 0,
				minZoom: void 0,
				maxZoom: void 0,
				layers: [],
				maxBounds: void 0,
				renderer: void 0,
				zoomAnimation: !0,
				zoomAnimationThreshold: 4,
				fadeAnimation: !0,
				markerZoomAnimation: !0,
				transform3DLimit: 8388608,
				zoomSnap: 1,
				zoomDelta: 1,
				trackResize: !0
			},
			initialize: function(e, t) {
				t = p(this, t), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(e), this._initLayout(), this._onResize = i(this._onResize, this), this._initEvents(), t.maxBounds && this.setMaxBounds(t.maxBounds), t.zoom !== void 0 && (this._zoom = this._limitZoom(t.zoom)), t.center && t.zoom !== void 0 && this.setView(M(t.center), t.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = U && H.any3d && !H.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), Y(this._proxy, ht, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
			},
			setView: function(e, t, r) {
				return t = t === void 0 ? this._zoom : this._limitZoom(t), e = this._limitCenter(M(e), t, this.options.maxBounds), r ||= {}, this._stop(), this._loaded && !r.reset && r !== !0 && (r.animate !== void 0 && (r.zoom = n({ animate: r.animate }, r.zoom), r.pan = n({
					animate: r.animate,
					duration: r.duration
				}, r.pan)), this._zoom === t ? this._tryAnimatedPan(e, r.pan) : this._tryAnimatedZoom && this._tryAnimatedZoom(e, t, r.zoom)) ? (clearTimeout(this._sizeTimer), this) : (this._resetView(e, t, r.pan && r.pan.noMoveStart), this);
			},
			setZoom: function(e, t) {
				return this._loaded ? this.setView(this.getCenter(), e, { zoom: t }) : (this._zoom = e, this);
			},
			zoomIn: function(e, t) {
				return e ||= H.any3d ? this.options.zoomDelta : 1, this.setZoom(this._zoom + e, t);
			},
			zoomOut: function(e, t) {
				return e ||= H.any3d ? this.options.zoomDelta : 1, this.setZoom(this._zoom - e, t);
			},
			setZoomAround: function(e, t, n) {
				var r = this.getZoomScale(t), i = this.getSize().divideBy(2), a = (e instanceof E ? e : this.latLngToContainerPoint(e)).subtract(i).multiplyBy(1 - 1 / r), o = this.containerPointToLatLng(i.add(a));
				return this.setView(o, t, { zoom: n });
			},
			_getBoundsCenterZoom: function(e, t) {
				t ||= {}, e = e.getBounds ? e.getBounds() : A(e);
				var n = D(t.paddingTopLeft || t.padding || [0, 0]), r = D(t.paddingBottomRight || t.padding || [0, 0]), i = this.getBoundsZoom(e, !1, n.add(r));
				if (i = typeof t.maxZoom == "number" ? Math.min(t.maxZoom, i) : i, i === 1e400) return {
					center: e.getCenter(),
					zoom: i
				};
				var a = r.subtract(n).divideBy(2), o = this.project(e.getSouthWest(), i), s = this.project(e.getNorthEast(), i);
				return {
					center: this.unproject(o.add(s).divideBy(2).add(a), i),
					zoom: i
				};
			},
			fitBounds: function(e, t) {
				if (e = A(e), !e.isValid()) throw Error("Bounds are not valid.");
				var n = this._getBoundsCenterZoom(e, t);
				return this.setView(n.center, n.zoom, t);
			},
			fitWorld: function(e) {
				return this.fitBounds([[-90, -180], [90, 180]], e);
			},
			panTo: function(e, t) {
				return this.setView(e, this._zoom, { pan: t });
			},
			panBy: function(e, t) {
				if (e = D(e).round(), t ||= {}, !e.x && !e.y) return this.fire("moveend");
				if (t.animate !== !0 && !this.getSize().contains(e)) return this._resetView(this.unproject(this.project(this.getCenter()).add(e)), this.getZoom()), this;
				if (this._panAnim || (this._panAnim = new an(), this._panAnim.on({
					step: this._onPanTransitionStep,
					end: this._onPanTransitionEnd
				}, this)), t.noMoveStart || this.fire("movestart"), t.animate !== !1) {
					K(this._mapPane, "leaflet-pan-anim");
					var n = this._getMapPanePos().subtract(e).round();
					this._panAnim.run(this._mapPane, n, t.duration || .25, t.easeLinearity);
				} else this._rawPanBy(e), this.fire("move").fire("moveend");
				return this;
			},
			flyTo: function(e, t, n) {
				if (n ||= {}, n.animate === !1 || !H.any3d) return this.setView(e, t, n);
				this._stop();
				var r = this.project(this.getCenter()), i = this.project(e), a = this.getSize(), o = this._zoom;
				e = M(e), t = t === void 0 ? o : t;
				var s = Math.max(a.x, a.y), c = s * this.getZoomScale(o, t), l = i.distanceTo(r) || 1, u = 1.42, d = u * u;
				function f(e) {
					var t = e ? -1 : 1, n = e ? c : s, r = (c * c - s * s + t * d * d * l * l) / (2 * n * d * l), i = Math.sqrt(r * r + 1) - r;
					return i < 1e-9 ? -18 : Math.log(i);
				}
				function p(e) {
					return (Math.exp(e) - Math.exp(-e)) / 2;
				}
				function m(e) {
					return (Math.exp(e) + Math.exp(-e)) / 2;
				}
				function h(e) {
					return p(e) / m(e);
				}
				var g = f(0);
				function _(e) {
					return s * (m(g) / m(g + u * e));
				}
				function v(e) {
					return s * (m(g) * h(g + u * e) - p(g)) / d;
				}
				function y(e) {
					return 1 - (1 - e) ** 1.5;
				}
				var b = Date.now(), x = (f(1) - g) / u, S = n.duration ? 1e3 * n.duration : 1e3 * x * .8;
				function ee() {
					var n = (Date.now() - b) / S, a = y(n) * x;
					n <= 1 ? (this._flyToFrame = C(ee, this), this._move(this.unproject(r.add(i.subtract(r).multiplyBy(v(a) / l)), o), this.getScaleZoom(s / _(a), o), { flyTo: !0 })) : this._move(e, t)._moveEnd(!0);
				}
				return this._moveStart(!0, n.noMoveStart), ee.call(this), this;
			},
			flyToBounds: function(e, t) {
				var n = this._getBoundsCenterZoom(e, t);
				return this.flyTo(n.center, n.zoom, t);
			},
			setMaxBounds: function(e) {
				return e = A(e), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), e.isValid() ? (this.options.maxBounds = e, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
			},
			setMinZoom: function(e) {
				var t = this.options.minZoom;
				return this.options.minZoom = e, this._loaded && t !== e && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(e) : this;
			},
			setMaxZoom: function(e) {
				var t = this.options.maxZoom;
				return this.options.maxZoom = e, this._loaded && t !== e && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(e) : this;
			},
			panInsideBounds: function(e, t) {
				this._enforcingBounds = !0;
				var n = this.getCenter(), r = this._limitCenter(n, this._zoom, A(e));
				return n.equals(r) || this.panTo(r, t), this._enforcingBounds = !1, this;
			},
			panInside: function(e, t) {
				t ||= {};
				var n = D(t.paddingTopLeft || t.padding || [0, 0]), r = D(t.paddingBottomRight || t.padding || [0, 0]), i = this.project(this.getCenter()), a = this.project(e), o = this.getPixelBounds(), s = k([o.min.add(n), o.max.subtract(r)]), c = s.getSize();
				if (!s.contains(a)) {
					this._enforcingBounds = !0;
					var l = a.subtract(s.getCenter()), u = s.extend(a).getSize().subtract(c);
					i.x += l.x < 0 ? -u.x : u.x, i.y += l.y < 0 ? -u.y : u.y, this.panTo(this.unproject(i), t), this._enforcingBounds = !1;
				}
				return this;
			},
			invalidateSize: function(e) {
				if (!this._loaded) return this;
				e = n({
					animate: !1,
					pan: !0
				}, e === !0 ? { animate: !0 } : e);
				var t = this.getSize();
				this._sizeChanged = !0, this._lastCenter = null;
				var r = this.getSize(), a = t.divideBy(2).round(), o = r.divideBy(2).round(), s = a.subtract(o);
				return !s.x && !s.y ? this : (e.animate && e.pan ? this.panBy(s) : (e.pan && this._rawPanBy(s), this.fire("move"), e.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(i(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
					oldSize: t,
					newSize: r
				}));
			},
			stop: function() {
				return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop();
			},
			locate: function(e) {
				if (e = this._locateOptions = n({
					timeout: 1e4,
					watch: !1
				}, e), !("geolocation" in navigator)) return this._handleGeolocationError({
					code: 0,
					message: "Geolocation not supported."
				}), this;
				var t = i(this._handleGeolocationResponse, this), r = i(this._handleGeolocationError, this);
				return e.watch ? this._locationWatchId = navigator.geolocation.watchPosition(t, r, e) : navigator.geolocation.getCurrentPosition(t, r, e), this;
			},
			stopLocate: function() {
				return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = !1), this;
			},
			_handleGeolocationError: function(e) {
				if (this._container._leaflet_id) {
					var t = e.code, n = e.message || (t === 1 ? "permission denied" : t === 2 ? "position unavailable" : "timeout");
					this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", {
						code: t,
						message: "Geolocation error: " + n + "."
					});
				}
			},
			_handleGeolocationResponse: function(e) {
				if (this._container._leaflet_id) {
					var t = new j(e.coords.latitude, e.coords.longitude), n = t.toBounds(e.coords.accuracy * 2), r = this._locateOptions;
					if (r.setView) {
						var i = this.getBoundsZoom(n);
						this.setView(t, r.maxZoom ? Math.min(i, r.maxZoom) : i);
					}
					var a = {
						latlng: t,
						bounds: n,
						timestamp: e.timestamp
					};
					for (var o in e.coords) typeof e.coords[o] == "number" && (a[o] = e.coords[o]);
					this.fire("locationfound", a);
				}
			},
			addHandler: function(e, t) {
				if (!t) return this;
				var n = this[e] = new t(this);
				return this._handlers.push(n), this.options[e] && n.enable(), this;
			},
			remove: function() {
				if (this._initEvents(!0), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id) throw Error("Map container is being reused by another instance");
				try {
					delete this._container._leaflet_id, delete this._containerId;
				} catch {
					this._container._leaflet_id = void 0, this._containerId = void 0;
				}
				for (var e in this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), G(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest &&= (w(this._resizeRequest), null), this._clearHandlers(), this._loaded && this.fire("unload"), this._layers) this._layers[e].remove();
				for (e in this._panes) G(this._panes[e]);
				return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
			},
			createPane: function(e, t) {
				var n = W("div", "leaflet-pane" + (e ? " leaflet-" + e.replace("Pane", "") + "-pane" : ""), t || this._mapPane);
				return e && (this._panes[e] = n), n;
			},
			getCenter: function() {
				return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint());
			},
			getZoom: function() {
				return this._zoom;
			},
			getBounds: function() {
				var e = this.getPixelBounds();
				return new se(this.unproject(e.getBottomLeft()), this.unproject(e.getTopRight()));
			},
			getMinZoom: function() {
				return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom;
			},
			getMaxZoom: function() {
				return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? 1e400 : this._layersMaxZoom : this.options.maxZoom;
			},
			getBoundsZoom: function(e, t, n) {
				e = A(e), n = D(n || [0, 0]);
				var r = this.getZoom() || 0, i = this.getMinZoom(), a = this.getMaxZoom(), o = e.getNorthWest(), s = e.getSouthEast(), c = this.getSize().subtract(n), l = k(this.project(s, r), this.project(o, r)).getSize(), u = H.any3d ? this.options.zoomSnap : 1, d = c.x / l.x, f = c.y / l.y, p = t ? Math.max(d, f) : Math.min(d, f);
				return r = this.getScaleZoom(p, r), u && (r = Math.round(r / (u / 100)) * (u / 100), r = t ? Math.ceil(r / u) * u : Math.floor(r / u) * u), Math.max(i, Math.min(a, r));
			},
			getSize: function() {
				return (!this._size || this._sizeChanged) && (this._size = new E(this._container.clientWidth || 0, this._container.clientHeight || 0), this._sizeChanged = !1), this._size.clone();
			},
			getPixelBounds: function(e, t) {
				var n = this._getTopLeftPoint(e, t);
				return new O(n, n.add(this.getSize()));
			},
			getPixelOrigin: function() {
				return this._checkIfLoaded(), this._pixelOrigin;
			},
			getPixelWorldBounds: function(e) {
				return this.options.crs.getProjectedBounds(e === void 0 ? this.getZoom() : e);
			},
			getPane: function(e) {
				return typeof e == "string" ? this._panes[e] : e;
			},
			getPanes: function() {
				return this._panes;
			},
			getContainer: function() {
				return this._container;
			},
			getZoomScale: function(e, t) {
				var n = this.options.crs;
				return t = t === void 0 ? this._zoom : t, n.scale(e) / n.scale(t);
			},
			getScaleZoom: function(e, t) {
				var n = this.options.crs;
				t = t === void 0 ? this._zoom : t;
				var r = n.zoom(e * n.scale(t));
				return isNaN(r) ? 1e400 : r;
			},
			project: function(e, t) {
				return t = t === void 0 ? this._zoom : t, this.options.crs.latLngToPoint(M(e), t);
			},
			unproject: function(e, t) {
				return t = t === void 0 ? this._zoom : t, this.options.crs.pointToLatLng(D(e), t);
			},
			layerPointToLatLng: function(e) {
				var t = D(e).add(this.getPixelOrigin());
				return this.unproject(t);
			},
			latLngToLayerPoint: function(e) {
				return this.project(M(e))._round()._subtract(this.getPixelOrigin());
			},
			wrapLatLng: function(e) {
				return this.options.crs.wrapLatLng(M(e));
			},
			wrapLatLngBounds: function(e) {
				return this.options.crs.wrapLatLngBounds(A(e));
			},
			distance: function(e, t) {
				return this.options.crs.distance(M(e), M(t));
			},
			containerPointToLayerPoint: function(e) {
				return D(e).subtract(this._getMapPanePos());
			},
			layerPointToContainerPoint: function(e) {
				return D(e).add(this._getMapPanePos());
			},
			containerPointToLatLng: function(e) {
				var t = this.containerPointToLayerPoint(D(e));
				return this.layerPointToLatLng(t);
			},
			latLngToContainerPoint: function(e) {
				return this.layerPointToContainerPoint(this.latLngToLayerPoint(M(e)));
			},
			mouseEventToContainerPoint: function(e) {
				return $t(e, this._container);
			},
			mouseEventToLayerPoint: function(e) {
				return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(e));
			},
			mouseEventToLatLng: function(e) {
				return this.layerPointToLatLng(this.mouseEventToLayerPoint(e));
			},
			_initContainer: function(e) {
				var t = this._container = gt(e);
				if (!t) throw Error("Map container not found.");
				if (t._leaflet_id) throw Error("Map container is already initialized.");
				Y(t, "scroll", this._onScroll, this), this._containerId = o(t);
			},
			_initLayout: function() {
				var e = this._container;
				this._fadeAnimated = this.options.fadeAnimation && H.any3d, K(e, "leaflet-container" + (H.touch ? " leaflet-touch" : "") + (H.retina ? " leaflet-retina" : "") + (H.ielt9 ? " leaflet-oldie" : "") + (H.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
				var t = _t(e, "position");
				t !== "absolute" && t !== "relative" && t !== "fixed" && t !== "sticky" && (e.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
			},
			_initPanes: function() {
				var e = this._panes = {};
				this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), J(this._mapPane, new E(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (K(e.markerPane, "leaflet-zoom-hide"), K(e.shadowPane, "leaflet-zoom-hide"));
			},
			_resetView: function(e, t, n) {
				J(this._mapPane, new E(0, 0));
				var r = !this._loaded;
				this._loaded = !0, t = this._limitZoom(t), this.fire("viewprereset");
				var i = this._zoom !== t;
				this._moveStart(i, n)._move(e, t)._moveEnd(i), this.fire("viewreset"), r && this.fire("load");
			},
			_moveStart: function(e, t) {
				return e && this.fire("zoomstart"), t || this.fire("movestart"), this;
			},
			_move: function(e, t, n, r) {
				t === void 0 && (t = this._zoom);
				var i = this._zoom !== t;
				return this._zoom = t, this._lastCenter = e, this._pixelOrigin = this._getNewPixelOrigin(e), r ? n && n.pinch && this.fire("zoom", n) : ((i || n && n.pinch) && this.fire("zoom", n), this.fire("move", n)), this;
			},
			_moveEnd: function(e) {
				return e && this.fire("zoomend"), this.fire("moveend");
			},
			_stop: function() {
				return w(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
			},
			_rawPanBy: function(e) {
				J(this._mapPane, this._getMapPanePos().subtract(e));
			},
			_getZoomSpan: function() {
				return this.getMaxZoom() - this.getMinZoom();
			},
			_panInsideMaxBounds: function() {
				this._enforcingBounds || this.panInsideBounds(this.options.maxBounds);
			},
			_checkIfLoaded: function() {
				if (!this._loaded) throw Error("Set map center and zoom first.");
			},
			_initEvents: function(e) {
				this._targets = {}, this._targets[o(this._container)] = this;
				var t = e ? X : Y;
				t(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && t(window, "resize", this._onResize, this), H.any3d && this.options.transform3DLimit && (e ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
			},
			_onResize: function() {
				w(this._resizeRequest), this._resizeRequest = C(function() {
					this.invalidateSize({ debounceMoveend: !0 });
				}, this);
			},
			_onScroll: function() {
				this._container.scrollTop = 0, this._container.scrollLeft = 0;
			},
			_onMoveEnd: function() {
				var e = this._getMapPanePos();
				Math.max(Math.abs(e.x), Math.abs(e.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom());
			},
			_findEventTargets: function(e, t) {
				for (var n = [], r, i = t === "mouseout" || t === "mouseover", a = e.target || e.srcElement, s = !1; a;) {
					if (r = this._targets[o(a)], r && (t === "click" || t === "preclick") && this._draggableMoved(r)) {
						s = !0;
						break;
					}
					if (r && r.listens(t, !0) && (i && !nn(a, e) || (n.push(r), i)) || a === this._container) break;
					a = a.parentNode;
				}
				return !n.length && !s && !i && this.listens(t, !0) && (n = [this]), n;
			},
			_isClickDisabled: function(e) {
				for (; e && e !== this._container;) {
					if (e._leaflet_disable_click) return !0;
					e = e.parentNode;
				}
			},
			_handleDOMEvent: function(e) {
				var t = e.target || e.srcElement;
				if (!(!this._loaded || t._leaflet_disable_events || e.type === "click" && this._isClickDisabled(t))) {
					var n = e.type;
					n === "mousedown" && Lt(t), this._fireDOMEvent(e, n);
				}
			},
			_mouseEvents: [
				"click",
				"dblclick",
				"mouseover",
				"mouseout",
				"contextmenu"
			],
			_fireDOMEvent: function(e, t, r) {
				if (e.type === "click") {
					var i = n({}, e);
					i.type = "preclick", this._fireDOMEvent(i, i.type, r);
				}
				var a = this._findEventTargets(e, t);
				if (r) {
					for (var o = [], s = 0; s < r.length; s++) r[s].listens(t, !0) && o.push(r[s]);
					a = o.concat(a);
				}
				if (a.length) {
					t === "contextmenu" && Xt(e);
					var c = a[0], l = { originalEvent: e };
					if (e.type !== "keypress" && e.type !== "keydown" && e.type !== "keyup") {
						var u = c.getLatLng && (!c._radius || c._radius <= 10);
						l.containerPoint = u ? this.latLngToContainerPoint(c.getLatLng()) : this.mouseEventToContainerPoint(e), l.layerPoint = this.containerPointToLayerPoint(l.containerPoint), l.latlng = u ? c.getLatLng() : this.layerPointToLatLng(l.layerPoint);
					}
					for (s = 0; s < a.length; s++) if (a[s].fire(t, l, !0), l.originalEvent._stopped || a[s].options.bubblingMouseEvents === !1 && v(this._mouseEvents, t) !== -1) return;
				}
			},
			_draggableMoved: function(e) {
				return e = e.dragging && e.dragging.enabled() ? e : this, e.dragging && e.dragging.moved() || this.boxZoom && this.boxZoom.moved();
			},
			_clearHandlers: function() {
				for (var e = 0, t = this._handlers.length; e < t; e++) this._handlers[e].disable();
			},
			whenReady: function(e, t) {
				return this._loaded ? e.call(t || this, { target: this }) : this.on("load", e, t), this;
			},
			_getMapPanePos: function() {
				return Ot(this._mapPane) || new E(0, 0);
			},
			_moved: function() {
				var e = this._getMapPanePos();
				return e && !e.equals([0, 0]);
			},
			_getTopLeftPoint: function(e, t) {
				return (e && t !== void 0 ? this._getNewPixelOrigin(e, t) : this.getPixelOrigin()).subtract(this._getMapPanePos());
			},
			_getNewPixelOrigin: function(e, t) {
				var n = this.getSize()._divideBy(2);
				return this.project(e, t)._subtract(n)._add(this._getMapPanePos())._round();
			},
			_latLngToNewLayerPoint: function(e, t, n) {
				var r = this._getNewPixelOrigin(n, t);
				return this.project(e, t)._subtract(r);
			},
			_latLngBoundsToNewLayerBounds: function(e, t, n) {
				var r = this._getNewPixelOrigin(n, t);
				return k([
					this.project(e.getSouthWest(), t)._subtract(r),
					this.project(e.getNorthWest(), t)._subtract(r),
					this.project(e.getSouthEast(), t)._subtract(r),
					this.project(e.getNorthEast(), t)._subtract(r)
				]);
			},
			_getCenterLayerPoint: function() {
				return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
			},
			_getCenterOffset: function(e) {
				return this.latLngToLayerPoint(e).subtract(this._getCenterLayerPoint());
			},
			_limitCenter: function(e, t, n) {
				if (!n) return e;
				var r = this.project(e, t), i = this.getSize().divideBy(2), a = new O(r.subtract(i), r.add(i)), o = this._getBoundsOffset(a, n, t);
				return Math.abs(o.x) <= 1 && Math.abs(o.y) <= 1 ? e : this.unproject(r.add(o), t);
			},
			_limitOffset: function(e, t) {
				if (!t) return e;
				var n = this.getPixelBounds(), r = new O(n.min.add(e), n.max.add(e));
				return e.add(this._getBoundsOffset(r, t));
			},
			_getBoundsOffset: function(e, t, n) {
				var r = k(this.project(t.getNorthEast(), n), this.project(t.getSouthWest(), n)), i = r.min.subtract(e.min), a = r.max.subtract(e.max);
				return new E(this._rebound(i.x, -a.x), this._rebound(i.y, -a.y));
			},
			_rebound: function(e, t) {
				return e + t > 0 ? Math.round(e - t) / 2 : Math.max(0, Math.ceil(e)) - Math.max(0, Math.floor(t));
			},
			_limitZoom: function(e) {
				var t = this.getMinZoom(), n = this.getMaxZoom(), r = H.any3d ? this.options.zoomSnap : 1;
				return r && (e = Math.round(e / r) * r), Math.max(t, Math.min(n, e));
			},
			_onPanTransitionStep: function() {
				this.fire("move");
			},
			_onPanTransitionEnd: function() {
				q(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
			},
			_tryAnimatedPan: function(e, t) {
				var n = this._getCenterOffset(e)._trunc();
				return (t && t.animate) !== !0 && !this.getSize().contains(n) ? !1 : (this.panBy(n, t), !0);
			},
			_createAnimProxy: function() {
				var e = this._proxy = W("div", "leaflet-proxy leaflet-zoom-animated");
				this._panes.mapPane.appendChild(e), this.on("zoomanim", function(e) {
					var t = mt, n = this._proxy.style[t];
					Dt(this._proxy, this.project(e.center, e.zoom), this.getZoomScale(e.zoom, 1)), n === this._proxy.style[t] && this._animatingZoom && this._onZoomTransitionEnd();
				}, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
			},
			_destroyAnimProxy: function() {
				G(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
			},
			_animMoveEnd: function() {
				var e = this.getCenter(), t = this.getZoom();
				Dt(this._proxy, this.project(e, t), this.getZoomScale(t, 1));
			},
			_catchTransitionEnd: function(e) {
				this._animatingZoom && e.propertyName.indexOf("transform") >= 0 && this._onZoomTransitionEnd();
			},
			_nothingToAnimate: function() {
				return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
			},
			_tryAnimatedZoom: function(e, t, n) {
				if (this._animatingZoom) return !0;
				if (n ||= {}, !this._zoomAnimated || n.animate === !1 || this._nothingToAnimate() || Math.abs(t - this._zoom) > this.options.zoomAnimationThreshold) return !1;
				var r = this.getZoomScale(t), i = this._getCenterOffset(e)._divideBy(1 - 1 / r);
				return n.animate !== !0 && !this.getSize().contains(i) ? !1 : (C(function() {
					this._moveStart(!0, n.noMoveStart || !1)._animateZoom(e, t, !0);
				}, this), !0);
			},
			_animateZoom: function(e, t, n, r) {
				this._mapPane && (n && (this._animatingZoom = !0, this._animateToCenter = e, this._animateToZoom = t, K(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
					center: e,
					zoom: t,
					noUpdate: r
				}), this._tempFireZoomEvent ||= this._zoom !== this._animateToZoom, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(i(this._onZoomTransitionEnd, this), 250));
			},
			_onZoomTransitionEnd: function() {
				this._animatingZoom && (this._mapPane && q(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
			}
		}), on = re.extend({
			options: { position: "topright" },
			initialize: function(e) {
				p(this, e);
			},
			getPosition: function() {
				return this.options.position;
			},
			setPosition: function(e) {
				var t = this._map;
				return t && t.removeControl(this), this.options.position = e, t && t.addControl(this), this;
			},
			getContainer: function() {
				return this._container;
			},
			addTo: function(e) {
				this.remove(), this._map = e;
				var t = this._container = this.onAdd(e), n = this.getPosition(), r = e._controlCorners[n];
				return K(t, "leaflet-control"), n.indexOf("bottom") === -1 ? r.appendChild(t) : r.insertBefore(t, r.firstChild), this._map.on("unload", this.remove, this), this;
			},
			remove: function() {
				return this._map &&= (G(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), null), this;
			},
			_refocusOnMap: function(e) {
				this._map && e && e.screenX > 0 && e.screenY > 0 && this._map.getContainer().focus();
			}
		}), sn = function(e) {
			return new on(e);
		};
		Z.include({
			addControl: function(e) {
				return e.addTo(this), this;
			},
			removeControl: function(e) {
				return e.remove(), this;
			},
			_initControlPos: function() {
				var e = this._controlCorners = {}, t = "leaflet-", n = this._controlContainer = W("div", t + "control-container", this._container);
				function r(r, i) {
					var a = t + r + " " + t + i;
					e[r + i] = W("div", a, n);
				}
				r("top", "left"), r("top", "right"), r("bottom", "left"), r("bottom", "right");
			},
			_clearControlPos: function() {
				for (var e in this._controlCorners) G(this._controlCorners[e]);
				G(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
			}
		});
		var cn = on.extend({
			options: {
				collapsed: !0,
				position: "topright",
				autoZIndex: !0,
				hideSingleBase: !1,
				sortLayers: !1,
				sortFunction: function(e, t, n, r) {
					return n < r ? -1 : +(r < n);
				}
			},
			initialize: function(e, t, n) {
				for (var r in p(this, n), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1, e) this._addLayer(e[r], r);
				for (r in t) this._addLayer(t[r], r, !0);
			},
			onAdd: function(e) {
				this._initLayout(), this._update(), this._map = e, e.on("zoomend", this._checkDisabledLayers, this);
				for (var t = 0; t < this._layers.length; t++) this._layers[t].layer.on("add remove", this._onLayerChange, this);
				return this._container;
			},
			addTo: function(e) {
				return on.prototype.addTo.call(this, e), this._expandIfNotCollapsed();
			},
			onRemove: function() {
				this._map.off("zoomend", this._checkDisabledLayers, this);
				for (var e = 0; e < this._layers.length; e++) this._layers[e].layer.off("add remove", this._onLayerChange, this);
			},
			addBaseLayer: function(e, t) {
				return this._addLayer(e, t), this._map ? this._update() : this;
			},
			addOverlay: function(e, t) {
				return this._addLayer(e, t, !0), this._map ? this._update() : this;
			},
			removeLayer: function(e) {
				e.off("add remove", this._onLayerChange, this);
				var t = this._getLayer(o(e));
				return t && this._layers.splice(this._layers.indexOf(t), 1), this._map ? this._update() : this;
			},
			expand: function() {
				K(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
				var e = this._map.getSize().y - (this._container.offsetTop + 50);
				return e < this._section.clientHeight ? (K(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = e + "px") : q(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
			},
			collapse: function() {
				return q(this._container, "leaflet-control-layers-expanded"), this;
			},
			_initLayout: function() {
				var e = "leaflet-control-layers", t = this._container = W("div", e), n = this.options.collapsed;
				t.setAttribute("aria-haspopup", !0), Yt(t), Jt(t);
				var r = this._section = W("section", e + "-list");
				n && (this._map.on("click", this.collapse, this), Y(t, {
					mouseenter: this._expandSafely,
					mouseleave: this.collapse
				}, this));
				var i = this._layersLink = W("a", e + "-toggle", t);
				i.href = "#", i.title = "Layers", i.setAttribute("role", "button"), Y(i, {
					keydown: function(e) {
						e.keyCode === 13 && this._expandSafely();
					},
					click: function(e) {
						Xt(e), this._expandSafely();
					}
				}, this), n || this.expand(), this._baseLayersList = W("div", e + "-base", r), this._separator = W("div", e + "-separator", r), this._overlaysList = W("div", e + "-overlays", r), t.appendChild(r);
			},
			_getLayer: function(e) {
				for (var t = 0; t < this._layers.length; t++) if (this._layers[t] && o(this._layers[t].layer) === e) return this._layers[t];
			},
			_addLayer: function(e, t, n) {
				this._map && e.on("add remove", this._onLayerChange, this), this._layers.push({
					layer: e,
					name: t,
					overlay: n
				}), this.options.sortLayers && this._layers.sort(i(function(e, t) {
					return this.options.sortFunction(e.layer, t.layer, e.name, t.name);
				}, this)), this.options.autoZIndex && e.setZIndex && (this._lastZIndex++, e.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
			},
			_update: function() {
				if (!this._container) return this;
				vt(this._baseLayersList), vt(this._overlaysList), this._layerControlInputs = [];
				var e, t, n, r, i = 0;
				for (n = 0; n < this._layers.length; n++) r = this._layers[n], this._addItem(r), t ||= r.overlay, e ||= !r.overlay, i += +!r.overlay;
				return this.options.hideSingleBase && (e &&= i > 1, this._baseLayersList.style.display = e ? "" : "none"), this._separator.style.display = t && e ? "" : "none", this;
			},
			_onLayerChange: function(e) {
				this._handlingClick || this._update();
				var t = this._getLayer(o(e.target)), n = t.overlay ? e.type === "add" ? "overlayadd" : "overlayremove" : e.type === "add" ? "baselayerchange" : null;
				n && this._map.fire(n, t);
			},
			_createRadioElement: function(e, t) {
				var n = "<input type=\"radio\" class=\"leaflet-control-layers-selector\" name=\"" + e + "\"" + (t ? " checked=\"checked\"" : "") + "/>", r = document.createElement("div");
				return r.innerHTML = n, r.firstChild;
			},
			_addItem: function(e) {
				var t = document.createElement("label"), n = this._map.hasLayer(e.layer), r;
				e.overlay ? (r = document.createElement("input"), r.type = "checkbox", r.className = "leaflet-control-layers-selector", r.defaultChecked = n) : r = this._createRadioElement("leaflet-base-layers_" + o(this), n), this._layerControlInputs.push(r), r.layerId = o(e.layer), Y(r, "click", this._onInputClick, this);
				var i = document.createElement("span");
				i.innerHTML = " " + e.name;
				var a = document.createElement("span");
				return t.appendChild(a), a.appendChild(r), a.appendChild(i), (e.overlay ? this._overlaysList : this._baseLayersList).appendChild(t), this._checkDisabledLayers(), t;
			},
			_onInputClick: function() {
				if (!this._preventClick) {
					var e = this._layerControlInputs, t, n, r = [], i = [];
					this._handlingClick = !0;
					for (var a = e.length - 1; a >= 0; a--) t = e[a], n = this._getLayer(t.layerId).layer, t.checked ? r.push(n) : t.checked || i.push(n);
					for (a = 0; a < i.length; a++) this._map.hasLayer(i[a]) && this._map.removeLayer(i[a]);
					for (a = 0; a < r.length; a++) this._map.hasLayer(r[a]) || this._map.addLayer(r[a]);
					this._handlingClick = !1, this._refocusOnMap();
				}
			},
			_checkDisabledLayers: function() {
				for (var e = this._layerControlInputs, t, n, r = this._map.getZoom(), i = e.length - 1; i >= 0; i--) t = e[i], n = this._getLayer(t.layerId).layer, t.disabled = n.options.minZoom !== void 0 && r < n.options.minZoom || n.options.maxZoom !== void 0 && r > n.options.maxZoom;
			},
			_expandIfNotCollapsed: function() {
				return this._map && !this.options.collapsed && this.expand(), this;
			},
			_expandSafely: function() {
				var e = this._section;
				this._preventClick = !0, Y(e, "click", Xt), this.expand();
				var t = this;
				setTimeout(function() {
					X(e, "click", Xt), t._preventClick = !1;
				});
			}
		}), ln = function(e, t, n) {
			return new cn(e, t, n);
		}, un = on.extend({
			options: {
				position: "topleft",
				zoomInText: "<span aria-hidden=\"true\">+</span>",
				zoomInTitle: "Zoom in",
				zoomOutText: "<span aria-hidden=\"true\">&#x2212;</span>",
				zoomOutTitle: "Zoom out"
			},
			onAdd: function(e) {
				var t = "leaflet-control-zoom", n = W("div", t + " leaflet-bar"), r = this.options;
				return this._zoomInButton = this._createButton(r.zoomInText, r.zoomInTitle, t + "-in", n, this._zoomIn), this._zoomOutButton = this._createButton(r.zoomOutText, r.zoomOutTitle, t + "-out", n, this._zoomOut), this._updateDisabled(), e.on("zoomend zoomlevelschange", this._updateDisabled, this), n;
			},
			onRemove: function(e) {
				e.off("zoomend zoomlevelschange", this._updateDisabled, this);
			},
			disable: function() {
				return this._disabled = !0, this._updateDisabled(), this;
			},
			enable: function() {
				return this._disabled = !1, this._updateDisabled(), this;
			},
			_zoomIn: function(e) {
				!this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
			},
			_zoomOut: function(e) {
				!this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
			},
			_createButton: function(e, t, n, r, i) {
				var a = W("a", n, r);
				return a.innerHTML = e, a.href = "#", a.title = t, a.setAttribute("role", "button"), a.setAttribute("aria-label", t), Yt(a), Y(a, "click", Zt), Y(a, "click", i, this), Y(a, "click", this._refocusOnMap, this), a;
			},
			_updateDisabled: function() {
				var e = this._map, t = "leaflet-disabled";
				q(this._zoomInButton, t), q(this._zoomOutButton, t), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || e._zoom === e.getMinZoom()) && (K(this._zoomOutButton, t), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || e._zoom === e.getMaxZoom()) && (K(this._zoomInButton, t), this._zoomInButton.setAttribute("aria-disabled", "true"));
			}
		});
		Z.mergeOptions({ zoomControl: !0 }), Z.addInitHook(function() {
			this.options.zoomControl && (this.zoomControl = new un(), this.addControl(this.zoomControl));
		});
		var dn = function(e) {
			return new un(e);
		}, fn = on.extend({
			options: {
				position: "bottomleft",
				maxWidth: 100,
				metric: !0,
				imperial: !0
			},
			onAdd: function(e) {
				var t = "leaflet-control-scale", n = W("div", t), r = this.options;
				return this._addScales(r, t + "-line", n), e.on(r.updateWhenIdle ? "moveend" : "move", this._update, this), e.whenReady(this._update, this), n;
			},
			onRemove: function(e) {
				e.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
			},
			_addScales: function(e, t, n) {
				e.metric && (this._mScale = W("div", t, n)), e.imperial && (this._iScale = W("div", t, n));
			},
			_update: function() {
				var e = this._map, t = e.getSize().y / 2, n = e.distance(e.containerPointToLatLng([0, t]), e.containerPointToLatLng([this.options.maxWidth, t]));
				this._updateScales(n);
			},
			_updateScales: function(e) {
				this.options.metric && e && this._updateMetric(e), this.options.imperial && e && this._updateImperial(e);
			},
			_updateMetric: function(e) {
				var t = this._getRoundNum(e), n = t < 1e3 ? t + " m" : t / 1e3 + " km";
				this._updateScale(this._mScale, n, t / e);
			},
			_updateImperial: function(e) {
				var t = e * 3.2808399, n, r, i;
				t > 5280 ? (n = t / 5280, r = this._getRoundNum(n), this._updateScale(this._iScale, r + " mi", r / n)) : (i = this._getRoundNum(t), this._updateScale(this._iScale, i + " ft", i / t));
			},
			_updateScale: function(e, t, n) {
				e.style.width = Math.round(this.options.maxWidth * n) + "px", e.innerHTML = t;
			},
			_getRoundNum: function(e) {
				var t = 10 ** ((Math.floor(e) + "").length - 1), n = e / t;
				return n = n >= 10 ? 10 : n >= 5 ? 5 : n >= 3 ? 3 : n >= 2 ? 2 : 1, t * n;
			}
		}), pn = function(e) {
			return new fn(e);
		}, mn = on.extend({
			options: {
				position: "bottomright",
				prefix: "<a href=\"https://leafletjs.com\" title=\"A JavaScript library for interactive maps\">" + (H.inlineSvg ? "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"8\" viewBox=\"0 0 12 8\" class=\"leaflet-attribution-flag\"><path fill=\"#4C7BE1\" d=\"M0 0h12v4H0z\"/><path fill=\"#FFD500\" d=\"M0 4h12v3H0z\"/><path fill=\"#E0BC00\" d=\"M0 7h12v1H0z\"/></svg> " : "") + "Leaflet</a>"
			},
			initialize: function(e) {
				p(this, e), this._attributions = {};
			},
			onAdd: function(e) {
				for (var t in e.attributionControl = this, this._container = W("div", "leaflet-control-attribution"), Yt(this._container), e._layers) e._layers[t].getAttribution && this.addAttribution(e._layers[t].getAttribution());
				return this._update(), e.on("layeradd", this._addAttribution, this), this._container;
			},
			onRemove: function(e) {
				e.off("layeradd", this._addAttribution, this);
			},
			_addAttribution: function(e) {
				e.layer.getAttribution && (this.addAttribution(e.layer.getAttribution()), e.layer.once("remove", function() {
					this.removeAttribution(e.layer.getAttribution());
				}, this));
			},
			setPrefix: function(e) {
				return this.options.prefix = e, this._update(), this;
			},
			addAttribution: function(e) {
				return e && (this._attributions[e] || (this._attributions[e] = 0), this._attributions[e]++, this._update()), this;
			},
			removeAttribution: function(e) {
				return e && this._attributions[e] && (this._attributions[e]--, this._update()), this;
			},
			_update: function() {
				if (this._map) {
					var e = [];
					for (var t in this._attributions) this._attributions[t] && e.push(t);
					var n = [];
					this.options.prefix && n.push(this.options.prefix), e.length && n.push(e.join(", ")), this._container.innerHTML = n.join(" <span aria-hidden=\"true\">|</span> ");
				}
			}
		});
		Z.mergeOptions({ attributionControl: !0 }), Z.addInitHook(function() {
			this.options.attributionControl && new mn().addTo(this);
		}), on.Layers = cn, on.Zoom = un, on.Scale = fn, on.Attribution = mn, sn.layers = ln, sn.zoom = dn, sn.scale = pn, sn.attribution = function(e) {
			return new mn(e);
		};
		var hn = re.extend({
			initialize: function(e) {
				this._map = e;
			},
			enable: function() {
				return this._enabled || (this._enabled = !0, this.addHooks()), this;
			},
			disable: function() {
				return this._enabled && (this._enabled = !1, this.removeHooks()), this;
			},
			enabled: function() {
				return !!this._enabled;
			}
		});
		hn.addTo = function(e, t) {
			return e.addHandler(t, this), this;
		};
		var gn = { Events: T }, _n = H.touch ? "touchstart mousedown" : "mousedown", vn = ae.extend({
			options: { clickTolerance: 3 },
			initialize: function(e, t, n, r) {
				p(this, r), this._element = e, this._dragStartTarget = t || e, this._preventOutline = n;
			},
			enable: function() {
				this._enabled ||= (Y(this._dragStartTarget, _n, this._onDown, this), !0);
			},
			disable: function() {
				this._enabled && (vn._dragging === this && this.finishDrag(!0), X(this._dragStartTarget, _n, this._onDown, this), this._enabled = !1, this._moved = !1);
			},
			_onDown: function(e) {
				if (this._enabled && (this._moved = !1, !xt(this._element, "leaflet-zoom-anim"))) {
					if (e.touches && e.touches.length !== 1) vn._dragging === this && this.finishDrag();
					else if (!(vn._dragging || e.shiftKey || e.which !== 1 && e.button !== 1 && !e.touches) && (vn._dragging = this, this._preventOutline && Lt(this._element), Nt(), kt(), !this._moving)) {
						this.fire("down");
						var t = e.touches ? e.touches[0] : e, n = zt(this._element);
						this._startPoint = new E(t.clientX, t.clientY), this._startPos = Ot(this._element), this._parentScale = Bt(n);
						var r = e.type === "mousedown";
						Y(document, r ? "mousemove" : "touchmove", this._onMove, this), Y(document, r ? "mouseup" : "touchend touchcancel", this._onUp, this);
					}
				}
			},
			_onMove: function(e) {
				if (this._enabled) {
					if (e.touches && e.touches.length > 1) this._moved = !0;
					else {
						var t = e.touches && e.touches.length === 1 ? e.touches[0] : e, n = new E(t.clientX, t.clientY)._subtract(this._startPoint);
						(n.x || n.y) && (Math.abs(n.x) + Math.abs(n.y) < this.options.clickTolerance || (n.x /= this._parentScale.x, n.y /= this._parentScale.y, Xt(e), this._moved || (this.fire("dragstart"), this._moved = !0, K(document.body, "leaflet-dragging"), this._lastTarget = e.target || e.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), K(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(n), this._moving = !0, this._lastEvent = e, this._updatePosition()));
					}
				}
			},
			_updatePosition: function() {
				var e = { originalEvent: this._lastEvent };
				this.fire("predrag", e), J(this._element, this._newPos), this.fire("drag", e);
			},
			_onUp: function() {
				this._enabled && this.finishDrag();
			},
			finishDrag: function(e) {
				q(document.body, "leaflet-dragging"), this._lastTarget &&= (q(this._lastTarget, "leaflet-drag-target"), null), X(document, "mousemove touchmove", this._onMove, this), X(document, "mouseup touchend touchcancel", this._onUp, this), Pt(), At();
				var t = this._moved && this._moving;
				this._moving = !1, vn._dragging = !1, t && this.fire("dragend", {
					noInertia: e,
					distance: this._newPos.distanceTo(this._startPos)
				});
			}
		});
		function yn(e, t, n) {
			for (var r, i = [
				1,
				4,
				2,
				8
			], a = 0, o, s, c, l, u = e.length, d, f; a < u; a++) e[a]._code = Mn(e[a], t);
			for (s = 0; s < 4; s++) {
				for (d = i[s], r = [], a = 0, u = e.length, o = u - 1; a < u; o = a++) c = e[a], l = e[o], c._code & d ? l._code & d || (f = jn(l, c, d, t, n), f._code = Mn(f, t), r.push(f)) : (l._code & d && (f = jn(l, c, d, t, n), f._code = Mn(f, t), r.push(f)), r.push(c));
				e = r;
			}
			return e;
		}
		function bn(e, t) {
			var n, r, i, a, o, s, c, l, u;
			if (!e || e.length === 0) throw Error("latlngs not passed");
			Fn(e) || (console.warn("latlngs are not flat! Only the first ring will be used"), e = e[0]);
			var d = M([0, 0]), f = A(e);
			f.getNorthWest().distanceTo(f.getSouthWest()) * f.getNorthEast().distanceTo(f.getNorthWest()) < 1700 && (d = xn(e));
			var p = e.length, m = [];
			for (n = 0; n < p; n++) {
				var h = M(e[n]);
				m.push(t.project(M([h.lat - d.lat, h.lng - d.lng])));
			}
			for (s = c = l = 0, n = 0, r = p - 1; n < p; r = n++) i = m[n], a = m[r], o = i.y * a.x - a.y * i.x, c += (i.x + a.x) * o, l += (i.y + a.y) * o, s += o * 3;
			u = s === 0 ? m[0] : [c / s, l / s];
			var g = t.unproject(D(u));
			return M([g.lat + d.lat, g.lng + d.lng]);
		}
		function xn(e) {
			for (var t = 0, n = 0, r = 0, i = 0; i < e.length; i++) {
				var a = M(e[i]);
				t += a.lat, n += a.lng, r++;
			}
			return M([t / r, n / r]);
		}
		var Sn = {
			__proto__: null,
			clipPolygon: yn,
			polygonCenter: bn,
			centroid: xn
		};
		function Cn(e, t) {
			if (!t || !e.length) return e.slice();
			var n = t * t;
			return e = On(e, n), e = En(e, n);
		}
		function wn(e, t, n) {
			return Math.sqrt(Pn(e, t, n, !0));
		}
		function Tn(e, t, n) {
			return Pn(e, t, n);
		}
		function En(e, t) {
			var n = e.length, r = new (typeof Uint8Array < "u" ? Uint8Array : Array)(n);
			r[0] = r[n - 1] = 1, Dn(e, r, t, 0, n - 1);
			var i, a = [];
			for (i = 0; i < n; i++) r[i] && a.push(e[i]);
			return a;
		}
		function Dn(e, t, n, r, i) {
			for (var a = 0, o, s = r + 1, c; s <= i - 1; s++) c = Pn(e[s], e[r], e[i], !0), c > a && (o = s, a = c);
			a > n && (t[o] = 1, Dn(e, t, n, r, o), Dn(e, t, n, o, i));
		}
		function On(e, t) {
			for (var n = [e[0]], r = 1, i = 0, a = e.length; r < a; r++) Nn(e[r], e[i]) > t && (n.push(e[r]), i = r);
			return i < a - 1 && n.push(e[a - 1]), n;
		}
		var kn;
		function An(e, t, n, r, i) {
			var a = r ? kn : Mn(e, n), o = Mn(t, n), s, c, l;
			for (kn = o;;) {
				if (!(a | o)) return [e, t];
				if (a & o) return !1;
				s = a || o, c = jn(e, t, s, n, i), l = Mn(c, n), s === a ? (e = c, a = l) : (t = c, o = l);
			}
		}
		function jn(e, t, n, r, i) {
			var a = t.x - e.x, o = t.y - e.y, s = r.min, c = r.max, l, u;
			return n & 8 ? (l = e.x + a * (c.y - e.y) / o, u = c.y) : n & 4 ? (l = e.x + a * (s.y - e.y) / o, u = s.y) : n & 2 ? (l = c.x, u = e.y + o * (c.x - e.x) / a) : n & 1 && (l = s.x, u = e.y + o * (s.x - e.x) / a), new E(l, u, i);
		}
		function Mn(e, t) {
			var n = 0;
			return e.x < t.min.x ? n |= 1 : e.x > t.max.x && (n |= 2), e.y < t.min.y ? n |= 4 : e.y > t.max.y && (n |= 8), n;
		}
		function Nn(e, t) {
			var n = t.x - e.x, r = t.y - e.y;
			return n * n + r * r;
		}
		function Pn(e, t, n, r) {
			var i = t.x, a = t.y, o = n.x - i, s = n.y - a, c = o * o + s * s, l;
			return c > 0 && (l = ((e.x - i) * o + (e.y - a) * s) / c, l > 1 ? (i = n.x, a = n.y) : l > 0 && (i += o * l, a += s * l)), o = e.x - i, s = e.y - a, r ? o * o + s * s : new E(i, a);
		}
		function Fn(e) {
			return !_(e[0]) || typeof e[0][0] != "object" && e[0][0] !== void 0;
		}
		function In(e) {
			return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), Fn(e);
		}
		function Ln(e, t) {
			var n, r, i, a, o, s, c, l;
			if (!e || e.length === 0) throw Error("latlngs not passed");
			Fn(e) || (console.warn("latlngs are not flat! Only the first ring will be used"), e = e[0]);
			var u = M([0, 0]), d = A(e);
			d.getNorthWest().distanceTo(d.getSouthWest()) * d.getNorthEast().distanceTo(d.getNorthWest()) < 1700 && (u = xn(e));
			var f = e.length, p = [];
			for (n = 0; n < f; n++) {
				var m = M(e[n]);
				p.push(t.project(M([m.lat - u.lat, m.lng - u.lng])));
			}
			for (n = 0, r = 0; n < f - 1; n++) r += p[n].distanceTo(p[n + 1]) / 2;
			if (r === 0) l = p[0];
			else for (n = 0, a = 0; n < f - 1; n++) if (o = p[n], s = p[n + 1], i = o.distanceTo(s), a += i, a > r) {
				c = (a - r) / i, l = [s.x - c * (s.x - o.x), s.y - c * (s.y - o.y)];
				break;
			}
			var h = t.unproject(D(l));
			return M([h.lat + u.lat, h.lng + u.lng]);
		}
		var Rn = {
			__proto__: null,
			simplify: Cn,
			pointToSegmentDistance: wn,
			closestPointOnSegment: Tn,
			clipSegment: An,
			_getEdgeIntersection: jn,
			_getBitCode: Mn,
			_sqClosestPointOnSegment: Pn,
			isFlat: Fn,
			_flat: In,
			polylineCenter: Ln
		}, zn = {
			project: function(e) {
				return new E(e.lng, e.lat);
			},
			unproject: function(e) {
				return new j(e.y, e.x);
			},
			bounds: new O([-180, -90], [180, 90])
		}, Bn = {
			R: 6378137,
			R_MINOR: 6356752.314245179,
			bounds: new O([-20037508.34279, -15496570.73972], [20037508.34279, 18764656.23138]),
			project: function(e) {
				var t = Math.PI / 180, n = this.R, r = e.lat * t, i = this.R_MINOR / n, a = Math.sqrt(1 - i * i), o = a * Math.sin(r), s = Math.tan(Math.PI / 4 - r / 2) / ((1 - o) / (1 + o)) ** (a / 2);
				return r = -n * Math.log(Math.max(s, 1e-10)), new E(e.lng * t * n, r);
			},
			unproject: function(e) {
				for (var t = 180 / Math.PI, n = this.R, r = this.R_MINOR / n, i = Math.sqrt(1 - r * r), a = Math.exp(-e.y / n), o = Math.PI / 2 - 2 * Math.atan(a), s = 0, c = .1, l; s < 15 && Math.abs(c) > 1e-7; s++) l = i * Math.sin(o), l = ((1 - l) / (1 + l)) ** (i / 2), c = Math.PI / 2 - 2 * Math.atan(a * l) - o, o += c;
				return new j(o * t, e.x * t / n);
			}
		}, Vn = {
			__proto__: null,
			LonLat: zn,
			Mercator: Bn,
			SphericalMercator: de
		}, Hn = n({}, le, {
			code: "EPSG:3395",
			projection: Bn,
			transformation: function() {
				var e = .5 / (Math.PI * Bn.R);
				return pe(e, .5, -e, .5);
			}()
		}), Un = n({}, le, {
			code: "EPSG:4326",
			projection: zn,
			transformation: pe(1 / 180, 1, -1 / 180, .5)
		}), Wn = n({}, ce, {
			projection: zn,
			transformation: pe(1, 0, -1, 0),
			scale: function(e) {
				return 2 ** e;
			},
			zoom: function(e) {
				return Math.log(e) / Math.LN2;
			},
			distance: function(e, t) {
				var n = t.lng - e.lng, r = t.lat - e.lat;
				return Math.sqrt(n * n + r * r);
			},
			infinite: !0
		});
		ce.Earth = le, ce.EPSG3395 = Hn, ce.EPSG3857 = me, ce.EPSG900913 = he, ce.EPSG4326 = Un, ce.Simple = Wn;
		var Gn = ae.extend({
			options: {
				pane: "overlayPane",
				attribution: null,
				bubblingMouseEvents: !0
			},
			addTo: function(e) {
				return e.addLayer(this), this;
			},
			remove: function() {
				return this.removeFrom(this._map || this._mapToAdd);
			},
			removeFrom: function(e) {
				return e && e.removeLayer(this), this;
			},
			getPane: function(e) {
				return this._map.getPane(e ? this.options[e] || e : this.options.pane);
			},
			addInteractiveTarget: function(e) {
				return this._map._targets[o(e)] = this, this;
			},
			removeInteractiveTarget: function(e) {
				return delete this._map._targets[o(e)], this;
			},
			getAttribution: function() {
				return this.options.attribution;
			},
			_layerAdd: function(e) {
				var t = e.target;
				if (t.hasLayer(this)) {
					if (this._map = t, this._zoomAnimated = t._zoomAnimated, this.getEvents) {
						var n = this.getEvents();
						t.on(n, this), this.once("remove", function() {
							t.off(n, this);
						}, this);
					}
					this.onAdd(t), this.fire("add"), t.fire("layeradd", { layer: this });
				}
			}
		});
		Z.include({
			addLayer: function(e) {
				if (!e._layerAdd) throw Error("The provided object is not a Layer.");
				var t = o(e);
				return this._layers[t] || (this._layers[t] = e, e._mapToAdd = this, e.beforeAdd && e.beforeAdd(this), this.whenReady(e._layerAdd, e)), this;
			},
			removeLayer: function(e) {
				var t = o(e);
				return this._layers[t] && (this._loaded && e.onRemove(this), delete this._layers[t], this._loaded && (this.fire("layerremove", { layer: e }), e.fire("remove")), e._map = e._mapToAdd = null), this;
			},
			hasLayer: function(e) {
				return o(e) in this._layers;
			},
			eachLayer: function(e, t) {
				for (var n in this._layers) e.call(t, this._layers[n]);
				return this;
			},
			_addLayers: function(e) {
				e = e ? _(e) ? e : [e] : [];
				for (var t = 0, n = e.length; t < n; t++) this.addLayer(e[t]);
			},
			_addZoomLimit: function(e) {
				isNaN(e.options.maxZoom) && isNaN(e.options.minZoom) || (this._zoomBoundLayers[o(e)] = e, this._updateZoomLevels());
			},
			_removeZoomLimit: function(e) {
				var t = o(e);
				this._zoomBoundLayers[t] && (delete this._zoomBoundLayers[t], this._updateZoomLevels());
			},
			_updateZoomLevels: function() {
				var e = 1e400, t = -1e400, n = this._getZoomSpan();
				for (var r in this._zoomBoundLayers) {
					var i = this._zoomBoundLayers[r].options;
					e = i.minZoom === void 0 ? e : Math.min(e, i.minZoom), t = i.maxZoom === void 0 ? t : Math.max(t, i.maxZoom);
				}
				this._layersMaxZoom = t === -1e400 ? void 0 : t, this._layersMinZoom = e === 1e400 ? void 0 : e, n !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
			}
		});
		var Kn = Gn.extend({
			initialize: function(e, t) {
				p(this, t), this._layers = {};
				var n, r;
				if (e) for (n = 0, r = e.length; n < r; n++) this.addLayer(e[n]);
			},
			addLayer: function(e) {
				var t = this.getLayerId(e);
				return this._layers[t] = e, this._map && this._map.addLayer(e), this;
			},
			removeLayer: function(e) {
				var t = e in this._layers ? e : this.getLayerId(e);
				return this._map && this._layers[t] && this._map.removeLayer(this._layers[t]), delete this._layers[t], this;
			},
			hasLayer: function(e) {
				return (typeof e == "number" ? e : this.getLayerId(e)) in this._layers;
			},
			clearLayers: function() {
				return this.eachLayer(this.removeLayer, this);
			},
			invoke: function(e) {
				var t = Array.prototype.slice.call(arguments, 1), n, r;
				for (n in this._layers) r = this._layers[n], r[e] && r[e].apply(r, t);
				return this;
			},
			onAdd: function(e) {
				this.eachLayer(e.addLayer, e);
			},
			onRemove: function(e) {
				this.eachLayer(e.removeLayer, e);
			},
			eachLayer: function(e, t) {
				for (var n in this._layers) e.call(t, this._layers[n]);
				return this;
			},
			getLayer: function(e) {
				return this._layers[e];
			},
			getLayers: function() {
				var e = [];
				return this.eachLayer(e.push, e), e;
			},
			setZIndex: function(e) {
				return this.invoke("setZIndex", e);
			},
			getLayerId: function(e) {
				return o(e);
			}
		}), qn = function(e, t) {
			return new Kn(e, t);
		}, Jn = Kn.extend({
			addLayer: function(e) {
				return this.hasLayer(e) ? this : (e.addEventParent(this), Kn.prototype.addLayer.call(this, e), this.fire("layeradd", { layer: e }));
			},
			removeLayer: function(e) {
				return this.hasLayer(e) ? (e in this._layers && (e = this._layers[e]), e.removeEventParent(this), Kn.prototype.removeLayer.call(this, e), this.fire("layerremove", { layer: e })) : this;
			},
			setStyle: function(e) {
				return this.invoke("setStyle", e);
			},
			bringToFront: function() {
				return this.invoke("bringToFront");
			},
			bringToBack: function() {
				return this.invoke("bringToBack");
			},
			getBounds: function() {
				var e = new se();
				for (var t in this._layers) {
					var n = this._layers[t];
					e.extend(n.getBounds ? n.getBounds() : n.getLatLng());
				}
				return e;
			}
		}), Yn = function(e, t) {
			return new Jn(e, t);
		}, Xn = re.extend({
			options: {
				popupAnchor: [0, 0],
				tooltipAnchor: [0, 0],
				crossOrigin: !1
			},
			initialize: function(e) {
				p(this, e);
			},
			createIcon: function(e) {
				return this._createIcon("icon", e);
			},
			createShadow: function(e) {
				return this._createIcon("shadow", e);
			},
			_createIcon: function(e, t) {
				var n = this._getIconUrl(e);
				if (!n) {
					if (e === "icon") throw Error("iconUrl not set in Icon options (see the docs).");
					return null;
				}
				var r = this._createImg(n, t && t.tagName === "IMG" ? t : null);
				return this._setIconStyles(r, e), (this.options.crossOrigin || this.options.crossOrigin === "") && (r.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), r;
			},
			_setIconStyles: function(e, t) {
				var n = this.options, r = n[t + "Size"];
				typeof r == "number" && (r = [r, r]);
				var i = D(r), a = D(t === "shadow" && n.shadowAnchor || n.iconAnchor || i && i.divideBy(2, !0));
				e.className = "leaflet-marker-" + t + " " + (n.className || ""), a && (e.style.marginLeft = -a.x + "px", e.style.marginTop = -a.y + "px"), i && (e.style.width = i.x + "px", e.style.height = i.y + "px");
			},
			_createImg: function(e, t) {
				return t ||= document.createElement("img"), t.src = e, t;
			},
			_getIconUrl: function(e) {
				return H.retina && this.options[e + "RetinaUrl"] || this.options[e + "Url"];
			}
		}), Zn = Xn.extend({
			options: {
				iconUrl: "marker-icon.png",
				iconRetinaUrl: "marker-icon-2x.png",
				shadowUrl: "marker-shadow.png",
				iconSize: [25, 41],
				iconAnchor: [12, 41],
				popupAnchor: [1, -34],
				tooltipAnchor: [16, -28],
				shadowSize: [41, 41]
			},
			_getIconUrl: function(e) {
				return typeof Zn.imagePath != "string" && (Zn.imagePath = this._detectIconPath()), (this.options.imagePath || Zn.imagePath) + Xn.prototype._getIconUrl.call(this, e);
			},
			_stripUrl: function(e) {
				var t = function(e, t, n) {
					var r = t.exec(e);
					return r && r[n];
				};
				return e = t(e, /^url\((['"])?(.+)\1\)$/, 2), e && t(e, /^(.*)marker-icon\.png$/, 1);
			},
			_detectIconPath: function() {
				var e = W("div", "leaflet-default-icon-path", document.body), t = _t(e, "background-image") || _t(e, "backgroundImage");
				if (document.body.removeChild(e), t = this._stripUrl(t)) return t;
				var n = document.querySelector("link[href$=\"leaflet.css\"]");
				return n ? n.href.substring(0, n.href.length - 11 - 1) : "";
			}
		}), Qn = hn.extend({
			initialize: function(e) {
				this._marker = e;
			},
			addHooks: function() {
				var e = this._marker._icon;
				this._draggable ||= new vn(e, e, !0), this._draggable.on({
					dragstart: this._onDragStart,
					predrag: this._onPreDrag,
					drag: this._onDrag,
					dragend: this._onDragEnd
				}, this).enable(), K(e, "leaflet-marker-draggable");
			},
			removeHooks: function() {
				this._draggable.off({
					dragstart: this._onDragStart,
					predrag: this._onPreDrag,
					drag: this._onDrag,
					dragend: this._onDragEnd
				}, this).disable(), this._marker._icon && q(this._marker._icon, "leaflet-marker-draggable");
			},
			moved: function() {
				return this._draggable && this._draggable._moved;
			},
			_adjustPan: function(e) {
				var t = this._marker, n = t._map, r = this._marker.options.autoPanSpeed, i = this._marker.options.autoPanPadding, a = Ot(t._icon), o = n.getPixelBounds(), s = n.getPixelOrigin(), c = k(o.min._subtract(s).add(i), o.max._subtract(s).subtract(i));
				if (!c.contains(a)) {
					var l = D((Math.max(c.max.x, a.x) - c.max.x) / (o.max.x - c.max.x) - (Math.min(c.min.x, a.x) - c.min.x) / (o.min.x - c.min.x), (Math.max(c.max.y, a.y) - c.max.y) / (o.max.y - c.max.y) - (Math.min(c.min.y, a.y) - c.min.y) / (o.min.y - c.min.y)).multiplyBy(r);
					n.panBy(l, { animate: !1 }), this._draggable._newPos._add(l), this._draggable._startPos._add(l), J(t._icon, this._draggable._newPos), this._onDrag(e), this._panRequest = C(this._adjustPan.bind(this, e));
				}
			},
			_onDragStart: function() {
				this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
			},
			_onPreDrag: function(e) {
				this._marker.options.autoPan && (w(this._panRequest), this._panRequest = C(this._adjustPan.bind(this, e)));
			},
			_onDrag: function(e) {
				var t = this._marker, n = t._shadow, r = Ot(t._icon), i = t._map.layerPointToLatLng(r);
				n && J(n, r), t._latlng = i, e.latlng = i, e.oldLatLng = this._oldLatLng, t.fire("move", e).fire("drag", e);
			},
			_onDragEnd: function(e) {
				w(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", e);
			}
		}), $n = Gn.extend({
			options: {
				icon: new Zn(),
				interactive: !0,
				keyboard: !0,
				title: "",
				alt: "Marker",
				zIndexOffset: 0,
				opacity: 1,
				riseOnHover: !1,
				riseOffset: 250,
				pane: "markerPane",
				shadowPane: "shadowPane",
				bubblingMouseEvents: !1,
				autoPanOnFocus: !0,
				draggable: !1,
				autoPan: !1,
				autoPanPadding: [50, 50],
				autoPanSpeed: 10
			},
			initialize: function(e, t) {
				p(this, t), this._latlng = M(e);
			},
			onAdd: function(e) {
				this._zoomAnimated = this._zoomAnimated && e.options.markerZoomAnimation, this._zoomAnimated && e.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update();
			},
			onRemove: function(e) {
				this.dragging && this.dragging.enabled() && (this.options.draggable = !0, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && e.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow();
			},
			getEvents: function() {
				return {
					zoom: this.update,
					viewreset: this.update
				};
			},
			getLatLng: function() {
				return this._latlng;
			},
			setLatLng: function(e) {
				var t = this._latlng;
				return this._latlng = M(e), this.update(), this.fire("move", {
					oldLatLng: t,
					latlng: this._latlng
				});
			},
			setZIndexOffset: function(e) {
				return this.options.zIndexOffset = e, this.update();
			},
			getIcon: function() {
				return this.options.icon;
			},
			setIcon: function(e) {
				return this.options.icon = e, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this;
			},
			getElement: function() {
				return this._icon;
			},
			update: function() {
				if (this._icon && this._map) {
					var e = this._map.latLngToLayerPoint(this._latlng).round();
					this._setPos(e);
				}
				return this;
			},
			_initIcon: function() {
				var e = this.options, t = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), n = e.icon.createIcon(this._icon), r = !1;
				n !== this._icon && (this._icon && this._removeIcon(), r = !0, e.title && (n.title = e.title), n.tagName === "IMG" && (n.alt = e.alt || "")), K(n, t), e.keyboard && (n.tabIndex = "0", n.setAttribute("role", "button")), this._icon = n, e.riseOnHover && this.on({
					mouseover: this._bringToFront,
					mouseout: this._resetZIndex
				}), this.options.autoPanOnFocus && Y(n, "focus", this._panOnFocus, this);
				var i = e.icon.createShadow(this._shadow), a = !1;
				i !== this._shadow && (this._removeShadow(), a = !0), i && (K(i, t), i.alt = ""), this._shadow = i, e.opacity < 1 && this._updateOpacity(), r && this.getPane().appendChild(this._icon), this._initInteraction(), i && a && this.getPane(e.shadowPane).appendChild(this._shadow);
			},
			_removeIcon: function() {
				this.options.riseOnHover && this.off({
					mouseover: this._bringToFront,
					mouseout: this._resetZIndex
				}), this.options.autoPanOnFocus && X(this._icon, "focus", this._panOnFocus, this), G(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
			},
			_removeShadow: function() {
				this._shadow && G(this._shadow), this._shadow = null;
			},
			_setPos: function(e) {
				this._icon && J(this._icon, e), this._shadow && J(this._shadow, e), this._zIndex = e.y + this.options.zIndexOffset, this._resetZIndex();
			},
			_updateZIndex: function(e) {
				this._icon && (this._icon.style.zIndex = this._zIndex + e);
			},
			_animateZoom: function(e) {
				var t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center).round();
				this._setPos(t);
			},
			_initInteraction: function() {
				if (this.options.interactive && (K(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), Qn)) {
					var e = this.options.draggable;
					this.dragging && (e = this.dragging.enabled(), this.dragging.disable()), this.dragging = new Qn(this), e && this.dragging.enable();
				}
			},
			setOpacity: function(e) {
				return this.options.opacity = e, this._map && this._updateOpacity(), this;
			},
			_updateOpacity: function() {
				var e = this.options.opacity;
				this._icon && wt(this._icon, e), this._shadow && wt(this._shadow, e);
			},
			_bringToFront: function() {
				this._updateZIndex(this.options.riseOffset);
			},
			_resetZIndex: function() {
				this._updateZIndex(0);
			},
			_panOnFocus: function() {
				var e = this._map;
				if (e) {
					var t = this.options.icon.options, n = t.iconSize ? D(t.iconSize) : D(0, 0), r = t.iconAnchor ? D(t.iconAnchor) : D(0, 0);
					e.panInside(this._latlng, {
						paddingTopLeft: r,
						paddingBottomRight: n.subtract(r)
					});
				}
			},
			_getPopupAnchor: function() {
				return this.options.icon.options.popupAnchor;
			},
			_getTooltipAnchor: function() {
				return this.options.icon.options.tooltipAnchor;
			}
		}), er = Gn.extend({
			options: {
				stroke: !0,
				color: "#3388ff",
				weight: 3,
				opacity: 1,
				lineCap: "round",
				lineJoin: "round",
				dashArray: null,
				dashOffset: null,
				fill: !1,
				fillColor: null,
				fillOpacity: .2,
				fillRule: "evenodd",
				interactive: !0,
				bubblingMouseEvents: !0
			},
			beforeAdd: function(e) {
				this._renderer = e.getRenderer(this);
			},
			onAdd: function() {
				this._renderer._initPath(this), this._reset(), this._renderer._addPath(this);
			},
			onRemove: function() {
				this._renderer._removePath(this);
			},
			redraw: function() {
				return this._map && this._renderer._updatePath(this), this;
			},
			setStyle: function(e) {
				return p(this, e), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && e && Object.prototype.hasOwnProperty.call(e, "weight") && this._updateBounds()), this;
			},
			bringToFront: function() {
				return this._renderer && this._renderer._bringToFront(this), this;
			},
			bringToBack: function() {
				return this._renderer && this._renderer._bringToBack(this), this;
			},
			getElement: function() {
				return this._path;
			},
			_reset: function() {
				this._project(), this._update();
			},
			_clickTolerance: function() {
				return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
			}
		}), tr = er.extend({
			options: {
				fill: !0,
				radius: 10
			},
			initialize: function(e, t) {
				p(this, t), this._latlng = M(e), this._radius = this.options.radius;
			},
			setLatLng: function(e) {
				var t = this._latlng;
				return this._latlng = M(e), this.redraw(), this.fire("move", {
					oldLatLng: t,
					latlng: this._latlng
				});
			},
			getLatLng: function() {
				return this._latlng;
			},
			setRadius: function(e) {
				return this.options.radius = this._radius = e, this.redraw();
			},
			getRadius: function() {
				return this._radius;
			},
			setStyle: function(e) {
				var t = e && e.radius || this._radius;
				return er.prototype.setStyle.call(this, e), this.setRadius(t), this;
			},
			_project: function() {
				this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
			},
			_updateBounds: function() {
				var e = this._radius, t = this._radiusY || e, n = this._clickTolerance(), r = [e + n, t + n];
				this._pxBounds = new O(this._point.subtract(r), this._point.add(r));
			},
			_update: function() {
				this._map && this._updatePath();
			},
			_updatePath: function() {
				this._renderer._updateCircle(this);
			},
			_empty: function() {
				return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
			},
			_containsPoint: function(e) {
				return e.distanceTo(this._point) <= this._radius + this._clickTolerance();
			}
		}), nr = tr.extend({
			initialize: function(e, t, r) {
				if (typeof t == "number" && (t = n({}, r, { radius: t })), p(this, t), this._latlng = M(e), isNaN(this.options.radius)) throw Error("Circle radius cannot be NaN");
				this._mRadius = this.options.radius;
			},
			setRadius: function(e) {
				return this._mRadius = e, this.redraw();
			},
			getRadius: function() {
				return this._mRadius;
			},
			getBounds: function() {
				var e = [this._radius, this._radiusY || this._radius];
				return new se(this._map.layerPointToLatLng(this._point.subtract(e)), this._map.layerPointToLatLng(this._point.add(e)));
			},
			setStyle: er.prototype.setStyle,
			_project: function() {
				var e = this._latlng.lng, t = this._latlng.lat, n = this._map, r = n.options.crs;
				if (r.distance === le.distance) {
					var i = Math.PI / 180, a = this._mRadius / le.R / i, o = n.project([t + a, e]), s = n.project([t - a, e]), c = o.add(s).divideBy(2), l = n.unproject(c).lat, u = Math.acos((Math.cos(a * i) - Math.sin(t * i) * Math.sin(l * i)) / (Math.cos(t * i) * Math.cos(l * i))) / i;
					(isNaN(u) || u === 0) && (u = a / Math.cos(Math.PI / 180 * t)), this._point = c.subtract(n.getPixelOrigin()), this._radius = isNaN(u) ? 0 : c.x - n.project([l, e - u]).x, this._radiusY = c.y - o.y;
				} else {
					var d = r.unproject(r.project(this._latlng).subtract([this._mRadius, 0]));
					this._point = n.latLngToLayerPoint(this._latlng), this._radius = this._point.x - n.latLngToLayerPoint(d).x;
				}
				this._updateBounds();
			}
		}), rr = er.extend({
			options: {
				smoothFactor: 1,
				noClip: !1
			},
			initialize: function(e, t) {
				p(this, t), this._setLatLngs(e);
			},
			getLatLngs: function() {
				return this._latlngs;
			},
			setLatLngs: function(e) {
				return this._setLatLngs(e), this.redraw();
			},
			isEmpty: function() {
				return !this._latlngs.length;
			},
			closestLayerPoint: function(e) {
				for (var t = 1e400, n = null, r = Pn, i, a, o = 0, s = this._parts.length; o < s; o++) for (var c = this._parts[o], l = 1, u = c.length; l < u; l++) {
					i = c[l - 1], a = c[l];
					var d = r(e, i, a, !0);
					d < t && (t = d, n = r(e, i, a));
				}
				return n && (n.distance = Math.sqrt(t)), n;
			},
			getCenter: function() {
				if (!this._map) throw Error("Must add layer to map before using getCenter()");
				return Ln(this._defaultShape(), this._map.options.crs);
			},
			getBounds: function() {
				return this._bounds;
			},
			addLatLng: function(e, t) {
				return t ||= this._defaultShape(), e = M(e), t.push(e), this._bounds.extend(e), this.redraw();
			},
			_setLatLngs: function(e) {
				this._bounds = new se(), this._latlngs = this._convertLatLngs(e);
			},
			_defaultShape: function() {
				return Fn(this._latlngs) ? this._latlngs : this._latlngs[0];
			},
			_convertLatLngs: function(e) {
				for (var t = [], n = Fn(e), r = 0, i = e.length; r < i; r++) n ? (t[r] = M(e[r]), this._bounds.extend(t[r])) : t[r] = this._convertLatLngs(e[r]);
				return t;
			},
			_project: function() {
				var e = new O();
				this._rings = [], this._projectLatlngs(this._latlngs, this._rings, e), this._bounds.isValid() && e.isValid() && (this._rawPxBounds = e, this._updateBounds());
			},
			_updateBounds: function() {
				var e = this._clickTolerance(), t = new E(e, e);
				this._rawPxBounds && (this._pxBounds = new O([this._rawPxBounds.min.subtract(t), this._rawPxBounds.max.add(t)]));
			},
			_projectLatlngs: function(e, t, n) {
				var r = e[0] instanceof j, i = e.length, a, o;
				if (r) {
					for (o = [], a = 0; a < i; a++) o[a] = this._map.latLngToLayerPoint(e[a]), n.extend(o[a]);
					t.push(o);
				} else for (a = 0; a < i; a++) this._projectLatlngs(e[a], t, n);
			},
			_clipPoints: function() {
				var e = this._renderer._bounds;
				if (this._parts = [], this._pxBounds && this._pxBounds.intersects(e)) {
					if (this.options.noClip) this._parts = this._rings;
					else for (var t = this._parts, n = 0, r, i = 0, a = this._rings.length, o, s, c; n < a; n++) for (c = this._rings[n], r = 0, o = c.length; r < o - 1; r++) s = An(c[r], c[r + 1], e, r, !0), s && (t[i] = t[i] || [], t[i].push(s[0]), (s[1] !== c[r + 1] || r === o - 2) && (t[i].push(s[1]), i++));
				}
			},
			_simplifyPoints: function() {
				for (var e = this._parts, t = this.options.smoothFactor, n = 0, r = e.length; n < r; n++) e[n] = Cn(e[n], t);
			},
			_update: function() {
				this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
			},
			_updatePath: function() {
				this._renderer._updatePoly(this);
			},
			_containsPoint: function(e, t) {
				var n, r, i, a, o, s, c = this._clickTolerance();
				if (!this._pxBounds || !this._pxBounds.contains(e)) return !1;
				for (n = 0, a = this._parts.length; n < a; n++) for (s = this._parts[n], r = 0, o = s.length, i = o - 1; r < o; i = r++) if ((t || r !== 0) && wn(e, s[i], s[r]) <= c) return !0;
				return !1;
			}
		});
		rr._flat = In;
		var ir = rr.extend({
			options: { fill: !0 },
			isEmpty: function() {
				return !this._latlngs.length || !this._latlngs[0].length;
			},
			getCenter: function() {
				if (!this._map) throw Error("Must add layer to map before using getCenter()");
				return bn(this._defaultShape(), this._map.options.crs);
			},
			_convertLatLngs: function(e) {
				var t = rr.prototype._convertLatLngs.call(this, e), n = t.length;
				return n >= 2 && t[0] instanceof j && t[0].equals(t[n - 1]) && t.pop(), t;
			},
			_setLatLngs: function(e) {
				rr.prototype._setLatLngs.call(this, e), Fn(this._latlngs) && (this._latlngs = [this._latlngs]);
			},
			_defaultShape: function() {
				return Fn(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
			},
			_clipPoints: function() {
				var e = this._renderer._bounds, t = this.options.weight, n = new E(t, t);
				if (e = new O(e.min.subtract(n), e.max.add(n)), this._parts = [], this._pxBounds && this._pxBounds.intersects(e)) {
					if (this.options.noClip) this._parts = this._rings;
					else for (var r = 0, i = this._rings.length, a; r < i; r++) a = yn(this._rings[r], e, !0), a.length && this._parts.push(a);
				}
			},
			_updatePath: function() {
				this._renderer._updatePoly(this, !0);
			},
			_containsPoint: function(e) {
				var t = !1, n, r, i, a, o, s, c, l;
				if (!this._pxBounds || !this._pxBounds.contains(e)) return !1;
				for (a = 0, c = this._parts.length; a < c; a++) for (n = this._parts[a], o = 0, l = n.length, s = l - 1; o < l; s = o++) r = n[o], i = n[s], r.y > e.y != i.y > e.y && e.x < (i.x - r.x) * (e.y - r.y) / (i.y - r.y) + r.x && (t = !t);
				return t || rr.prototype._containsPoint.call(this, e, !0);
			}
		}), ar = Jn.extend({
			initialize: function(e, t) {
				p(this, t), this._layers = {}, e && this.addData(e);
			},
			addData: function(e) {
				var t = _(e) ? e : e.features, n, r, i;
				if (t) {
					for (n = 0, r = t.length; n < r; n++) i = t[n], (i.geometries || i.geometry || i.features || i.coordinates) && this.addData(i);
					return this;
				}
				var a = this.options;
				if (a.filter && !a.filter(e)) return this;
				var o = or(e, a);
				return o ? (o.feature = pr(e), o.defaultOptions = o.options, this.resetStyle(o), a.onEachFeature && a.onEachFeature(e, o), this.addLayer(o)) : this;
			},
			resetStyle: function(e) {
				return e === void 0 ? this.eachLayer(this.resetStyle, this) : (e.options = n({}, e.defaultOptions), this._setLayerStyle(e, this.options.style), this);
			},
			setStyle: function(e) {
				return this.eachLayer(function(t) {
					this._setLayerStyle(t, e);
				}, this);
			},
			_setLayerStyle: function(e, t) {
				e.setStyle && (typeof t == "function" && (t = t(e.feature)), e.setStyle(t));
			}
		});
		function or(e, t) {
			var n = e.type === "Feature" ? e.geometry : e, r = n ? n.coordinates : null, i = [], a = t && t.pointToLayer, o = t && t.coordsToLatLng || cr, s, c, l, u;
			if (!r && !n) return null;
			switch (n.type) {
				case "Point": return s = o(r), sr(a, e, s, t);
				case "MultiPoint":
					for (l = 0, u = r.length; l < u; l++) s = o(r[l]), i.push(sr(a, e, s, t));
					return new Jn(i);
				case "LineString":
				case "MultiLineString": return c = lr(r, n.type === "LineString" ? 0 : 1, o), new rr(c, t);
				case "Polygon":
				case "MultiPolygon": return c = lr(r, n.type === "Polygon" ? 1 : 2, o), new ir(c, t);
				case "GeometryCollection":
					for (l = 0, u = n.geometries.length; l < u; l++) {
						var d = or({
							geometry: n.geometries[l],
							type: "Feature",
							properties: e.properties
						}, t);
						d && i.push(d);
					}
					return new Jn(i);
				case "FeatureCollection":
					for (l = 0, u = n.features.length; l < u; l++) {
						var f = or(n.features[l], t);
						f && i.push(f);
					}
					return new Jn(i);
				default: throw Error("Invalid GeoJSON object.");
			}
		}
		function sr(e, t, n, r) {
			return e ? e(t, n) : new $n(n, r && r.markersInheritOptions && r);
		}
		function cr(e) {
			return new j(e[1], e[0], e[2]);
		}
		function lr(e, t, n) {
			for (var r = [], i = 0, a = e.length, o; i < a; i++) o = t ? lr(e[i], t - 1, n) : (n || cr)(e[i]), r.push(o);
			return r;
		}
		function ur(e, t) {
			return e = M(e), e.alt === void 0 ? [u(e.lng, t), u(e.lat, t)] : [
				u(e.lng, t),
				u(e.lat, t),
				u(e.alt, t)
			];
		}
		function dr(e, t, n, r) {
			for (var i = [], a = 0, o = e.length; a < o; a++) i.push(t ? dr(e[a], Fn(e[a]) ? 0 : t - 1, n, r) : ur(e[a], r));
			return !t && n && i.length > 0 && i.push(i[0].slice()), i;
		}
		function fr(e, t) {
			return e.feature ? n({}, e.feature, { geometry: t }) : pr(t);
		}
		function pr(e) {
			return e.type === "Feature" || e.type === "FeatureCollection" ? e : {
				type: "Feature",
				properties: {},
				geometry: e
			};
		}
		var mr = { toGeoJSON: function(e) {
			return fr(this, {
				type: "Point",
				coordinates: ur(this.getLatLng(), e)
			});
		} };
		$n.include(mr), nr.include(mr), tr.include(mr), rr.include({ toGeoJSON: function(e) {
			var t = !Fn(this._latlngs), n = dr(this._latlngs, +!!t, !1, e);
			return fr(this, {
				type: (t ? "Multi" : "") + "LineString",
				coordinates: n
			});
		} }), ir.include({ toGeoJSON: function(e) {
			var t = !Fn(this._latlngs), n = t && !Fn(this._latlngs[0]), r = dr(this._latlngs, n ? 2 : +!!t, !0, e);
			return t || (r = [r]), fr(this, {
				type: (n ? "Multi" : "") + "Polygon",
				coordinates: r
			});
		} }), Kn.include({
			toMultiPoint: function(e) {
				var t = [];
				return this.eachLayer(function(n) {
					t.push(n.toGeoJSON(e).geometry.coordinates);
				}), fr(this, {
					type: "MultiPoint",
					coordinates: t
				});
			},
			toGeoJSON: function(e) {
				var t = this.feature && this.feature.geometry && this.feature.geometry.type;
				if (t === "MultiPoint") return this.toMultiPoint(e);
				var n = t === "GeometryCollection", r = [];
				return this.eachLayer(function(t) {
					if (t.toGeoJSON) {
						var i = t.toGeoJSON(e);
						if (n) r.push(i.geometry);
						else {
							var a = pr(i);
							a.type === "FeatureCollection" ? r.push.apply(r, a.features) : r.push(a);
						}
					}
				}), n ? fr(this, {
					geometries: r,
					type: "GeometryCollection"
				}) : {
					type: "FeatureCollection",
					features: r
				};
			}
		});
		function hr(e, t) {
			return new ar(e, t);
		}
		var gr = hr, _r = Gn.extend({
			options: {
				opacity: 1,
				alt: "",
				interactive: !1,
				crossOrigin: !1,
				errorOverlayUrl: "",
				zIndex: 1,
				className: ""
			},
			initialize: function(e, t, n) {
				this._url = e, this._bounds = A(t), p(this, n);
			},
			onAdd: function() {
				this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (K(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
			},
			onRemove: function() {
				G(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
			},
			setOpacity: function(e) {
				return this.options.opacity = e, this._image && this._updateOpacity(), this;
			},
			setStyle: function(e) {
				return e.opacity && this.setOpacity(e.opacity), this;
			},
			bringToFront: function() {
				return this._map && yt(this._image), this;
			},
			bringToBack: function() {
				return this._map && bt(this._image), this;
			},
			setUrl: function(e) {
				return this._url = e, this._image && (this._image.src = e), this;
			},
			setBounds: function(e) {
				return this._bounds = A(e), this._map && this._reset(), this;
			},
			getEvents: function() {
				var e = {
					zoom: this._reset,
					viewreset: this._reset
				};
				return this._zoomAnimated && (e.zoomanim = this._animateZoom), e;
			},
			setZIndex: function(e) {
				return this.options.zIndex = e, this._updateZIndex(), this;
			},
			getBounds: function() {
				return this._bounds;
			},
			getElement: function() {
				return this._image;
			},
			_initImage: function() {
				var e = this._url.tagName === "IMG", t = this._image = e ? this._url : W("img");
				K(t, "leaflet-image-layer"), this._zoomAnimated && K(t, "leaflet-zoom-animated"), this.options.className && K(t, this.options.className), t.onselectstart = l, t.onmousemove = l, t.onload = i(this.fire, this, "load"), t.onerror = i(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (t.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), e ? this._url = t.src : (t.src = this._url, t.alt = this.options.alt);
			},
			_animateZoom: function(e) {
				var t = this._map.getZoomScale(e.zoom), n = this._map._latLngBoundsToNewLayerBounds(this._bounds, e.zoom, e.center).min;
				Dt(this._image, n, t);
			},
			_reset: function() {
				var e = this._image, t = new O(this._map.latLngToLayerPoint(this._bounds.getNorthWest()), this._map.latLngToLayerPoint(this._bounds.getSouthEast())), n = t.getSize();
				J(e, t.min), e.style.width = n.x + "px", e.style.height = n.y + "px";
			},
			_updateOpacity: function() {
				wt(this._image, this.options.opacity);
			},
			_updateZIndex: function() {
				this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._image.style.zIndex = this.options.zIndex);
			},
			_overlayOnError: function() {
				this.fire("error");
				var e = this.options.errorOverlayUrl;
				e && this._url !== e && (this._url = e, this._image.src = e);
			},
			getCenter: function() {
				return this._bounds.getCenter();
			}
		}), vr = function(e, t, n) {
			return new _r(e, t, n);
		}, yr = _r.extend({
			options: {
				autoplay: !0,
				loop: !0,
				keepAspectRatio: !0,
				muted: !1,
				playsInline: !0
			},
			_initImage: function() {
				var e = this._url.tagName === "VIDEO", t = this._image = e ? this._url : W("video");
				if (K(t, "leaflet-image-layer"), this._zoomAnimated && K(t, "leaflet-zoom-animated"), this.options.className && K(t, this.options.className), t.onselectstart = l, t.onmousemove = l, t.onloadeddata = i(this.fire, this, "load"), e) {
					for (var n = t.getElementsByTagName("source"), r = [], a = 0; a < n.length; a++) r.push(n[a].src);
					this._url = n.length > 0 ? r : [t.src];
				} else {
					_(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(t.style, "objectFit") && (t.style.objectFit = "fill"), t.autoplay = !!this.options.autoplay, t.loop = !!this.options.loop, t.muted = !!this.options.muted, t.playsInline = !!this.options.playsInline;
					for (var o = 0; o < this._url.length; o++) {
						var s = W("source");
						s.src = this._url[o], t.appendChild(s);
					}
				}
			}
		}), br = _r.extend({ _initImage: function() {
			var e = this._image = this._url;
			K(e, "leaflet-image-layer"), this._zoomAnimated && K(e, "leaflet-zoom-animated"), this.options.className && K(e, this.options.className), e.onselectstart = l, e.onmousemove = l;
		} }), xr = Gn.extend({
			options: {
				interactive: !1,
				offset: [0, 0],
				className: "",
				pane: void 0,
				content: ""
			},
			initialize: function(e, t) {
				e && (e instanceof j || _(e)) ? (this._latlng = M(e), p(this, t)) : (p(this, e), this._source = t), this.options.content && (this._content = this.options.content);
			},
			openOn: function(e) {
				return e = arguments.length ? e : this._source._map, e.hasLayer(this) || e.addLayer(this), this;
			},
			close: function() {
				return this._map && this._map.removeLayer(this), this;
			},
			toggle: function(e) {
				return this._map ? this.close() : (arguments.length ? this._source = e : e = this._source, this._prepareOpen(), this.openOn(e._map)), this;
			},
			onAdd: function(e) {
				this._zoomAnimated = e._zoomAnimated, this._container || this._initLayout(), e._fadeAnimated && wt(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), e._fadeAnimated && wt(this._container, 1), this.bringToFront(), this.options.interactive && (K(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
			},
			onRemove: function(e) {
				e._fadeAnimated ? (wt(this._container, 0), this._removeTimeout = setTimeout(i(G, void 0, this._container), 200)) : G(this._container), this.options.interactive && (q(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
			},
			getLatLng: function() {
				return this._latlng;
			},
			setLatLng: function(e) {
				return this._latlng = M(e), this._map && (this._updatePosition(), this._adjustPan()), this;
			},
			getContent: function() {
				return this._content;
			},
			setContent: function(e) {
				return this._content = e, this.update(), this;
			},
			getElement: function() {
				return this._container;
			},
			update: function() {
				this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan());
			},
			getEvents: function() {
				var e = {
					zoom: this._updatePosition,
					viewreset: this._updatePosition
				};
				return this._zoomAnimated && (e.zoomanim = this._animateZoom), e;
			},
			isOpen: function() {
				return !!this._map && this._map.hasLayer(this);
			},
			bringToFront: function() {
				return this._map && yt(this._container), this;
			},
			bringToBack: function() {
				return this._map && bt(this._container), this;
			},
			_prepareOpen: function(e) {
				var t = this._source;
				if (!t._map) return !1;
				if (t instanceof Jn) {
					t = null;
					var n = this._source._layers;
					for (var r in n) if (n[r]._map) {
						t = n[r];
						break;
					}
					if (!t) return !1;
					this._source = t;
				}
				if (!e) {
					if (t.getCenter) e = t.getCenter();
					else if (t.getLatLng) e = t.getLatLng();
					else if (t.getBounds) e = t.getBounds().getCenter();
					else throw Error("Unable to get source layer LatLng.");
				}
				return this.setLatLng(e), this._map && this.update(), !0;
			},
			_updateContent: function() {
				if (this._content) {
					var e = this._contentNode, t = typeof this._content == "function" ? this._content(this._source || this) : this._content;
					if (typeof t == "string") e.innerHTML = t;
					else {
						for (; e.hasChildNodes();) e.removeChild(e.firstChild);
						e.appendChild(t);
					}
					this.fire("contentupdate");
				}
			},
			_updatePosition: function() {
				if (this._map) {
					var e = this._map.latLngToLayerPoint(this._latlng), t = D(this.options.offset), n = this._getAnchor();
					this._zoomAnimated ? J(this._container, e.add(n)) : t = t.add(e).add(n);
					var r = this._containerBottom = -t.y, i = this._containerLeft = -Math.round(this._containerWidth / 2) + t.x;
					this._container.style.bottom = r + "px", this._container.style.left = i + "px";
				}
			},
			_getAnchor: function() {
				return [0, 0];
			}
		});
		Z.include({ _initOverlay: function(e, t, n, r) {
			var i = t;
			return i instanceof e || (i = new e(r).setContent(t)), n && i.setLatLng(n), i;
		} }), Gn.include({ _initOverlay: function(e, t, n, r) {
			var i = n;
			return i instanceof e ? (p(i, r), i._source = this) : (i = t && !r ? t : new e(r, this), i.setContent(n)), i;
		} });
		var Sr = xr.extend({
			options: {
				pane: "popupPane",
				offset: [0, 7],
				maxWidth: 300,
				minWidth: 50,
				maxHeight: null,
				autoPan: !0,
				autoPanPaddingTopLeft: null,
				autoPanPaddingBottomRight: null,
				autoPanPadding: [5, 5],
				keepInView: !1,
				closeButton: !0,
				autoClose: !0,
				closeOnEscapeKey: !0,
				className: ""
			},
			openOn: function(e) {
				return e = arguments.length ? e : this._source._map, !e.hasLayer(this) && e._popup && e._popup.options.autoClose && e.removeLayer(e._popup), e._popup = this, xr.prototype.openOn.call(this, e);
			},
			onAdd: function(e) {
				xr.prototype.onAdd.call(this, e), e.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof er || this._source.on("preclick", qt));
			},
			onRemove: function(e) {
				xr.prototype.onRemove.call(this, e), e.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof er || this._source.off("preclick", qt));
			},
			getEvents: function() {
				var e = xr.prototype.getEvents.call(this);
				return (this.options.closeOnClick === void 0 ? this._map.options.closePopupOnClick : this.options.closeOnClick) && (e.preclick = this.close), this.options.keepInView && (e.moveend = this._adjustPan), e;
			},
			_initLayout: function() {
				var e = "leaflet-popup", t = this._container = W("div", e + " " + (this.options.className || "") + " leaflet-zoom-animated"), n = this._wrapper = W("div", e + "-content-wrapper", t);
				if (this._contentNode = W("div", e + "-content", n), Yt(t), Jt(this._contentNode), Y(t, "contextmenu", qt), this._tipContainer = W("div", e + "-tip-container", t), this._tip = W("div", e + "-tip", this._tipContainer), this.options.closeButton) {
					var r = this._closeButton = W("a", e + "-close-button", t);
					r.setAttribute("role", "button"), r.setAttribute("aria-label", "Close popup"), r.href = "#close", r.innerHTML = "<span aria-hidden=\"true\">&#215;</span>", Y(r, "click", function(e) {
						Xt(e), this.close();
					}, this);
				}
			},
			_updateLayout: function() {
				var e = this._contentNode, t = e.style;
				t.width = "", t.whiteSpace = "nowrap";
				var n = e.offsetWidth;
				n = Math.min(n, this.options.maxWidth), n = Math.max(n, this.options.minWidth), t.width = n + 1 + "px", t.whiteSpace = "", t.height = "";
				var r = e.offsetHeight, i = this.options.maxHeight, a = "leaflet-popup-scrolled";
				i && r > i ? (t.height = i + "px", K(e, a)) : q(e, a), this._containerWidth = this._container.offsetWidth;
			},
			_animateZoom: function(e) {
				var t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center), n = this._getAnchor();
				J(this._container, t.add(n));
			},
			_adjustPan: function() {
				if (this.options.autoPan) {
					if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) this._autopanning = !1;
					else {
						var e = this._map, t = parseInt(_t(this._container, "marginBottom"), 10) || 0, n = this._container.offsetHeight + t, r = this._containerWidth, i = new E(this._containerLeft, -n - this._containerBottom);
						i._add(Ot(this._container));
						var a = e.layerPointToContainerPoint(i), o = D(this.options.autoPanPadding), s = D(this.options.autoPanPaddingTopLeft || o), c = D(this.options.autoPanPaddingBottomRight || o), l = e.getSize(), u = 0, d = 0;
						a.x + r + c.x > l.x && (u = a.x + r - l.x + c.x), a.x - u - s.x < 0 && (u = a.x - s.x), a.y + n + c.y > l.y && (d = a.y + n - l.y + c.y), a.y - d - s.y < 0 && (d = a.y - s.y), (u || d) && (this.options.keepInView && (this._autopanning = !0), e.fire("autopanstart").panBy([u, d]));
					}
				}
			},
			_getAnchor: function() {
				return D(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
			}
		}), Cr = function(e, t) {
			return new Sr(e, t);
		};
		Z.mergeOptions({ closePopupOnClick: !0 }), Z.include({
			openPopup: function(e, t, n) {
				return this._initOverlay(Sr, e, t, n).openOn(this), this;
			},
			closePopup: function(e) {
				return e = arguments.length ? e : this._popup, e && e.close(), this;
			}
		}), Gn.include({
			bindPopup: function(e, t) {
				return this._popup = this._initOverlay(Sr, this._popup, e, t), this._popupHandlersAdded ||= (this.on({
					click: this._openPopup,
					keypress: this._onKeyPress,
					remove: this.closePopup,
					move: this._movePopup
				}), !0), this;
			},
			unbindPopup: function() {
				return this._popup &&= (this.off({
					click: this._openPopup,
					keypress: this._onKeyPress,
					remove: this.closePopup,
					move: this._movePopup
				}), this._popupHandlersAdded = !1, null), this;
			},
			openPopup: function(e) {
				return this._popup && (this instanceof Jn || (this._popup._source = this), this._popup._prepareOpen(e || this._latlng) && this._popup.openOn(this._map)), this;
			},
			closePopup: function() {
				return this._popup && this._popup.close(), this;
			},
			togglePopup: function() {
				return this._popup && this._popup.toggle(this), this;
			},
			isPopupOpen: function() {
				return this._popup ? this._popup.isOpen() : !1;
			},
			setPopupContent: function(e) {
				return this._popup && this._popup.setContent(e), this;
			},
			getPopup: function() {
				return this._popup;
			},
			_openPopup: function(e) {
				if (this._popup && this._map) {
					Zt(e);
					var t = e.layer || e.target;
					this._popup._source === t && !(t instanceof er) ? this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(e.latlng) : (this._popup._source = t, this.openPopup(e.latlng));
				}
			},
			_movePopup: function(e) {
				this._popup.setLatLng(e.latlng);
			},
			_onKeyPress: function(e) {
				e.originalEvent.keyCode === 13 && this._openPopup(e);
			}
		});
		var wr = xr.extend({
			options: {
				pane: "tooltipPane",
				offset: [0, 0],
				direction: "auto",
				permanent: !1,
				sticky: !1,
				opacity: .9
			},
			onAdd: function(e) {
				xr.prototype.onAdd.call(this, e), this.setOpacity(this.options.opacity), e.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
			},
			onRemove: function(e) {
				xr.prototype.onRemove.call(this, e), e.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
			},
			getEvents: function() {
				var e = xr.prototype.getEvents.call(this);
				return this.options.permanent || (e.preclick = this.close), e;
			},
			_initLayout: function() {
				var e = "leaflet-tooltip " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
				this._contentNode = this._container = W("div", e), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + o(this));
			},
			_updateLayout: function() {},
			_adjustPan: function() {},
			_setPosition: function(e) {
				var t, n, r = this._map, i = this._container, a = r.latLngToContainerPoint(r.getCenter()), o = r.layerPointToContainerPoint(e), s = this.options.direction, c = i.offsetWidth, l = i.offsetHeight, u = D(this.options.offset), d = this._getAnchor();
				s === "top" ? (t = c / 2, n = l) : s === "bottom" ? (t = c / 2, n = 0) : s === "center" ? (t = c / 2, n = l / 2) : s === "right" ? (t = 0, n = l / 2) : s === "left" ? (t = c, n = l / 2) : o.x < a.x ? (s = "right", t = 0, n = l / 2) : (s = "left", t = c + (u.x + d.x) * 2, n = l / 2), e = e.subtract(D(t, n, !0)).add(u).add(d), q(i, "leaflet-tooltip-right"), q(i, "leaflet-tooltip-left"), q(i, "leaflet-tooltip-top"), q(i, "leaflet-tooltip-bottom"), K(i, "leaflet-tooltip-" + s), J(i, e);
			},
			_updatePosition: function() {
				var e = this._map.latLngToLayerPoint(this._latlng);
				this._setPosition(e);
			},
			setOpacity: function(e) {
				this.options.opacity = e, this._container && wt(this._container, e);
			},
			_animateZoom: function(e) {
				var t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center);
				this._setPosition(t);
			},
			_getAnchor: function() {
				return D(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
			}
		}), Tr = function(e, t) {
			return new wr(e, t);
		};
		Z.include({
			openTooltip: function(e, t, n) {
				return this._initOverlay(wr, e, t, n).openOn(this), this;
			},
			closeTooltip: function(e) {
				return e.close(), this;
			}
		}), Gn.include({
			bindTooltip: function(e, t) {
				return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(wr, this._tooltip, e, t), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
			},
			unbindTooltip: function() {
				return this._tooltip &&= (this._initTooltipInteractions(!0), this.closeTooltip(), null), this;
			},
			_initTooltipInteractions: function(e) {
				if (e || !this._tooltipHandlersAdded) {
					var t = e ? "off" : "on", n = {
						remove: this.closeTooltip,
						move: this._moveTooltip
					};
					this._tooltip.options.permanent ? n.add = this._openTooltip : (n.mouseover = this._openTooltip, n.mouseout = this.closeTooltip, n.click = this._openTooltip, this._map ? this._addFocusListeners() : n.add = this._addFocusListeners), this._tooltip.options.sticky && (n.mousemove = this._moveTooltip), this[t](n), this._tooltipHandlersAdded = !e;
				}
			},
			openTooltip: function(e) {
				return this._tooltip && (this instanceof Jn || (this._tooltip._source = this), this._tooltip._prepareOpen(e) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
			},
			closeTooltip: function() {
				if (this._tooltip) return this._tooltip.close();
			},
			toggleTooltip: function() {
				return this._tooltip && this._tooltip.toggle(this), this;
			},
			isTooltipOpen: function() {
				return this._tooltip.isOpen();
			},
			setTooltipContent: function(e) {
				return this._tooltip && this._tooltip.setContent(e), this;
			},
			getTooltip: function() {
				return this._tooltip;
			},
			_addFocusListeners: function() {
				this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this);
			},
			_addFocusListenersOnLayer: function(e) {
				var t = typeof e.getElement == "function" && e.getElement();
				t && (Y(t, "focus", function() {
					this._tooltip._source = e, this.openTooltip();
				}, this), Y(t, "blur", this.closeTooltip, this));
			},
			_setAriaDescribedByOnLayer: function(e) {
				var t = typeof e.getElement == "function" && e.getElement();
				t && t.setAttribute("aria-describedby", this._tooltip._container.id);
			},
			_openTooltip: function(e) {
				if (this._tooltip && this._map) {
					if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
						this._openOnceFlag = !0;
						var t = this;
						this._map.once("moveend", function() {
							t._openOnceFlag = !1, t._openTooltip(e);
						});
					} else this._tooltip._source = e.layer || e.target, this.openTooltip(this._tooltip.options.sticky ? e.latlng : void 0);
				}
			},
			_moveTooltip: function(e) {
				var t = e.latlng, n, r;
				this._tooltip.options.sticky && e.originalEvent && (n = this._map.mouseEventToContainerPoint(e.originalEvent), r = this._map.containerPointToLayerPoint(n), t = this._map.layerPointToLatLng(r)), this._tooltip.setLatLng(t);
			}
		});
		var Er = Xn.extend({
			options: {
				iconSize: [12, 12],
				html: !1,
				bgPos: null,
				className: "leaflet-div-icon"
			},
			createIcon: function(e) {
				var t = e && e.tagName === "DIV" ? e : document.createElement("div"), n = this.options;
				if (n.html instanceof Element ? (vt(t), t.appendChild(n.html)) : t.innerHTML = n.html === !1 ? "" : n.html, n.bgPos) {
					var r = D(n.bgPos);
					t.style.backgroundPosition = -r.x + "px " + -r.y + "px";
				}
				return this._setIconStyles(t, "icon"), t;
			},
			createShadow: function() {
				return null;
			}
		});
		Xn.Default = Zn;
		var Dr = Gn.extend({
			options: {
				tileSize: 256,
				opacity: 1,
				updateWhenIdle: H.mobile,
				updateWhenZooming: !0,
				updateInterval: 200,
				zIndex: 1,
				bounds: null,
				minZoom: 0,
				maxZoom: void 0,
				maxNativeZoom: void 0,
				minNativeZoom: void 0,
				noWrap: !1,
				pane: "tilePane",
				className: "",
				keepBuffer: 2
			},
			initialize: function(e) {
				p(this, e);
			},
			onAdd: function() {
				this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
			},
			beforeAdd: function(e) {
				e._addZoomLimit(this);
			},
			onRemove: function(e) {
				this._removeAllTiles(), G(this._container), e._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
			},
			bringToFront: function() {
				return this._map && (yt(this._container), this._setAutoZIndex(Math.max)), this;
			},
			bringToBack: function() {
				return this._map && (bt(this._container), this._setAutoZIndex(Math.min)), this;
			},
			getContainer: function() {
				return this._container;
			},
			setOpacity: function(e) {
				return this.options.opacity = e, this._updateOpacity(), this;
			},
			setZIndex: function(e) {
				return this.options.zIndex = e, this._updateZIndex(), this;
			},
			isLoading: function() {
				return this._loading;
			},
			redraw: function() {
				if (this._map) {
					this._removeAllTiles();
					var e = this._clampZoom(this._map.getZoom());
					e !== this._tileZoom && (this._tileZoom = e, this._updateLevels()), this._update();
				}
				return this;
			},
			getEvents: function() {
				var e = {
					viewprereset: this._invalidateAll,
					viewreset: this._resetView,
					zoom: this._resetView,
					moveend: this._onMoveEnd
				};
				return this.options.updateWhenIdle || (this._onMove ||= s(this._onMoveEnd, this.options.updateInterval, this), e.move = this._onMove), this._zoomAnimated && (e.zoomanim = this._animateZoom), e;
			},
			createTile: function() {
				return document.createElement("div");
			},
			getTileSize: function() {
				var e = this.options.tileSize;
				return e instanceof E ? e : new E(e, e);
			},
			_updateZIndex: function() {
				this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex);
			},
			_setAutoZIndex: function(e) {
				for (var t = this.getPane().children, n = -e(-1e400, 1e400), r = 0, i = t.length, a; r < i; r++) a = t[r].style.zIndex, t[r] !== this._container && a && (n = e(n, +a));
				isFinite(n) && (this.options.zIndex = n + e(-1, 1), this._updateZIndex());
			},
			_updateOpacity: function() {
				if (this._map && !H.ielt9) {
					wt(this._container, this.options.opacity);
					var e = +/* @__PURE__ */ new Date(), t = !1, n = !1;
					for (var r in this._tiles) {
						var i = this._tiles[r];
						if (i.current && i.loaded) {
							var a = Math.min(1, (e - i.loaded) / 200);
							wt(i.el, a), a < 1 ? t = !0 : (i.active ? n = !0 : this._onOpaqueTile(i), i.active = !0);
						}
					}
					n && !this._noPrune && this._pruneTiles(), t && (w(this._fadeFrame), this._fadeFrame = C(this._updateOpacity, this));
				}
			},
			_onOpaqueTile: l,
			_initContainer: function() {
				this._container || (this._container = W("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
			},
			_updateLevels: function() {
				var e = this._tileZoom, t = this.options.maxZoom;
				if (e !== void 0) {
					for (var n in this._levels) n = Number(n), this._levels[n].el.children.length || n === e ? (this._levels[n].el.style.zIndex = t - Math.abs(e - n), this._onUpdateLevel(n)) : (G(this._levels[n].el), this._removeTilesAtZoom(n), this._onRemoveLevel(n), delete this._levels[n]);
					var r = this._levels[e], i = this._map;
					return r || (r = this._levels[e] = {}, r.el = W("div", "leaflet-tile-container leaflet-zoom-animated", this._container), r.el.style.zIndex = t, r.origin = i.project(i.unproject(i.getPixelOrigin()), e).round(), r.zoom = e, this._setZoomTransform(r, i.getCenter(), i.getZoom()), r.el.offsetWidth, this._onCreateLevel(r)), this._level = r, r;
				}
			},
			_onUpdateLevel: l,
			_onRemoveLevel: l,
			_onCreateLevel: l,
			_pruneTiles: function() {
				if (this._map) {
					var e, t, n = this._map.getZoom();
					if (n > this.options.maxZoom || n < this.options.minZoom) this._removeAllTiles();
					else {
						for (e in this._tiles) t = this._tiles[e], t.retain = t.current;
						for (e in this._tiles) if (t = this._tiles[e], t.current && !t.active) {
							var r = t.coords;
							this._retainParent(r.x, r.y, r.z, r.z - 5) || this._retainChildren(r.x, r.y, r.z, r.z + 2);
						}
						for (e in this._tiles) this._tiles[e].retain || this._removeTile(e);
					}
				}
			},
			_removeTilesAtZoom: function(e) {
				for (var t in this._tiles) this._tiles[t].coords.z === e && this._removeTile(t);
			},
			_removeAllTiles: function() {
				for (var e in this._tiles) this._removeTile(e);
			},
			_invalidateAll: function() {
				for (var e in this._levels) G(this._levels[e].el), this._onRemoveLevel(Number(e)), delete this._levels[e];
				this._removeAllTiles(), this._tileZoom = void 0;
			},
			_retainParent: function(e, t, n, r) {
				var i = Math.floor(e / 2), a = Math.floor(t / 2), o = n - 1, s = new E(+i, +a);
				s.z = +o;
				var c = this._tileCoordsToKey(s), l = this._tiles[c];
				return l && l.active ? (l.retain = !0, !0) : (l && l.loaded && (l.retain = !0), o > r && this._retainParent(i, a, o, r));
			},
			_retainChildren: function(e, t, n, r) {
				for (var i = 2 * e; i < 2 * e + 2; i++) for (var a = 2 * t; a < 2 * t + 2; a++) {
					var o = new E(i, a);
					o.z = n + 1;
					var s = this._tileCoordsToKey(o), c = this._tiles[s];
					c && c.active ? c.retain = !0 : (c && c.loaded && (c.retain = !0), n + 1 < r && this._retainChildren(i, a, n + 1, r));
				}
			},
			_resetView: function(e) {
				var t = e && (e.pinch || e.flyTo);
				this._setView(this._map.getCenter(), this._map.getZoom(), t, t);
			},
			_animateZoom: function(e) {
				this._setView(e.center, e.zoom, !0, e.noUpdate);
			},
			_clampZoom: function(e) {
				var t = this.options;
				return t.minNativeZoom !== void 0 && e < t.minNativeZoom ? t.minNativeZoom : t.maxNativeZoom !== void 0 && t.maxNativeZoom < e ? t.maxNativeZoom : e;
			},
			_setView: function(e, t, n, r) {
				var i = Math.round(t);
				i = this.options.maxZoom !== void 0 && i > this.options.maxZoom || this.options.minZoom !== void 0 && i < this.options.minZoom ? void 0 : this._clampZoom(i);
				var a = this.options.updateWhenZooming && i !== this._tileZoom;
				(!r || a) && (this._tileZoom = i, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), i !== void 0 && this._update(e), n || this._pruneTiles(), this._noPrune = !!n), this._setZoomTransforms(e, t);
			},
			_setZoomTransforms: function(e, t) {
				for (var n in this._levels) this._setZoomTransform(this._levels[n], e, t);
			},
			_setZoomTransform: function(e, t, n) {
				var r = this._map.getZoomScale(n, e.zoom), i = e.origin.multiplyBy(r).subtract(this._map._getNewPixelOrigin(t, n)).round();
				H.any3d ? Dt(e.el, i, r) : J(e.el, i);
			},
			_resetGrid: function() {
				var e = this._map, t = e.options.crs, n = this._tileSize = this.getTileSize(), r = this._tileZoom, i = this._map.getPixelWorldBounds(this._tileZoom);
				i && (this._globalTileRange = this._pxBoundsToTileRange(i)), this._wrapX = t.wrapLng && !this.options.noWrap && [Math.floor(e.project([0, t.wrapLng[0]], r).x / n.x), Math.ceil(e.project([0, t.wrapLng[1]], r).x / n.y)], this._wrapY = t.wrapLat && !this.options.noWrap && [Math.floor(e.project([t.wrapLat[0], 0], r).y / n.x), Math.ceil(e.project([t.wrapLat[1], 0], r).y / n.y)];
			},
			_onMoveEnd: function() {
				this._map && !this._map._animatingZoom && this._update();
			},
			_getTiledPixelBounds: function(e) {
				var t = this._map, n = t._animatingZoom ? Math.max(t._animateToZoom, t.getZoom()) : t.getZoom(), r = t.getZoomScale(n, this._tileZoom), i = t.project(e, this._tileZoom).floor(), a = t.getSize().divideBy(r * 2);
				return new O(i.subtract(a), i.add(a));
			},
			_update: function(e) {
				var t = this._map;
				if (t) {
					var n = this._clampZoom(t.getZoom());
					if (e === void 0 && (e = t.getCenter()), this._tileZoom !== void 0) {
						var r = this._getTiledPixelBounds(e), i = this._pxBoundsToTileRange(r), a = i.getCenter(), o = [], s = this.options.keepBuffer, c = new O(i.getBottomLeft().subtract([s, -s]), i.getTopRight().add([s, -s]));
						if (!(isFinite(i.min.x) && isFinite(i.min.y) && isFinite(i.max.x) && isFinite(i.max.y))) throw Error("Attempted to load an infinite number of tiles");
						for (var l in this._tiles) {
							var u = this._tiles[l].coords;
							u.z === this._tileZoom && c.contains(new E(u.x, u.y)) || (this._tiles[l].current = !1);
						}
						if (Math.abs(n - this._tileZoom) > 1) this._setView(e, n);
						else {
							for (var d = i.min.y; d <= i.max.y; d++) for (var f = i.min.x; f <= i.max.x; f++) {
								var p = new E(f, d);
								if (p.z = this._tileZoom, this._isValidTile(p)) {
									var m = this._tiles[this._tileCoordsToKey(p)];
									m ? m.current = !0 : o.push(p);
								}
							}
							if (o.sort(function(e, t) {
								return e.distanceTo(a) - t.distanceTo(a);
							}), o.length !== 0) {
								this._loading || (this._loading = !0, this.fire("loading"));
								var h = document.createDocumentFragment();
								for (f = 0; f < o.length; f++) this._addTile(o[f], h);
								this._level.el.appendChild(h);
							}
						}
					}
				}
			},
			_isValidTile: function(e) {
				var t = this._map.options.crs;
				if (!t.infinite) {
					var n = this._globalTileRange;
					if (!t.wrapLng && (e.x < n.min.x || e.x > n.max.x) || !t.wrapLat && (e.y < n.min.y || e.y > n.max.y)) return !1;
				}
				if (!this.options.bounds) return !0;
				var r = this._tileCoordsToBounds(e);
				return A(this.options.bounds).overlaps(r);
			},
			_keyToBounds: function(e) {
				return this._tileCoordsToBounds(this._keyToTileCoords(e));
			},
			_tileCoordsToNwSe: function(e) {
				var t = this._map, n = this.getTileSize(), r = e.scaleBy(n), i = r.add(n);
				return [t.unproject(r, e.z), t.unproject(i, e.z)];
			},
			_tileCoordsToBounds: function(e) {
				var t = this._tileCoordsToNwSe(e), n = new se(t[0], t[1]);
				return this.options.noWrap || (n = this._map.wrapLatLngBounds(n)), n;
			},
			_tileCoordsToKey: function(e) {
				return e.x + ":" + e.y + ":" + e.z;
			},
			_keyToTileCoords: function(e) {
				var t = e.split(":"), n = new E(+t[0], +t[1]);
				return n.z = +t[2], n;
			},
			_removeTile: function(e) {
				var t = this._tiles[e];
				t && (G(t.el), delete this._tiles[e], this.fire("tileunload", {
					tile: t.el,
					coords: this._keyToTileCoords(e)
				}));
			},
			_initTile: function(e) {
				K(e, "leaflet-tile");
				var t = this.getTileSize();
				e.style.width = t.x + "px", e.style.height = t.y + "px", e.onselectstart = l, e.onmousemove = l, H.ielt9 && this.options.opacity < 1 && wt(e, this.options.opacity);
			},
			_addTile: function(e, t) {
				var n = this._getTilePos(e), r = this._tileCoordsToKey(e), a = this.createTile(this._wrapCoords(e), i(this._tileReady, this, e));
				this._initTile(a), this.createTile.length < 2 && C(i(this._tileReady, this, e, null, a)), J(a, n), this._tiles[r] = {
					el: a,
					coords: e,
					current: !0
				}, t.appendChild(a), this.fire("tileloadstart", {
					tile: a,
					coords: e
				});
			},
			_tileReady: function(e, t, n) {
				t && this.fire("tileerror", {
					error: t,
					tile: n,
					coords: e
				});
				var r = this._tileCoordsToKey(e);
				n = this._tiles[r], n && (n.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (wt(n.el, 0), w(this._fadeFrame), this._fadeFrame = C(this._updateOpacity, this)) : (n.active = !0, this._pruneTiles()), t || (K(n.el, "leaflet-tile-loaded"), this.fire("tileload", {
					tile: n.el,
					coords: e
				})), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), H.ielt9 || !this._map._fadeAnimated ? C(this._pruneTiles, this) : setTimeout(i(this._pruneTiles, this), 250)));
			},
			_getTilePos: function(e) {
				return e.scaleBy(this.getTileSize()).subtract(this._level.origin);
			},
			_wrapCoords: function(e) {
				var t = new E(this._wrapX ? c(e.x, this._wrapX) : e.x, this._wrapY ? c(e.y, this._wrapY) : e.y);
				return t.z = e.z, t;
			},
			_pxBoundsToTileRange: function(e) {
				var t = this.getTileSize();
				return new O(e.min.unscaleBy(t).floor(), e.max.unscaleBy(t).ceil().subtract([1, 1]));
			},
			_noTilesToLoad: function() {
				for (var e in this._tiles) if (!this._tiles[e].loaded) return !1;
				return !0;
			}
		}), Or = Dr.extend({
			options: {
				minZoom: 0,
				maxZoom: 18,
				subdomains: "abc",
				errorTileUrl: "",
				zoomOffset: 0,
				tms: !1,
				zoomReverse: !1,
				detectRetina: !1,
				crossOrigin: !1,
				referrerPolicy: !1
			},
			initialize: function(e, t) {
				this._url = e, t = p(this, t), t.detectRetina && H.retina && t.maxZoom > 0 ? (t.tileSize = Math.floor(t.tileSize / 2), t.zoomReverse ? (t.zoomOffset--, t.minZoom = Math.min(t.maxZoom, t.minZoom + 1)) : (t.zoomOffset++, t.maxZoom = Math.max(t.minZoom, t.maxZoom - 1)), t.minZoom = Math.max(0, t.minZoom)) : t.zoomReverse ? t.minZoom = Math.min(t.maxZoom, t.minZoom) : t.maxZoom = Math.max(t.minZoom, t.maxZoom), typeof t.subdomains == "string" && (t.subdomains = t.subdomains.split("")), this.on("tileunload", this._onTileRemove);
			},
			setUrl: function(e, t) {
				return this._url === e && t === void 0 && (t = !0), this._url = e, t || this.redraw(), this;
			},
			createTile: function(e, t) {
				var n = document.createElement("img");
				return Y(n, "load", i(this._tileOnLoad, this, t, n)), Y(n, "error", i(this._tileOnError, this, t, n)), (this.options.crossOrigin || this.options.crossOrigin === "") && (n.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (n.referrerPolicy = this.options.referrerPolicy), n.alt = "", n.src = this.getTileUrl(e), n;
			},
			getTileUrl: function(e) {
				var t = {
					r: H.retina ? "@2x" : "",
					s: this._getSubdomain(e),
					x: e.x,
					y: e.y,
					z: this._getZoomForUrl()
				};
				if (this._map && !this._map.options.crs.infinite) {
					var r = this._globalTileRange.max.y - e.y;
					this.options.tms && (t.y = r), t["-y"] = r;
				}
				return g(this._url, n(t, this.options));
			},
			_tileOnLoad: function(e, t) {
				H.ielt9 ? setTimeout(i(e, this, null, t), 0) : e(null, t);
			},
			_tileOnError: function(e, t, n) {
				var r = this.options.errorTileUrl;
				r && t.getAttribute("src") !== r && (t.src = r), e(n, t);
			},
			_onTileRemove: function(e) {
				e.tile.onload = null;
			},
			_getZoomForUrl: function() {
				var e = this._tileZoom, t = this.options.maxZoom, n = this.options.zoomReverse, r = this.options.zoomOffset;
				return n && (e = t - e), e + r;
			},
			_getSubdomain: function(e) {
				var t = Math.abs(e.x + e.y) % this.options.subdomains.length;
				return this.options.subdomains[t];
			},
			_abortLoading: function() {
				var e, t;
				for (e in this._tiles) if (this._tiles[e].coords.z !== this._tileZoom && (t = this._tiles[e].el, t.onload = l, t.onerror = l, !t.complete)) {
					t.src = y;
					var n = this._tiles[e].coords;
					G(t), delete this._tiles[e], this.fire("tileabort", {
						tile: t,
						coords: n
					});
				}
			},
			_removeTile: function(e) {
				var t = this._tiles[e];
				if (t) return t.el.setAttribute("src", y), Dr.prototype._removeTile.call(this, e);
			},
			_tileReady: function(e, t, n) {
				if (!(!this._map || n && n.getAttribute("src") === y)) return Dr.prototype._tileReady.call(this, e, t, n);
			}
		});
		function kr(e, t) {
			return new Or(e, t);
		}
		var Ar = Or.extend({
			defaultWmsParams: {
				service: "WMS",
				request: "GetMap",
				layers: "",
				styles: "",
				format: "image/jpeg",
				transparent: !1,
				version: "1.1.1"
			},
			options: {
				crs: null,
				uppercase: !1
			},
			initialize: function(e, t) {
				this._url = e;
				var r = n({}, this.defaultWmsParams);
				for (var i in t) i in this.options || (r[i] = t[i]);
				t = p(this, t);
				var a = t.detectRetina && H.retina ? 2 : 1, o = this.getTileSize();
				r.width = o.x * a, r.height = o.y * a, this.wmsParams = r;
			},
			onAdd: function(e) {
				this._crs = this.options.crs || e.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
				var t = this._wmsVersion >= 1.3 ? "crs" : "srs";
				this.wmsParams[t] = this._crs.code, Or.prototype.onAdd.call(this, e);
			},
			getTileUrl: function(e) {
				var t = this._tileCoordsToNwSe(e), n = this._crs, r = k(n.project(t[0]), n.project(t[1])), i = r.min, a = r.max, o = (this._wmsVersion >= 1.3 && this._crs === Un ? [
					i.y,
					i.x,
					a.y,
					a.x
				] : [
					i.x,
					i.y,
					a.x,
					a.y
				]).join(","), s = Or.prototype.getTileUrl.call(this, e);
				return s + m(this.wmsParams, s, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + o;
			},
			setParams: function(e, t) {
				return n(this.wmsParams, e), t || this.redraw(), this;
			}
		});
		Or.WMS = Ar, kr.wms = function(e, t) {
			return new Ar(e, t);
		};
		var jr = Gn.extend({
			options: { padding: .1 },
			initialize: function(e) {
				p(this, e), o(this), this._layers = this._layers || {};
			},
			onAdd: function() {
				this._container || (this._initContainer(), K(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
			},
			onRemove: function() {
				this.off("update", this._updatePaths, this), this._destroyContainer();
			},
			getEvents: function() {
				var e = {
					viewreset: this._reset,
					zoom: this._onZoom,
					moveend: this._update,
					zoomend: this._onZoomEnd
				};
				return this._zoomAnimated && (e.zoomanim = this._onAnimZoom), e;
			},
			_onAnimZoom: function(e) {
				this._updateTransform(e.center, e.zoom);
			},
			_onZoom: function() {
				this._updateTransform(this._map.getCenter(), this._map.getZoom());
			},
			_updateTransform: function(e, t) {
				var n = this._map.getZoomScale(t, this._zoom), r = this._map.getSize().multiplyBy(.5 + this.options.padding), i = this._map.project(this._center, t), a = r.multiplyBy(-n).add(i).subtract(this._map._getNewPixelOrigin(e, t));
				H.any3d ? Dt(this._container, a, n) : J(this._container, a);
			},
			_reset: function() {
				for (var e in this._update(), this._updateTransform(this._center, this._zoom), this._layers) this._layers[e]._reset();
			},
			_onZoomEnd: function() {
				for (var e in this._layers) this._layers[e]._project();
			},
			_updatePaths: function() {
				for (var e in this._layers) this._layers[e]._update();
			},
			_update: function() {
				var e = this.options.padding, t = this._map.getSize(), n = this._map.containerPointToLayerPoint(t.multiplyBy(-e)).round();
				this._bounds = new O(n, n.add(t.multiplyBy(1 + e * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
			}
		}), Mr = jr.extend({
			options: { tolerance: 0 },
			getEvents: function() {
				var e = jr.prototype.getEvents.call(this);
				return e.viewprereset = this._onViewPreReset, e;
			},
			_onViewPreReset: function() {
				this._postponeUpdatePaths = !0;
			},
			onAdd: function() {
				jr.prototype.onAdd.call(this), this._draw();
			},
			_initContainer: function() {
				var e = this._container = document.createElement("canvas");
				Y(e, "mousemove", this._onMouseMove, this), Y(e, "click dblclick mousedown mouseup contextmenu", this._onClick, this), Y(e, "mouseout", this._handleMouseOut, this), e._leaflet_disable_events = !0, this._ctx = e.getContext("2d");
			},
			_destroyContainer: function() {
				w(this._redrawRequest), delete this._ctx, G(this._container), X(this._container), delete this._container;
			},
			_updatePaths: function() {
				if (!this._postponeUpdatePaths) {
					var e;
					for (var t in this._redrawBounds = null, this._layers) e = this._layers[t], e._update();
					this._redraw();
				}
			},
			_update: function() {
				if (!(this._map._animatingZoom && this._bounds)) {
					jr.prototype._update.call(this);
					var e = this._bounds, t = this._container, n = e.getSize(), r = H.retina ? 2 : 1;
					J(t, e.min), t.width = r * n.x, t.height = r * n.y, t.style.width = n.x + "px", t.style.height = n.y + "px", H.retina && this._ctx.scale(2, 2), this._ctx.translate(-e.min.x, -e.min.y), this.fire("update");
				}
			},
			_reset: function() {
				jr.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
			},
			_initPath: function(e) {
				this._updateDashArray(e), this._layers[o(e)] = e;
				var t = e._order = {
					layer: e,
					prev: this._drawLast,
					next: null
				};
				this._drawLast && (this._drawLast.next = t), this._drawLast = t, this._drawFirst = this._drawFirst || this._drawLast;
			},
			_addPath: function(e) {
				this._requestRedraw(e);
			},
			_removePath: function(e) {
				var t = e._order, n = t.next, r = t.prev;
				n ? n.prev = r : this._drawLast = r, r ? r.next = n : this._drawFirst = n, delete e._order, delete this._layers[o(e)], this._requestRedraw(e);
			},
			_updatePath: function(e) {
				this._extendRedrawBounds(e), e._project(), e._update(), this._requestRedraw(e);
			},
			_updateStyle: function(e) {
				this._updateDashArray(e), this._requestRedraw(e);
			},
			_updateDashArray: function(e) {
				if (typeof e.options.dashArray == "string") {
					for (var t = e.options.dashArray.split(/[, ]+/), n = [], r, i = 0; i < t.length; i++) {
						if (r = Number(t[i]), isNaN(r)) return;
						n.push(r);
					}
					e.options._dashArray = n;
				} else e.options._dashArray = e.options.dashArray;
			},
			_requestRedraw: function(e) {
				this._map && (this._extendRedrawBounds(e), this._redrawRequest = this._redrawRequest || C(this._redraw, this));
			},
			_extendRedrawBounds: function(e) {
				if (e._pxBounds) {
					var t = (e.options.weight || 0) + 1;
					this._redrawBounds = this._redrawBounds || new O(), this._redrawBounds.extend(e._pxBounds.min.subtract([t, t])), this._redrawBounds.extend(e._pxBounds.max.add([t, t]));
				}
			},
			_redraw: function() {
				this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null;
			},
			_clear: function() {
				var e = this._redrawBounds;
				if (e) {
					var t = e.getSize();
					this._ctx.clearRect(e.min.x, e.min.y, t.x, t.y);
				} else this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore();
			},
			_draw: function() {
				var e, t = this._redrawBounds;
				if (this._ctx.save(), t) {
					var n = t.getSize();
					this._ctx.beginPath(), this._ctx.rect(t.min.x, t.min.y, n.x, n.y), this._ctx.clip();
				}
				this._drawing = !0;
				for (var r = this._drawFirst; r; r = r.next) e = r.layer, (!t || e._pxBounds && e._pxBounds.intersects(t)) && e._updatePath();
				this._drawing = !1, this._ctx.restore();
			},
			_updatePoly: function(e, t) {
				if (this._drawing) {
					var n, r, i, a, o = e._parts, s = o.length, c = this._ctx;
					if (s) {
						for (c.beginPath(), n = 0; n < s; n++) {
							for (r = 0, i = o[n].length; r < i; r++) a = o[n][r], c[r ? "lineTo" : "moveTo"](a.x, a.y);
							t && c.closePath();
						}
						this._fillStroke(c, e);
					}
				}
			},
			_updateCircle: function(e) {
				if (this._drawing && !e._empty()) {
					var t = e._point, n = this._ctx, r = Math.max(Math.round(e._radius), 1), i = (Math.max(Math.round(e._radiusY), 1) || r) / r;
					i !== 1 && (n.save(), n.scale(1, i)), n.beginPath(), n.arc(t.x, t.y / i, r, 0, Math.PI * 2, !1), i !== 1 && n.restore(), this._fillStroke(n, e);
				}
			},
			_fillStroke: function(e, t) {
				var n = t.options;
				n.fill && (e.globalAlpha = n.fillOpacity, e.fillStyle = n.fillColor || n.color, e.fill(n.fillRule || "evenodd")), n.stroke && n.weight !== 0 && (e.setLineDash && e.setLineDash(t.options && t.options._dashArray || []), e.globalAlpha = n.opacity, e.lineWidth = n.weight, e.strokeStyle = n.color, e.lineCap = n.lineCap, e.lineJoin = n.lineJoin, e.stroke());
			},
			_onClick: function(e) {
				for (var t = this._map.mouseEventToLayerPoint(e), n, r, i = this._drawFirst; i; i = i.next) n = i.layer, n.options.interactive && n._containsPoint(t) && (e.type !== "click" && e.type !== "preclick" || !this._map._draggableMoved(n)) && (r = n);
				this._fireEvent(r ? [r] : !1, e);
			},
			_onMouseMove: function(e) {
				if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
					var t = this._map.mouseEventToLayerPoint(e);
					this._handleMouseHover(e, t);
				}
			},
			_handleMouseOut: function(e) {
				var t = this._hoveredLayer;
				t && (q(this._container, "leaflet-interactive"), this._fireEvent([t], e, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
			},
			_handleMouseHover: function(e, t) {
				if (!this._mouseHoverThrottled) {
					for (var n, r, a = this._drawFirst; a; a = a.next) n = a.layer, n.options.interactive && n._containsPoint(t) && (r = n);
					r !== this._hoveredLayer && (this._handleMouseOut(e), r && (K(this._container, "leaflet-interactive"), this._fireEvent([r], e, "mouseover"), this._hoveredLayer = r)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, e), this._mouseHoverThrottled = !0, setTimeout(i(function() {
						this._mouseHoverThrottled = !1;
					}, this), 32);
				}
			},
			_fireEvent: function(e, t, n) {
				this._map._fireDOMEvent(t, n || t.type, e);
			},
			_bringToFront: function(e) {
				var t = e._order;
				if (t) {
					var n = t.next, r = t.prev;
					if (n) n.prev = r;
					else return;
					r ? r.next = n : n && (this._drawFirst = n), t.prev = this._drawLast, this._drawLast.next = t, t.next = null, this._drawLast = t, this._requestRedraw(e);
				}
			},
			_bringToBack: function(e) {
				var t = e._order;
				if (t) {
					var n = t.next, r = t.prev;
					if (r) r.next = n;
					else return;
					n ? n.prev = r : r && (this._drawLast = r), t.prev = null, t.next = this._drawFirst, this._drawFirst.prev = t, this._drawFirst = t, this._requestRedraw(e);
				}
			}
		});
		function Nr(e) {
			return H.canvas ? new Mr(e) : null;
		}
		var Pr = (function() {
			try {
				return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(e) {
					return document.createElement("<lvml:" + e + " class=\"lvml\">");
				};
			} catch {}
			return function(e) {
				return document.createElement("<" + e + " xmlns=\"urn:schemas-microsoft.com:vml\" class=\"lvml\">");
			};
		})(), Fr = {
			_initContainer: function() {
				this._container = W("div", "leaflet-vml-container");
			},
			_update: function() {
				this._map._animatingZoom || (jr.prototype._update.call(this), this.fire("update"));
			},
			_initPath: function(e) {
				var t = e._container = Pr("shape");
				K(t, "leaflet-vml-shape " + (this.options.className || "")), t.coordsize = "1 1", e._path = Pr("path"), t.appendChild(e._path), this._updateStyle(e), this._layers[o(e)] = e;
			},
			_addPath: function(e) {
				var t = e._container;
				this._container.appendChild(t), e.options.interactive && e.addInteractiveTarget(t);
			},
			_removePath: function(e) {
				var t = e._container;
				G(t), e.removeInteractiveTarget(t), delete this._layers[o(e)];
			},
			_updateStyle: function(e) {
				var t = e._stroke, n = e._fill, r = e.options, i = e._container;
				i.stroked = !!r.stroke, i.filled = !!r.fill, r.stroke ? (t ||= e._stroke = Pr("stroke"), i.appendChild(t), t.weight = r.weight + "px", t.color = r.color, t.opacity = r.opacity, r.dashArray ? t.dashStyle = _(r.dashArray) ? r.dashArray.join(" ") : r.dashArray.replace(/( *, *)/g, " ") : t.dashStyle = "", t.endcap = r.lineCap.replace("butt", "flat"), t.joinstyle = r.lineJoin) : t && (i.removeChild(t), e._stroke = null), r.fill ? (n ||= e._fill = Pr("fill"), i.appendChild(n), n.color = r.fillColor || r.color, n.opacity = r.fillOpacity) : n && (i.removeChild(n), e._fill = null);
			},
			_updateCircle: function(e) {
				var t = e._point.round(), n = Math.round(e._radius), r = Math.round(e._radiusY || n);
				this._setPath(e, e._empty() ? "M0 0" : "AL " + t.x + "," + t.y + " " + n + "," + r + " 0,23592600");
			},
			_setPath: function(e, t) {
				e._path.v = t;
			},
			_bringToFront: function(e) {
				yt(e._container);
			},
			_bringToBack: function(e) {
				bt(e._container);
			}
		}, Ir = H.vml ? Pr : ge, Lr = jr.extend({
			_initContainer: function() {
				this._container = Ir("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = Ir("g"), this._container.appendChild(this._rootGroup);
			},
			_destroyContainer: function() {
				G(this._container), X(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
			},
			_update: function() {
				if (!(this._map._animatingZoom && this._bounds)) {
					jr.prototype._update.call(this);
					var e = this._bounds, t = e.getSize(), n = this._container;
					this._svgSize && this._svgSize.equals(t) || (this._svgSize = t, n.setAttribute("width", t.x), n.setAttribute("height", t.y)), J(n, e.min), n.setAttribute("viewBox", [
						e.min.x,
						e.min.y,
						t.x,
						t.y
					].join(" ")), this.fire("update");
				}
			},
			_initPath: function(e) {
				var t = e._path = Ir("path");
				e.options.className && K(t, e.options.className), e.options.interactive && K(t, "leaflet-interactive"), this._updateStyle(e), this._layers[o(e)] = e;
			},
			_addPath: function(e) {
				this._rootGroup || this._initContainer(), this._rootGroup.appendChild(e._path), e.addInteractiveTarget(e._path);
			},
			_removePath: function(e) {
				G(e._path), e.removeInteractiveTarget(e._path), delete this._layers[o(e)];
			},
			_updatePath: function(e) {
				e._project(), e._update();
			},
			_updateStyle: function(e) {
				var t = e._path, n = e.options;
				t && (n.stroke ? (t.setAttribute("stroke", n.color), t.setAttribute("stroke-opacity", n.opacity), t.setAttribute("stroke-width", n.weight), t.setAttribute("stroke-linecap", n.lineCap), t.setAttribute("stroke-linejoin", n.lineJoin), n.dashArray ? t.setAttribute("stroke-dasharray", n.dashArray) : t.removeAttribute("stroke-dasharray"), n.dashOffset ? t.setAttribute("stroke-dashoffset", n.dashOffset) : t.removeAttribute("stroke-dashoffset")) : t.setAttribute("stroke", "none"), n.fill ? (t.setAttribute("fill", n.fillColor || n.color), t.setAttribute("fill-opacity", n.fillOpacity), t.setAttribute("fill-rule", n.fillRule || "evenodd")) : t.setAttribute("fill", "none"));
			},
			_updatePoly: function(e, t) {
				this._setPath(e, _e(e._parts, t));
			},
			_updateCircle: function(e) {
				var t = e._point, n = Math.max(Math.round(e._radius), 1), r = Math.max(Math.round(e._radiusY), 1) || n, i = "a" + n + "," + r + " 0 1,0 ", a = e._empty() ? "M0 0" : "M" + (t.x - n) + "," + t.y + i + n * 2 + ",0 " + i + -n * 2 + ",0 ";
				this._setPath(e, a);
			},
			_setPath: function(e, t) {
				e._path.setAttribute("d", t);
			},
			_bringToFront: function(e) {
				yt(e._path);
			},
			_bringToBack: function(e) {
				bt(e._path);
			}
		});
		H.vml && Lr.include(Fr);
		function Rr(e) {
			return H.svg || H.vml ? new Lr(e) : null;
		}
		Z.include({
			getRenderer: function(e) {
				var t = e.options.renderer || this._getPaneRenderer(e.options.pane) || this.options.renderer || this._renderer;
				return t ||= this._renderer = this._createRenderer(), this.hasLayer(t) || this.addLayer(t), t;
			},
			_getPaneRenderer: function(e) {
				if (e === "overlayPane" || e === void 0) return !1;
				var t = this._paneRenderers[e];
				return t === void 0 && (t = this._createRenderer({ pane: e }), this._paneRenderers[e] = t), t;
			},
			_createRenderer: function(e) {
				return this.options.preferCanvas && Nr(e) || Rr(e);
			}
		});
		var zr = ir.extend({
			initialize: function(e, t) {
				ir.prototype.initialize.call(this, this._boundsToLatLngs(e), t);
			},
			setBounds: function(e) {
				return this.setLatLngs(this._boundsToLatLngs(e));
			},
			_boundsToLatLngs: function(e) {
				return e = A(e), [
					e.getSouthWest(),
					e.getNorthWest(),
					e.getNorthEast(),
					e.getSouthEast()
				];
			}
		});
		Lr.create = Ir, Lr.pointsToPath = _e, ar.geometryToLayer = or, ar.coordsToLatLng = cr, ar.coordsToLatLngs = lr, ar.latLngToCoords = ur, ar.latLngsToCoords = dr, ar.getFeature = fr, ar.asFeature = pr, Z.mergeOptions({ boxZoom: !0 });
		var Br = hn.extend({
			initialize: function(e) {
				this._map = e, this._container = e._container, this._pane = e._panes.overlayPane, this._resetStateTimeout = 0, e.on("unload", this._destroy, this);
			},
			addHooks: function() {
				Y(this._container, "mousedown", this._onMouseDown, this);
			},
			removeHooks: function() {
				X(this._container, "mousedown", this._onMouseDown, this);
			},
			moved: function() {
				return this._moved;
			},
			_destroy: function() {
				G(this._pane), delete this._pane;
			},
			_resetState: function() {
				this._resetStateTimeout = 0, this._moved = !1;
			},
			_clearDeferredResetState: function() {
				this._resetStateTimeout !== 0 && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0);
			},
			_onMouseDown: function(e) {
				if (!e.shiftKey || e.which !== 1 && e.button !== 1) return !1;
				this._clearDeferredResetState(), this._resetState(), kt(), Nt(), this._startPoint = this._map.mouseEventToContainerPoint(e), Y(document, {
					contextmenu: Zt,
					mousemove: this._onMouseMove,
					mouseup: this._onMouseUp,
					keydown: this._onKeyDown
				}, this);
			},
			_onMouseMove: function(e) {
				this._moved || (this._moved = !0, this._box = W("div", "leaflet-zoom-box", this._container), K(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(e);
				var t = new O(this._point, this._startPoint), n = t.getSize();
				J(this._box, t.min), this._box.style.width = n.x + "px", this._box.style.height = n.y + "px";
			},
			_finish: function() {
				this._moved && (G(this._box), q(this._container, "leaflet-crosshair")), At(), Pt(), X(document, {
					contextmenu: Zt,
					mousemove: this._onMouseMove,
					mouseup: this._onMouseUp,
					keydown: this._onKeyDown
				}, this);
			},
			_onMouseUp: function(e) {
				if ((e.which === 1 || e.button === 1) && (this._finish(), this._moved)) {
					this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(i(this._resetState, this), 0);
					var t = new se(this._map.containerPointToLatLng(this._startPoint), this._map.containerPointToLatLng(this._point));
					this._map.fitBounds(t).fire("boxzoomend", { boxZoomBounds: t });
				}
			},
			_onKeyDown: function(e) {
				e.keyCode === 27 && (this._finish(), this._clearDeferredResetState(), this._resetState());
			}
		});
		Z.addInitHook("addHandler", "boxZoom", Br), Z.mergeOptions({ doubleClickZoom: !0 });
		var Vr = hn.extend({
			addHooks: function() {
				this._map.on("dblclick", this._onDoubleClick, this);
			},
			removeHooks: function() {
				this._map.off("dblclick", this._onDoubleClick, this);
			},
			_onDoubleClick: function(e) {
				var t = this._map, n = t.getZoom(), r = t.options.zoomDelta, i = e.originalEvent.shiftKey ? n - r : n + r;
				t.options.doubleClickZoom === "center" ? t.setZoom(i) : t.setZoomAround(e.containerPoint, i);
			}
		});
		Z.addInitHook("addHandler", "doubleClickZoom", Vr), Z.mergeOptions({
			dragging: !0,
			inertia: !0,
			inertiaDeceleration: 3400,
			inertiaMaxSpeed: 1e400,
			easeLinearity: .2,
			worldCopyJump: !1,
			maxBoundsViscosity: 0
		});
		var Hr = hn.extend({
			addHooks: function() {
				if (!this._draggable) {
					var e = this._map;
					this._draggable = new vn(e._mapPane, e._container), this._draggable.on({
						dragstart: this._onDragStart,
						drag: this._onDrag,
						dragend: this._onDragEnd
					}, this), this._draggable.on("predrag", this._onPreDragLimit, this), e.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), e.on("zoomend", this._onZoomEnd, this), e.whenReady(this._onZoomEnd, this));
				}
				K(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
			},
			removeHooks: function() {
				q(this._map._container, "leaflet-grab"), q(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
			},
			moved: function() {
				return this._draggable && this._draggable._moved;
			},
			moving: function() {
				return this._draggable && this._draggable._moving;
			},
			_onDragStart: function() {
				var e = this._map;
				if (e._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
					var t = A(this._map.options.maxBounds);
					this._offsetLimit = k(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1), this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity));
				} else this._offsetLimit = null;
				e.fire("movestart").fire("dragstart"), e.options.inertia && (this._positions = [], this._times = []);
			},
			_onDrag: function(e) {
				if (this._map.options.inertia) {
					var t = this._lastTime = +/* @__PURE__ */ new Date(), n = this._lastPos = this._draggable._absPos || this._draggable._newPos;
					this._positions.push(n), this._times.push(t), this._prunePositions(t);
				}
				this._map.fire("move", e).fire("drag", e);
			},
			_prunePositions: function(e) {
				for (; this._positions.length > 1 && e - this._times[0] > 50;) this._positions.shift(), this._times.shift();
			},
			_onZoomEnd: function() {
				var e = this._map.getSize().divideBy(2), t = this._map.latLngToLayerPoint([0, 0]);
				this._initialWorldOffset = t.subtract(e).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
			},
			_viscousLimit: function(e, t) {
				return e - (e - t) * this._viscosity;
			},
			_onPreDragLimit: function() {
				if (this._viscosity && this._offsetLimit) {
					var e = this._draggable._newPos.subtract(this._draggable._startPos), t = this._offsetLimit;
					e.x < t.min.x && (e.x = this._viscousLimit(e.x, t.min.x)), e.y < t.min.y && (e.y = this._viscousLimit(e.y, t.min.y)), e.x > t.max.x && (e.x = this._viscousLimit(e.x, t.max.x)), e.y > t.max.y && (e.y = this._viscousLimit(e.y, t.max.y)), this._draggable._newPos = this._draggable._startPos.add(e);
				}
			},
			_onPreDragWrap: function() {
				var e = this._worldWidth, t = Math.round(e / 2), n = this._initialWorldOffset, r = this._draggable._newPos.x, i = (r - t + n) % e + t - n, a = (r + t + n) % e - t - n, o = Math.abs(i + n) < Math.abs(a + n) ? i : a;
				this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = o;
			},
			_onDragEnd: function(e) {
				var t = this._map, n = t.options, r = !n.inertia || e.noInertia || this._times.length < 2;
				if (t.fire("dragend", e), r) t.fire("moveend");
				else {
					this._prunePositions(+/* @__PURE__ */ new Date());
					var i = this._lastPos.subtract(this._positions[0]), a = (this._lastTime - this._times[0]) / 1e3, o = n.easeLinearity, s = i.multiplyBy(o / a), c = s.distanceTo([0, 0]), l = Math.min(n.inertiaMaxSpeed, c), u = s.multiplyBy(l / c), d = l / (n.inertiaDeceleration * o), f = u.multiplyBy(-d / 2).round();
					!f.x && !f.y ? t.fire("moveend") : (f = t._limitOffset(f, t.options.maxBounds), C(function() {
						t.panBy(f, {
							duration: d,
							easeLinearity: o,
							noMoveStart: !0,
							animate: !0
						});
					}));
				}
			}
		});
		Z.addInitHook("addHandler", "dragging", Hr), Z.mergeOptions({
			keyboard: !0,
			keyboardPanDelta: 80
		});
		var Ur = hn.extend({
			keyCodes: {
				left: [37],
				right: [39],
				down: [40],
				up: [38],
				zoomIn: [
					187,
					107,
					61,
					171
				],
				zoomOut: [
					189,
					109,
					54,
					173
				]
			},
			initialize: function(e) {
				this._map = e, this._setPanDelta(e.options.keyboardPanDelta), this._setZoomDelta(e.options.zoomDelta);
			},
			addHooks: function() {
				var e = this._map._container;
				e.tabIndex <= 0 && (e.tabIndex = "0"), Y(e, {
					focus: this._onFocus,
					blur: this._onBlur,
					mousedown: this._onMouseDown
				}, this), this._map.on({
					focus: this._addHooks,
					blur: this._removeHooks
				}, this);
			},
			removeHooks: function() {
				this._removeHooks(), X(this._map._container, {
					focus: this._onFocus,
					blur: this._onBlur,
					mousedown: this._onMouseDown
				}, this), this._map.off({
					focus: this._addHooks,
					blur: this._removeHooks
				}, this);
			},
			_onMouseDown: function() {
				if (!this._focused) {
					var e = document.body, t = document.documentElement, n = e.scrollTop || t.scrollTop, r = e.scrollLeft || t.scrollLeft;
					this._map._container.focus(), window.scrollTo(r, n);
				}
			},
			_onFocus: function() {
				this._focused = !0, this._map.fire("focus");
			},
			_onBlur: function() {
				this._focused = !1, this._map.fire("blur");
			},
			_setPanDelta: function(e) {
				for (var t = this._panKeys = {}, n = this.keyCodes, r = 0, i = n.left.length; r < i; r++) t[n.left[r]] = [-1 * e, 0];
				for (r = 0, i = n.right.length; r < i; r++) t[n.right[r]] = [e, 0];
				for (r = 0, i = n.down.length; r < i; r++) t[n.down[r]] = [0, e];
				for (r = 0, i = n.up.length; r < i; r++) t[n.up[r]] = [0, -1 * e];
			},
			_setZoomDelta: function(e) {
				for (var t = this._zoomKeys = {}, n = this.keyCodes, r = 0, i = n.zoomIn.length; r < i; r++) t[n.zoomIn[r]] = e;
				for (r = 0, i = n.zoomOut.length; r < i; r++) t[n.zoomOut[r]] = -e;
			},
			_addHooks: function() {
				Y(document, "keydown", this._onKeyDown, this);
			},
			_removeHooks: function() {
				X(document, "keydown", this._onKeyDown, this);
			},
			_onKeyDown: function(e) {
				if (!(e.altKey || e.ctrlKey || e.metaKey)) {
					var t = e.keyCode, n = this._map, r;
					if (t in this._panKeys) {
						if (!n._panAnim || !n._panAnim._inProgress) {
							if (r = this._panKeys[t], e.shiftKey && (r = D(r).multiplyBy(3)), n.options.maxBounds && (r = n._limitOffset(D(r), n.options.maxBounds)), n.options.worldCopyJump) {
								var i = n.wrapLatLng(n.unproject(n.project(n.getCenter()).add(r)));
								n.panTo(i);
							} else n.panBy(r);
						}
					} else if (t in this._zoomKeys) n.setZoom(n.getZoom() + (e.shiftKey ? 3 : 1) * this._zoomKeys[t]);
					else if (t === 27 && n._popup && n._popup.options.closeOnEscapeKey) n.closePopup();
					else return;
					Zt(e);
				}
			}
		});
		Z.addInitHook("addHandler", "keyboard", Ur), Z.mergeOptions({
			scrollWheelZoom: !0,
			wheelDebounceTime: 40,
			wheelPxPerZoomLevel: 60
		});
		var Q = hn.extend({
			addHooks: function() {
				Y(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
			},
			removeHooks: function() {
				X(this._map._container, "wheel", this._onWheelScroll, this);
			},
			_onWheelScroll: function(e) {
				var t = tn(e), n = this._map.options.wheelDebounceTime;
				this._delta += t, this._lastMousePos = this._map.mouseEventToContainerPoint(e), this._startTime ||= +/* @__PURE__ */ new Date();
				var r = Math.max(n - (+/* @__PURE__ */ new Date() - this._startTime), 0);
				clearTimeout(this._timer), this._timer = setTimeout(i(this._performZoom, this), r), Zt(e);
			},
			_performZoom: function() {
				var e = this._map, t = e.getZoom(), n = this._map.options.zoomSnap || 0;
				e._stop();
				var r = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), i = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(r)))) / Math.LN2, a = n ? Math.ceil(i / n) * n : i, o = e._limitZoom(t + (this._delta > 0 ? a : -a)) - t;
				this._delta = 0, this._startTime = null, o && (e.options.scrollWheelZoom === "center" ? e.setZoom(t + o) : e.setZoomAround(this._lastMousePos, t + o));
			}
		});
		Z.addInitHook("addHandler", "scrollWheelZoom", Q);
		var Wr = 600;
		Z.mergeOptions({
			tapHold: H.touchNative && H.safari && H.mobile,
			tapTolerance: 15
		});
		var Gr = hn.extend({
			addHooks: function() {
				Y(this._map._container, "touchstart", this._onDown, this);
			},
			removeHooks: function() {
				X(this._map._container, "touchstart", this._onDown, this);
			},
			_onDown: function(e) {
				if (clearTimeout(this._holdTimeout), e.touches.length === 1) {
					var t = e.touches[0];
					this._startPos = this._newPos = new E(t.clientX, t.clientY), this._holdTimeout = setTimeout(i(function() {
						this._cancel(), this._isTapValid() && (Y(document, "touchend", Xt), Y(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", t));
					}, this), Wr), Y(document, "touchend touchcancel contextmenu", this._cancel, this), Y(document, "touchmove", this._onMove, this);
				}
			},
			_cancelClickPrevent: function e() {
				X(document, "touchend", Xt), X(document, "touchend touchcancel", e);
			},
			_cancel: function() {
				clearTimeout(this._holdTimeout), X(document, "touchend touchcancel contextmenu", this._cancel, this), X(document, "touchmove", this._onMove, this);
			},
			_onMove: function(e) {
				var t = e.touches[0];
				this._newPos = new E(t.clientX, t.clientY);
			},
			_isTapValid: function() {
				return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
			},
			_simulateEvent: function(e, t) {
				var n = new MouseEvent(e, {
					bubbles: !0,
					cancelable: !0,
					view: window,
					screenX: t.screenX,
					screenY: t.screenY,
					clientX: t.clientX,
					clientY: t.clientY
				});
				n._simulated = !0, t.target.dispatchEvent(n);
			}
		});
		Z.addInitHook("addHandler", "tapHold", Gr), Z.mergeOptions({
			touchZoom: H.touch,
			bounceAtZoomLimits: !0
		});
		var Kr = hn.extend({
			addHooks: function() {
				K(this._map._container, "leaflet-touch-zoom"), Y(this._map._container, "touchstart", this._onTouchStart, this);
			},
			removeHooks: function() {
				q(this._map._container, "leaflet-touch-zoom"), X(this._map._container, "touchstart", this._onTouchStart, this);
			},
			_onTouchStart: function(e) {
				var t = this._map;
				if (!(!e.touches || e.touches.length !== 2 || t._animatingZoom || this._zooming)) {
					var n = t.mouseEventToContainerPoint(e.touches[0]), r = t.mouseEventToContainerPoint(e.touches[1]);
					this._centerPoint = t.getSize()._divideBy(2), this._startLatLng = t.containerPointToLatLng(this._centerPoint), t.options.touchZoom !== "center" && (this._pinchStartLatLng = t.containerPointToLatLng(n.add(r)._divideBy(2))), this._startDist = n.distanceTo(r), this._startZoom = t.getZoom(), this._moved = !1, this._zooming = !0, t._stop(), Y(document, "touchmove", this._onTouchMove, this), Y(document, "touchend touchcancel", this._onTouchEnd, this), Xt(e);
				}
			},
			_onTouchMove: function(e) {
				if (e.touches && e.touches.length === 2 && this._zooming) {
					var t = this._map, n = t.mouseEventToContainerPoint(e.touches[0]), r = t.mouseEventToContainerPoint(e.touches[1]), a = n.distanceTo(r) / this._startDist;
					if (this._zoom = t.getScaleZoom(a, this._startZoom), !t.options.bounceAtZoomLimits && (this._zoom < t.getMinZoom() && a < 1 || this._zoom > t.getMaxZoom() && a > 1) && (this._zoom = t._limitZoom(this._zoom)), t.options.touchZoom === "center") {
						if (this._center = this._startLatLng, a === 1) return;
					} else {
						var o = n._add(r)._divideBy(2)._subtract(this._centerPoint);
						if (a === 1 && o.x === 0 && o.y === 0) return;
						this._center = t.unproject(t.project(this._pinchStartLatLng, this._zoom).subtract(o), this._zoom);
					}
					this._moved ||= (t._moveStart(!0, !1), !0), w(this._animRequest);
					var s = i(t._move, t, this._center, this._zoom, {
						pinch: !0,
						round: !1
					}, void 0);
					this._animRequest = C(s, this, !0), Xt(e);
				}
			},
			_onTouchEnd: function() {
				!this._moved || !this._zooming ? this._zooming = !1 : (this._zooming = !1, w(this._animRequest), X(document, "touchmove", this._onTouchMove, this), X(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom)));
			}
		});
		Z.addInitHook("addHandler", "touchZoom", Kr), Z.BoxZoom = Br, Z.DoubleClickZoom = Vr, Z.Drag = Hr, Z.Keyboard = Ur, Z.ScrollWheelZoom = Q, Z.TapHold = Gr, Z.TouchZoom = Kr, e.Bounds = O, e.Browser = H, e.CRS = ce, e.Canvas = Mr, e.Circle = nr, e.CircleMarker = tr, e.Class = re, e.Control = on, e.DivIcon = Er, e.DivOverlay = xr, e.DomEvent = rn, e.DomUtil = Vt, e.Draggable = vn, e.Evented = ae, e.FeatureGroup = Jn, e.GeoJSON = ar, e.GridLayer = Dr, e.Handler = hn, e.Icon = Xn, e.ImageOverlay = _r, e.LatLng = j, e.LatLngBounds = se, e.Layer = Gn, e.LayerGroup = Kn, e.LineUtil = Rn, e.Map = Z, e.Marker = $n, e.Mixin = gn, e.Path = er, e.Point = E, e.PolyUtil = Sn, e.Polygon = ir, e.Polyline = rr, e.Popup = Sr, e.PosAnimation = an, e.Projection = Vn, e.Rectangle = zr, e.Renderer = jr, e.SVG = Lr, e.SVGOverlay = br, e.TileLayer = Or, e.Tooltip = wr, e.Transformation = fe, e.Util = ne, e.VideoOverlay = yr, e.bind = i, e.bounds = k, e.canvas = Nr, e.circle = function(e, t, n) {
			return new nr(e, t, n);
		}, e.circleMarker = function(e, t) {
			return new tr(e, t);
		}, e.control = sn, e.divIcon = function(e) {
			return new Er(e);
		}, e.extend = n, e.featureGroup = Yn, e.geoJSON = hr, e.geoJson = gr, e.gridLayer = function(e) {
			return new Dr(e);
		}, e.icon = function(e) {
			return new Xn(e);
		}, e.imageOverlay = vr, e.latLng = M, e.latLngBounds = A, e.layerGroup = qn, e.map = function(e, t) {
			return new Z(e, t);
		}, e.marker = function(e, t) {
			return new $n(e, t);
		}, e.point = D, e.polygon = function(e, t) {
			return new ir(e, t);
		}, e.polyline = function(e, t) {
			return new rr(e, t);
		}, e.popup = Cr, e.rectangle = function(e, t) {
			return new zr(e, t);
		}, e.setOptions = p, e.stamp = o, e.svg = Rr, e.svgOverlay = function(e, t, n) {
			return new br(e, t, n);
		}, e.tileLayer = kr, e.tooltip = Tr, e.transformation = pe, e.version = t, e.videoOverlay = function(e, t, n) {
			return new yr(e, t, n);
		};
		var qr = window.L;
		e.noConflict = function() {
			return window.L = qr, this;
		}, window.L = e;
	}));
})))(), 1), oi = ".leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;top:0;left:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:0 0}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{-webkit-transform-origin:0 0;width:1600px;height:1600px}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{width:auto;padding:0;max-width:none!important;max-height:none!important}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:#33b5e566}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{box-sizing:border-box;z-index:800;width:0;height:0}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{z-index:800;pointer-events:visiblePainted;pointer-events:auto;position:relative}.leaflet-top,.leaflet-bottom{z-index:1000;pointer-events:none;position:absolute}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{outline-offset:1px;background:#ddd}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{background:#ffffff80;border:2px dotted #38f}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:.75rem;line-height:1.5}.leaflet-bar{border-radius:4px;box-shadow:0 1px 5px #000000a6}.leaflet-bar a{text-align:center;color:#000;background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;text-decoration:none;display:block}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom:none;border-bottom-right-radius:4px;border-bottom-left-radius:4px}.leaflet-bar a.leaflet-disabled{cursor:default;color:#bbb;background-color:#f4f4f4}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-right-radius:2px;border-bottom-left-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{text-indent:1px;font:700 18px Lucida Console,Monaco,monospace}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{background:#fff;border-radius:5px;box-shadow:0 1px 5px #0006}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{color:#333;background:#fff;padding:6px 10px 6px 6px}.leaflet-control-layers-scrollbar{padding-right:5px;overflow:hidden scroll}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{font-size:1.08333em;display:block}.leaflet-control-layers-separator{border-top:1px solid #ddd;height:0;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{color:#333;padding:0 5px;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{width:1em;height:.6669em;vertical-align:baseline!important;display:inline!important}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{white-space:nowrap;box-sizing:border-box;text-shadow:1px 1px #fff;background:#fffc;border:2px solid #777;border-top:none;padding:2px 5px 1px;line-height:1.1}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{background-clip:padding-box;border:2px solid #0003}.leaflet-popup{text-align:center;margin-bottom:20px;position:absolute}.leaflet-popup-content-wrapper{text-align:left;border-radius:12px;padding:1px}.leaflet-popup-content{min-height:1px;margin:13px 24px 13px 20px;font-size:1.08333em;line-height:1.3}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{pointer-events:none;width:40px;height:20px;margin-top:-1px;margin-left:-20px;position:absolute;left:50%;overflow:hidden}.leaflet-popup-tip{pointer-events:auto;width:17px;height:17px;margin:-10px auto 0;padding:1px;transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{color:#333;background:#fff;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{text-align:center;color:#757575;background:0 0;border:none;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;text-decoration:none;position:absolute;top:0;right:0}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{-ms-filter:\"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)\";width:24px;filter:progid:DXImageTransform.Microsoft.Matrix(M11=.707107, M12=.707107, M21=-.707107, M22=.707107);margin:0 auto}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{color:#222;white-space:nowrap;-webkit-user-select:none;user-select:none;pointer-events:none;background-color:#fff;border:1px solid #fff;border-radius:3px;padding:6px;position:absolute;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{pointer-events:none;content:\"\";background:0 0;border:6px solid #0000;position:absolute}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{margin-left:-6px;left:50%}.leaflet-tooltip-top:before{border-top-color:#fff;margin-bottom:-12px;bottom:0}.leaflet-tooltip-bottom:before{border-bottom-color:#fff;margin-top:-12px;margin-left:-6px;top:0}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{margin-top:-6px;top:50%}.leaflet-tooltip-left:before{border-left-color:#fff;margin-right:-12px;right:0}.leaflet-tooltip-right:before{border-right-color:#fff;margin-left:-12px;left:0}@media print{.leaflet-control{-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact}}";
// src/v4-plan.ts
function si(e, t) {
	let n = Math.hypot(e[0] - t[0], e[1] - t[1]), r = Math.max(...e.map(Math.abs), ...t.map(Math.abs)), i = r ? 2 ** (Math.floor(Math.log2(r)) - 52) : 0;
	return n === 0 || n < .01 - i;
}
function ci(e, t, n, r) {
	let i = e.nodes[t]?.geometry?.plan;
	if (!i) return;
	let a = Object.create(null), o = (t, r, i) => {
		for (let s of n.get(t) ?? []) {
			let n = e.nodes[s].geometry;
			if (!n?.point || n.plan) continue;
			let c = [i[0] + n.point[0], i[1] + n.point[1]], l = n.polygon?.map(([e, t]) => [c[0] + e, c[1] + t]);
			a[s] = {
				point: c,
				polygon: l,
				depth: r,
				parent: t
			}, o(s, r + 1, c);
		}
	};
	o(t, 0, [0, 0]);
	let s = 1 + Math.max(0, ...Object.values(a).map((e) => e.depth)), c = Array.from({ length: s }, (e, t) => i.levels?.[t] ?? (s > 1 && t + 1 === s ? r?.("devices") ?? "Devices" : r?.("level", { number: t + 1 }) ?? `Level ${t + 1}`));
	return {
		...i,
		plan_id: t,
		levels: c,
		placements: a
	};
}
function li(e) {
	let t = /* @__PURE__ */ new Map(), n = e.map(({ point: e }, n) => {
		let r = Math.floor(e.x / 28), i = Math.floor(e.y / 28), a = t.get(r);
		a || t.set(r, a = /* @__PURE__ */ new Map());
		let o = a.get(i);
		return o || a.set(i, o = /* @__PURE__ */ new Set()), o.add(n), {
			x: r,
			y: i,
			cell: o
		};
	}), r = [];
	for (let i = 0; i < e.length; i++) {
		if (!n[i].cell.delete(i)) continue;
		let a = [i];
		for (let r of a) {
			let { point: i } = e[r], { x: o, y: s } = n[r], c = [];
			for (let n = o - 1; n <= o + 1; n++) {
				let r = t.get(n);
				if (r) for (let t = s - 1; t <= s + 1; t++) {
					let n = r.get(t);
					if (n) for (let t of n) {
						let r = e[t].point, a = r.x - i.x, o = r.y - i.y;
						a * a + o * o >= 784 || (n.delete(t), c.push(t));
					}
				}
			}
			c.length > 1 && c.sort((e, t) => e - t);
			for (let e of c) a.push(e);
		}
		r.push(a.map((t) => e[t]));
	}
	return r;
}
// src/map-label-columns.ts
function ui(e, t, n) {
	return {
		x: e + n.iconInset,
		y: t + n.iconY
	};
}
function di(e, t, n, r, i) {
	let a = e + n, o = t + r, s = [{
		left: Math.min(a, i) - 4,
		right: Math.max(a, i) + 4,
		top: o - 4,
		bottom: o + 4
	}], c = Math.max(Math.abs(n), Math.abs(r));
	for (let i = 10; i < c; i += 6) {
		let a = e + n * i / c, o = t + r * i / c;
		s.push({
			left: a - 4,
			right: a + 4,
			top: o - 4,
			bottom: o + 4
		});
	}
	return s;
}
function fi(e, t, n, { width: r, iconY: i, iconInset: a }) {
	let o = -t - r, s = n - 8;
	if (o < 6 && s < 0) return;
	let { x: c, y: l } = ui(t, n, {
		iconInset: a,
		iconY: i
	}), u = -Math.min(30, Math.abs(s), Math.max(0, o - 6)), d = c + Math.min(a, Math.max(0, u - c)), f = di(e.x, e.y, u, s, e.x + d);
	return f.push({
		left: e.x + c - 4,
		right: e.x + d + 4,
		top: e.y + s - 4,
		bottom: e.y + l
	}), {
		line: `M 0 0 L ${u} ${s} H ${d} L ${c} ${l}`,
		connectors: f
	};
}
function pi(e, { width: t, height: n, iconY: r, iconInset: i }, a, o) {
	let s = a.right - a.left, c = Math.max(6, Math.min(20, Math.round(s * .015)));
	if (s < 2 * (t + c) + 10) return;
	let l = e.x < (a.left + a.right) / 2 ? -1 : 1, u;
	for (let s of [l, -l]) {
		let l = s < 0 ? a.left + c : a.right - c, d = l - s * t, f = (d - e.x) * s;
		if (f > 260) continue;
		let p = Math.min(d, l), m = Math.max(d, l);
		for (let c of [
			-18,
			18,
			-30,
			30,
			-42,
			42,
			-54,
			54,
			-66,
			66,
			-78,
			78
		]) {
			let l = e.y + c - r, d = l + n;
			if (l < a.top + 6 || d > a.bottom - 6 || !o({
				left: p - 3,
				right: m + 3,
				top: l - 4,
				bottom: d + 4
			})) continue;
			let h = p - e.x, g = l - e.y, _;
			if (s < 0) {
				if (l < a.top + 10) continue;
				_ = fi(e, h, g, {
					width: t,
					height: n,
					iconY: r,
					iconInset: i
				});
			} else {
				let t = Math.min(Math.abs(c), f, 30);
				if (f < 4) {
					let e = Math.abs(c), i = e - (c < 0 ? n - r : r);
					if (i < 10 || (t = -Math.ceil((6 - f) * e / i), Math.abs(t) > Math.min(68, e + 6))) continue;
				}
				_ = {
					line: `M 0 0 L ${t} ${c} H ${h + i}`,
					connectors: di(e.x, e.y, t, c, p)
				};
			}
			if (!_ || !_.connectors.every(o)) continue;
			let v = {
				x: h,
				y: g,
				side: s < 0 ? "left" : "right",
				..._,
				left: p,
				right: m,
				top: l,
				bottom: d
			};
			if (o({
				left: p,
				right: m,
				top: l - 52,
				bottom: l
			})) return v;
			u ??= v;
		}
		if (u) return u;
	}
}
// src/map-label-layout.ts
var mi = [$.default.point(0, 0), ...[
	28,
	48,
	72
].flatMap((e) => [
	$.default.point(e, 0),
	$.default.point(-e, 0),
	$.default.point(0, e),
	$.default.point(0, -e),
	$.default.point(e, e),
	$.default.point(-e, e),
	$.default.point(e, -e),
	$.default.point(-e, -e)
])].sort((e, t) => Math.hypot(e.x, e.y) - Math.hypot(t.x, t.y));
function hi({ point: e, label: t }, { view: n, occupied: r }, i) {
	let { offsetWidth: a, offsetHeight: o } = t;
	if (!a || !o) return;
	let s = t.querySelector(".device-badge"), c = s ? s.offsetTop + s.offsetHeight / 2 : o, l = (s?.offsetWidth ?? 0) / 2, u = t.hasAttribute("data-symbol");
	if (s && i && !u) {
		let t = pi(e, {
			width: a,
			height: o,
			iconY: c,
			iconInset: l
		}, {
			left: Math.max(n.min.x, i.min.x),
			right: Math.min(n.max.x, i.max.x),
			top: Math.max(n.min.y, i.min.y),
			bottom: Math.min(n.max.y, i.max.y)
		}, (e) => !r.some((t) => e.left < t.max.x && e.right > t.min.x && e.top < t.max.y && e.bottom > t.min.y));
		if (t) {
			let { left: e, top: n, right: r, bottom: i, connectors: a, ...o } = t;
			return {
				...o,
				...ui(o.x, o.y, {
					iconInset: l,
					iconY: c
				}),
				bounds: $.default.bounds([e - 2, n - 2], [r + 2, i + 2]),
				guides: a.map((e) => $.default.bounds([e.left, e.top], [e.right, e.bottom]))
			};
		}
	}
	let d = s ? [
		18,
		12,
		28,
		44
	].flatMap((e) => [
		[
			e,
			-c - e,
			e
		],
		[
			e,
			e,
			e
		],
		[
			-a - e,
			-c - e,
			-e
		],
		[
			-a - e,
			e,
			-e
		]
	]) : [
		8,
		16,
		28
	].flatMap((e) => [
		[
			e,
			-o - e,
			e
		],
		[
			-a - e,
			-o - e,
			-e
		],
		[
			e,
			e,
			e
		],
		[
			-a - e,
			e,
			-e
		]
	]).sort((e, t) => Math.hypot(e[2], e[1] + o) - Math.hypot(t[2], t[1] + o));
	if (u) {
		let t = e.x < (i ?? n).getCenter().x ? 1 : -1;
		d.sort((e, n) => Math.abs(e[2]) - Math.abs(n[2]) || t * (e[2] - n[2]));
	}
	if (i && s && !u) for (let e of [
		60,
		84,
		108
	]) d.push([
		18,
		-c - e,
		18
	], [
		-a - 18,
		-c - e,
		-18
	], [
		18,
		e - c,
		18
	], [
		-a - 18,
		e - c,
		-18
	]);
	let f, p;
	for (let [t, u, m] of d) {
		let d = $.default.bounds(e.add([t - 2, u - 2]), e.add([t + a + 2, u + o + 2]));
		if (!n.contains(d) || r.some((e) => e.overlaps(d))) continue;
		let h = s ? ui(t, u, {
			iconInset: l,
			iconY: c
		}) : {
			x: t,
			y: u
		}, g = s ? h.y : u + o, _ = s ? h.x : m, v = s && t < 0 && a > 2 * l ? fi(e, t, u, {
			width: a,
			height: o,
			iconY: c,
			iconInset: l
		}) : void 0;
		if (v && e.y + u - 8 < n.min.y) continue;
		let y = s && i ? (v?.connectors ?? di(e.x, e.y, _, g, e.x + _)).map((e) => $.default.bounds([e.left, e.top], [e.right, e.bottom])) : [], b = `M 0 0 L ${_} ${g}`, x = s ? v?.line ?? b : `${b} H ${m + Math.sign(m) * a}`, S = {
			...h,
			line: x,
			bounds: d,
			side: void 0,
			guides: y
		};
		if (y.some((e) => r.some((t) => t.overlaps(e)))) p ??= S;
		else {
			if (!i || i.contains(d)) return S;
			f ??= S;
		}
	}
	return f ?? p;
}
function gi(e, { view: t, occupied: n }, r, i, a = "top", o) {
	let s = $.default.bounds(e), c = Math.max(t.min.x, s.min.x), l = Math.min(t.max.x, s.max.x);
	if (l - c < i + 12) return;
	let u = Math.max(t.min.y, s.min.y) + 6, d = Math.min(t.max.y, s.max.y) - 6 - r;
	if (d < u) return;
	let f = a === "bottom" ? d : a === "top" ? u : Math.max(u, Math.min(d, (o ?? (u + d + r) / 2) - r / 2)), p = /* @__PURE__ */ new Set([f]);
	for (let e = 8; e <= Math.max(f - u, d - f) + 8; e += 8) p.add(Math.min(d, f + e)), p.add(Math.max(u, f - e));
	for (let t of p) {
		let a = [t, t + r];
		for (let { y: n } of e) n > t && n < t + r && a.push(Math.max(t, n - .01), Math.min(t + r, n + .01));
		let o = [[c, l]];
		for (let t of a) {
			let n = e.flatMap(({ x: n, y: r }, i) => {
				let { x: a, y: o } = e[(i + 1) % e.length];
				return r > t == o > t ? [] : [n + (a - n) * (t - r) / (o - r)];
			}).sort((e, t) => e - t);
			if (o = o.flatMap(([e, t]) => n.flatMap((r, a) => {
				let o = Math.max(e, r), s = Math.min(t, n[a + 1]);
				return a % 2 == 0 && s - o >= i + 12 ? [[o, s]] : [];
			})), !o.length) break;
		}
		for (let e of n) t >= e.max.y || t + r <= e.min.y || (o = o.flatMap(([t, n]) => [[t, Math.min(n, e.min.x)], [Math.max(t, e.max.x), n]].filter(([e, t]) => t - e >= i + 12)));
		let s = o.sort(([e, t], [n, r]) => r - n - (t - e))[0];
		if (s) return {
			top: t,
			left: s[0] + 6,
			width: s[1] - s[0] - 12
		};
	}
}
// src/map-styles.ts
R();
var _i = _`
  :is(.marker-inner, .plan-block)[data-kind="group"] .reading .reading-chip {
    gap: 5px; padding-inline: 5px; font-size: max(20px, 1.25rem); line-height: 1.2;
    font-weight: 700; font-variant-numeric: tabular-nums;
  }
  :is(.marker-inner, .plan-block)[data-kind="group"] .reading-chip :is(ha-icon, svg) {
    width: 20px; height: 20px; --mdc-icon-size: 20px;
  }
  :is(.marker-inner[data-kind="group"], .area-dock, .plan-block) .entries {
    flex: none; flex-wrap: nowrap; gap: 0; text-shadow: none;
  }
  :is(.marker-inner[data-kind="group"], .area-dock, .plan-block) .entries:empty { display: none; }
  :is(.marker-inner[data-kind="group"], .area-dock, .plan-block) .entries :is(ha-button, button) {
    flex: none; width: 44px; --ha-button-height: 44px; --wa-form-control-padding-inline: 0;
  }
  :is(.marker-inner[data-kind="group"], .area-dock, .plan-block) .entries ha-button::part(base) {
    box-sizing: border-box; width: 44px; min-height: 44px; padding: 0; border-color: transparent; background: transparent;
    color: var(--map-ink);
  }
  :is(.marker-inner[data-kind="group"], .area-dock, .plan-block) .entries ha-button:hover::part(base) { background: var(--map-wash); }
  :is(.marker-inner[data-kind="group"], .area-dock, .plan-block) .entries .on::part(base) { color: var(--warning-color, #a56915); }
  :is(.marker-inner[data-kind="group"], .area-dock, .plan-block) .entries :is(ha-icon, svg) { --mdc-icon-size: 20px; width: 20px; height: 20px; }
  .device-values:focus-visible { outline: 2px solid var(--map-accent); }
  .device-values :is(.device-primary, .device-secondary) > :is(strong, span) {
    -webkit-text-stroke: 5px var(--map-paper);
    paint-order: stroke fill;
  }
  .device-values :is(.device-primary, .device-secondary) { display: flex; align-items: center; gap: 5px; }
  .device-values .device-primary { position: relative; isolation: isolate; }
  .device-badge {
    width: var(--axis-width); height: var(--axis-width); flex: none; display: grid; place-items: center;
    color: white; --mdc-icon-size: 20px;
    background: color-mix(in srgb, var(--device-color, #66879b) 82%, #12324a);
    clip-path: polygon(50% 0, 100% 36%, 81% 95%, 19% 95%, 0 36%);
  }
  .device-primary .thing-reading { font-size: 20px; line-height: 26px; font-weight: 700; }
  /* Reserve the fractional setpoint before selection so the badge never moves. */
  .device-primary[data-climate] .thing-reading { min-inline-size: 6.5ch; text-align: left; }
  .marker-inner[data-selected] .device-primary .thing-reading {
    inline-size: var(--reading-width, auto); flex: none;
  }
  .device-values .device-secondary { min-height: 18px; --mdc-icon-size: 17px; }
  .device-secondary .thing-reading { font-size: 13px; line-height: 18px; font-weight: 500; }
  .device-secondary ha-icon { width: var(--axis-width); justify-content: center; }
  .device-values ha-icon { display: inline-flex; flex: none; line-height: 0; }
  .device-values :is(.device-primary, .device-secondary) > ha-icon {
    filter: drop-shadow(0 0 1px var(--map-paper)) drop-shadow(0 0 1px var(--map-paper));
  }
  .device-badge ha-icon { transform: translateY(1px); }
  .thing-label[data-problem] { --problem-color: var(--error-color, #c62828); }
  .thing-label[data-problem] .device-badge { background: var(--problem-color); }
  .thing-label[data-problem] :is(.device-primary, .device-primary .thing-reading, .device-primary .thing-name, .quick-name) {
    color: var(--problem-color);
  }
  .device-values .device-alert {
    position: absolute; top: -1px; left: calc(var(--axis-width) - 14px);
    --mdc-icon-size: 18px; width: 18px; height: 18px;
    color: var(--problem-color); background: var(--map-paper); border-radius: 50%; pointer-events: none;
  }
`, vi = _`
  .thing-reading { display: block; font-size: .75rem; font-weight: 600; }
  .thing-label .glyph[data-active] { color: var(--state-light-active-color, var(--state-active-color, var(--warning-color))); }
  :host {
    container: operator-map / inline-size;
    --map-accent: var(--primary-color, #076887);
    --map-muted: var(--secondary-text-color, #626262);
    --map-ink: var(--primary-text-color, #262626);
    --map-paper: var(--card-background-color, #fff);
    --map-wash: color-mix(in srgb, var(--map-paper) 94%, var(--map-ink));
  }
  ha-card {
    display: flex; flex-direction: column; box-sizing: border-box;
    block-size: calc(100dvh - var(--header-height, 0px) - var(--safe-area-inset-bottom, 0px));
    padding: 0; border: 0; border-radius: 0; box-shadow: none;
  }
  .card-body, .drawing, .map-viewport { display: flex; flex-direction: column; flex: 1; min-block-size: 0; }
  .marker-caption, .glyph { display: inline-flex; align-items: center; }
  .marker-caption { gap: 5px; text-align: start; }
  .glyph { flex: none; justify-content: center; width: 26px; height: 26px; border-radius: 50%; color: var(--map-muted); background: var(--map-wash); }
  .glyph ha-icon, .glyph svg { --mdc-icon-size: 17px; width: 17px; height: 17px; }
  .caption-label small { display: block; margin-top: 2px; }
  .light-on .glyph, .on .glyph { color: var(--state-light-active-color, #a45c00); }
  :is(.light-off, .light-unknown) .glyph { color: var(--map-muted); }
  .drawing {
    position: relative; isolation: isolate; overflow: hidden; min-width: 0;
  }
  .drawing > .active-filters { padding: 4px 12px; border-block-end: 1px solid var(--border); }
  .map-unavailable { justify-content: space-between; padding: 12px; }
  .map-viewport { position: relative; isolation: isolate; }
  .map-overlay { position: absolute; inset: 8px 8px auto; z-index: 1100; pointer-events: none; }
  /* A generated overview packs right up to the top edge. Keep its first
     child's navigation below the dock, including the two-row phone layout. */
  .drawing[data-overview] .map-viewport { background: var(--map-wash); }
  .drawing[data-overview] .map-overlay { position: relative; inset: auto; order: -1; flex: none; margin: 8px; }
  .map { flex: 1; min-block-size: 0; background: var(--map-wash); font-family: inherit; }
  .map .leaflet-pane path.floor-area {
    stroke: var(--map-accent);
    stroke-width: 2.5; fill: transparent; pointer-events: all; cursor: pointer;
  }
  .map .leaflet-pane path.floor-area:not(.floor-area-active):hover { stroke-width: 3.5; }
  .point-plan-panel { width: max-content; }
  .map .leaflet-pane path.floor-area-active {
    stroke: var(--amber-color, #ffc107); stroke-width: 4;
    filter: drop-shadow(0 0 1px rgb(0 0 0 / .65));
  }
  .map-controls { position: absolute; inset: auto 8px 6px; z-index: 1100; display: grid;
    grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: end; pointer-events: none; }
  .level-control { grid-column: 2; justify-self: center; justify-content: center; gap: 2px; min-width: 0; max-width: 100%;
    --map-halo: 0 0 3px var(--map-paper), 0 0 3px var(--map-paper); }
  .level-control :is(ha-button, button) { pointer-events: auto; max-width: 100%; --ha-button-height: 36px;
    --wa-form-control-padding-inline: 6px; }
  .level-control button, .level-control ha-button::part(base) { border-color: transparent; background: transparent;
    color: var(--primary-text-color); font-size: .8125rem; white-space: normal; overflow-wrap: anywhere; text-shadow: var(--map-halo); }
  .level-control button[aria-pressed="true"], .level-control ha-button[aria-pressed="true"]::part(base) {
    color: var(--map-accent); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .zoom { grid-column: 3; display: grid; gap: 3px; }
  .zoom :is(ha-button, button) { pointer-events: auto; min-width: 44px; --ha-button-height: 44px; --wa-form-control-padding-inline: 0; }
  .zoom ha-button::part(base) { background: var(--map-paper); font-size: 1.05rem; }
  .map-empty { position: absolute; z-index: 1000; inset: auto 62px 50px 8px; width: fit-content;
    background: var(--map-paper); padding: 8px; border-radius: 6px; }
  .things-marker { width: 0 !important; height: 0 !important; }
  .marker-inner {
    display: grid; justify-items: center; gap: 3px; width: max-content; max-width: 185px;
    color: var(--primary-text-color, #20343d); transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .marker-inner :is(ha-button, button) { font-size: .875rem; pointer-events: auto; }
  .marker-inner :is(.label, .domain-button, .thing-button) { --ha-button-height: auto; --wa-form-control-padding-inline: 6px; max-width: 100%; }
  .marker-inner :is(.label, .domain-button, .thing-button)::part(base) { min-height: 34px; padding-block: 3px; background: var(--map-paper); }
  .marker-inner .label::part(base) { font-weight: 700; min-height: 30px; }
  .marker-inner :is(.label, .domain-button, .thing-button):hover::part(base) { border-color: var(--map-muted); }
  .marker-inner .entries { justify-content: center; gap: 4px; }
  .marker-inner .measurements { display: grid; font-size: .82rem; background: var(--map-paper); border-radius: 6px; }
  .marker-inner .measurements:empty, .marker-inner .entries:empty { display: none; }
  .marker-inner .reading { display: flex; padding-inline: 5px; }
  .marker-inner .reading button { min-height: 26px; font-size: inherit; }
  .marker-inner .context-button { --ha-button-height: 28px; --wa-form-control-padding-inline: 7px; }
  .marker-inner .context-button::part(base) { background: var(--map-paper); font-size: .75rem; }
  .marker-inner[data-kind="thing"] { --axis-width: 34px; display: block; position: relative; width: 0; height: 0; transform: none; }
  .thing-label, .thing-point, .thing-leader, .thing-cluster { position: absolute; left: 0; top: 0; }
  .thing-label, .thing-leader, .thing-point { visibility: hidden; }
  [data-on-map]:not([data-clustered]) > .thing-point,
  [data-labeled] > :is(.thing-label, .thing-leader) { visibility: visible; }
  /* In a crowded plan the selected point itself anchors the temporary label. */
  .marker-inner[data-selected]:not([data-labeled]) > .thing-label { visibility: visible; }
  .marker-inner[data-selected]:not([data-labeled]) > .thing-point { visibility: hidden; }
  .thing-label {
    display: grid; justify-items: start; gap: 2px; width: max-content; max-width: 172px;
    --map-halo: 0 0 2px var(--map-paper), 0 0 3px var(--map-paper);
  }
  .marker-inner .thing-label :is(ha-button, button) { max-width: 100%; }
  .thing-label:has(.device-badge) {
    left: calc(var(--axis-width) / -2); top: calc(var(--axis-width) / -2);
  }
  .device-marker { display: contents; }
  .marker-inner .thing-label ha-button::part(base), .marker-inner .thing-label button.thing-button {
    background: transparent; border-color: transparent; border-radius: 0;
    text-shadow: var(--map-halo); padding-inline: 2px; min-height: 30px;
  }
  .thing-label .thing-button:focus-visible::part(base) { outline: 2px solid var(--map-accent); }
  .thing-label .thing-button::part(label) { min-width: 0; text-align: start; }
  .thing-label .glyph { width: 20px; height: 20px; background: transparent; }
  .thing-label .caption-label { display: grid; gap: 2px; overflow-wrap: anywhere; }
  .thing-label .thing-reading { font-size: .875rem; color: var(--map-ink); font-variant-numeric: tabular-nums; }
  .thing-label .thing-name { font-size: .75rem; font-weight: 400; color: var(--map-muted); }
  .thing-label .glyph[data-active] { color: var(--map-accent); }
  ${_i}
  .marker-inner .thing-label button.device-values {
    --map-halo: 0 0 4px var(--map-paper), 0 0 6px var(--map-paper);
    display: grid; position: static; justify-items: stretch; padding: 0; border: 0;
    pointer-events: auto; cursor: pointer; font: inherit; color: var(--map-muted); white-space: nowrap;
  }
  .marker-inner[data-kind="thing"] {
    user-select: none; -webkit-user-select: none;
    --map-guide: color-mix(in srgb, var(--map-accent) 78%, var(--map-ink));
  }
  .marker-inner .thing-label .measurements { background: transparent; }
  .thing-label .problem { background: var(--map-paper); border-radius: 50%; }
  .thing-point, .thing-count { transform: translate(-50%, -50%); border-radius: 50%; padding: 0; }
  .marker-inner .thing-point { width: 24px; height: 24px; min-height: 0; border: 0; background: transparent; z-index: 1; }
  .thing-point::before {
    content: ""; position: absolute; inset: 8px; border-radius: 50%;
    background: var(--map-ink); box-shadow: 0 0 0 1px var(--map-paper);
  }
  .thing-point[data-problem]::before { background: var(--error-color, #ac3430); }
  [data-group-members] .thing-point:not([data-problem])::before { background: var(--map-accent); }
  /* Leaflet puts SVG above HTML. Keep the halo behind the point and badge. */
  .marker-inner svg.thing-leader { z-index: 0; width: 1px; height: 1px; overflow: visible; pointer-events: none; }
  .marker-inner .thing-label { z-index: 1; }
  .thing-leader path { fill: none; stroke: var(--map-muted); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round; }
  .thing-leader .leader-halo { stroke: var(--map-paper); stroke-width: 4; opacity: .86; }
  .thing-leader[data-readings] .leader-line { stroke: var(--map-guide); stroke-dasharray: 3 4; }
  .marker-inner:has(.thing-leader[data-readings]) .thing-point:not([data-problem])::before { background: var(--map-guide); }
  .marker-inner:has(:is(.thing-label, .thing-point):is(:hover, :focus-within)) {
    --map-guide: var(--map-accent);
  }
  .marker-inner:has(:is(.thing-label, .thing-point):is(:hover, :focus-within)) .thing-leader:not([data-readings]) .leader-line {
    stroke: var(--map-accent); stroke-width: 2.5;
  }
  .marker-inner:has(:is(.thing-label, .thing-point):is(:hover, :focus-within)) .thing-point::before {
    box-shadow: 0 0 0 2px var(--map-accent);
  }
  .marker-inner .thing-count {
    display: grid; place-items: center; position: absolute; width: 30px; height: 30px; min-height: 0;
    padding: 0; font-weight: 700; background: var(--map-paper); color: var(--map-ink); border: 2px solid var(--map-accent);
    box-shadow: 0 0 0 1px var(--map-paper);
  }
  .marker-inner .thing-count[data-problem] { border-color: var(--error-color, #ac3430); }
  :is(.marker-inner[data-kind="group"], .area-dock) {
    --map-halo: 0 0 2px var(--map-paper), 0 0 2px var(--map-paper), 0 0 4px var(--map-paper);
    text-shadow: var(--map-halo);
  }
  .marker-inner.area-marker { display: block; width: 0; max-width: none; transform: none; }
  .area-heading, .area-marker .measurements { position: absolute; box-sizing: border-box; }
  .leaflet-zoom-anim :is(.area-heading, .map-readings) {
    transition: left .25s cubic-bezier(0, 0, .25, 1), top .25s cubic-bezier(0, 0, .25, 1), width .25s cubic-bezier(0, 0, .25, 1);
  }
  .area-heading { display: flex; justify-content: end; }
  .area-panel, .area-title { display: flex; align-items: center; min-width: 0; max-width: 100%; }
  .area-panel.stacked { flex-direction: column; align-items: end; }
  .area-title { min-height: 44px; }
  .area-title .area-name { min-width: 0; font-size: .875rem; font-weight: 700; }
  .area-title .area-name:not(:has(.area-name-button)) { padding-inline: 12px; }
  .area-name-button { max-width: 100%; --ha-button-height: 44px; --wa-form-control-padding-inline: 0; }
  .area-name-button::part(base), button.area-name-button {
    padding-inline: 12px; color: inherit; font-size: inherit; font-weight: 700;
  }
  .area-name-button::part(label), button.area-name-button {
    overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
  }
  .area-name-button:hover::part(base), button.area-name-button:hover { text-decoration: underline; }
  .area-title .problem { flex: none; margin-inline-end: 4px; }
  :is(.marker-inner[data-kind="group"], .area-dock) .label { --ha-button-height: 40px; --wa-form-control-padding-inline: 4px; }
  :is(.marker-inner[data-kind="group"], .area-dock) .label::part(base) {
    min-height: 40px; border-color: transparent; background: transparent; text-align: start; text-shadow: var(--map-halo);
  }
  :is(.marker-inner[data-kind="group"], .area-dock) .label::part(label) { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .area-panel, .marker-inner[data-kind="group"]:not(.area-marker) .entries {
    background: color-mix(in srgb, var(--map-paper) 90%, transparent); border-radius: 12px;
  }
  .area-dock { position: relative; display: flex; }
  .area-dock .area-panel { box-sizing: border-box; width: max-content; }
  .area-dock .area-panel:not(.leaving) {
    background: var(--map-paper); box-shadow: inset 0 0 0 1px var(--map-accent);
  }
  .area-dock .leaving { position: absolute; inset: 0 auto auto 0; max-width: none; }
  .area-dock :is(ha-button, button) { pointer-events: auto; font-size: .875rem; }
  .marker-inner[data-kind="group"] .measurements { background: transparent; }
  .area-marker .map-readings { align-items: start; column-gap: 4px; }
  .reading-slot { display: grid; min-width: 0; justify-items: start; }
  .reading-slot[data-x="center"] { justify-items: center; }
  .reading-slot[data-x="right"] { justify-items: end; }
  .reading-mark { max-width: 100%; }
  .reading-mark.badge { background: var(--map-paper); border-radius: 6px; }
  .reading-mark .reading button { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .area-marker .reading { flex-wrap: nowrap; min-width: 0; padding-inline: 0; white-space: nowrap; color: inherit; }
  .area-marker .reading button { flex: none; padding-block: 0; text-shadow: var(--map-halo); }
  .area-marker .map-readings .reading-chip { min-height: ${36}px; }
  .reading-mark .reading button { flex-shrink: 1; }
  @container operator-map (max-width: 600px) {
    .level-control :is(ha-button, button) { --ha-button-height: 44px; --wa-form-control-padding-inline: 6px; }
    .marker-inner { max-width: 124px; }
    .thing-label { max-width: 145px; }
    :is(.marker-inner, .area-dock) .label::part(base), .marker-inner .thing-button::part(base) { font-size: .8rem; }
    .marker-inner .domain-button::part(base) { box-sizing: border-box; width: 58px; min-height: 44px; padding-inline: 0; font-size: .75rem; }
    .marker-inner .domain-button .marker-caption { flex-direction: column; gap: 2px; text-align: center; }
    .marker-inner .domain-button .glyph { width: 19px; height: 19px; }
  }
  @container operator-map (max-width: 480px) {
    .area-title .area-name { font-size: .8rem; }
  }
`;
// src/workspace-header.ts
R();
function yi(e, t) {
	let { path: n, nodes: r, select: i, current: a, readings: o, settings: s, settingsLabel: c, filterCount: l, busy: u } = t, d = n.at(-2), f = d && r[d] && e("backTo", { name: r[d].name });
	return F`<div class="workspace-header">
    <nav class="group-navigation" aria-label=${e("pathToGroup")}>
      ${d && f ? F`<div class="breadcrumbs">
        ${Q(F`<ha-icon icon="mdi:arrow-left"></ha-icon>`, () => i(d), {
		label: f,
		title: f,
		appearance: "plain",
		disabled: u
	})}
        <div class="directory-path">${n.slice(0, -1).map((e) => F`<span class="breadcrumb-parent">
          ${Q(r[e].name, () => i(e), {
		appearance: "plain",
		disabled: u
	})}
          <span aria-hidden="true">›</span>
        </span>`)}</div>
      </div>` : I}
      ${a}
    </nav>
    ${o.length ? F`<div class="current-readings group-readings" role="group"
      aria-label=${e("groupReadings")}>${o}</div>` : I}
    <div class="map-filter">${Q(F`<ha-icon icon="mdi:cog-outline"></ha-icon>`, s, {
		label: c,
		title: c,
		className: "settings",
		dialog: !0,
		disabled: u
	})}${l ? F`<span class="filter-count" aria-hidden="true">${l}</span>` : I}</div>
  </div>`;
}
var bi = _`
  .workspace-header {
    --paper: var(--card-background-color, #fff);
    display: grid; grid-template: "navigation readings settings" / minmax(0, 1fr) fit-content(45%) 44px;
    align-items: center; gap: 6px 8px; width: 100%; min-width: 0;
  }
  .group-navigation { grid-area: navigation; display: flex; align-items: center; gap: 6px; min-width: 0; }
  .breadcrumbs, .breadcrumbs .directory-path, .breadcrumb-parent {
    display: flex; align-items: center; gap: 2px; min-width: 0;
  }
  .breadcrumbs { min-width: 36px; color: var(--secondary-text-color); font-size: .8125rem; }
  .breadcrumbs .directory-path { overflow-x: auto; scrollbar-width: none; pointer-events: auto; }
  .breadcrumb-parent :is(ha-button, button) { min-width: 0; }
  .breadcrumb-parent ha-button::part(label) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .breadcrumbs > :is(ha-button, button), .breadcrumb-parent { flex: none; }
  .breadcrumbs :is(ha-button, button) { pointer-events: auto; --ha-button-height: 40px;
    --wa-form-control-padding-inline: 4px; }
  .breadcrumbs ha-button::part(base) { background: transparent; color: var(--primary-text-color);
    text-shadow: 0 0 3px var(--paper), 0 0 3px var(--paper); }
  .breadcrumbs ha-button:hover::part(base) { text-decoration: underline; }
  .workspace-header .group-navigation > :last-child { flex: none; max-width: 100%; min-width: 0; }
  .workspace-header .breadcrumbs + :last-child { max-width: calc(100% - 42px); }
  .workspace-header .current-readings {
    grid-area: readings; justify-self: end; display: flex; align-items: center; flex-wrap: wrap;
    gap: 0 5px; padding: 3px 6px; box-sizing: border-box; min-width: 0; max-width: 100%;
    border-radius: 10px; background: var(--paper); color: var(--secondary-text-color); font-size: .8125rem;
    box-shadow: inset 0 0 0 1px var(--border);
  }
  .reading { max-width: 100%; min-width: 0; }
  .reading .reading-chip { pointer-events: auto; cursor: pointer; margin: 0; border-radius: 6px; display: inline-flex; align-items: center; gap: 4px;
    border: 0; background: transparent; color: var(--primary-text-color); font-weight: 620;
    min-height: 26px; padding: 0 3px; min-width: 0; max-width: 100%; }
  .reading-chip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .reading-chip :is(ha-icon, svg) { flex: none; width: 16px; height: 16px; --mdc-icon-size: 16px; color: var(--secondary-text-color); }
  .problem .reading-chip :is(ha-icon, svg) { color: var(--error-color, #ac3430); }
  .reading-chip ha-icon { display: flex; align-items: center; justify-content: center; line-height: 0; }
  .reading-chip[data-icon-only] { min-width: 32px; justify-content: center; }
  .reading-chip[data-color="active"] :is(ha-icon, svg) { color: var(--state-active-color, var(--primary-color)); }
  .reading-chip[data-color="warning"] :is(ha-icon, svg) { color: var(--warning-color, #a45c00); }
  .reading-chip[data-color="error"] :is(ha-icon, svg) { color: var(--error-color, #ac3430); }
  .reading-chip[data-color="muted"] :is(ha-icon, svg) { color: var(--secondary-text-color); }
  .reading-chip:hover span { text-decoration: underline; text-underline-offset: 2px; }
  .current-readings .reading-chip { min-height: 32px; }
  .map-filter { grid-area: settings; position: relative; background: var(--paper); border-radius: 50%;
    pointer-events: auto; }
  .workspace-header .map-filter .settings { width: 100%; --ha-button-height: 44px; --wa-form-control-padding-inline: 0; }
  .map-filter ha-icon { --mdc-icon-size: 20px; }
  .filter-count { position: absolute; inset: 0 0 auto auto; min-width: 16px; border-radius: 10px;
    background: var(--primary-color); color: var(--text-primary-color); font-size: .6875rem; text-align: center;
    pointer-events: none; }
  @container (max-width: 680px) {
    /* Keep a long path scrollable by whole links, including keyboard focus. */
    .breadcrumbs .directory-path {
      display: grid; grid-auto-flow: column; grid-auto-columns: 100%; scroll-snap-type: x mandatory;
    }
    .breadcrumb-parent { scroll-snap-align: start; }
    .workspace-header:has(.current-readings) {
      grid-template: "navigation settings" "readings readings" / minmax(0, 1fr) 44px;
    }
  }
`;
R(), qr();
var xi = {
	off: "power",
	heat: "fire",
	cool: "snowflake",
	auto: "autorenew",
	dry: "water-percent",
	heat_cool: "sun-snowflake",
	fan_only: "fan"
};
function Si(e, t, n, r) {
	e.pending || !r.busy() && t.kind === "climate" && t.adjustable || (e.preview = void 0);
	let i = {
		preview: e.preview,
		previewTarget: (n) => {
			r.current() && !e.pending && !r.busy() && t.kind === "climate" && t.adjustable && (e.preview = n, r.refresh());
		},
		close: r.close,
		details: r.details,
		pending: e.pending || r.busy(),
		failed: e.failed,
		run: async (t) => {
			if (!(!r.current() || e.pending || r.busy())) {
				e.pending = !0, e.failed = !1, r.refresh();
				try {
					await t();
				} catch {
					e.failed = !0;
				} finally {
					e.pending = !1, r.current() && (e.preview = void 0, r.refresh());
				}
			}
		}
	}, a = n[0];
	return {
		control: t,
		actions: i,
		reuseSetpoint: t.kind === "climate" && a?.targetControl === t.key && !!a.text,
		mobile: r.mobile
	};
}
function Ci(e, t, n, r) {
	let i = n && !n.mobile;
	return F`<div class=${i ? "device-marker quick-panel" : "device-marker"}
      role=${i ? "dialog" : I} aria-label=${i ? n.control.name : I}
      aria-busy=${i ? n.actions.pending : I} ?data-reuse=${n?.reuseSetpoint}
      ?data-info=${n?.control.kind === "info"}
      @mousedown=${wi} @touchstart=${wi} @keydown=${wi}>
    ${n || r ? F`<span class="quick-name" title=${r ?? n?.control.name}>${r ?? n?.control.name}</span>` : I}
    ${e}
    ${i ? Ei(n.control, t, n.actions) : I}
  </div>`;
}
function wi(e) {
	e.key !== "Escape" && !e.target.closest(".device-values") && e.stopPropagation();
}
function Ti({ control: e, actions: t, reuseSetpoint: n }, r) {
	return F`<div class="quick-panel" role="dialog" aria-label=${e.name}
    aria-busy=${t.pending} ?data-reuse=${n}>${Ei(e, r, t)}</div>`;
}
function Ei(e, t, n) {
	let r = (e) => F`<ha-icon icon=${"mdi:" + e} aria-hidden="true"></ha-icon>`, i = (e, t, i, a, o) => F`<button type="button" data-command=${e} aria-label=${i} title=${i}
      aria-pressed=${String(o)}
      ?disabled=${n.pending || !a}
      @click=${() => a && n.run(a)}>${r(t)}
      <span class="quick-mode-label">${i}</span></button>`, a = (e, i) => {
		let a = e === "increase", o = (a ? "+ " : "− ") + t("targetTemperature");
		return F`<ha-outlined-icon-button data-command=${e} aria-label=${o}
      .disabled=${n.pending || !i}
      @click=${() => i && n.run(i)}>${r(a ? "plus" : "minus")}</ha-outlined-icon-button>`;
	}, o = e.kind === "climate" ? e.modes : [], s = e.kind === "climate" ? n.preview === void 0 ? e.targetLabel : e.format(n.preview) : void 0, c = o.length > 3 || o.some((e) => !Object.hasOwn(xi, e));
	return F`
        <button type="button" class="quick-details" title=${t("more")} aria-label=${t("detailsFor", { name: e.name })}
          aria-haspopup="dialog" @click=${n.details}>${r("tune")}</button>
      ${e.kind === "info" ? I : F`<div class="quick-actions">
      ${e.kind === "light" ? F`
        <div class="quick-modes quick-light" role="group" aria-label=${e.name}>
          ${i("on", "lightbulb-on", t("lightOn"), e.turnOn, e.on === !0)}
          ${i("off", "lightbulb-off-outline", t("lightOff"), e.turnOff, e.on === !1)}
        </div>` : F`
        <div class="quick-modes" role="group" aria-label=${t("mode")}>
          ${c ? F`<select aria-label=${t("mode")} ?disabled=${n.pending || !o.some(e.changeMode)}
            @change=${(t) => {
		let r = t.currentTarget, i = e.changeMode(r.value);
		r.value = e.mode ?? "", i && n.run(i);
	}}>
            ${o.map((n) => F`<option value=${n} ?selected=${e.mode === n}>${Gr(t, n)}</option>`)}
          </select>` : o.map((n) => i(n, xi[n], Gr(t, n), e.changeMode(n), n === e.mode))}
        </div>
      `}
      </div>`}
      ${e.kind === "climate" ? F`
        <div class="quick-step" role="group" aria-label=${t("targetTemperature")}>
          ${a("decrease", e.decrease)}
          <ha-slider class="quick-slider" .label=${t("targetTemperature")}
            .min=${e.range?.min ?? 0} .max=${e.range?.max ?? 1} .step=${e.range?.step ?? 1}
            .value=${n.preview ?? (e.range ? e.target : 0)}
            .withTooltip=${!1} .valueFormatter=${e.format}
            .disabled=${n.pending || !e.adjustable}
            @input=${(t) => {
		let r = Number(t.currentTarget.value);
		Number.isFinite(r) && n.previewTarget(r === e.target ? void 0 : r);
	}}
            @pointercancel=${() => n.previewTarget()}
            @change=${(t) => {
		let r = t.currentTarget, i = e.changeTarget(Number(r.value));
		i ? n.run(i) : n.previewTarget();
	}}></ha-slider>
          <output>${s ?? "—"}</output>
          ${a("increase", e.increase)}
        </div>` : I}
      <button type="button" class="quick-close" aria-label=${t("close")} title=${t("close")}
        @click=${n.close}>${r("close")}</button>
    ${n.failed ? F`<span class="quick-error" role="alert">${t("changeFailed")}</span>` : I}`;
}
var Di = _`
  .quick-panel { --action-color: color-mix(in srgb, var(--map-accent) 78%, var(--map-ink)); }
  .quick-actions { min-width: 0; }
  .quick-name { display: block; text-align: left; line-height: 22px; font-size: 14px; font-weight: 500;
    overflow: hidden; text-overflow: ellipsis; }
  .quick-modes { display: grid; justify-items: stretch; min-width: 0; }
  .quick-step { order: 3; display: flex; align-items: center; position: relative; height: 36px; gap: 8px; }
  .quick-slider {
    flex: 1; min-width: 0; min-inline-size: 0; width: 0; height: 32px;
    display: flex; align-items: center; pointer-events: auto;
  }
  /* Keep HA's accessible label without a second line in the compact toolbar. */
  .quick-slider::part(label) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .quick-slider::part(slider) { width: 100%; margin: 0; }
  .quick-step ha-outlined-icon-button {
    --size: 30px;
    --md-outlined-icon-button-container-width: var(--size);
    --md-outlined-icon-button-container-height: var(--size);
    --md-outlined-icon-button-icon-size: 20px;
    --mdc-icon-size: 20px;
    --ha-icon-button-size: var(--size);
    flex: none; width: var(--size); height: var(--size); pointer-events: auto;
  }
  .quick-name, .quick-actions span, .quick-step output {
    white-space: nowrap; -webkit-text-stroke: 5px var(--map-paper); paint-order: stroke fill;
    text-shadow: 0 0 4px var(--map-paper);
  }
  .quick-panel :where(.quick-actions, .quick-step, .quick-details, .quick-close) ha-icon { display: inline-flex; flex: none; width: var(--mdc-icon-size); height: var(--mdc-icon-size);
    filter: drop-shadow(0 0 1px var(--map-paper)) drop-shadow(0 0 2px var(--map-paper)); }
  .quick-panel button:where(:not(.device-values)), .quick-panel select {
    pointer-events: auto; display: inline-flex; align-items: center; justify-content: center;
    gap: 6px; font: inherit; font-size: 14px; font-weight: 500; cursor: pointer;
    border: 0; height: 27px; min-width: 0; width: 30px; color: var(--map-ink);
    padding: 0; background: transparent; --mdc-icon-size: 19px;
  }
  .quick-panel button:focus-visible { outline: 2px solid var(--map-accent); border-radius: 4px; }
  .quick-panel button:disabled { opacity: .42; cursor: default; }
  .quick-panel button[aria-pressed=true] {
    opacity: 1; color: var(--action-color); font-weight: 700;
  }
  .quick-panel button[data-command=heat][aria-pressed=true] { color: var(--deep-orange-color, #bd5200); }
  .quick-panel select { width: 120px; text-shadow: 0 0 3px var(--map-paper); }
  .quick-panel select option { color: var(--map-ink); background: var(--map-paper); }
  .quick-panel .quick-details { color: var(--action-color); }
  .quick-panel button:hover:enabled { color: var(--map-accent); }
  .quick-panel button:where(:not(.device-values)):hover:enabled span { text-decoration: underline; text-underline-offset: 3px; }
  .quick-step output { position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%);
    min-width: 68px; text-align: center; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums;
    background: var(--map-paper); padding: 3px; border-radius: 8px; }
  .quick-panel[data-reuse] .quick-step output { display: none; }
  .quick-error { position: absolute; top: 100%; left: 0; font-size: .8125rem; color: var(--error-color); }
  .thing-label[data-symbol] .device-values::after { content: ""; position: absolute; inset: -5px; }
  .things-marker:has(.marker-inner[data-selected]) { z-index: 10000 !important; }

  /* Leaflet and the collision pass always see the closed footprint. */
  .marker-inner[data-selected] .thing-label { width: var(--marker-width); height: var(--marker-height); }
  .marker-inner[data-selected] .device-marker {
    display: grid; position: absolute; top: -22px; left: 0; isolation: isolate;
    grid-template-rows: 22px var(--axis-width); color: var(--map-ink);
  }
  .marker-inner[data-selected] .device-values {
    width: var(--marker-width); justify-self: start; align-self: start;
  }
  .marker-inner[data-selected] .device-secondary { display: none; }
  .marker-inner[data-selected] .device-marker[data-info] { grid-template-rows: 22px var(--marker-height); }
  .device-marker[data-info] .device-values .device-secondary:not(.thing-name) { display: flex; }
  .marker-inner[data-selected] .device-values::after { content: none; }
  .marker-inner[data-selected] .device-marker::before, .phone-controls .quick-panel::before {
    content: ""; position: absolute; pointer-events: none; z-index: -1;
    inset: -5px; border-radius: 14px;
    background: color-mix(in srgb, var(--map-paper) 82%, transparent);
    box-shadow: 0 2px 10px #0002;
  }
  .phone-controls:empty { display: none; }
  .device-marker.quick-panel {
    width: max(164px, calc(var(--marker-width) + var(--axis-width)));
    grid-template-columns: minmax(0, 1fr) var(--axis-width);
    .quick-name, .quick-step, .quick-actions { grid-column: 1 / -1; }
    .device-values { grid-area: 2 / 1; }
    .quick-step { grid-row: 3; }
    .quick-actions { grid-row: 4; }
    &:not([data-reuse]) .quick-step { margin-bottom: 26px; }
    .quick-step output { top: 100%; bottom: auto; }
    .quick-close { display: none; }
    .quick-details { grid-area: 2 / 2; align-self: start; margin-top: 1px;
      width: var(--axis-width); height: 32px; --mdc-icon-size: 22px; }
    .quick-step ha-outlined-icon-button { margin-inline: calc((var(--axis-width) - var(--size)) / 2); }
    .quick-modes button {
      width: 100%; justify-content: flex-start; gap: 5px;
    }
    .quick-modes ha-icon { width: var(--axis-width); justify-content: center; }
    select { width: 100%; }
  }
  @container operator-map (max-width: 600px) {
    /* Reserve the same row for map levels and device actions before a tap. */
    [data-quick-controls] { --controls-bottom: max(6px, env(safe-area-inset-bottom)); }
    [data-quick-controls] .map { margin-block-end: calc(54px + var(--controls-bottom)); }
    [data-quick-controls] .map-controls { bottom: var(--controls-bottom); }
    .phone-controls {
      position: absolute; z-index: 1110; width: max-content; max-width: calc(100% - 16px);
      inset: auto 8px var(--controls-bottom); margin: auto; color: var(--map-ink);
    }
    .marker-inner[data-selected] .device-marker { width: max-content; min-width: var(--marker-width); }
    .quick-name { max-width: 164px; }
    .quick-panel { padding: 2px 4px; max-width: calc(100cqi - 32px); }
    .quick-panel, .quick-modes, .quick-step { display: flex; align-items: center; flex-direction: row; gap: 1px; }
    .quick-actions { order: 0; }
    .quick-details { order: 2; }
    .quick-close { order: 3; }
    .quick-panel button, .quick-panel select { height: 44px; --mdc-icon-size: 22px; }
    .quick-panel button { width: clamp(30px, calc((100cqi - 116px) / 7), 42px); }
    .quick-panel .quick-light button { width: clamp(80px, 26cqi, 100px); }
    .quick-panel select { width: clamp(76px, 26cqi, 112px); }
    .quick-step { order: 1; width: 190px; min-width: 0; height: 44px; gap: 8px; margin-inline: 3px; }
    .quick-step ha-outlined-icon-button { --size: clamp(30px, 8.5cqi, 38px); }
    .quick-modes:not(.quick-light) .quick-mode-label { display: none; }
    .quick-panel button[aria-pressed=true] { position: relative; }
    .quick-panel button[aria-pressed=true]::after {
      content: ""; position: absolute; bottom: 4px; width: 21px; height: 3px; border-radius: 3px; background: currentColor;
    }
    .map-viewport:has(.quick-panel) .map-controls { visibility: hidden; }
    .quick-error { top: auto; bottom: 100%; }
  }
`;
R(), qr();
function Oi(e, t, n) {
	return F`<span class="device-badge" style=${ti({ "--device-color": n })} aria-hidden="true">
    <ha-icon icon=${t ?? "mdi:devices"}></ha-icon>
  </span>${e ? F`<ha-icon class="device-alert" icon="mdi:alert-circle-outline" aria-hidden="true"></ha-icon>` : I}`;
}
function ki(e, t, n, r, { disabled: i, select: a, kind: o, open: s }) {
	let c = o === "block", { name: l, controls: u } = e, d = s?.reuseSetpoint && s.control.kind === "climate" && s.actions.preview !== void 0 ? s.control.format(s.actions.preview) : void 0, f = Object.values(u).some((e) => e.entity_id.startsWith("climate.")), p = t.length === 1 && t[0].icon && !t[0].text && !t[0].label, m = n.some((e) => e.alert) || t.some((e) => e.error), h = [
		l,
		...t.map((e) => e.description),
		m && r("problemPresent")
	].filter(Boolean).join(", ");
	return {
		caption: (() => {
			if (t.length) return F`
    <button class="thing-button device-values" type="button" title=${h} aria-label=${h} aria-haspopup="dialog"
      ?disabled=${i} @click=${a}>
      ${t.map(({ id: e, icon: t, color: n, label: r, text: i }, a) => F`
        <span data-indicator=${e} data-name=${a ? I : l} ?data-climate=${!a && f} class=${a ? "device-secondary" : "device-primary"}>
          ${a ? t ? F`<ha-icon icon=${t} style=${ti({ color: n })} aria-hidden="true"></ha-icon>` : I : Oi(m, t, n)}
          ${r ? F`<span>${r}</span>` : I}
          ${i ? F`<strong class="thing-reading">${a ? i : d ?? i}</strong>` : I}
        </span>`)}
    </button>`;
			let { readouts: r } = e, s = new Set(Object.values(u).map((e) => e.entity_id.split(".")[0])), p = {
				light: "mdi:lightbulb-outline",
				climate: "mdi:snowflake",
				sensor: "mdi:gauge",
				switch: "mdi:toggle-switch-outline"
			}, g = n.filter((e) => !e.alert && e.placement.display === "value"), _ = Object.values(r ?? {}).some((e) => e.entity_id.startsWith("sensor.")), v = s.has("light") ? n.find((e) => !e.alert && e.placement.display === "state") : (_ || s.has("climate")) && g.length === 1 ? g[0] : void 0, y = s.has("climate") && !s.has("light") ? p.climate : v?.icon ?? (s.size === 1 ? p[[...s][0]] : void 0);
			return o === "legacy" ? Q(F`<span class="marker-caption">
      <span class="glyph" ?data-active=${v?.state === !0}><ha-icon icon=${y ?? "mdi:devices"} aria-hidden="true"></ha-icon></span>
      <span class="caption-label">${v ? F`<strong class="thing-reading" aria-hidden="true">${v.text}</strong>` : I}
        <span class="thing-name">${l}</span></span>
    </span>`, a, {
				className: "thing-button",
				label: l,
				title: v ? `${l} · ${v.label} · ${v.text}` : l,
				dialog: !0,
				disabled: i
			}) : F`<button class="thing-button device-values" type="button"
      title=${h} aria-label=${h} aria-haspopup="dialog" ?disabled=${i} @click=${a}>
      <span class="device-primary" data-name=${l} ?data-climate=${s.has("climate")}>
        ${Oi(m, y, v?.state === !0 ? "var(--state-active-color, #ed8000)" : void 0)}
        ${v ? F`<strong class="thing-reading">${v.text}</strong>` : c ? I : F`<span class="thing-name">${l}</span>`}
      </span>
      ${v && !c ? F`<span class="device-secondary thing-name">${l}</span>` : I}
    </button>`;
		})(),
		title: h,
		problem: m,
		symbol: p
	};
}
R(), qr();
function Ai(e, t) {
	e.addEventListener("pointerdown", () => {
		t.moved = !1;
	}, !0), e.addEventListener("click", (e) => {
		t.moved && e.detail && (e.preventDefault(), e.stopImmediatePropagation());
	}, !0), $.default.DomEvent.on(e, "click dblclick contextmenu", $.default.DomEvent.stopPropagation);
}
var ji = Math.log2(.8), Mi = .5, Ni = 1e-4, Pi = 250, Fi = Pi * .6, Ii = 100;
function Li({ filteredThings: e, plan: t }) {
	return e !== void 0 && ![...e].some((e) => t.placements[e]);
}
function Ri(e, t, n, r, i) {
	let a = [
		"left",
		"center",
		"right"
	].map((e) => ({
		x: e,
		readings: n.filter((t) => t.placement.x === e && t.placement.y === r)
	})).filter((e) => e.readings.length);
	if (!a.length) return;
	let o = a.length > 1 && a.some((e) => e.x === "center") ? 3 : a.length, s = a.map((e) => e.readings.length * 36), c = Math.max(...s), l = gi(e, t, c, o * 100 + (o - 1) * 4, r, i);
	if (l) return {
		band: l,
		height: c,
		slots: a,
		columns: o
	};
	if (a.length === 1) return;
	let u = s.reduce((e, t) => e + t, 0), d = gi(e, t, u, 100, r, i);
	if (d) return {
		band: d,
		height: u,
		slots: a,
		columns: 1
	};
}
var zi = class extends Ue {
	static properties = { input: { attribute: !1 } };
	static styles = [
		g(oi),
		vi,
		Di,
		bi,
		_`
    :host {
      display: block;
      block-size: calc(100dvh - var(--header-height, 56px) - var(--safe-area-inset-bottom, 0px));
      --border: var(--divider-color);
    }
    .drawing { block-size: 100%; }
    .row, .entries { display: flex; align-items: center; flex-wrap: wrap; }
    .area-name { margin-block: 0; }
    .active-filters { font-size: .875rem; gap: 6px 10px; overflow-wrap: anywhere; }
    .filter-label { color: var(--secondary-text-color); }
    .button-accessible-name { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: hidden; }
  `
	];
	map;
	layer;
	backgrounds = /* @__PURE__ */ new Map();
	failedBackgrounds = /* @__PURE__ */ new Set();
	geometry = "";
	bounds;
	resize;
	labelResize;
	loaded;
	key = "";
	fitted = 0;
	fitting = !1;
	detailLevel = 0;
	zooming = !1;
	markerGesture = { moved: !1 };
	get t() {
		return this.input.t;
	}
	docked;
	dockFocus;
	returning;
	markers = /* @__PURE__ */ new Map();
	layoutZoom;
	clusterBadges = /* @__PURE__ */ new Map();
	selected;
	outlines = /* @__PURE__ */ new Map();
	getCardSize() {
		return 9;
	}
	render() {
		let e = this.input;
		if (!e) return I;
		let { plan: t, path: n, directory: r, settings: i, settingsLabel: a, filterLabels: o, busy: s } = e, { nodes: c } = r, l = this.activeGroup(t), u = this.membersOnPlan(t, e), d = e.readings(l), f = this.map?.getZoom() ?? this.fitted;
		return F`<div class="drawing" ?data-group-members=${u !== void 0}
      ?data-overview=${!!(t.fitLayout || t.aspect)}>
      ${o.length ? F`<div class="row active-filters">
        <span><span class="filter-label">${this.t("filter")}</span> ${o.join(" · ")}</span>
        ${Q(this.t("reset"), e.resetFilters, {
			appearance: "plain",
			disabled: s
		})}
      </div>` : I}
      <div class="map-viewport" ?data-quick-controls=${!!e.quickControl} @keydown=${(e) => {
			e.key === "Escape" && this.selected && (e.stopPropagation(), this.dismissQuick(!0));
		}}>
        <div id="plan" class="map" aria-label=${this.t("plan")}></div>
        <div class="phone-controls"></div>
        <div class="map-overlay">${yi(this.t, {
			path: n,
			nodes: c,
			select: (e) => this.openAndFit(e),
			current: F`<div class="area-dock"></div>`,
			readings: d.map((e) => e.content),
			settings: i,
			settingsLabel: a,
			filterCount: o.length,
			busy: s
		})}</div>
        <div class="map-controls">
          ${u === void 0 && t.levels.length > 1 ? F`<div class="row level-control" role="group" aria-label=${this.t("mapDetail")}>
            ${t.levels.map((e, t) => Q(e, () => this.selectLevel(t), {
			pressed: t === this.detailLevel,
			appearance: "plain"
		}))}
          </div>` : I}
          <div class="zoom" role="group" aria-label=${this.t("mapZoom")}>
            ${Q("+", () => this.changeZoom(1), {
			label: this.t("mapZoomIn"),
			title: this.t("zoomIn"),
			disabled: f >= (this.map?.getMaxZoom() ?? 1e400) - Ni
		})}
            ${Q("−", () => this.changeZoom(-1), {
			label: this.t("mapZoomOut"),
			title: this.t("zoomOut"),
			disabled: f <= (this.map?.getMinZoom() ?? -1e400) + Ni
		})}
          </div>
        </div>
        ${u && !u.length && !e.matchingPlans?.size ? F`<p class="map-empty" role="status">${this.t("noGroupDevicesOnPlan")}</p>` : u === void 0 && !e.matchingPlans?.size && Li(e) ? F`<p class="map-empty" role="status">${this.t("noMapDevices")}</p>` : this.failedBackgrounds.size ? F`<p class="map-empty" role="status">${this.t("planUnavailable")}</p>` : I}
      </div>
    </div>`;
	}
	focusSettings() {
		this.renderRoot.querySelector(".settings")?.focus();
	}
	disconnectedCallback() {
		this.removeMap(), super.disconnectedCallback();
	}
	clearScene() {
		this.dismissQuick(), this.clearReturning(), this.renderRoot.querySelector(".area-dock")?.replaceChildren(), this.docked = void 0, this.dockFocus = void 0;
		for (let { element: e } of this.markers.values()) {
			let t = e.querySelector(".thing-label");
			t && this.labelResize?.unobserve(t);
		}
		this.layer?.clearLayers(), this.markers.clear(), this.clusterBadges.clear(), this.layoutZoom = void 0, this.outlines.clear();
	}
	removeMap() {
		this.clearScene(), this.resize?.disconnect(), this.labelResize?.disconnect(), this.map?.remove(), this.map = void 0, this.layer = void 0, this.backgrounds.clear(), this.failedBackgrounds.clear(), this.loaded = void 0, this.zooming = !1;
	}
	updated(e) {
		let { plan: t, directory: n } = this.input, r = this.renderRoot.querySelector(".map"), i = t.fitLayout && this.input.visible && r.clientWidth && r.clientHeight ? t.fitLayout(this.input.camera?.read(t.plan_id)?.aspect ?? r.clientWidth / r.clientHeight) : t, a = e.get("input"), o = a && (n.revision[0] !== a.directory.revision[0] || n.revision[2] !== a.directory.revision[2] || n.nodes !== a.directory.nodes && Object.keys(a.directory.nodes).some((e) => n.nodes[e]?.readable !== a.directory.nodes[e].readable) || !i.metric && i.plan_id === a.plan.plan_id && JSON.stringify(i.placements) !== JSON.stringify(a.plan.placements)), s = i.metric?.geometry ?? "", c = i.metric ? i.plan_id : JSON.stringify([
			i.plan_id,
			i.image,
			i.coordinates
		]), l = this.key !== c || this.geometry !== s;
		this.loaded && l && !this.input.visible && this.removeMap(), o && this.clearScene(), (!this.input.visible || a && (a.path.join("/") !== this.input.path.join("/") || a.filterLabels.join("/") !== this.input.filterLabels.join("/"))) && this.dismissQuick(), this.input.visible && ((!this.map || l) && this.mountMap(r, i, c, s), this.loaded = i, this.detailLevel = Math.min(this.detailLevel, i.levels.length - 1), this.drawBackgrounds(i), (!this.zooming || o) && Number.isFinite(this.map?.getZoom()) && this.drawMarkers(i, this.input));
	}
	point(e, [t, n]) {
		return [e.coordinates.height - n, t];
	}
	rememberCamera() {
		let { loaded: e, map: t } = this, n = t?.getZoom();
		if (this.fitting || !e?.metric || !t || this.input.plan.plan_id !== e.plan_id || n === void 0 || !Number.isFinite(n)) return;
		let { lat: r, lng: i } = t.getCenter();
		this.input.camera?.save(e.plan_id, {
			geometry: this.geometry,
			center: [i, e.coordinates.height - r],
			relativeZoom: n - this.fitted,
			detail: this.detailLevel,
			...e.aspect && { aspect: e.aspect }
		});
	}
	mountMap(e, t, n, r) {
		let i = this.dockFocus;
		this.removeMap(), this.dockFocus = i, this.loaded = t, this.key = n, this.geometry = r;
		let a = this.input.camera?.read(t.plan_id), o = t.metric && a?.geometry === r ? a : void 0;
		this.detailLevel = o?.detail ?? 0;
		let { height: s, width: c } = t.coordinates, l = this.bounds = $.default.latLngBounds([0, 0], [s, c]), u = this.map = $.default.map(e, {
			crs: $.default.CRS.Simple,
			minZoom: -20,
			maxZoom: 16,
			trackResize: !1,
			zoomSnap: 0,
			zoomDelta: Mi,
			zoomControl: !1,
			attributionControl: !1,
			maxBounds: l,
			maxBoundsViscosity: 1,
			bounceAtZoomLimits: !1,
			wheelPxPerZoomLevel: 120
		});
		this.layer = $.default.layerGroup().addTo(u), u.on("dragstart zoomstart", () => {
			this.markerGesture.moved = !0;
		}), u.on("click zoomstart", () => this.dismissQuick()), this.labelResize = new ResizeObserver(() => {
			this.zooming || this.positionThingLabels();
		}), this.renderRoot.querySelectorAll(".map-controls > *").forEach((e) => this.labelResize?.observe(e)), u.on("zoomanim", (e) => {
			this.zooming = !0;
			let n = u.getSize(), r = u.project(e.center, e.zoom).subtract(n.divideBy(2)).round();
			this.updateAreaPositions((n) => u.project(this.point(t, n), e.zoom).subtract(r));
		}), u.on("zoom", (e) => {
			e.pinch && (this.zooming = !0, this.updateAreaPositions((e) => u.latLngToContainerPoint(this.point(t, e))));
		}), u.on("zoomend", () => {
			this.zooming = !1, this.layoutZoom = void 0, this.updateDragging(u);
		}), u.on("moveend", () => {
			this.rememberCamera(), t.metric && this.layoutZoom === u.getZoom() || this.requestUpdate();
		}), this.fit(!1, o), this.resize = new ResizeObserver(() => {
			if (this.layoutZoom = void 0, this.selected) {
				let e = this.markers.get(this.selected.id);
				e && (e.placement = void 0);
			}
			this.fit(!0), this.refreshQuick();
		}), this.resize.observe(e), this.requestUpdate();
	}
	drawBackgrounds(e) {
		let { map: t } = this;
		if (!t) return;
		let n = e.metric?.backgrounds[this.detailLevel] ?? e.image, { width: r, height: i } = e.coordinates, a = this.input.matchingPlans, o = n ? [{
			owner: e.plan_id,
			image: n,
			bounds: [
				0,
				0,
				r,
				i
			]
		}] : (e.metric?.previews ?? []).filter(({ owner: e }) => !a || a.has(e)), s = new Set(o.map((e) => JSON.stringify(e)));
		for (let [e, t] of this.backgrounds) s.has(e) || (t.remove(), this.backgrounds.delete(e), this.failedBackgrounds.delete(e) && this.requestUpdate());
		for (let n of o) {
			let r = JSON.stringify(n);
			if (this.backgrounds.has(r)) continue;
			let { owner: i, image: a, bounds: [o, s, c, l] } = n, u = $.default.latLngBounds(this.point(e, [o, l]), this.point(e, [c, s])), d = $.default.imageOverlay(a, u, {
				alt: "",
				pane: "tilePane"
			});
			this.backgrounds.set(r, d), d.on("error", () => {
				this.backgrounds.get(r) === d && (this.failedBackgrounds.add(r), this.requestUpdate());
			}), d.on("load", () => {
				this.backgrounds.get(r) === d && this.failedBackgrounds.delete(r) && this.requestUpdate();
			}), d.addTo(t), i !== e.plan_id && d.getElement()?.setAttribute("data-preview-owner", i);
		}
	}
	fit(e = !1, t) {
		let { map: n, bounds: r, loaded: i } = this;
		if (!n || !r || !i) return;
		let { clientWidth: a, clientHeight: o } = n.getContainer();
		if (!a || !o) return;
		let { width: s, height: c } = i.coordinates, l = n.getZoom(), u = t ?? (e ? this.input.camera?.read(i.plan_id) : void 0), d = u?.geometry === this.geometry ? u : void 0, f = d?.relativeZoom ?? (e && Number.isFinite(l) ? l - this.fitted : 0), p = d ? this.point(i, d.center) : f > Ni ? n.getCenter() : r.getCenter();
		this.fitting = !0;
		try {
			n.invalidateSize({ pan: !1 });
			let e = Math.min(a / s, o / c);
			this.fitted = Math.min(n.getMaxZoom(), Math.log2(e)), n.setMinZoom(this.fitted + ji);
			let t = {
				animate: !1,
				reset: !!i.metric
			};
			n.setView(p, this.fitted + f, t);
		} finally {
			this.fitting = !1;
		}
		this.rememberCamera(), this.updateDragging(n), this.requestUpdate();
	}
	updateDragging(e) {
		e.getZoom() > this.fitted + Ni ? e.dragging.enable() : e.dragging.disable();
	}
	changeZoom(e) {
		let { map: t, fitted: n } = this;
		if (!t) return;
		let r = t.getZoom(), i = r + e * Mi, a = e * (r - n) < -1e-4 && e * (i - n) >= 0;
		t.setZoom(a ? n : i);
	}
	path(e, t) {
		let n = [t];
		if (e.metric) {
			for (; n[0] !== e.plan_id;) {
				let e = this.input.directory.nodes[n[0]]?.parents[0];
				if (!e) break;
				n.unshift(e);
			}
			return n;
		}
		for (; e.placements[n[0]]?.parent;) n.unshift(e.placements[n[0]].parent);
		return n;
	}
	activeGroup(e) {
		return this.input.path.at(-1) ?? e.plan_id;
	}
	membersOnPlan(e, { activeThings: t }) {
		if (t) return [...t].filter((t) => e.placements[t]);
	}
	async openAndFit(e) {
		let t = this.loaded, { path: n, planPath: r, directory: i, busy: a, selectGroup: o } = this.input;
		if (!t || a || !i.nodes[e]) return;
		if (this.activeGroup(t) !== e) {
			this.dockFocus = e;
			let i = n.indexOf(e);
			await o(i >= 0 ? n.slice(0, i + 1) : [...r.slice(0, -1), ...this.path(t, e)]), await this.updateComplete;
		}
		let s = this.loaded;
		s && this.input.visible && this.activeGroup(s) === e && (s.plan_id === e ? (t.plan_id === e && this.selectLevel(this.groupLevel(s, e)), this.fit()) : s.placements[e] && (this.selectLevel(this.groupLevel(s, e)), this.frameGroup(s, e)));
	}
	selectLevel(e) {
		this.detailLevel = e, this.rememberCamera(), this.requestUpdate();
	}
	groupLevel(e, t) {
		let n = (e.placements[t]?.depth ?? -1) + 1;
		return Math.min(n, e.levels.length - 1);
	}
	frameGroup(e, t) {
		let n = this.map;
		if (!n || this.loaded?.plan_id !== e.plan_id) return;
		let r = e.placements[t], i = r?.polygon ? $.default.latLngBounds(r.polygon.map((t) => this.point(e, t))) : void 0, a = n.getZoom();
		if (i) {
			let e = n.getBoundsZoom(i, !1, $.default.point(24, 24));
			n.setView(i.getCenter(), e, { animate: !matchMedia("(prefers-reduced-motion: reduce)").matches });
		} else r && n.setView(this.point(e, r.point), a, { animate: !1 });
	}
	updateDock(e, t, n, r) {
		let i = this.renderRoot.querySelector(".area-dock");
		if (!i) return;
		let a = this.activeGroup(e);
		if (!t.directory.nodes[a]) return;
		if (this.docked && this.docked.id === a) {
			this.renderAreaPanel(this.docked.panel, e, t, a, !0);
			return;
		}
		let o = !matchMedia("(prefers-reduced-motion: reduce)").matches;
		this.clearReturning(), i.querySelector(".leaving")?.remove();
		let s = this.docked;
		this.docked = void 0;
		let c = s?.panel.getBoundingClientRect();
		if (s) {
			let { panel: e } = s;
			e.getAnimations().forEach((e) => e.cancel()), e.classList.add("leaving"), e.inert = !0, e.setAttribute("aria-hidden", "true");
		}
		let l = this.markers.get(a)?.element.querySelector(".area-panel"), u = l?.getBoundingClientRect(), d = l ?? document.createElement("div");
		d.className = "area-panel", d.dataset.currentNode = a, i.append(d), this.docked = {
			id: a,
			panel: d
		}, this.renderAreaPanel(d, e, t, a, !0);
		let f = () => {
			this.docked?.panel === d && this.dockFocus === a && (d.querySelector(".area-name")?.focus({ preventScroll: !0 }), this.dockFocus = void 0);
		};
		if (o && u?.width && u.height) {
			let e = d.getBoundingClientRect();
			this.movePanel(d, u, e, e), f();
		} else o && s ? this.revealPanel(d, Fi, f) : f();
		if (s && c) {
			if (o && r.has(s.id) && this.returnPanel(s.id, s.panel, c, e, n)) return;
			o ? this.fadePanel(s.panel).onfinish = () => s.panel.remove() : s.panel.remove();
		}
	}
	fadePanel(e) {
		return e.inert = !0, e.animate([{ opacity: 1 }, { opacity: 0 }], {
			duration: Ii,
			fill: "forwards"
		});
	}
	revealPanel(e, t = 0, n) {
		e.inert = !0;
		let r = e.animate([{ opacity: 0 }, { opacity: 1 }], {
			delay: t,
			duration: Ii,
			fill: "backwards"
		});
		r.onfinish = () => {
			e.inert = !1, n?.();
		};
	}
	movePanel(e, t, n, r, i) {
		let a = (e) => ({ transform: `translate(${e.right - r.right}px, ${e.top - r.top}px)` });
		return e.animate([a(t), a(n)], {
			duration: Pi,
			easing: "cubic-bezier(0, 0, .25, 1)",
			fill: i
		});
	}
	returnPanel(e, t, n, r, i) {
		let a = this.map, o = r.placements[e]?.polygon;
		if (!o) return !1;
		let { heading: s } = this.areaHeading(o.map(i), this.areaSpace(r, i));
		if (!s) return !1;
		t.classList.add("returning");
		let c = t.getBoundingClientRect(), l = a.getContainer().getBoundingClientRect(), u = new DOMRect(l.left + s.left + s.width - c.width, l.top + s.top, c.width), d = this.movePanel(t, n, u, c, "both");
		return this.returning = {
			id: e,
			panel: t,
			motion: d
		}, d.onfinish = () => this.requestUpdate(), !0;
	}
	clearReturning() {
		this.returning &&= (this.returning.motion.cancel(), this.returning.panel.remove(), void 0);
	}
	visiblePlacements(e, t) {
		let n = this.membersOnPlan(e, t);
		if (n) return [.../* @__PURE__ */ new Set([...n, ...t.matchingPlans ?? []])].map((t) => [t, e.placements[t]]);
		let r = this.detailLevel, i = new Set(Object.values(e.placements).map((e) => e.parent)), a = /* @__PURE__ */ new Set();
		for (let n of t.filteredThings ?? []) {
			let t = n;
			for (; e.placements[t];) a.add(t), t = e.placements[t].parent;
		}
		return Object.entries(e.placements).filter(([e, n]) => t.directory.nodes[e] && (n.depth === r || n.depth < r && !i.has(e)) && (!t.filteredThings || a.has(e) || t.matchingPlans?.has(e)));
	}
	drawMarkers(e, t) {
		if (!this.layer) return;
		let n = (t) => this.map.latLngToContainerPoint(this.point(e, t)), r = this.visiblePlacements(e, t), i = new Set(r.map(([e]) => e));
		this.updateDock(e, t, n, i), this.drawOutlines(e, t, r);
		for (let [e, t] of this.markers) if (!i.has(e)) {
			let n = t.element.querySelector(".thing-label");
			n && this.labelResize?.unobserve(n), this.layer.removeLayer(t.layers), this.markers.delete(e), this.layoutZoom = void 0;
		}
		for (let [n, i] of r) {
			let r = t.directory.nodes[n], a = r.kind === "group", o = this.markers.get(n)?.element;
			if (!o) {
				this.layoutZoom = void 0;
				let t = $.default.layerGroup().addTo(this.layer);
				o = document.createElement("div"), o.className = `marker-inner${a && i.polygon ? " area-marker" : ""}`, o.dataset.node = n, o.dataset.kind = r.kind, a ? $.default.DomEvent.disableClickPropagation(o) : Ai(o, this.markerGesture), $.default.marker(this.point(e, i.point), {
					keyboard: !1,
					icon: $.default.divIcon({
						html: o,
						className: "things-marker",
						iconSize: void 0,
						iconAnchor: [0, 0]
					})
				}).addTo(t), this.markers.set(n, {
					element: o,
					layers: t
				});
			}
			if (a && i.polygon) continue;
			let s = t.readings(n);
			if (r.kind === "thing") {
				this.selected?.id !== n && Be(this.thingMarker(t, n, s), o, { host: this });
				let e = o.querySelector(".thing-label");
				e && this.labelResize?.observe(e);
				continue;
			}
			if (i.opensPlan) {
				Be(F`<div class="point-plan-panel"><div class="area-panel"></div></div>`, o, { host: this }), this.renderAreaPanel(o.querySelector(".area-panel"), e, t, n, !0);
				continue;
			}
			let c = n !== this.activeGroup(e), l = c ? Q(r.name, () => this.openAndFit(n), {
				className: "label",
				title: this.t("frameGroup", { name: r.name }),
				appearance: "plain",
				disabled: t.busy
			}) : F`<span class="area-name">${r.name}</span>`, u = c ? F`<div class="entries">${t.groupActions(n)}</div>` : I, d = s.map(({ content: e }) => e);
			Be(F`${l}${u}
        <div class="measurements">${d}</div>`, o, { host: this });
		}
		this.updateAreaPositions(n), !e.metric || this.layoutZoom !== this.map.getZoom() ? this.positionThingLabels() : this.refreshClusterBadges(e, t), this.refreshQuick(), this.returning?.motion.playState === "finished" && this.clearReturning();
	}
	positionThingLabels() {
		let { map: e, loaded: t, input: n } = this;
		if (!e || !t || !n) return;
		let r = !!t.metric;
		this.layoutZoom = e.getZoom(), this.clusterBadges.clear();
		let i = (n) => r ? e.project(this.point(t, n)).round() : e.latLngToContainerPoint(this.point(t, n)), { width: a, height: o } = t.coordinates, s = $.default.bounds(i([0, 0]), i([a, o])), c = e.getSize().subtract(s.getSize()).divideBy(2), l = $.default.point(Math.max(0, c.x - 5), Math.max(0, c.y - 5)), u = r ? {
			view: $.default.bounds(s.min.subtract(l), s.max.add(l)),
			occupied: []
		} : this.labelSpace(e, ", .area-heading > .area-panel, .reading-mark"), d = [...this.markers].flatMap(([e, { element: n }]) => {
			let r = n.querySelector(".thing-label");
			return r ? [{
				id: e,
				element: n,
				label: r,
				point: i(t.placements[e].point)
			}] : [];
		}).sort((e, t) => e.id.localeCompare(t.id)), f = new Set(d.filter(({ point: e }) => u.view.contains(e))), p = li([...f]), m = /* @__PURE__ */ new Map(), h = (e, t) => $.default.bounds(e.subtract([t, t]), e.add([t, t]));
		for (let e of p) e.length === 1 && u.occupied.push(h(e[0].point, 6));
		for (let e of p) {
			if (e.length === 1) continue;
			let t = $.default.bounds(e.map((e) => e.point)).getCenter(), n = u.view.min, r = u.view.max, i = $.default.point(Math.max(n.x + 16, Math.min(t.x, r.x - 16)), Math.max(n.y + 16, Math.min(t.y, r.y - 16))), a = {
				members: e,
				center: mi.map((e) => i.add(e)).find((e) => {
					let t = h(e, 16);
					return u.view.contains(t) && u.occupied.every((e) => !e.overlaps(t));
				}) ?? i
			};
			for (let t of e) m.set(t, a);
			u.occupied.push(h(a.center, 16));
		}
		let g = /* @__PURE__ */ new Map();
		d.some((e) => n.directory.nodes[e.id].marker) && d.sort((e, t) => e.point.y - t.point.y || e.point.x - t.point.x);
		for (let e of d) {
			let { element: r, label: a, point: o } = e, s = m.get(e), c = f.has(e) && !s, l = t.placements[e.id].parent, d = t.placements[l]?.polygon, p = n.directory.nodes[e.id].marker;
			c && p && d && !g.has(l) && g.set(l, $.default.bounds(d.map(i)));
			let h = this.markers.get(e.id), _ = this.selected?.id === e.id ? h.placement : void 0, v = c ? _ ?? hi(e, u, p && g.get(l)) : void 0;
			h.placement = v, r.toggleAttribute("data-on-map", f.has(e)), r.toggleAttribute("data-clustered", !!s), r.toggleAttribute("data-labeled", !!v), v?.side ? a.dataset.column = v.side : a.removeAttribute("data-column"), a.inert = !v && this.selected?.id !== e.id;
			let y = r.querySelector(".thing-point");
			if (y.tabIndex = v ? -1 : 0, v) {
				u.occupied.push(v.bounds, ...v.guides), a.style.transform = `translate(${v.x}px, ${v.y}px)`;
				for (let e of r.querySelectorAll(".thing-leader path")) e.setAttribute("d", v.line);
			} else a.style.removeProperty("transform");
			let b = r.querySelector(".thing-cluster");
			if (s?.members[0] !== e) {
				Be(I, b, { host: this });
				continue;
			}
			let x = s.members.map((e) => e.id), S = s.center.subtract(o);
			b.style.transform = `translate(${S.x}px, ${S.y}px)`, this.clusterBadges.set(b, x);
		}
		this.refreshClusterBadges(t, n);
	}
	refreshClusterBadges(e, t) {
		for (let [n, r] of this.clusterBadges) {
			let i = r.some((e) => t.readings(e).some((e) => e.alert) || t.markerRows(e).some((e) => e.error)), a = `${this.t("nearbyCount", { count: r.length })}${i ? ` · ${this.t("problemPresent")}` : ""}`;
			Be(F`<button type="button" class="thing-count" title=${a} aria-label=${a}
        ?data-problem=${i} @click=${() => this.zoomToThings(e, r)}>${r.length}</button>`, n, { host: this });
		}
	}
	zoomToThings(e, t) {
		let n = this.map;
		if (!n || this.input.busy) return;
		let r = t.map((t) => e.placements[t].point), i = 1e400;
		for (let [t, n] of r.entries()) for (let a of r.slice(t + 1)) {
			let t = Math.hypot(n[0] - a[0], n[1] - a[1]);
			(e.metric ? !si(n, a) : t > 0) && (i = Math.min(i, t));
		}
		let a = n.getZoom();
		if (!Number.isFinite(i) || a >= n.getMaxZoom() - Ni) {
			this.input.openCluster(t);
			return;
		}
		let o = Math.min(n.getMaxZoom(), Math.max(a + Mi, Math.min(a + 2, n.getScaleZoom(32 / i, 0)))), s = $.default.latLngBounds(t.map((t) => this.point(e, e.placements[t].point)));
		n.setView(s.getCenter(), o, { animate: !1 });
	}
	drawOutlines(e, t, n) {
		let r = this.activeGroup(e), i = new Set(n.filter(([e]) => t.directory.nodes[e].kind === "group").map(([e]) => e));
		r !== e.plan_id && i.add(r);
		for (let [e, t] of this.outlines) i.has(e) || (this.layer.removeLayer(t), this.outlines.delete(e));
		for (let t of i) {
			let n = e.placements[t]?.polygon;
			if (!n) continue;
			let i = this.outlines.get(t);
			i || (i = $.default.polygon(n.map((t) => this.point(e, t)), { className: "floor-area" }).on("click", () => this.openAndFit(t)).addTo(this.layer), this.outlines.set(t, i));
			let a = i.getElement();
			a?.setAttribute("data-area", t), e.placements[t].opensPlan && a?.setAttribute("data-opens-plan", ""), a?.classList.toggle("floor-area-active", t === r), a?.classList.toggle("selected-group", t === r), t === r && i.bringToBack();
		}
	}
	labelSpace(e, t = "") {
		let n = e.getContainer().getBoundingClientRect(), r = [...this.renderRoot.querySelectorAll(".current-readings, .breadcrumbs, .area-dock, .map-filter, .map-controls > *" + t)].flatMap((e) => {
			let t = e.getBoundingClientRect();
			return !t.width || !t.height ? [] : [$.default.bounds([t.left - n.left - 4, t.top - n.top - 4], [t.right - n.left + 4, t.bottom - n.top + 4])];
		});
		return {
			view: $.default.bounds($.default.point(0, 0), e.getSize()),
			occupied: r
		};
	}
	areaSpace(e, t) {
		if (!e.metric) return this.labelSpace(this.map);
		let { width: n, height: r } = e.coordinates;
		return {
			view: $.default.bounds(t([0, 0]), t([n, r])),
			occupied: []
		};
	}
	areaHeading(e, t) {
		let n = gi(e, t, 44, 72), r = n && n.width < 216 ? gi(e, t, 88, 132) : void 0;
		return {
			heading: r ?? n,
			stacked: r
		};
	}
	updateAreaPositions(e) {
		let { map: t, input: n, loaded: r } = this;
		if (!t || !n || !r) return;
		let i = this.areaSpace(r, e);
		for (let [t, { element: a }] of this.markers) {
			let { point: o, polygon: s } = r.placements[t], c = n.directory.nodes[t];
			if (!s || c?.kind !== "group") continue;
			let l = e(o), u = s.map(e), { heading: d, stacked: f } = this.docked?.id === t ? {} : this.areaHeading(u, i), p = n.readings(t), m = (e) => ({
				left: `${e.left - l.x}px`,
				top: `${e.top - l.y}px`,
				width: `${e.width}px`
			});
			if (Be(F`${d ? F`<div class="area-heading" style=${ti(m(d))}></div>` : I}
      ${this.areaReadings(u, i, p, d ? d.top + (f ? 88 : 44) : i.view.min.y, m)}`, a, { host: this }), !d) continue;
			let h = a.querySelector(".area-heading"), g = this.returning?.id === t ? this.returning : void 0;
			if (g && (this.zooming || g.motion.playState !== "finished")) continue;
			let _ = g?.panel ?? h.querySelector(".area-panel") ?? document.createElement("div");
			g && (g.motion.cancel(), this.returning = void 0, _.style.width = "", delete _.dataset.currentNode, _.inert = !1, _.removeAttribute("aria-hidden")), _.parentElement !== h && h.append(_), _.className = f ? "area-panel stacked" : "area-panel", this.renderAreaPanel(_, r, n, t, !!f || d.width >= 216);
		}
	}
	renderAreaPanel(e, t, n, r, i) {
		let a = n.directory.nodes[r], o = this.docked?.id === r, s = r === t.plan_id || !!t.placements[r], c = Q(a.name, () => this.openAndFit(r), {
			className: "area-name-button",
			title: this.t("frameGroup", { name: a.name }),
			appearance: "plain",
			disabled: n.busy
		});
		Be(F`<div class="area-title">
      ${o ? F`<h2 class="area-name" aria-current="location" tabindex="-1">${s ? c : a.name}</h2>` : F`<span class="area-name">${c}</span>`}
      </div>
      ${i ? F`<div class="entries">${n.groupActions(r)}</div>` : I}`, e, { host: this });
	}
	areaReadings(e, { view: t, occupied: n }, r, i, a) {
		if (!r.length) return I;
		let o = $.default.bounds(e), s = (Math.max(o.min.y, t.min.y) + Math.min(o.max.y, t.max.y)) / 2, c = (e, r = t.max.y) => ({
			view: $.default.bounds([t.min.x, e], [t.max.x, r]),
			occupied: n
		}), l = Math.max(t.min.y, i);
		if (l >= t.max.y) return I;
		let u = Ri(e, c(l), r, "top", s), d = u ? u.band.top + u.height : l, f = Ri(e, c(d), r, "bottom", s), p = Ri(e, c(d, f?.band.top), r, "center", s);
		return [
			"top",
			"center",
			"bottom"
		].map((e, t) => {
			let n = [
				u,
				p,
				f
			][t];
			if (!n) return I;
			let { band: r, slots: i, columns: o } = n;
			return F`<div class="measurements map-readings" data-y=${e}
        style=${ti({
				...a(r),
				gridTemplateColumns: `repeat(${o}, minmax(0, 1fr))`
			})}>
        ${i.map(({ x: t, readings: n }) => F`<div class="reading-slot" data-x=${t} data-y=${e} style=${ti({ gridColumn: String(o === 1 || t === "left" ? 1 : t === "right" ? o : 2) })}>${n.map((e) => F`<div class=${e.placement.display === "value" ? "reading-mark" : "reading-mark badge"}>
          ${e.content}</div>`)}</div>`)}
      </div>`;
		});
	}
	dismissQuick(e = !1) {
		if (!this.selected) return;
		let { id: t, opener: n } = this.selected;
		this.selected = void 0;
		let r = this.markers.get(t)?.element;
		r && (r.removeAttribute("data-selected"), r.querySelector(".thing-label").inert = !r.hasAttribute("data-labeled"), this.input.directory.nodes[t]?.readable && Be(this.thingMarker(this.input, t, this.input.readings(t)), r, { host: this }));
		let i = this.renderRoot.querySelector(".phone-controls");
		i && Be(I, i), e && n.isConnected && n.focus({ preventScroll: !0 });
	}
	selectDevice(e, t, n = !1) {
		let r = this.selected?.id === e;
		if (this.dismissQuick(), r || this.input.busy) return;
		if (!this.input.quickControl) return (n ? this.input.openThing : this.input.openThingDetails)(e, t);
		let i = this.input.quickControl(e), a = this.markers.get(e)?.element;
		if (!i || !a?.hasAttribute("data-on-map") || a.hasAttribute("data-clustered")) return;
		let o = a.querySelector(".thing-label");
		o.inert = !1;
		let { width: s, height: c } = o.getBoundingClientRect();
		a.style.setProperty("--marker-width", s + "px"), a.style.setProperty("--marker-height", c + "px");
		let l = o.querySelector(".device-primary .thing-reading");
		l && a.style.setProperty("--reading-width", l.getBoundingClientRect().width + "px"), this.selected = {
			id: e,
			entity: i.entity,
			opener: t.currentTarget,
			pending: !1,
			failed: !1
		}, this.refreshQuick(), t.detail || this.renderRoot.querySelector(".quick-panel .quick-details:enabled")?.focus({ preventScroll: !0 });
	}
	refreshQuick() {
		let e = this.selected;
		if (!e) return;
		let { id: t, entity: n } = e, r = this.markers.get(t)?.element, i = this.input.quickControl?.(t);
		if (!r?.hasAttribute("data-on-map") || r.hasAttribute("data-clustered") || !i || i.entity !== n) return this.dismissQuick();
		r.setAttribute("data-selected", "");
		let a = this.input.markerRows(t), o = Si(e, i, a, {
			mobile: this.clientWidth <= 600,
			busy: () => this.input.busy,
			current: () => this.selected === e,
			refresh: () => this.refreshQuick(),
			close: () => this.dismissQuick(!0),
			details: (n) => {
				this.dismissQuick(), this.input.openThingDetails(t, n, e.opener);
			}
		});
		Be(this.thingMarker(this.input, t, this.input.readings(t), o, a), r, { host: this });
		let s = this.renderRoot.querySelector(".phone-controls");
		Be(o.mobile ? Ti(o, this.t) : I, s);
	}
	thingMarker(e, t, n, r, i = e.markerRows(t)) {
		let { caption: a, title: o, problem: s, symbol: c } = ki(e.directory.nodes[t], i, n, this.t, {
			disabled: e.busy,
			select: (e) => this.selectDevice(t, e),
			kind: e.quickControl ? "marker" : "legacy",
			open: r
		});
		return F`<button type="button" class="thing-point" title=${o} aria-label=${o} aria-haspopup="dialog"
          ?data-problem=${s} ?disabled=${e.busy} @click=${(e) => this.selectDevice(t, e, !0)}></button>
        <svg class="thing-leader" aria-hidden="true" ?data-readings=${i.length || e.quickControl}>
          ${i.length || e.quickControl ? Ee`<path class="leader-halo"></path>` : I}
          <path class="leader-line"></path>
        </svg>
        <div class="thing-label" ?data-symbol=${c} ?data-problem=${s}>
          ${Ci(a, this.t, r)}
        </div><span class="thing-cluster"></span>`;
	}
};
// src/directory-styles.ts
customElements.get("pentagonhub-plan") || customElements.define("pentagonhub-plan", zi), R();
var Bi = _`
    :host { container: operator-directory / inline-size; }
    .directory { min-width: 0; --group-surface: color-mix(in srgb, var(--primary-color, #228398) 7%, var(--card-background-color, white)); }
    .header { margin: 0; }
    .header h2 { font-size: clamp(1.5rem, 3cqi, 2.1rem); letter-spacing: -.025em; }
    .directory-tools { justify-content: end; }
    .directory-tools > ha-select { width: 200px; flex: none; }
    .view-picker { gap: 2px; padding: 2px; border: 1px solid var(--border); border-radius: var(--ha-border-radius-pill, 20px); }
    .directory-scope { gap: 4px 8px; }
    .directory-scope h3 { margin-inline-end: 4px; }
    .blocks-toolbar { position: relative; z-index: 1; display: grid; gap: 6px; justify-items: start; min-width: 0; }
    .blocks-heading-row { flex-wrap: nowrap; min-width: 0; max-width: 100%; }
    .directory-path { flex: 0 1 auto; display: flex; align-items: center; gap: 4px; min-width: min(64px, 20%);
      overflow-x: auto; scrollbar-width: thin; color: var(--secondary-text-color); }
    .directory-path > * { flex: none; }
    .blocks-heading-row .block-group-heading { min-width: 0; }
    .block-group-heading { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 4px;
      width: fit-content; max-width: 100%; box-sizing: border-box; padding: 2px 6px;
      background: var(--group-surface); border: 1px solid var(--border); border-radius: 12px; }
    .block-group-heading[data-current-node] { z-index: 1; border-color: var(--primary-color); background: var(--card-background-color, white); }
    .block-group-heading h3 { min-width: 0; }
    .block-group-heading[data-current-node] h3 { display: flex; align-items: center; gap: 6px; min-height: 36px; padding-inline: 2px; }
    .block-group-heading .entries { gap: 0; }
    .block-group-heading .entries ha-button { --wa-form-control-padding-inline: 5px; }
    .block-heading-label { display: inline-flex; align-items: center; gap: 6px; white-space: normal; text-align: start; overflow-wrap: anywhere; }
    .block-group-heading .block-heading-label { font-size: .875rem; font-weight: 650; }
    .block-heading-label :is(ha-icon, svg), .block-group-heading .entries :is(ha-icon, svg) {
      display: block; flex: none; width: 18px; height: 18px; --mdc-icon-size: 18px;
    }
    .block-heading-label :is(ha-icon, svg) { color: var(--secondary-text-color); }
    .block-group-heading .block-heading-label :is(ha-icon, svg) { color: var(--primary-color); }
    .group-readings { gap: 4px 10px; }
    .scroll { position: relative; overflow: auto; border: 1px solid var(--border); border-radius: 12px; }
    table { border-collapse: separate; border-spacing: 0; width: 100%; text-align: start; }
    th, td { padding: 8px 10px; border-bottom: 1px solid var(--border); text-align: start; }
    thead th { background: var(--group-surface); font-weight: 600; white-space: nowrap; }
    tbody tr:last-child > * { border-bottom: 0; }
    tbody th { background: var(--card-background-color, white); min-width: 130px; }
    tr[data-kind="group"] > * { background: var(--group-surface); }
    tr[data-kind="group"] .tree-title { font-weight: 650; }
    tr[aria-current="location"] > th { box-shadow: inset 3px 0 var(--primary-color); }
    .tree-label { padding-inline-start: calc(12px * var(--depth)); }
    .tree-title { display: inline-flex; align-items: center; gap: 4px; text-align: start; }
    .tree-title ha-icon { --mdc-icon-size: 18px; }
    .tree-toggle { white-space: normal; }
    .entries { flex-wrap: wrap; gap: 4px; }
    .entries > * { flex: none; }
    .marker-caption, .glyph { display: inline-flex; align-items: center; }
    .marker-caption { gap: 5px; }
    .glyph { justify-content: center; flex: none; width: 22px; height: 22px; color: var(--primary-color); }
    .glyph ha-icon, .glyph svg { --mdc-icon-size: 18px; width: 18px; height: 18px; }
    .on .glyph { background: var(--warning-color, #ffdb60); color: var(--text-primary-color, #111); border-radius: 50%; }
    .directory ha-button { --ha-button-height: 36px; --wa-form-control-padding-inline: 9px; }
    .directory .reading ha-button { --wa-form-control-padding-inline: 4px; font-variant-numeric: tabular-nums; }
    .reading ha-button::part(base) { text-wrap: nowrap; }
    .facts, .switches, .data { display: grid; gap: 4px; justify-items: start; }
    .facts { font-size: .9rem; }
    .reading { flex-wrap: nowrap; align-items: center; }
    .switch-control { display: flex; align-items: center; justify-content: space-between; gap: 6px; width: 100%; }
    .switch-control ha-switch { flex: none; }
    .blocks { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(245px, 100%), 1fr)); gap: 12px; }
    ha-card.directory-block { display: grid; padding: 14px; gap: 8px; align-content: start; min-width: 0;
      border: 1px solid var(--border); border-radius: var(--ha-border-radius-lg, 12px); }
    .directory-block[data-kind="group"] { padding-block-start: 8px; padding-inline: 8px; background: var(--group-surface); }
    .directory-block[data-kind="group"] > .data, .directory-block[data-kind="group"] > .facts { margin-inline: 6px; }
    .blocks .block-title { --wa-form-control-padding-inline: 2px; max-width: 100%; }
    .blocks .block-title::part(base) { font-weight: 650; }
    .directory-block > ha-button { justify-self: start; }
    .directory-block .directory-location { padding-inline-start: 2px; }
    @container operator-directory (max-width: 600px) {
      .directory-tools { width: 100%; justify-content: start; }
      .directory-tools > ha-select { width: 100%; }
      .blocks { grid-template-columns: 1fr; }
      th, td { padding: 6px 8px; }
      th:first-child { position: sticky; inset-inline-start: 0; }
      .tree-label { padding-inline-start: calc(7px * var(--depth)); }
    }
  `, Vi, Hi, Ui = o((() => {
	Ve(), kr(), Br(), Vi = (e, t, n) => {
		let r = /* @__PURE__ */ new Map();
		for (let i = t; i <= n; i++) r.set(e[i], i);
		return r;
	}, Hi = Dr(class extends Or {
		constructor(e) {
			if (super(e), e.type !== Er.CHILD) throw Error("repeat() can only be used in text expressions");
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
			let i = Rr(e), { values: a, keys: o } = this.dt(t, n, r);
			if (!Array.isArray(i)) return this.ut = o, a;
			let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
			for (; d <= f && p <= m;) if (i[d] === null) d++;
			else if (i[f] === null) f--;
			else if (s[d] === o[p]) c[p] = Fr(i[d], a[p]), d++, p++;
			else if (s[f] === o[m]) c[m] = Fr(i[f], a[m]), f--, m--;
			else if (s[d] === o[m]) c[m] = Fr(i[d], a[m]), Pr(e, c[m + 1], i[d]), d++, m--;
			else if (s[f] === o[p]) c[p] = Fr(i[f], a[p]), Pr(e, i[d], i[f]), f--, p++;
			else if (l === void 0 && (l = Vi(o, p, m), u = Vi(s, d, f)), l.has(s[d])) {
				if (l.has(s[f])) {
					let t = u.get(o[p]), n = t === void 0 ? null : i[t];
					if (n === null) {
						let t = Pr(e, i[d]);
						Fr(t, a[p]), c[p] = t;
					} else c[p] = Fr(n, a[p]), Pr(e, i[d], n), i[t] = null;
					p++;
				} else zr(i[f]), f--;
			} else zr(i[d]), d++;
			for (; p <= m;) {
				let t = Pr(e, c[m + 1]);
				Fr(t, a[p]), c[p++] = t;
			}
			for (; d <= f;) {
				let e = i[d++];
				e !== null && zr(e);
			}
			return this.ut = o, Lr(e, c), De;
		}
	});
})), Wi = o((() => {
	Ui();
}));
Wi(), R(), Ur(), qr();
function Gi(e, t, n) {
	let r = "", i, a = !1, o = !1, s = 0, c = {}, l, u, d = /* @__PURE__ */ new Map(), f = async (n, c = {}) => {
		let l = ++s;
		a = !0, o = !1, t();
		let u;
		await e(n, {
			user: r,
			...c
		}, (e) => {
			u = e;
		}), l === s && (u && (i = u), o = !u, a = !1, t());
	}, p = (e) => {
		e !== r && (s++, r = e, i = void 0, a = o = !1, e && !c[e]?.admin && l.access_verified ? f("access_review") : n?.(), t());
	};
	return {
		update: (e, t, n) => {
			let a = c[r]?.admin, o = l?.revision[2] !== t.revision[2] || l?.access_verified !== t.access_verified;
			if (c = e, l = t, u = n, r) {
				if (!c[r] || !t.access_verified) p("");
				else if (a !== c[r].admin) {
					let e = r;
					p(""), p(e);
				} else !o || c[r].admin || Array.isArray(i?.access_version) && i.access_version[1] === t.revision[2] || f("access_review");
			}
		},
		render: (e) => {
			let { readonly: n, access_verified: s } = l, m = u?.nodes ?? l.nodes, h = u?.root ?? null, { roots: g, children: _, groupPath: v } = ai(m), y = (t) => t === null ? e("wholeModel") : m[t]?.name ?? t, b = (e) => e === null ? y(null) : v(e).map(y).join(" › "), x = Object.entries(c).map(([e, t]) => ({
				value: e,
				label: t.name
			})).sort((e, t) => e.label.localeCompare(t.label)), S = /* @__PURE__ */ new Map();
			for (let { label: e } of x) S.set(e, (S.get(e) ?? 0) + 1);
			for (let e of x) (S.get(e.label) ?? 0) > 1 && (e.label += ` · ${e.value.slice(-6)}`);
			let ee = (e) => e === null || e === h ? i?.grant.model : i?.grant.groups?.[e], te = (e, t, r) => {
				!i || a || o || n || !s || f("grant", {
					assignment: {
						group: e,
						level: t === "control" ? r ? "control" : "read" : r ? "read" : null
					},
					access_version: i.access_version
				});
			}, C = (t, r, c) => {
				let l = ee(t), u = c && (l === "control" || l === "read" && r === "read"), d = t === null ? [] : (i?.sources[t]?.[r] ?? []).filter((e) => e !== t), f = e(r === "read" ? "readAccess" : "manage");
				return F`<div class="access-permission" data-permission=${r}>
        <span class="access-mobile-label">${f}</span>
        ${c ? F`<input type="checkbox" aria-label=${e("directGrant", {
					permission: f,
					scope: y(t)
				})}
          .checked=${Vr(u)} ?disabled=${a || o || n || !s}
          @change=${(e) => te(t, r, e.currentTarget.checked)}>` : I}
        ${d.length ? F`<span class="access-inherited">
          <ha-icon icon="mdi:source-branch" aria-hidden="true"></ha-icon>
          <span>${e("inheritedFrom", { sources: d.map(b).join(" · ") })}</span>
        </span>` : c ? I : F`<span>${e("unassigned")}</span>`}
      </div>`;
			}, w = (n, r, i = !1, a = !1) => {
				let o = n === null || m[n].kind === "group", s = y(n);
				return F`<div class="access-row" data-access-node=${n ?? ""} style=${`--depth: ${r}`}>
        <div class="access-node">
          ${i ? Q(F`<ha-icon icon=${a ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon>`, () => {
					d.set(n, !a), t();
				}, {
					label: e(a ? "collapseGroup" : "expandGroup", { name: s }),
					expanded: a,
					appearance: "plain",
					className: "access-expand"
				}) : F`<ha-icon icon=${o ? "mdi:folder-outline" : "mdi:devices"} aria-hidden="true"></ha-icon>`}
          <span>${s}</span>
        </div>
        ${C(n, "read", o)}
        ${C(n, "control", o)}
      </div>`;
			}, ne = (e, t) => {
				let n = _.get(e) ?? [], r = d.get(e) ?? t === 0;
				return F`<li>${w(e, t, !!n.length, r)}
        ${n.length && r ? F`<ul>${n.map((e) => ne(e, t + 1))}</ul>` : I}
      </li>`;
			};
			return F`<section class="access-editor" aria-label=${e("accessRights")}>
      <h3>${e("accessRights")}</h3>
      ${Wr(e("accessAccount"), x, r, p, !1, e("choose"))}
      <small>${e("accessScopeHint")}</small>
      ${r && c[r]?.admin ? F`<p role="status">${e("adminFullAccess")}</p>` : s ? a && !i ? F`<p role="status">${e("loading")}</p>` : I : F`<p role="alert">${e("storageReview")}</p>`}
      ${o ? Q(e("refreshAccess"), () => void f("access_review", u ? { refresh: !0 } : {})) : I}
      ${i ? F`<div class="access-tree" aria-busy=${a}>
        <div class="access-columns"><strong>${e("groups")}</strong><strong>${e("readAccess")}</strong><strong>${e("manage")}</strong></div>
        ${u ? I : w(null, 0)}
        <ul>${g.map((e) => ne(e, 0))}</ul>
      </div>` : I}
    </section>`;
		}
	};
}
var Ki = _`
  .access-editor { display: grid; gap: 8px; }
  .access-tree ul { list-style: none; margin: 0; padding: 0; }
  .access-columns, .access-row {
    display: grid; grid-template-columns: minmax(0, 1.25fr) repeat(2, minmax(0, 1fr));
    gap: 8px 12px; padding: 6px; align-items: start;
  }
  .access-row { border-block-start: 1px solid var(--divider-color); }
  .access-node {
    display: flex; gap: 4px; align-items: center; min-height: 36px;
    padding-inline-start: min(48px, calc(var(--depth) * 12px)); overflow-wrap: anywhere;
  }
  .access-node > ha-icon { flex: 0 0 24px; }
  .access-expand { --ha-button-height: 36px; }
  .access-permission { display: grid; justify-items: start; gap: 3px; align-content: center; min-height: 36px; }
  .access-permission input { width: 22px; height: 22px; margin: 0; accent-color: var(--primary-color); cursor: pointer; }
  .access-inherited { display: flex; align-items: start; gap: 4px; color: var(--secondary-text-color); overflow-wrap: anywhere; font-size: .85em; }
  .access-inherited ha-icon { --mdc-icon-size: 16px; flex-shrink: 0; }
  .access-mobile-label { display: none; }
  @media (max-width: 580px) {
    .access-columns { display: none; }
    .access-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .access-node { grid-column: 1 / -1; }
    .access-mobile-label { display: inline; }
  }
`;
// src/v4-maintenance-issues.ts
R();
var qi = {
	wrong_type: "conflictWrongType",
	unknown_option: "conflictUnknownOption",
	out_of_range: "conflictOutOfRange",
	off_step: "conflictOffStep",
	schedule_unavailable: "conflictMissingSchedule",
	invalid_schedule: "conflictInvalidSchedule",
	schedule_type: "conflictScheduleType",
	invalid_schedule_copy: "conflictInvalidScheduleCopy"
}, Ji = {
	boolean: "scheduleBoolean",
	number: "conflictNumber",
	enum: "scheduleEnum"
}, Yi = {
	hvac_mode: "mode",
	target_temperature: "targetTemperature",
	is_on: "savedRequest"
}, Xi = {
	min: "conflictMin",
	max: "conflictMax",
	step: "conflictStep"
}, Zi = Object.keys(Xi);
function Qi(e, t, n, r, i) {
	let a = (t, n) => typeof t == "number" ? [i(t), n].filter(Boolean).join(" ") : typeof t == "boolean" ? e(t ? "yes" : "no") : typeof t == "string" ? t : JSON.stringify(t) ?? e("noData");
	return F`<section class="maintenance-issues" aria-label=${e("savedSettings")}>
    <h3>${e("savedSettings")}</h3>
    ${t && n ? F`<p>${e("modelIssues", {
		conflicts: t.length,
		unused: n.length
	})}</p>` : I}
    ${t?.length ? F`<details open>
      <summary>${e("conflictDetails")}</summary>
      <ul class="settings-conflicts">${t.map((t) => {
		let { field: n, expected: i } = t, o = e(Ji[i.type]), s = t.source_name || (t.source === "$local" ? e("individualSchedule") : t.source), c = n ? Object.hasOwn(Yi, n) ? e(Yi[n]) : n : "";
		return F`<li data-conflict-path=${t.path} data-conflict-kind=${t.kind}>
          <strong>${[
			r[t.node]?.name ?? t.node,
			t.control,
			c
		].filter(Boolean).join(" · ")}</strong>
          <code>${t.path}</code>
          <p>${e(Object.hasOwn(qi, t.reason) ? qi[t.reason] : "conflictInvalidValue")}</p>
          <dl>
            <dt>${e("conflictSource")}</dt>
            <dd>${t.kind === "manual" ? e("manual") : e(t.kind === "preset" ? "conflictPresetSource" : "conflictScheduleSource", { name: s ?? e("noData") })}</dd>
            ${Object.hasOwn(t, "saved") ? F`<dt>${e("savedValue")}</dt><dd>${a(t.saved, i.unit)}</dd>` : I}
            <dt>${e("conflictExpected")}</dt>
            <dd>${[
			o,
			...i.options ?? [],
			...Zi.flatMap((t) => i[t] == null ? [] : [e(Xi[t], { value: a(i[t], i.unit) })])
		].join(" · ")}</dd>
            <dt>${e("conflictInitial")}</dt><dd>${a(t.initial, i.unit)}</dd>
          </dl>
          <small>${e(t.active ? "conflictActive" : "conflictInactive")}</small>
        </li>`;
	})}</ul>
    </details>` : I}
    ${n?.length ? F`<details>
      <summary>${e("unusedSettings")}</summary>
      <ul>${n.map((e) => {
		let t = r[e.split(".")[0]];
		return F`<li>${t ? F`<strong>${t.name}</strong> · ` : I}<code>${e}</code></li>`;
	})}</ul>
    </details>` : I}
    <small>${e("resetInIntegration")}</small>
  </section>`;
}
var $i = _`
  .maintenance-issues, .settings-conflicts, .settings-conflicts li { display: grid; gap: 6px; }
  .settings-conflicts { list-style: none; margin: 0; padding: 0; }
  .settings-conflicts li { border-block-start: 1px solid var(--divider-color); padding-block: 8px; }
  .maintenance-issues :is(code, dd) { overflow-wrap: anywhere; }
  .settings-conflicts code, .maintenance-issues small { color: var(--secondary-text-color); }
  .settings-conflicts dl { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); margin: 0; gap: 3px 12px; }
  .settings-conflicts dd { margin: 0; }
`;
R(), qr();
var ea = [
	["mon", "monday"],
	["tue", "tuesday"],
	["wed", "wednesday"],
	["thu", "thursday"],
	["fri", "friday"],
	["sat", "saturday"],
	["sun", "sunday"]
], ta = "$local", na = (e) => e.type === "boolean" ? !0 : e.options?.[0] ?? "", ra = (e) => e.currentTarget.value;
function ia(e, t) {
	let n = 0, r = Object.entries(structuredClone(e)), i = !1;
	return {
		get value() {
			return Object.fromEntries(r);
		},
		get changed() {
			return i;
		},
		render(e, a) {
			let o = (e, n) => {
				Object.assign(e, n), i = !0, t();
			}, s = e.type === "boolean" ? [{
				value: "true",
				label: a("lightOn")
			}, {
				value: "false",
				label: a("lightOff")
			}] : (e.options ?? []).map((e) => ({
				value: e,
				label: e
			}));
			return F`<div class="schedule-rules">
        ${Hi(r, ([e]) => e, ([, n], c) => {
				let l = n.weekdays === "*" || n.weekdays === void 0 ? ea.map(([e]) => e) : n.weekdays, u = (e, t) => o(n, { weekdays: t ? [.../* @__PURE__ */ new Set([...l, e])] : l.filter((t) => t !== e) });
				return F`<fieldset class="schedule-rule">
            <legend>${a("scheduleRule", { number: c + 1 })}</legend>
            <div class="schedule-fields">
              <ha-input type="time" label=${a("ruleTime")} .value=${n.time}
                @input=${(e) => o(n, { time: ra(e) })}></ha-input>
              ${Wr(a("ruleValue"), s, String(n.value), (t) => o(n, { value: e.type === "boolean" ? t === "true" : t }), !1, a("choose"))}
            </div>
            <div class="schedule-days" role="group" aria-label=${a("ruleDays")}>${ea.map(([e, t]) => Q(a(t), () => u(e, !l.includes(e)), {
					pressed: l.includes(e),
					appearance: l.includes(e) ? "accent" : "plain"
				}))}</div>
            <div class="schedule-row">
              <ha-formfield .label=${a("ruleEnabled")}><ha-switch .checked=${n.enabled ?? !0}
                @change=${(e) => o(n, { enabled: e.currentTarget.checked })}
                ></ha-switch></ha-formfield>
              ${Q(a("remove"), () => {
					r.splice(c, 1), i = !0, t();
				}, { appearance: "plain" })}
            </div>
          </fieldset>`;
			})}
        ${Q(a("addRule"), () => {
				let a;
				do
					a = `point_${++n}`;
				while (r.some(([e]) => e === a));
				r.push([a, {
					time: "08:00",
					weekdays: "*",
					value: na(e)
				}]), i = !0, t();
			}, {
				appearance: "plain",
				disabled: !s.length
			})}
      </div>`;
		}
	};
}
function aa(e, t, n, r) {
	let i = e.tables[e.selected ?? ""] ?? (e.editable && e.selectable ? e.type : void 0), a = ia(e.individual ?? i?.rules ?? {}, r);
	return (r) => F`<div class="weekly-editor">
    ${e.warning ? F`<p role="status">${r(e.warning === "schedule_type" ? "conflictScheduleType" : e.warning === "invalid_schedule_copy" ? "conflictInvalidScheduleCopy" : "conflictInvalidSchedule")}</p>` : I}
    ${Wr(r("schedule"), [{
		value: ta,
		label: r("individualSchedule")
	}, ...Object.entries(e.tables).map(([e, t]) => ({
		value: e,
		label: t.name ?? e
	}))], e.selected ?? ta, (e) => void n("schedule", {
		...t,
		selected: e === ta ? null : e
	}), !e.selectable, r("choose"))}
    ${Q(r(e.active ? "returnManual" : "enableSchedule"), () => void n("schedule", {
		...t,
		active: !e.active
	}), { disabled: !e.active && (e.empty || !i || !e.selected && !e.individual) })}
    ${i && (e.rulesEditable ?? e.editable) ? F`${a.render(e.type, r)}
      <div class="schedule-row">${Q(r("saveForField"), () => void n("schedule", {
		...t,
		rules: a.value,
		...e.token && { token: e.token }
	}), {
		appearance: "accent",
		disabled: !a.changed
	})}
      ${e.copy ? Q(r("returnShared"), () => void n("schedule", {
		...t,
		rules: null,
		...e.token && { token: e.token }
	}), { appearance: "plain" }) : I}</div>` : I}
  </div>`;
}
function oa(e, t, n, r, i, a) {
	let o = Gi(n, r, a);
	o.update(e.accounts, t, e.accessTree);
	let s = (e, t) => ({
		id: e,
		week: t,
		rules: ia(t.rules ?? {}, r)
	}), c = Object.entries(e.tables).map(([e, t]) => s(e, t)), l = () => ({
		id: "",
		week: { type: "boolean" },
		rules: ia({}, r)
	}), u = l(), d, f = "", p = !1;
	function m(e, t) {
		let n = c.findIndex((t) => t.id === e), r = t.tables[e];
		n < 0 ? r && c.push(s(e, r)) : r ? c[n] = s(e, r) : c.splice(n, 1), d?.id === e && (d = void 0);
	}
	async function h(e) {
		if (!p) {
			p = !0, r();
			try {
				let t = !1;
				if (await n("id" in e ? "catalog" : "new_preset", e, () => {
					t = !0;
				}), !t) return;
				let r = "id" in e ? e.id : void 0, a = r !== void 0 && !c.some((e) => e.id === r);
				if (!(c.some((e) => e.id !== r && e.rules.changed) || !a && (u.id || u.rules.changed || u.week.type !== "boolean") || r !== void 0 && f.trim())) return i(!0);
				if (r === void 0) return f = "", i(!1);
				await n("maintenance", {}, (e) => {
					m(r, e), a && (u = l()), i(!1);
				});
			} finally {
				p = !1, r();
			}
		}
	}
	return {
		render: (i, a) => F`<div class="weekly-editor" ?inert=${p} aria-busy=${p}>
      ${o.render(i)}
      ${Qi(i, e.conflicts, e.unused, t.nodes, a)}
      <h3>${i("preset")}</h3>
      <div class="schedule-row">
        <ha-input label=${i("presetName")} .value=${f} @input=${(e) => {
			f = ra(e), r();
		}}></ha-input>
        ${Q(i("create"), () => void h({ name: f.trim() }), { disabled: !f.trim() })}
      </div>
      <h3>${i("sharedSchedules")}</h3>
      ${Hi(c, (e) => e.id, ({ id: e, week: { updateToken: t, deleteToken: a, ...o }, rules: s }) => F`<details data-schedule=${e}><summary>${o.name ?? e}</summary>
        ${s.render(o, i)}
        <div class="schedule-row">
          ${Q(i("save"), () => void h({
			id: e,
			definition: {
				...o,
				rules: s.value
			},
			...t && { token: t }
		}), {
			appearance: "accent",
			disabled: !s.changed
		})}
          ${Q(i("deleteSchedule"), () => void n("usage", { id: e }, (t) => {
			d = {
				id: e,
				uses: Object.keys(t)
			}, r();
		}), { appearance: "plain" })}
        </div>
        ${d?.id === e ? F`<div class="schedule-usage" role="status">
          ${d.uses.length ? F`<p>${i("scheduleUsage")}</p><ul>${d.uses.map((e) => F`<li>${e}</li>`)}</ul>` : F`<p>${i("scheduleDeleteQuestion", { name: o.name ?? e })}</p>
              ${Q(i("remove"), () => void h({
			id: e,
			definition: null,
			...a && { token: a }
		}))}`}
        </div>` : I}
      </details>`)}
      <details><summary>${i("addSchedule")}</summary>
        <div class="schedule-fields">
          <ha-input label=${i("scheduleName")} .value=${u.id} @input=${(e) => {
			u.id = ra(e).trim(), r();
		}}></ha-input>
          ${Wr(i("scheduleType"), [{
			value: "boolean",
			label: i("scheduleBoolean")
		}, {
			value: "enum",
			label: i("scheduleEnum")
		}], u.week.type, (e) => {
			u.week = { type: e }, u.rules = ia({}, r), r();
		}, !1, i("choose"))}
          ${u.week.type === "enum" ? F`<ha-input label=${i("scheduleOptions")} @input=${(e) => {
			u.week.options = ra(e).split(",").map((e) => e.trim()).filter(Boolean), r();
		}}></ha-input>` : I}
        </div>
        ${u.rules.render(u.week, i)}
        ${Q(i("addSchedule"), () => void h({
			id: u.id,
			definition: {
				...u.week,
				rules: u.rules.value
			}
		}), {
			appearance: "accent",
			disabled: !/^[a-z][a-z0-9_]*$/.test(u.id) || c.some((e) => e.id === u.id) || u.week.type === "enum" && !u.week.options?.length
		})}
      </details>
    </div>`,
		reloadSchedule: m,
		update(n, r) {
			e = n, t = r, o.update(e.accounts, t, e.accessTree);
		}
	};
}
var sa = [
	Ki,
	$i,
	_`
  .weekly-editor, .schedule-rules { display: grid; gap: 10px; }
  .weekly-editor :is(h3, p) { margin: 0; }
  .weekly-editor details { padding: 8px; border-radius: 8px; border: 1px solid var(--divider-color); }
  .weekly-editor details[open] summary { padding-block-end: 8px; }
  .schedule-rule { min-width: 0; margin: 0; padding: 8px; border: 1px solid var(--divider-color); border-radius: 8px; }
  .schedule-fields { display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr)); }
  .schedule-fields > * { min-width: 0; }
  .schedule-row, .schedule-days { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
  .schedule-days { margin-block: 4px; }
  .schedule-days ha-button { --wa-form-control-padding-inline: 8px; }
  .schedule-usage { padding: 8px; overflow-wrap: anywhere; }
`
];
// node_modules/lit-html/async-directive.js
function ca(e) {
	this._$AN === void 0 ? this._$AM = e : (da(this), this._$AM = e, fa(this));
}
function la(e, t = !1, n = 0) {
	let r = this._$AH, i = this._$AN;
	if (i !== void 0 && i.size !== 0) {
		if (t) {
			if (Array.isArray(r)) for (let e = n; e < r.length; e++) ua(r[e], !1), da(r[e]);
			else r != null && (ua(r, !1), da(r));
		} else ua(this, e);
	}
}
var ua, da, fa, pa, ma, ha = o((() => {
	Br(), kr(), ua = (e, t) => {
		let n = e._$AN;
		if (n === void 0) return !1;
		for (let e of n) e._$AO?.(t, !1), ua(e, t);
		return !0;
	}, da = (e) => {
		let t, n;
		do {
			if ((t = e._$AM) === void 0) break;
			n = t._$AN, n.delete(e), e = t;
		} while (n?.size === 0);
	}, fa = (e) => {
		for (let t; t = e._$AM; e = t) {
			let n = t._$AN;
			if (n === void 0) t._$AN = n = /* @__PURE__ */ new Set();
			else if (n.has(e)) break;
			n.add(e), pa(t);
		}
	}, pa = (e) => {
		e.type == Er.CHILD && (e._$AP ??= la, e._$AQ ??= ca);
	}, ma = class extends Or {
		constructor() {
			super(...arguments), this._$AN = void 0;
		}
		_$AT(e, t, n) {
			super._$AT(e, t, n), fa(this), this.isConnected = e._$AU;
		}
		_$AO(e, t = !0) {
			e !== this.isConnected && (this.isConnected = e, e ? this.reconnected?.() : this.disconnected?.()), t && (ua(this, e), da(this));
		}
		setValue(e) {
			if (Mr(this._$Ct)) this._$Ct._$AI(e, this);
			else {
				let t = [...this._$Ct._$AH];
				t[this._$Ci] = e, this._$Ct._$AI(t, this, 0);
			}
		}
		disconnected() {}
		reconnected() {}
	};
})), ga, _a, va = o((() => {
	Ve(), ha(), kr(), ga = /* @__PURE__ */ new WeakMap(), _a = Dr(class extends ma {
		render(e) {
			return I;
		}
		update(e, [t]) {
			let n = t !== this.G;
			return n && this.rt(void 0), (n || this.lt !== this.ct) && (this.G = t, this.ht = e.options?.host, this.rt(this.ct = e.element)), I;
		}
		rt(e) {
			if (this.G !== void 0) {
				if (this.isConnected || (e = void 0), typeof this.G == "function") {
					let t = this.ht ?? globalThis, n = ga.get(t);
					n === void 0 && (n = /* @__PURE__ */ new WeakMap(), ga.set(t, n)), n.get(this.G) !== void 0 && this.G.call(this.ht, void 0), n.set(this.G, e), e !== void 0 && this.G.call(this.ht, e);
				} else this.G.value = e;
			}
		}
		get lt() {
			return typeof this.G == "function" ? ga.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
		}
		disconnected() {
			this.lt === this.ct && this.rt(void 0);
		}
		reconnected() {
			this.rt(this.ct);
		}
	});
})), ya = o((() => {
	va();
}));
R(), Tr(), ya();
var ba = _`
  .things-dialog {
    box-sizing: border-box;
    width: min(480px, calc(100vw - 24px));
    max-height: 85dvh;
    border: 1px solid var(--divider-color, #cbd9dc);
    border-radius: 16px;
    padding: 18px;
    color: inherit;
    background: var(--card-background-color, white);
  }
  .things-dialog::backdrop { background: #10223577; }
  .things-dialog header { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .things-dialog .close-panel { flex: none; }
  @media (max-width: 600px) {
    .things-dialog {
      inset: auto 0 0;
      margin: 0 auto;
      width: min(100%, 520px);
      max-height: 92dvh;
      border-radius: 18px 18px 0 0;
      padding-bottom: max(18px, env(safe-area-inset-bottom));
    }
  }
`;
function xa() {
	return customElements.get("ha-dialog") ? Sa : Ca;
}
function Sa({ title: e, subtitle: t, headerActions: n, pending: r, body: i, footer: a, close: o, backLabel: s }) {
	return F`<ha-dialog open header-title=${e} header-subtitle=${Cr(t)}
    ?prevent-scrim-close=${r}
    @closed=${(e) => {
		e.target === e.currentTarget && e.currentTarget.isConnected && o();
	}}>
    ${s ? F`<button type="button" slot="headerNavigationIcon" aria-label=${s} class="interval-nav"
      @click=${o}><ha-icon icon="mdi:arrow-left"></ha-icon></button>` : r ? F`<span slot="headerNavigationIcon"></span>` : I}
    ${n ? F`<span slot="headerActionItems">${n}</span>` : I}
    ${i}
    ${a ? F`<div slot="footer" class="ha-dialog-actions">${a}</div>` : I}
  </ha-dialog>`;
}
function Ca({ title: e, subtitle: t, headerActions: n, pending: r, body: i, footer: a, close: o, closeLabel: s }) {
	return F`<dialog class="things-dialog" aria-labelledby="panel-title"
    ${_a((e) => {
		e instanceof HTMLDialogElement && !e.open && queueMicrotask(() => {
			e.isConnected && !e.open && e.showModal();
		});
	})}
    @cancel=${(e) => {
		e.preventDefault(), r || o();
	}}>
    <div class="stack">
      <header>
        <div>${t ? F`<p class="meta">${t}</p>` : I}<h2 tabindex="-1" autofocus id="panel-title">${e}</h2></div>
        ${n ?? I}
        <button type="button" class="close-panel" ?disabled=${r} @click=${o}>${s}</button>
      </header>
      ${i}
      ${a ?? I}
    </div>
  </dialog>`;
}
// src/entity-card.ts
R();
function wa({ entity: e, attribute: t }) {
	return t ? `${e}/${t}` : e;
}
var Ta = {
	switch: ["toggle"],
	select: ["select-options"]
};
async function Ea() {
	let { loadCardHelpers: e } = window;
	return e?.call(window);
}
var Da = [{
	type: "climate-hvac-modes",
	style: "dropdown"
}];
async function Oa(e, t, n, r) {
	if (e.startsWith("climate.") && t.fields?.target_temperature?.editable) {
		let i = t.fields.hvac_mode?.editable;
		if (!customElements.get("ha-state-control-climate-temperature") || i && !customElements.get("hui-card-features")) return;
		let a = { entity_id: e };
		return (o) => {
			let s = o.states[e];
			return s ? F`<div class="device-climate" role="group" aria-label=${t.controlLabel ?? n("climate")}>
        ${r ? F`<h3>${t.controlLabel ?? n("climate")}</h3>` : I}
        <ha-state-control-climate-temperature .hass=${o} .stateObj=${s}
          prevent-interaction-on-scroll show-secondary></ha-state-control-climate-temperature>
        ${i ? F`<hui-card-features .hass=${o} .context=${a} .features=${Da}></hui-card-features>` : I}
      </div>` : F`<p role="status">${n("noData")}</p>`;
		};
	}
	let i = await ka(e, t, n);
	if (i) return (e) => (i.main.hass = e, i.main);
}
async function ka(e, t, n) {
	let r = await Ea();
	if (!r) return;
	let i = e.split(".")[0], a = (e) => !t.fields || t.fields[e]?.editable === !0, o = {
		tap_action: { action: "none" },
		icon_tap_action: { action: "none" }
	};
	if (i === "climate") {
		let i = a("hvac_mode") ? Da : [];
		return { main: a("target_temperature") ? r.createCardElement({
			type: "thermostat",
			entity: e,
			name: t.controlLabel ?? n("temperature"),
			features: i
		}) : r.createCardElement({
			type: "tile",
			entity: e,
			name: t.controlLabel ?? n("climate"),
			state_content: [
				"state",
				"current_temperature",
				"temperature"
			],
			features: i,
			...o
		}) };
	}
	if (i === "light") {
		let i = t.feedback && r.createRowElement({
			type: "simple-entity",
			entity: t.feedback,
			name: n("actualState"),
			tap_action: { action: "none" }
		});
		return {
			main: r.createCardElement({
				type: "tile",
				entity: e,
				name: n("savedRequest"),
				state_content: "state",
				features: a("is_on") ? [{ type: "toggle" }] : [],
				...o
			}),
			feedback: i || void 0
		};
	}
	if (i === "sensor") return { main: r.createCardElement({
		type: "sensor",
		entity: e,
		name: t.readingLabel ?? n("reading"),
		graph: "none",
		...o
	}) };
	let s = !t.fields || Object.values(t.fields).some((e) => e.editable);
	return { main: r.createCardElement({
		type: "tile",
		entity: e,
		features: (s ? Ta[i] ?? [] : []).map((e) => ({ type: e })),
		...o
	}) };
}
async function Aa(e) {
	let t = await Ea();
	if (t) return new Map(e.map((e) => [wa(e), t.createRowElement({
		entity: e.entity,
		name: e.name,
		...e.attribute ? {
			type: "attribute",
			attribute: e.attribute
		} : e.editable ? {} : { type: "simple-entity" },
		tap_action: { action: "none" }
	})]));
}
// src/v4-device-details.ts
function ja(e, t, n, r) {
	let i = Object.entries(e.controls).flatMap(([e, t]) => {
		let r = t.entity_id;
		if (!/^(light|climate)\./.test(r)) return [];
		let i = n && t.writable ? (t.writable_fields ?? []).filter((e) => !t.fields?.[e]?.locked && !t.fields?.[e]?.schedule?.active) : [];
		return [{
			key: e,
			entity: r,
			label: t.label,
			fields: i
		}];
	});
	r && i.sort((e, t) => Number(t.entity === r) - Number(e.entity === r));
	let a = Object.entries(e.controls).filter(([, e]) => !/^(light|climate)\./.test(e.entity_id)).map(([e, t]) => ({
		key: e,
		entity: t.entity_id,
		name: t.label,
		editable: !!(n && t.writable && t.writable_fields?.includes("value") && !t.fields?.value?.locked)
	})), o = [], s = [], c = [];
	for (let { entity_id: n, label: r } of Object.values(e.readouts ?? {})) t.states[n]?.attributes.device_class === "problem" ? o.push({
		entity: n,
		name: r
	}) : !i.length && n.startsWith("sensor.") ? c.push({
		entity: n,
		name: r
	}) : s.push({
		entity: n,
		name: r
	});
	return {
		primary: i,
		settings: a,
		diagnostics: o,
		readings: s,
		sensors: c
	};
}
function Ma(e, t) {
	let n = [];
	for (let { entity_id: t, label: r } of Object.values(e.controls)) t.startsWith("climate.") && n.push({
		entity: t,
		label: r,
		domain: "climate",
		icon: "mdi:snowflake"
	}), t.startsWith("light.") && n.push({
		entity: t,
		label: r,
		domain: "light",
		icon: "mdi:lightbulb-outline"
	});
	return n.length > 1 ? n : n.length === 1 ? [{
		...n[0],
		label: t(n[0].domain)
	}] : Object.values(e.readouts ?? {}).filter((e) => e.entity_id.startsWith("sensor.")).map((e) => ({
		entity: e.entity_id,
		label: e.label,
		icon: "mdi:gauge"
	}));
}
function Na(e, t, n, r) {
	let i = [], a = [], o = [];
	for (let t of Object.values(e.controls)) {
		let e = t.entity_id;
		e.startsWith("climate.") ? i.push({
			entity: e,
			name: r("currentTemperature"),
			attribute: "current_temperature"
		}, {
			entity: e,
			name: r("setpoint"),
			attribute: "temperature"
		}, {
			entity: e,
			name: r("mode")
		}) : e.startsWith("light.") ? i.push({
			entity: e,
			name: r("savedRequest")
		}) : a.push({
			entity: e,
			name: t.label,
			editable: n && t.writable_fields?.includes("value")
		});
	}
	for (let { entity_id: n, label: r } of Object.values(e.readouts ?? {})) (t.states[n]?.attributes.device_class === "problem" ? o : i).push({
		entity: n,
		name: r
	});
	return {
		state: i,
		settings: a,
		diagnostics: o
	};
}
// src/map-quick-control.ts
function Pa(e, t, n, r, i = String) {
	let a = e.nodes[n];
	if (!a?.readable || !e.access_verified) return;
	let { primary: o } = ja(a, t, !!a.can_edit && !e.readonly && t.connected !== !1);
	if (o.length !== 1) return {
		kind: "info",
		name: a.name,
		entity: void 0
	};
	let { entity: s, key: c, fields: l } = o[0], u = (e) => {
		let t = a.controls[c].fields?.[e];
		return l.includes(e) && !t?.unsupported && t?.writable !== !1;
	}, d = t.states[s], f = {
		entity: s,
		name: a.name
	};
	if (s.startsWith("light.")) {
		let e = d?.state === "on" || d?.state !== "off" && void 0, t = u("is_on");
		return {
			...f,
			kind: "light",
			on: e,
			turnOn: t && e === !1 ? () => r.setLight(n, c, !0) : void 0,
			turnOff: t && e === !0 ? () => r.setLight(n, c, !1) : void 0
		};
	}
	let p = d?.attributes ?? {}, m = Array.isArray(p.hvac_modes) ? p.hvac_modes.filter((e) => typeof e == "string") : [], h = d?.state, g = !!h && m.includes(h), _ = typeof p.temperature == "number" && Number.isFinite(p.temperature) ? p.temperature : void 0, { min_temp: v, max_temp: y, target_temp_step: b } = p, x = [
		v,
		y,
		b
	].every(Number.isFinite) && b > 0 && y > v ? {
		min: v,
		max: y,
		step: b
	} : void 0, S = g && u("target_temperature") && _ !== void 0 && !!x, ee = (e) => {
		if (!S || !Number.isFinite(e) || e < v || e > y || e === _) return;
		let t = (e - v) / b;
		if (!(Math.abs(t - Math.round(t)) > 1e-6)) return () => r.setClimate(n, c, { target_temperature: e });
	}, te = (e) => S ? ee(Number((_ + e * b).toFixed(6))) : void 0, C = t.config?.unit_system?.temperature ?? "°C", w = (e) => `${i(e)} ${C}`;
	return {
		...f,
		kind: "climate",
		key: c,
		target: _,
		mode: h,
		modes: m,
		changeTarget: ee,
		format: w,
		range: _ === void 0 ? void 0 : x,
		adjustable: S,
		targetLabel: _ === void 0 ? void 0 : w(_),
		decrease: te(-1),
		increase: te(1),
		changeMode: (e) => g && u("hvac_mode") && m.includes(e) && e !== h ? () => r.setClimate(n, c, { hvac_mode: e }) : void 0
	};
}
R(), Wi(), qr();
function Fa(e) {
	return F`<span class="block-heading-label">
    <ha-icon icon=${e.kind === "group" ? "mdi:folder-outline" : "mdi:devices"} aria-hidden="true"></ha-icon>
    <span>${e.name}</span></span>`;
}
function Ia(e) {
	return e.length ? F`<span class="directory-location" title=${e.join(" › ")}>${e.at(-1)}</span>` : I;
}
function La(e, t) {
	return Object.values(t.controls).flatMap(({ entity_id: t }) => {
		let n = e.host.states[t];
		if (t.startsWith("light.")) {
			let t = n?.state === "on" ? e.t("lightOn") : n?.state === "off" ? e.t("lightOff") : e.t("noData");
			return [`${e.t("savedRequest")} · ${t}`];
		}
		if (!t.startsWith("climate.")) return [];
		let r = n?.attributes.temperature, i = n?.attributes.unit_of_measurement ?? e.host.config?.unit_system?.temperature, a = typeof r == "number" ? [Qr(+r.toFixed(2), e.host.locale ?? { language: e.host.language }), i].filter(Boolean).join(" ") : e.t("noData"), o = n && !["unknown", "unavailable"].includes(n.state) ? n.state : void 0;
		return [`${Gr(e.t, o)} · ${e.t("setpointValue", { value: a })}`];
	}).map((e) => F`<span>${e}</span>`);
}
function Ra(e, t) {
	return Object.values(t.readouts ?? {}).flatMap(({ entity_id: t, label: n }) => {
		let r = e.host.states[t];
		if (r?.attributes.device_class === "problem") return r.state === "on" ? [F`<span class="directory-alert">
      <ha-icon icon="mdi:alert-circle-outline" aria-hidden="true"></ha-icon>${n}</span>`] : [];
		if (!t.startsWith("binary_sensor.")) return [];
		let i = r?.state === "on" ? e.t("lightOn") : r?.state === "off" ? e.t("lightOff") : e.t("noData");
		return [F`<span>${n} · ${i}</span>`];
	});
}
function za(e, t) {
	return Q(Fa(e.directory.nodes[t]), (n) => e.select(t, n), {
		appearance: "plain",
		className: "block-title",
		dialog: e.directory.nodes[t].kind === "thing"
	});
}
function Ba(e) {
	let { t, directory: { nodes: n, indicators: r }, path: i } = e, a = i.join("/"), o = (i, s) => {
		let c = s.join("/"), l = n[i], u = l.kind === "group", d = c === a, f = e.children(i), p = e.expanded.has(c);
		return F`<tr data-node=${i} data-kind=${l.kind} aria-current=${d ? "location" : I}>
      <th scope="row"><div class="tree-label" style=${`--depth:${s.length - 1}`}>
        ${f.length ? Q(F`<ha-icon icon=${p ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon>`, () => e.toggle(c), {
			className: "tree-toggle",
			appearance: "plain",
			expanded: p,
			label: t(p ? "collapseGroup" : "expandGroup", { name: l.name })
		}) : I}
        ${za(e, i)}</div></th>
      <td>${u ? I : Ia(e.location(i))}</td>
      <td><div class="entries">${e.actions(i)}</div></td>
      ${Object.keys(r).map((t) => F`<td data-reading=${t}>${e.reading(i, t, !1)}</td>`)}
      <td><div class="facts">${l.readable ? u && Object.keys(l.controls).length ? Q(t("settings"), (t) => e.details(i, t), {
			appearance: "plain",
			dialog: !0,
			label: `${t("settings")} · ${l.name}`
		}) : La(e, l) : I}</div></td>
      <td><div class="facts">${l.readable ? Ra(e, l) : I}</div></td>
    </tr>${p ? f.map((e) => o(e, [...s, e])) : I}`;
	}, s = [
		t("groupDevice"),
		t("location"),
		t("liveControls"),
		...Object.values(r).map(({ label: e }) => e),
		t("setup"),
		t("state")
	];
	return F`<div class="directory operator-directory scroll" role="region" aria-label=${t("deviceTable")} tabindex="0">
    <table><thead><tr>${s.map((e) => F`<th scope="col">${e}</th>`)}</tr></thead>
      <tbody>${o(i[0], [i[0]])}</tbody></table></div>`;
}
function Va(e, t, n) {
	let { name: r } = e.directory.nodes[t], i = (e) => {
		let t = n.filter((t) => t.placement.y === e);
		return t.length ? F`<div class="block-band" data-y=${e}>
      ${[
			"left",
			"center",
			"right"
		].map((e) => {
			let n = t.filter((t) => t.placement.x === e);
			return n.length ? F`<div class="reading-slot" data-x=${e}>
          ${n.map((e) => e.content)}</div>` : I;
		})}
    </div>` : I;
	}, a = Object.keys(e.directory.indicators).filter((t) => !e.directory.indicators[t].map);
	return F`<article class="plan-block group-block" data-node=${t} data-kind="group" aria-label=${r}
    @click=${(n) => {
		n.target.closest("ha-button,button") || e.select(t, n);
	}}>
    <div class="block-group-heading">
      <h3>${Q(r, (n) => e.select(t, n), {
		appearance: "plain",
		className: "block-title"
	})}</h3>
      <div class="entries">${e.actions(t)}</div>
    </div>
    ${i("top")}${i("center")}${i("bottom")}
    ${a.length ? F`<div class="data">${a.map((n) => e.reading(t, n))}</div>` : I}
  </article>`;
}
function Ha(e, t, n) {
	let r = e.children(t);
	return r.length ? n ? F`<div class="directory operator-directory blocks plan-blocks">
    ${Hi(r, (e) => e, (t) => e.directory.nodes[t].kind === "group" ? Va(e, t, n.readings(t)) : n.device(t))}
  </div>` : F`<div class="directory operator-directory blocks">${r.map((t) => {
		let n = e.directory.nodes[t], r = n.kind === "group";
		return F`<ha-card class="directory-block" role="article" aria-label=${n.name} data-node=${t} data-kind=${n.kind}>
      <div class=${r ? "block-group-heading" : "block-device-heading"}>
        <h3>${za(e, t)}</h3><div class="entries">${e.actions(t)}</div>
      </div>
      ${r ? I : Ia(e.location(t))}
      <div class="data">${Object.keys(e.directory.indicators).map((n) => e.reading(t, n))}</div>
      ${!r && n.readable ? F`<div class="facts directory-settings">${La(e, n)}</div>` : I}
      ${n.readable ? F`<div class="facts directory-state">${Ra(e, n)}</div>` : I}
    </ha-card>`;
	})}</div>` : F`<p role="status">${e.t("noFilteredGroupDevices")}</p>`;
}
var Ua = _`
  .directory.plan-blocks {
    --map-accent: var(--primary-color, #076887); --map-paper: var(--card-background-color, #fff);
    --map-ink: var(--primary-text-color); --map-muted: var(--secondary-text-color);
    --map-wash: color-mix(in srgb, var(--map-paper) 94%, var(--map-ink));
    grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  }
  .directory.plan-blocks:not(:has(.group-block)) {
    grid-template-columns: repeat(auto-fill, minmax(min(176px, 100%), 1fr));
    gap: 10px;
  }
  .plan-block {
    box-sizing: border-box; display: flex; flex-direction: column; gap: 6px; min-width: 0;
    cursor: pointer; border-radius: 12px; border: 1px solid var(--border);
  }
  .plan-block.group-block {
    padding: 6px; background: var(--map-wash); min-height: 150px;
    border: 2px solid var(--map-accent);
  }
  .group-block .block-group-heading {
    align-self: end; justify-content: end; background: var(--map-paper); border: 0; padding: 0; gap: 0;
  }
  .group-block .block-title { --ha-button-height: 44px; }
  .group-block .block-title::part(base) { padding-inline: 12px; color: var(--map-ink); font-size: 13px; }
  .group-block .block-title::part(label) { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .block-band { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px; }
  .block-band[data-y="center"] { margin-block: auto; }
  .block-band[data-y="bottom"], .group-block .data { margin-block-start: auto; }
  .block-band .reading-slot { display: grid; max-width: 100%; }
  .block-band .reading-slot[data-x="center"] { margin-inline: auto; justify-items: center; }
  .block-band .reading-slot[data-x="right"] { margin-inline-start: auto; justify-items: end; }
  .block-band .reading-chip { min-height: 36px; }
  .block-band .reading-chip[data-icon-only] { background: var(--map-paper); }
  .plan-block.thing-label {
    --axis-width: 34px; min-height: 120px; padding: 9px; background: var(--map-paper); align-self: start;
  }
  .plan-block.thing-label[data-selected] {
    cursor: auto; border-color: var(--map-accent); box-shadow: 0 2px 10px #0002;
  }
  .plan-blocks .phone-controls {
    position: sticky; inset: auto auto max(10px, env(safe-area-inset-bottom));
    order: 1; grid-column: 1 / -1; justify-self: center; margin: 6px 0;
    isolation: isolate; max-width: 100%; --axis-width: 34px;
  }
  .plan-blocks .phone-controls .quick-panel::before { background: var(--map-paper); }
  .plan-block .device-marker { display: grid; position: relative; align-items: start; row-gap: 4px; min-width: 0; }
  .plan-block .device-marker.quick-panel { width: 100%; }
  .plan-block .quick-name { cursor: pointer; }
  .plan-block .quick-error { position: static; grid-column: 1 / -1; }
  .plan-block .device-values {
    cursor: pointer; display: grid; text-align: left; min-width: 0; border: 0; padding: 0;
    font: inherit; background: none; color: var(--map-ink); font-variant-numeric: tabular-nums;
  }
  .plan-block .device-values :is(strong, span) { min-width: 0; overflow-wrap: anywhere; }
  .plan-block .device-secondary { color: var(--map-muted); }
  .plan-block .data { display: flex; flex-wrap: wrap; gap: 2px; }
  .plan-block .data .operator-reading { max-width: 100%; }
  .plan-block .data .operator-reading-fact { white-space: normal; }
  .plan-block .data .operator-reading:empty { display: none; }
  @media (hover: hover) {
    .plan-block:hover { box-shadow: 0 2px 10px #0002; border-color: var(--map-accent); }
  }
  .directory .entries { display: flex; align-items: center; }
  .directory .block-group-heading h2 { margin: 0; }
  .operator-directory th[scope="row"], .operator-directory td { vertical-align: middle; }
  .operator-directory :is(th, td) { padding-block: 6px; }
  .operator-directory th:first-child { position: sticky; inset-inline-start: 0; z-index: 1; }
  .operator-directory th[scope="row"] { min-width: 225px; max-width: 350px; }
  .operator-directory th[scope="col"]:not(:first-child) { min-width: 70px; max-width: 110px; white-space: normal; }
  .operator-directory .tree-label { display: flex; align-items: center; }
  .operator-directory .tree-toggle { flex: none; --wa-form-control-padding-inline: 3px; }
  .operator-directory .tree-toggle ha-icon { display: block; --mdc-icon-size: 18px; }
  .operator-directory .block-title { min-width: 0; max-width: 100%; }
  .operator-directory tr[aria-current="location"] > th { box-shadow: inset 3px 0 var(--primary-color); }
  :host(:dir(rtl)) .operator-directory tr[aria-current="location"] > th { box-shadow: inset -3px 0 var(--primary-color); }
  .operator-directory .directory-location { color: var(--secondary-text-color); white-space: nowrap; }
  .operator-directory .block-device-heading { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
  .operator-directory :is(.block-device-heading, .block-group-heading) h3 { margin: 0; min-width: 0; }
  .operator-directory .block-device-heading .entries { margin-inline-start: auto; }
  .operator-directory .directory-block .data { display: flex; flex-wrap: wrap; gap: 2px 8px; }
  .operator-directory .data:empty, .operator-directory .facts:empty { display: none; }
  .operator-directory :is(.directory-settings, .directory-state, .directory-location) { font-size: .875rem; }
  .directory-alert { color: var(--error-color); display: inline-flex; align-items: center; gap: 4px; }
  .directory-alert ha-icon { --mdc-icon-size: 16px; }
  .operator-reading { display: inline-flex; }
  .operator-reading ha-button { --ha-button-height: 32px; --wa-form-control-padding-inline: 4px; }
  .operator-reading-fact { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
  .operator-reading-fact ha-icon { display: block; flex: none; --mdc-icon-size: 16px; }
  .operator-reading-fact strong { font-variant-numeric: tabular-nums; }
  .operator-reading-fact[data-tone="alert"] { color: var(--error-color); }
  .operator-reading-fact[data-tone="active"] ha-icon { color: var(--state-active-color, var(--primary-color)); }
  @container operator-directory (max-width: 600px) {
    .operator-directory table th[scope="row"] { min-width: 165px; max-width: 50cqi; }
  }
`;
R(), qr();
var Wa = [
	"map",
	"blocks",
	"table"
];
function Ga(e, t, n, r, i, a, o) {
	return F`<div class="view-settings">
    <fieldset><legend>${e("view")}</legend><div class="row" role="group" aria-label=${e("view")}>
      ${Wa.map((r) => Q(e(r), () => a(r), {
		appearance: r === t ? "accent" : "plain",
		pressed: r === t,
		disabled: r === "map" && !n
	}))}
    </div></fieldset>
    ${Wr(e("tree"), r, i, o, !r.length, e("choose"))}
  </div>`;
}
function Ka(e, t, n) {
	if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
		if (n?.width) {
			let e = t.getBoundingClientRect();
			t.animate([{ transform: `translate(${n.left - e.left}px, ${n.top - e.top}px)` }, { transform: "translate(0, 0)" }], {
				duration: 250,
				easing: "cubic-bezier(0, 0, .25, 1)"
			});
		} else t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120 });
		e.querySelectorAll(".directory-path, .group-readings").forEach((e) => e.animate([{ opacity: 0 }, { opacity: 1 }], {
			delay: n ? 140 : 0,
			duration: 110,
			fill: "backwards"
		}));
	}
}
R(), Ur(), qr();
function qa(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let [r, i] of t) for (let t of i) {
		let i = t;
		for (; e[i]?.parents[0];) i = e[i].parents[0];
		(e[t]?.kind !== "group" || i !== r) && n.add(t);
	}
	return n;
}
function Ja(e, t) {
	return F`<span><span class="filter-label">${e("filter")}</span> ${t.join(" · ")}</span>`;
}
function Ya(e) {
	let { t, directory: { nodes: n, indicators: r } } = e, i = e.roots.map((e) => ({
		value: e,
		label: n[e].name
	})), a = (t, r, i) => {
		let o = n[r], s = [...i, o.name], c = e.filters.get(t)?.has(r) ?? !1, l = (n) => e.toggle(t, r, n.currentTarget.checked);
		return F`${customElements.get("ha-checkbox") && customElements.get("ha-formfield") ? F`<ha-formfield class="filter-option" ?data-selected=${c} title=${s.join(" › ")} .label=${o.name}>
          <ha-checkbox .checked=${Vr(c)} @change=${l} @wa-change=${l}></ha-checkbox></ha-formfield>` : F`<label class="filter-option" ?data-selected=${c} title=${s.join(" › ")}>
          <input type="checkbox" .checked=${Vr(c)} @change=${l}>${o.name}</label>`}
      ${(e.children.get(r) ?? []).filter((e) => n[e].kind === "group").map((e) => a(t, e, s))}`;
	}, o = Object.entries(r).filter(([, e]) => e.views.length > 1);
	return F`<div class="operator-view-settings">
    ${Ga(t, e.view, e.hasPlan, i, e.tree, e.selectView, e.selectTree)}
    <div class="settings-filter">
      <h3>${t("deviceFilter")}</h3>
      <div class="filter-groups">${e.roots.map((e) => F`<fieldset>
        <legend>${n[e].name}</legend>
        <div class="filter-choices">${a(e, e, [])}</div>
      </fieldset>`)}</div>
      ${e.labels.length ? F`<div class="active-filters">${Ja(t, e.labels)}</div>` : I}
      ${e.unavailable.size ? F`<p role="alert">${t("groupUnavailable")}</p>` : I}
      <p class="filter-totals" role="status">${t("filterDeviceCount", { count: e.count })}
        ${e.placed === void 0 ? I : F`<span> · ${t("filterPlacedCount", { count: e.placed })}</span>`}</p>
    </div>
    ${o.length ? F`<div class="indicator-views">${o.map(([n, r]) => Wr(r.label, r.views.map(({ id: e, label: t }) => ({
		value: e ?? "",
		label: t
	})), e.views.get(n) ?? r.views[0].id ?? "", (t) => e.selectIndicatorView(n, t), !1, t("choose")))}</div>` : I}
    ${e.maintenance ? Q(t(e.accessOnly ? "accessRights" : "maintenance"), e.maintenance, { appearance: "plain" }) : I}
    ${e.browseSites ? Q(t("chooseSite"), e.browseSites, { appearance: "plain" }) : I}
  </div>`;
}
var Xa = _`
  .operator-view-settings, .operator-view-settings .view-settings { display: grid; gap: 14px; }
  .operator-view-settings .view-settings > ha-select { width: 100%; }
  .operator-view-settings .view-settings .row { border: 0; padding: 0; }
  .operator-view-settings fieldset { min-width: 0; margin: 0; border: 0; padding: 0; }
  .operator-view-settings legend { font-weight: 600; padding: 0; margin-block-end: 6px; }
  .settings-filter { display: grid; gap: 10px; border-block: 1px solid var(--divider-color); padding-block: 10px; }
  .settings-filter :is(h3, p) { margin: 0; }
  .filter-groups { display: grid; gap: 10px; }
  .filter-choices { display: flex; flex-wrap: wrap; gap: 6px; }
  .filter-option { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 38px;
    padding-inline: 8px; border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-md, 8px); }
  .filter-option[data-selected] { border-color: var(--primary-color); }
  .filter-option input { min-height: auto; padding: 0; accent-color: var(--primary-color); }
  .filter-label, .filter-totals { color: var(--secondary-text-color); }
  .active-filters { font-size: .875rem; overflow-wrap: anywhere; }
  .directory-filter-summary, .view-settings-footer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
  .view-settings-footer { justify-content: flex-end; }
  .indicator-views { display: grid; gap: 6px; }
  .settings-trigger { position: relative; display: inline-flex; }
  .settings-trigger .settings-count { position: absolute; inset-block-start: 0; inset-inline-end: 0; min-width: 16px;
    border-radius: 10px; background: var(--primary-color); color: var(--text-primary-color);
    font-size: .6875rem; text-align: center; pointer-events: none; }
`;
R(), Ur(), qr();
var Za = "hvac_mode,target_temperature", Qa = {
	target_temperature: "setpoint",
	hvac_mode: "mode"
}, $a = {
	locked: "temporarilyUnavailable",
	scheduled: "scheduled",
	unsupported: "deviceSettingUnsupported",
	not_writable: "notWritable",
	invalid_value: "invalidGridValue"
}, eo = (e) => `${e.thing_id}/${e.control_id}`, to = (e, t) => [e, t].filter(Boolean).join(" ");
function no(e, t, n = 0) {
	let r = (e - n) / t;
	return Math.abs(r - Math.round(r)) < 1e-9;
}
function ro(e, t, n) {
	let r = e.settings[t];
	return typeof n == "string" ? r?.options?.includes(n) === !0 : r?.constraints?.every(({ min: e, max: t, step: r }) => (e === void 0 || n >= e) && (t === void 0 || n <= t) && (r === void 0 || no(n, r, e))) === !0;
}
function io(e) {
	let t = e.target.trim().replace(",", ".");
	if (!/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)) return;
	let n = Number(t);
	return Number.isFinite(n) ? n : void 0;
}
function ao(e) {
	let t = io(e);
	if (e.field === "hvac_mode") return e.mode ? { hvac_mode: e.mode } : void 0;
	if (t !== void 0) {
		if (e.field === "target_temperature") return { target_temperature: t };
		if (e.mode) return {
			hvac_mode: e.mode,
			target_temperature: t
		};
	}
}
function oo(e, t, n) {
	if (!e?.constraints) return "";
	let r = e.unit ?? "", i = Math.max(...e.constraints.map((e) => e.min ?? -1e400)), a = Math.min(...e.constraints.map((e) => e.max ?? 1e400)), o = e.constraints.filter((e) => e.step !== void 0), s = o.find((e) => o.every((t) => no(e.step, t.step) && no(e.min ?? 0, t.step, t.min)));
	return s && Number.isFinite(i) && Number.isFinite(a) && no(i, s.step, s.min) ? t("temperatureHint", {
		min: n(i),
		max: n(a),
		unit: r,
		step: n(s.step)
	}) : [Number.isFinite(i) && Number.isFinite(a) ? to(`${n(i)}–${n(a)}`, r) : "", ...new Set(o.map((e) => t("stepFrom", {
		step: to(n(e.step), r),
		min: to(n(e.min ?? 0), r)
	})))].filter(Boolean).join(" · ");
}
function so(e) {
	let { preview: t } = e, n = e.field === Za, r = n ? "target_temperature" : e.field, i = n ? ["hvac_mode", "target_temperature"] : [r], a = [...t?.recipients ?? [], ...t?.unavailable ?? []].filter((e) => i.some((t) => e.settings[t])), o = a.filter((e) => i.every((t) => e.fields.includes(t))), s = ao(e), c = [...new Set(o.map((e) => e.settings[r]?.unit ?? ""))], l = r === "target_temperature" && c.length > 1, u = l ? [] : o.filter((e) => !s || i.every((t) => ro(e, t, s[t])));
	return {
		field: r,
		names: i,
		combined: n,
		relevant: a,
		eligible: o,
		draft: s,
		receiving: u,
		excluded: a.filter((e) => !u.includes(e)),
		mixedUnits: l,
		unit: c[0] ?? ""
	};
}
function co(e, t) {
	if (t || e.busy || e.reviewRequired.has(e.field) || e.result || !e.preview) return !1;
	let { draft: n, receiving: r } = so(e);
	return n !== void 0 && r.length > 0;
}
function lo(e, t, n, r, i) {
	return Object.entries(e.indicators).flatMap(([e, a]) => {
		let o = t.get(`${n}.${e}`);
		if (!o || a.map?.display === "alert" || a.map?.display === "state" && typeof o.value == "boolean" || o.value == null && !o.error) return [];
		let s = o.value, c = typeof s == "number" ? to(i(s), a.unit) : typeof s == "string" ? Gr(r, s) : typeof s == "boolean" ? r(s ? "yes" : "no") : Array.isArray(s) ? to(s.map(i).join(" – "), a.unit) : "";
		return [F`<div><dt>${a.label}</dt><dd>${o.error ? r("readingError") : c}</dd></div>`];
	});
}
function uo(e, t, n, r, i) {
	let a = e.flatMap((e) => {
		let n = e.settings[t]?.saved;
		return n == null ? [] : [n];
	});
	if (!a.length) return "";
	if (a.length !== e.length) return r("knownRecipients", {
		known: a.length,
		total: e.length
	});
	if (t === "hvac_mode") return new Set(a).size > 1 ? r("mixedValues") : Gr(r, String(a[0]));
	let o = Math.min(...a.map(Number)), s = Math.max(...a.map(Number));
	return to(o === s ? i(o) : `${i(o)}–${i(s)}`, n);
}
function fo(e, t, n, r, i, a, o, s, c, l) {
	let { preview: u, result: d } = e, { field: f, names: p, combined: m, relevant: h, eligible: g, draft: _, receiving: v, excluded: y, mixedUnits: b, unit: x } = so(e), S = new Map((d?.results ?? []).map((e) => [eo(e), e])), ee = [...S.values()].filter((e) => p.every((t) => Object.hasOwn(e.accepted, t))).length, te = [...S.values()].filter((e) => p.some((t) => Object.hasOwn(e.rejected, t))).length, C = [...new Set(g.flatMap((e) => e.settings.hvac_mode?.options ?? []))], w = uo(v, f, x, r, i), ne = (e) => r(e === "invalid_value" && f === "hvac_mode" ? "unsupportedMode" : $a[e] ?? $a.not_writable), re = /* @__PURE__ */ new Map();
	for (let e of h) re.set(e.thing_id, (re.get(e.thing_id) ?? 0) + 1);
	let ie = /* @__PURE__ */ new Set(), T = (a, o) => {
		let u = t.nodes[a.thing_id];
		if (!u) return I;
		let d = u.controls[a.control_id], m = re.get(a.thing_id) === 1 ? u.name : `${u.name} · ${a.label}`, h = c(a.thing_id), g = a.settings.target_temperature, _ = a.settings.hvac_mode, v = p.flatMap((e) => a.settings[e] ? [[e, a.settings[e]]] : []), y = S.get(eo(a))?.rejected, b = a.settings[f], x = f === "target_temperature" ? oo(g, r, i) : b?.options?.map((e) => Gr(r, e)).join(", "), ee = !ie.has(a.thing_id);
		ie.add(a.thing_id);
		let te = ee ? lo(t, n, a.thing_id, r, i) : [];
		return F`<li class="climate-recipient" data-node=${a.thing_id}>
      ${h ? F`<small>${h}</small>` : I}
      <div class="climate-recipient-heading" data-group-entity=${a.entity_id}>
        ${d?.entity_id === a.entity_id ? Q(m, () => s(a), {
			appearance: "plain",
			dialog: !0,
			disabled: e.busy || e.refreshing
		}) : F`<strong>${m}</strong>`}
        ${x ? F`<small>${x}</small>` : I}
      </div>
      ${o ? F`<small class="climate-exclusion">${o}</small>` : I}
      ${v.filter(([, e]) => e.reason === "locked").map(([e]) => l({
			node: a.thing_id,
			control: a.control_id,
			field: e
		}, r(Qa[e])))}
      <dl class="climate-saved">
        ${g ? F`<div><dt>${r("savedSetpoint")}</dt><dd>${typeof g.saved == "number" ? to(i(g.saved), g.unit) : r("noData")}</dd></div>` : I}
        ${_ ? F`<div><dt>${r("savedMode")}</dt><dd>${typeof _.saved == "string" ? Gr(r, _.saved) : r("noData")}</dd></div>` : I}
      </dl>
      ${ee ? F`<div class="climate-actual" aria-label=${r("actualState")}>
        <p>${r("actualState")}</p>${te.length ? F`<dl>${te}</dl>` : F`<span>${r("noData")}</span>`}
      </div>` : I}
      ${v.some(([, e]) => e.feedback === "pending") ? F`<small>${r("waitingForDevice")}</small>` : I}
      ${v.some(([, e]) => e.feedback === "problem") ? F`<small role="status">${r("commandProblem")}</small>` : I}
      ${y && !o ? p.filter((e) => y[e]).map((e) => F`<small class="climate-exclusion">${ne(y[e])}</small>`) : I}
    </li>`;
	}, ae = (t) => {
		(t === "hvac_mode" || t === "target_temperature" || e.combined && t === Za) && (e.field = t, e.result = void 0, a());
	}, E = (t) => {
		let n = t.currentTarget, r = n.closest(".group-climate");
		if (r && !r.style.minBlockSize && n.value) {
			let e = r.getBoundingClientRect(), t = (r.closest("ha-dialog")?.querySelector(".ha-dialog-actions"))?.getBoundingClientRect().top ?? innerHeight, n = Math.min(e.height, t - e.top);
			r.style.minBlockSize = `min(100dvh, ${Math.ceil(n)}px)`;
		}
		e.target = n.value, e.result = void 0, a();
	}, oe = (e) => {
		e.key !== "Enter" || e.isComposing || (e.preventDefault(), o());
	}, D = e.busy || t.readonly || !g.length || b, O = "choose", k = [{
		value: O,
		label: r("selectMode")
	}, ...C.map((e) => ({
		value: e,
		label: Gr(r, e)
	}))], se = Object.entries(Qa).map(([e, t]) => ({
		value: e,
		label: r(t)
	}));
	return e.combined && se.push({
		value: Za,
		label: r("modeAndSetpoint")
	}), F`<div class="group-climate" aria-busy=${!!(e.refreshing || e.busy)}>
    ${e.error ? F`<p role="alert">${e.error}</p>` : I}
    ${d ? F`<p role="status">${r("settingsSavedFor", {
		count: ee,
		total: S.size
	})}${te ? `, ${r("settingsRefusedFor", { count: te })}` : ""}.</p>` : I}
    <div class="climate-fields">
      ${Wr(r("action"), se, e.field, ae, e.busy, r("choose"))}
      ${f === "target_temperature" ? customElements.get("ha-input") ? F`<ha-input type="text" inputmode="decimal" label=${r("newSetpoint")} .value=${Vr(e.target)} ?disabled=${D}
            @input=${E} @keydown=${oe}>${x && !b ? F`<span slot="end">${x}</span>` : I}</ha-input>` : F`<label class="input">${r("newSetpoint")}
            <input type="text" inputmode="decimal" .value=${Vr(e.target)} ?disabled=${D} @input=${E} @keydown=${oe}>
          </label>` : I}
      ${f === "hvac_mode" || m ? Wr(r("newMode"), k, e.mode || O, (t) => {
		e.mode = t === O ? "" : t, e.result = void 0, a();
	}, D || !C.length, r("choose")) : I}
    </div>
    ${u ? F`
      <section aria-label=${r("recipients")}>
        <h3>${r("recipientsCount", { count: v.length })}</h3>
        <p>${r("acceptedRecipients", {
		accepted: v.length,
		total: h.length
	})}</p>
        ${w ? F`<p class="climate-summary">${r(f === "target_temperature" ? "savedSetpoint" : "savedModes")} · <strong>${w}</strong></p>` : I}
        ${b ? F`<p>${r("singleTemperatureUnit")}</p>` : I}
        ${v.length ? F`<ul class="climate-recipients">${v.map((e) => T(e))}</ul>` : F`<p>${r("noRecipients")}</p>`}
        ${y.length ? F`<details><summary>${r("excludedRecipients", { count: y.length })}</summary><ul class="climate-recipients">
          ${y.map((e) => T(e, b ? r("mixedTemperatureUnits") : ne(p.map((t) => e.settings[t]?.reason).find(Boolean) ?? (_ === void 0 ? "unsupported" : "invalid_value"))))}
        </ul></details>` : I}
      </section>` : F`<p role="status">${e.refreshing ? r("loadingRecipients") : r("recipientListUnavailable")}</p>`}
  </div>`;
}
R(), qr();
var po = {
	locked: "lockedByRule",
	scheduled: "scheduled",
	not_writable: "notWritable",
	invalid_value: "deviceSettingUnsupported"
};
function mo(e, t) {
	return e(po[t] ?? "rejectedChange");
}
function ho(e, t) {
	return !t && !e.busy && !e.reviewRequired.has("is_on") && !e.result && !!e.preview?.recipients.length && (e.draft === "true" || e.draft === "false");
}
function go(e, t, n, r, i, a, o, s, c) {
	let l = e.preview?.recipients ?? [], u = e.preview?.unavailable ?? [], d = /* @__PURE__ */ new Map();
	for (let e of [...l, ...u]) d.set(e.thing_id, (d.get(e.thing_id) ?? 0) + 1);
	let f = (e) => r(e === !0 ? "lightOn" : e === !1 ? "lightOff" : "noData"), p = l.map((e) => e.settings.is_on.saved).filter((e) => typeof e == "boolean"), m = p.length === l.length ? new Set(p).size > 1 ? r("mixedValues") : f(p[0]) : r("knownRecipients", {
		known: p.length,
		total: l.length
	}), h = e.result?.results ?? [], g = h.filter((e) => Object.hasOwn(e.accepted, "is_on")).length, _ = h.filter((e) => Object.hasOwn(e.rejected, "is_on")), v = t.readonly || e.busy || l.length === 0, y = "choose", b = [
		{
			value: y,
			label: r("choose")
		},
		{
			value: "true",
			label: r("turnOn")
		},
		{
			value: "false",
			label: r("turnOff")
		}
	], x = /* @__PURE__ */ new Set(), S = (a) => {
		let l = /* @__PURE__ */ new Map();
		for (let e of a) {
			let t = l.get(e.thing_id) ?? [];
			t.push(e), l.set(e.thing_id, t);
		}
		return F`<ul class="light-recipients">${[...l].map(([a, l]) => {
			let u = t.nodes[a];
			if (!u) return I;
			let p = s(a), m = !x.has(a);
			x.add(a);
			let h = m ? Object.entries(t.indicators).flatMap(([e, t]) => {
				let o = n.get(`${a}.${e}`);
				if (t.map?.display === "alert" || !o || o.value == null && !o.error) return [];
				let s = o.error ? r("readingError") : typeof o.value == "boolean" ? f(o.value) : [typeof o.value == "number" ? i(o.value) : Array.isArray(o.value) ? o.value.join(" – ") : o.value, t.unit].filter((e) => e != null).join(" ");
				return [F`<div><dt>${t.label}</dt><dd>${s}</dd></div>`];
			}) : [], g = (d.get(a) ?? 0) > 1;
			return F`<li class="light-recipient" data-node=${a}>
        ${p ? F`<small class="light-recipient-location">${p}</small>` : I}
        ${g ? F`<h4>${u.name}</h4>` : I}
        ${l.map((t) => {
				let n = u.controls[t.control_id], i = g ? t.label : u.name, s = t.settings.is_on;
				return F`<div class="light-recipient-control">
            <div class="light-recipient-request" data-group-entity=${t.entity_id}>
              ${n?.entity_id === t.entity_id ? Q(i, () => o(t), {
					appearance: "plain",
					dialog: !0,
					disabled: e.busy || e.refreshing
				}) : F`<span>${i}</span>`}
              <span>${r("savedRequest")} · <strong>${f(s.saved)}</strong></span>
            </div>
            ${s.reason ? F`<small class="light-exclusion">${mo(r, s.reason)}</small>` : I}
            ${s.reason === "locked" ? c({
					node: a,
					control: t.control_id,
					field: "is_on"
				}, i) : I}
            ${s.feedback === "pending" ? F`<small class="light-feedback" role="status">${r("waitingForDevice")}</small>` : I}
            ${s.feedback === "problem" ? F`<small class="light-feedback light-exclusion" role="status">${r("commandProblem")}</small>` : I}
          </div>`;
			})}
        ${m ? F`<div class="light-recipient-actual" aria-label=${r("actualState")}>
          <p>${r("actualState")}</p>
          ${h.length ? F`<dl>${h}</dl>` : F`<span>${r("noData")}</span>`}
        </div>` : I}
      </li>`;
		})}</ul>`;
	};
	return F`<div class="group-light" aria-busy=${e.refreshing || e.busy}>
    ${e.error ? F`<p role="alert">${e.error}</p>` : I}
    ${e.result ? F`<p role="status">${r("settingsSavedFor", {
		count: g,
		total: h.length
	})}${_.length ? `, ${r("settingsRefusedFor", { count: _.length })}` : ""}.</p>` : I}
    ${_.length ? F`<ul aria-label=${r("rejectedChanges")}>${_.map((e) => F`<li>
      ${t.nodes[e.thing_id]?.name} · ${t.nodes[e.thing_id]?.controls[e.control_id]?.label ?? e.control_id}
      · ${mo(r, e.rejected.is_on)}
    </li>`)}</ul>` : I}
    ${Wr(r("action"), b, e.draft || y, (e) => a(e === y ? "" : e), v, r("choose"))}
    ${e.preview ? F`
      <section aria-label=${r("recipients")}>
        <h3>${r("recipientsCount", { count: l.length })}</h3>
        <p>${r("acceptedRecipients", {
		accepted: l.length,
		total: l.length + u.length
	})}</p>
        ${l.length ? F`<p class="light-summary">${r("savedRequests")} · <strong>${m}</strong></p>` : F`<p>${r("noRecipients")}</p>`}
        ${l.length ? S(l) : I}
        ${u.length ? F`<details><summary>${r("excludedRecipients", { count: u.length })}</summary>
          ${S(u)}
        </details>` : I}
      </section>` : F`<p role="status">${e.refreshing ? r("loadingRecipients") : r("recipientListUnavailable")}</p>`}
  </div>`;
}
// src/v4-diagnostics.ts
R();
var _o = {
	mean: "calcMean",
	min: "calcMinimum",
	max: "calcMaximum",
	known: "calcKnown",
	any: "calcAny",
	all: "calcAll",
	common: "calcCommon",
	group: "groups",
	sum: "calcSum",
	count: "calcCount",
	range: "calcRange",
	minmax: "calcRange",
	if: "calcCondition",
	and: "calcAnd",
	or: "calcOr",
	not: "calcNot",
	on_error: "calcRecovery",
	literal: "calcConstant",
	const: "calcConstant"
}, vo = {
	then: "calcThen",
	else: "calcElse",
	fallback: "calcFallback"
}, yo = {
	eq: "=",
	ne: "≠",
	lt: "<",
	lteq: "≤",
	gt: ">",
	gteq: "≥",
	in: "∈",
	notin: "∉"
}, bo = {
	division_by_zero: "calcDivisionByZero",
	invalid_comparison: "calcInvalidComparison"
}, xo = {
	target_temperature: "setpoint",
	hvac_mode: "mode",
	is_on: "savedRequest",
	current_temperature: "currentTemperature"
}, So = (e, t) => Object.hasOwn(xo, t) ? e(xo[t]) : t;
function Co(e, t, n, r) {
	let { value: i } = e;
	return e.error ? t("calculationError") : i == null ? t("noData") : typeof i == "boolean" ? t(i ? "yes" : "no") : typeof i == "string" ? i : [typeof i == "number" ? n(i) : Array.isArray(i) ? i.map(n).join(" – ") : i, r].filter(Boolean).join(" ");
}
function wo(e) {
	if (e.field || e.label || e.weight != null || e.excluded || e.decisive || e.failure || e.branch) return !0;
	let t = e.operation.replace(/^item:/, "");
	return Object.hasOwn(_o, t) || t.startsWith("compare:");
}
function To(e, t, n, r) {
	let i = (e, r) => {
		if (!wo(e) && e.inputs.length === 1 || e.operation === "known" && !e.field && !e.weight && e.inputs.length === 1 && e.inputs[0].value == null) return i(e.inputs[0], r);
		let a = e.operation.replace(/^item:/, ""), o = a.startsWith("compare:") ? t("calcComparison", { operator: a.slice(8).split(",").map((e) => yo[e] ?? "").filter(Boolean).join(" ") }) : t(Object.hasOwn(_o, a) ? _o[a] : "calcStep"), s = e.field?.split(".").at(-1), c = e.operation === "report" ? e.label : [e.node_name, e.label || (s ? So(t, s) : "")].filter(Boolean).join(" · "), l = [
			e.weight == null ? "" : t("calcWeight", { weight: n(+(e.weight * 100).toFixed(2)) }),
			e.decisive ? t("calcDecisive") : "",
			e.excluded ? t("excluded") : "",
			e.branch && Object.hasOwn(vo, e.branch) ? t(vo[e.branch]) : "",
			e.failure && Object.hasOwn(bo, e.failure) ? t(bo[e.failure]) : ""
		].filter(Boolean);
		return F`<li class="diagnostic-step">
      <div class="diagnostic-fact">
        <span>${c || o}</span>
        ${e.value != null || e.error || e.field || e.excluded ? F`<strong>${Co(e, t, n, e.unit ?? (a === "const" || a === "literal" || a === "count" ? void 0 : r))}</strong>` : I}
      </div>
      ${l.length ? F`<div class="diagnostic-tags">${l.map((e) => F`<span>${e}</span>`)}</div>` : I}
      ${e.inputs.length ? F`<ul>${e.inputs.filter((e) => wo(e) || e.value != null || e.error || e.inputs.length).map((e) => i(e, r))}</ul>` : I}
    </li>`;
	};
	return F`<ul class="diagnostic-tree">${i(e, r)}</ul>`;
}
function Eo(e) {
	let t = e.inputs.flatMap(Eo);
	return e.weight != null || e.decisive || e.excluded ? [{
		...e,
		inputs: t
	}] : t;
}
function Do(e, t, n, r, i, a = !1) {
	let o = a && e?.detail ? Eo(e.detail) : [], s = a ? (e) => r(+e.toFixed(1)) : r, c = (e) => F`<ul class="diagnostic-sources">
    ${e.map((e) => F`<li>
      <div class="diagnostic-fact"><span>${e.label || e.node_name || n("calcStep")}</span>
        <strong>${Co(e, n, s, e.unit ?? i)}</strong></div>
      <div class="diagnostic-tags">
        ${e.weight == null ? I : F`<span>${n("calcWeight", { weight: r(+(e.weight * 100).toFixed(2)) })}</span>`}
        ${e.decisive ? F`<span>${n("calcDecisive")}</span>` : I}
        ${e.excluded ? F`<span>${n("excluded")}</span>` : I}
      </div>
      ${e.inputs.length ? F`<details><summary>${n("more")} · ${e.inputs.length}</summary>${c(e.inputs)}</details>` : I}
    </li>`)}
  </ul>`, l = (e) => To(e, n, s, i);
	return F`<section class="diagnostic-panel">
    ${e ? F`<div class="diagnostic-fact">
      <span>${t || n("calcResult")}</span><strong>${Co(e, n, s, i)}</strong>
    </div>` : I}
    ${e?.detail ? o.length ? F`${c(o)}
      <details class="diagnostic-trace"><summary>${n("calcDetails")}</summary>${l(e.detail)}</details>` : l(e.detail) : F`<p role="status">${n(e ? "noData" : "loading")}</p>`}
  </section>`;
}
var Oo = _`
  .diagnostic-panel { display: grid; gap: 8px; }
  .diagnostic-panel p { margin-block: 2px; }
  .diagnostic-sources { list-style: none; margin: 0; padding: 0; }
  .diagnostic-sources li { border-block-start: 1px solid var(--divider-color); padding-block: 10px; }
  .diagnostic-sources .diagnostic-sources { padding-inline-start: 16px; }
  .diagnostic-panel summary { padding-block: 10px; color: var(--primary-color); }
  .diagnostic-trace { border-block-start: 1px solid var(--divider-color); }
  .diagnostic-tree, .diagnostic-tree ul { list-style: none; padding: 0; margin: 0; }
  .diagnostic-tree ul { border-inline-start: 1px solid var(--divider-color); padding-inline-start: 10px; margin-inline-start: 4px; }
  .diagnostic-step { padding-block: 3px; }
  .diagnostic-fact { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; overflow-wrap: anywhere; }
  .diagnostic-fact strong { text-align: end; }
  .diagnostic-tags { display: flex; flex-wrap: wrap; gap: 4px; padding-block: 2px; }
  .diagnostic-tags span { border: 1px solid var(--divider-color); border-radius: 6px; padding: 1px 6px; color: var(--secondary-text-color); }
  .diagnostic-lock ha-icon { --mdc-icon-size: 17px; margin-inline-end: 4px; }
`;
// src/interval-labels.ts
function ko(e, t) {
	return Object.hasOwn(Ao, e) ? t(Ao[e]) : e.replaceAll("_", " ");
}
var Ao, jo = o((() => {
	Ao = {
		summer: "intervalSummer",
		winter: "intervalWinter",
		working_hours: "intervalWorking",
		after_hours: "intervalAfterHours",
		duty: "intervalDuty",
		break: "intervalBreak",
		heat: "hvacHeat",
		cool: "hvacCool",
		heat_cool: "hvacHeatCool",
		fan_only: "hvacFan",
		dry: "hvacDry",
		auto: "hvacAuto",
		off: "lightOff"
	};
}));
// src/interval-controls.ts
function Mo(e, t, n, r, i, a = /* @__PURE__ */ new Date()) {
	if (!e) return t("manual");
	if (!e.compatible) return t("intervalScheduleFallback");
	if (!e.next_change) return t("scheduled");
	let o = new Date(e.next_change);
	if (!Number.isFinite(+o)) return t("scheduled");
	let s = new Intl.DateTimeFormat("en-CA", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		timeZone: i
	}), c = (e) => {
		let t = s.formatToParts(e);
		return Date.parse([
			"year",
			"month",
			"day"
		].map((e) => t.find((t) => t.type === e)?.value).join("-"));
	}, l = (c(o) - c(a)) / 864e5;
	return t("intervalNext", {
		when: l === 0 || l === 1 ? t(l ? "intervalTomorrow" : "intervalToday") : new Intl.DateTimeFormat(r, {
			day: "numeric",
			month: "short",
			timeZone: i
		}).format(o),
		time: e.next_change.slice(11, 16),
		value: typeof e.next_value == "string" ? ko(e.next_value, t) : n(e.next_value)
	});
}
function No(e) {
	return F`<ha-icon class="interval-lock" icon="mdi:lock-outline" role="img"
    title=${e("intervalLocked")} aria-label=${e("intervalLocked")}></ha-icon>`;
}
function Po(e, t, n, r) {
	return F`<input type="checkbox" role="switch" aria-label=${e} .checked=${Vr(t)} ?disabled=${n}
    @change=${(e) => {
		let i = e.currentTarget;
		!n && i.checked !== t && r(i.checked);
	}}>`;
}
function Fo(e, t, n, r, i = !1, a = !1, o = !1) {
	return F`<button type="button" class="interval-action" aria-label=${e} title=${t} aria-haspopup="dialog"
    ?data-calendar=${o} ?data-active=${i} ?disabled=${a} @click=${r}>
    <ha-icon icon=${n} aria-hidden="true"></ha-icon></button>`;
}
function Io(e, t, n, r, i, a, o, s) {
	let c = t?.state, l = !c || c === "unknown" || c === "unavailable";
	if (e.startsWith("switch.")) return l ? F`<span class="interval-muted">${a("noData")}</span>` : F`<span class="interval-toggle">${i ? I : No(a)}
      ${Po(n, c === "on", !i, o)}</span>`;
	let u = t?.attributes.options, d = !i || l;
	return F`<span class="interval-select">
    ${r === void 0 ? F`<select aria-label=${n} ?disabled=${d} @change=${(e) => {
		let t = e.currentTarget.value;
		!d && t !== c && u?.includes(t) && o(t);
	}}>
      ${l || !u?.includes(c) ? F`<option selected>${l ? a("noData") : ko(c, a)}</option>` : I}
      ${u?.map((e) => F`<option value=${e} .selected=${Vr(e === c)}>${ko(e, a)}</option>`)}
    </select>` : F`<button type="button" class="interval-resident" aria-haspopup="dialog"
      aria-label=${n + " · " + r} ?disabled=${d} @click=${s}>
      <span>${r}</span>${d ? I : F`<ha-icon icon="mdi:chevron-down"></ha-icon>`}
    </button>`}
    ${d ? No(a) : I}
  </span>`;
}
var Lo = o((() => {
	R(), Ur(), jo();
}));
// src/v4-action-review.ts
Lo();
function Ro(e, t) {
	for (let [n, r] of Object.entries(t)) e.reviewed && e.reviewed[n] !== r && e.reviewRequired.add(n);
	e.reviewed = t;
}
// src/interval-styles.ts
R();
var zo = _`
  .interval-panel, .interval-control, .interval-menu {
    --line: color-mix(in srgb, var(--primary-text-color) 14%, var(--card-background-color));
    --surface: color-mix(in srgb, var(--primary-text-color) 5%, var(--card-background-color));
    --ink: color-mix(in srgb, var(--primary-color) 80%, var(--primary-text-color));
    --tint: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color));
    --muted: color-mix(in srgb, var(--primary-text-color) 72%, var(--card-background-color));
    --mdc-icon-size: 19px;
    color: var(--primary-text-color);
    font-size: 14px;
    line-height: 1.35;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .interval-control, .interval-toggle, .interval-toolbar, .interval-option,
  .interval-default, .interval-tools, .interval-choice, .interval-rule-summary {
    display: flex; align-items: center; gap: 6px;
  }
  .interval-control { min-height: 56px; padding-block: 4px; flex-wrap: wrap; }
  .interval-label { display: grid; flex: 1 1 110px; min-width: 0; gap: 3px; font-weight: 500; }
  .interval-control[data-stack] .interval-label { flex-basis: 100%; }
  .interval-control .interval-muted, .interval-panel .interval-muted { color: var(--muted); font-weight: normal; font-size: 12px; }
  .interval-lock { --mdc-icon-size: 17px; color: var(--muted); }
  .interval-control input[role=switch] {
    cursor: pointer; appearance: none; margin: 0; padding: 0; border: none; border-radius: 22px;
    width: 44px; height: 44px; color: var(--muted); background: transparent; display: grid; align-content: center;
  }
  .interval-control input[role=switch]::before {
    content: ""; width: 44px; height: 24px; box-sizing: border-box; border-radius: 16px;
    border: 1px solid currentColor; background: radial-gradient(circle at 11px center,currentColor 8px,transparent 8.6px) var(--surface);
  }
  .interval-control input[role=switch]:checked { color: var(--primary-color); }
  .interval-control input[role=switch]:checked::before { transform: scaleX(-1); background-color: var(--tint); }
  .interval-control input[role=switch]:disabled { cursor: default; color: var(--muted); opacity: 1; }
  .interval-control input[role=switch]:disabled::before { background-color: var(--line); border-color: var(--line); }
  .interval-control .interval-action, .interval-choice .interval-action {
    margin: 0; padding: 0; height: 44px; width: 44px; border-radius: 50%;
    border: 0; background: transparent; color: var(--muted); --mdc-icon-size: 21px;
  }
  .interval-control .interval-action:not([data-calendar]) { color: var(--ink); }
  .interval-action:is([data-active], :hover, :focus-visible) { background: var(--tint); color: var(--ink); }
  ha-dialog:has(.interval-menu[open]) .interval-action[data-open] { background: var(--ink); color: var(--card-background-color); }
  .interval-nav { margin: 0; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: transparent; }
  .interval-select { flex: 0 1 45%; min-width: 0; position: relative; }
  .interval-control[data-stack] .interval-select { flex: 1; }
  .interval-select :is(select, button) {
    display: flex; align-items: center; justify-content: space-between; text-align: start;
    box-sizing: border-box; margin: 0; width: 100%; min-height: 46px; border: none;
    border-bottom: 1px solid var(--muted); border-radius: 6px 6px 0 0;
    color: inherit; padding: 6px 10px; background: var(--surface); font: inherit;
  }
  .interval-select .interval-resident span { overflow-wrap: anywhere; }
  .interval-select :is(select, button):disabled {
    opacity: 1; color: var(--muted); border-bottom-style: dashed; padding-inline-end: 30px; cursor: default; appearance: none;
  }
  .interval-select .interval-lock { position: absolute; top: 50%; transform: translateY(-50%); inset-inline-end: 8px; }
  .interval-option { min-height: 56px; border-bottom: 1px solid var(--line); padding-block: 4px; flex-wrap: wrap; }
  .interval-option > :first-child { flex: 1; min-width: 0; font-weight: 500; }
  .interval-now { display: inline-block; margin-inline-start: 8px; padding: 3px 9px; border-radius: 14px;
    background: var(--tint); color: var(--ink); font-size: 12px; }
  .interval-option-edit, .interval-option-tools { flex: 1 0 100%; }
  .interval-option-edit > * { width: 100%; }
  .interval-panel :is(h3,p) { margin: 0; }
  .interval-panel [role=alert] { color: var(--error-color); }
  .interval-panel .interval-notice { padding: 10px; background: var(--surface); border-radius: 8px; }
  .interval-confirm {
    background: var(--card-background-color); color: var(--primary-text-color);
    width: fit-content; max-width: min(510px, calc(100vw - 32px)); box-sizing: border-box;
    border: 0; border-radius: 20px; padding: 22px; box-shadow: 0 8px 32px #0003;
    font: inherit; white-space: normal; text-align: start;
  }
  .interval-confirm::backdrop { background: rgb(0 0 0 / 32%); }
  .interval-confirm p { margin: 0 0 20px; font-size: 17px; line-height: 1.4; font-weight: 500; overflow-wrap: anywhere; }
  .interval-confirm .interval-toolbar { gap: 10px; }
  .interval-confirm ha-button[appearance=outlined]::part(base) { color: var(--primary-text-color); }
  .interval-confirm .interval-danger::part(base) {
    color: color-mix(in srgb, var(--error-color) 75%, var(--primary-text-color));
    background: color-mix(in srgb, var(--error-color) 10%, transparent);
  }
  @media (max-width: 540px) {
    .interval-confirm .interval-toolbar { align-items: stretch; flex-direction: column; }
    .interval-confirm ha-button::part(base) { width: 100%; min-height: 44px; }
  }
  .interval-choice small { display: block; color: var(--warning-color); }
  .interval-panel[data-editor=options] > ha-button { justify-self: start; }
  .interval-access-tree, .interval-access-tree ul { list-style: none; margin: 0; padding-inline-start: 12px; }
  .interval-access-tree { padding-inline-start: 0; }
  .interval-access-tree ha-select { flex-basis: 100%; }
  .interval-access-tree small { flex-basis: 100%; }
  .interval-menu {
    position: fixed; inset: auto; width: min(324px, calc(100vw - 16px)); max-width: none;
    box-sizing: border-box; max-height: calc(100dvh - 16px); overflow: auto;
    padding: 6px; margin: 0; background: var(--card-background-color);
    border-radius: 14px; border: 1px solid var(--line); box-shadow: 0 6px 24px #10223532;
  }
  .interval-menu::backdrop { background: transparent; }
  .interval-menu .interval-panel { gap: 0; }
  .interval-menu h3 { font-weight: 500; font-size: 12px; padding: 10px 8px 4px;
    margin-top: 3px; color: var(--muted); border-top: 1px solid var(--line); }
  .interval-choice { gap: 0; border-radius: 9px; }
  .interval-choice:is([data-selected],:hover) { background: var(--tint); color: var(--ink); }
  .interval-choice[data-selected] { font-weight: 500; }
  .interval-choice button:first-child, .interval-menu .interval-create, .interval-tools button {
    display: flex; justify-content: flex-start; align-items: center; padding: 6px 10px;
    border: 0; background: transparent; min-height: 44px; margin: 0;
    text-align: start; font: inherit; color: inherit; gap: 10px; overflow-wrap: anywhere;
  }
  .interval-choice button:first-child { flex: 1; }
  .interval-choice button:first-child > span:first-child { flex: 0 0 19px; }
  .interval-choice button:disabled { opacity: .8; cursor: default; }
  .interval-menu .interval-create, .interval-tools button { color: var(--ink); font-weight: 500; }
  .interval-menu-back:not(:focus-visible) { position: absolute; width: 1px; height: 1px; min-height: 0; margin: 0; padding: 0; clip-path: inset(50%); }
  .interval-panel, .interval-preview, .interval-program { display: grid; gap: 10px; grid-template-columns: minmax(0,1fr); }
  .interval-panel { container: intervals / inline-size; }
  .interval-panel > *, .interval-panel ha-input { min-width: 0; }
  .interval-tools { justify-content: space-between; flex-wrap: wrap; }
  .interval-tools button { padding-inline: 4px; gap: 5px; }
  .interval-tools button:hover, .interval-menu .interval-create:hover { background: var(--tint); }
  .interval-graph { display: grid; align-content: center; min-height: 260px; }
  .interval-graph > p { color: var(--muted); text-align: center; padding: 20px; }
  .interval-graph[aria-busy=true] .interval-preview { opacity: .6; }
  .interval-preview { background: color-mix(in srgb, var(--surface) 68%, var(--card-background-color));
    border-radius: 12px; padding: 12px; gap: 3px; }
  .interval-legend { display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 12px; margin-bottom: 7px; }
  .interval-legend span, .interval-rule-summary strong { display: inline-flex; align-items: center; gap: 6px; }
  .interval-legend i, .interval-dot { display: inline-block; flex: 0 0 11px; width: 11px; height: 11px;
    border-radius: 3px; background: var(--interval-color); }
  .interval-day summary { display: grid; grid-template-columns: 2.2em minmax(0,1fr); gap: 4px; align-items: center;
    cursor: pointer; list-style: none; min-height: 25px; font-size: 12px; color: var(--muted); }
  .interval-day summary::-webkit-details-marker { display: none; }
  .interval-day[data-today] summary { color: var(--ink); font-weight: 650; }
  .interval-day ul { padding-inline-start: 3em; margin-block: 0 6px; }
  .interval-strip { position: relative; height: 13px; background: var(--line); border-radius: 4px; }
  .interval-strip i { position: absolute; height: 100%; background: var(--interval-color); }
  .interval-strip i:first-child { border-radius: 4px 0 0 4px; }
  .interval-strip i:last-of-type { border-top-right-radius: 4px; border-bottom-right-radius: 4px; }
  .interval-strip::after { content: ""; position: absolute; inset: 0; pointer-events: none;
    background: repeating-linear-gradient(to right, transparent 0 calc(25% - 1px), #ffffff70 calc(25% - 1px) 25%); }
  .interval-strip b { position: absolute; top: -2px; bottom: -3px; width: 2px;
    background: var(--primary-text-color); z-index: 1; }
  .interval-strip b::before { content: ""; position: absolute; width: 6px; height: 6px;
    background: inherit; top: -2px; left: -2px; border-radius: 50%; }
  .interval-axis { display: flex; justify-content: space-between; padding-inline-start: 30px; font-size: 12px; color: var(--muted); }
  .interval-default { gap: 12px; }
  .interval-default > :last-child { flex: 1; }
  .interval-program :is(select,input) {
    box-sizing: border-box; width: 100%; min-width: 0; min-height: 44px; border: 1px solid var(--line);
    margin: 0; padding: 6px 9px; border-radius: 6px; background: var(--card-background-color);
    font: inherit; color: var(--primary-text-color);
  }
  .interval-program :is(select,input):disabled { appearance: none; opacity: 1; color: var(--muted); cursor: default; }
  .interval-value { position: relative; min-width: 0; max-width: 100%; }
  .interval-value .interval-dot { position: absolute; inset-inline-start: 11px; top: calc(50% - 5px); pointer-events: none; }
  .interval-value select { padding-inline-start: 33px; font-weight: 500; }
  .interval-rule { display: grid; gap: 10px; grid-template-columns: minmax(0,1fr); border: 1px solid var(--line);
    border-radius: 9px; min-width: 0; padding: 10px; }
  .interval-rule[data-open] { border-color: var(--primary-color); }
  .interval-rule[data-disabled] .interval-rule-summary { color: var(--muted); }
  .interval-program .interval-rule-summary { flex-wrap: wrap; overflow-wrap: anywhere;
    background: none; text-align: start; margin: 0; padding: 0; border: none; font: inherit; gap: 8px; }
  .interval-rule-summary strong { font-weight: 550; }
  .interval-rule-summary ha-icon { --mdc-icon-size: 16px; }
  .interval-week-chips { display: flex; gap: 4px; flex: 1 0 100%; }
  .interval-week-chips span { min-width: 0; width: 29px; line-height: 26px; text-align: center;
    border-radius: 5px; border: 1px solid var(--line); color: var(--muted); font-size: 12px; }
  .interval-week-chips span[data-set] { color: var(--ink); background: var(--tint); border-color: var(--primary-color); }
  .interval-toolbar { justify-content: flex-end; flex-wrap: wrap; gap: 4px; }
  .interval-edit-tools > :first-child { margin-inline-end: auto; }
  .interval-edit-tools > :last-child { color: var(--error-color); }
  .interval-edit-tools ha-button::part(base) { min-width: 40px; padding: 0; }
  .interval-edit-tools ha-button:is(:first-child,:last-child)::part(base) { border: 1px solid var(--line); border-radius: 6px; }
  .interval-add::part(base) { width: 44px; height: 44px; padding: 0; border-radius: 7px; }
  .interval-program:has(.interval-rule[data-open]) { scroll-padding-bottom: 60px; }
  .interval-rule[data-open] { scroll-margin-block: 8px 56px; }
  .interval-edit-tools > :is(.interval-value,ha-input) { flex: 1 0 130px; }
  .interval-form { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
  .interval-form > *, .interval-default > * { min-width: 0; }
  .interval-end { grid-column: 1/-1; }
  .interval-week > span, .interval-form label > span { display: flex; justify-content: space-between;
    color: var(--muted); padding-block: 3px; font-size: 12px; }
  .interval-form .interval-duration { color: var(--ink); font-weight: 550; }
  .interval-days { display: grid; grid-template-columns: repeat(7,minmax(0,1fr)); gap: 4px; }
  .interval-days button { min-width: 0; margin: 0; padding: 0; border: 1px solid var(--line); min-height: 44px;
    background: var(--card-background-color); border-radius: 6px; font-size: 13px; font-weight: 500; }
  .interval-days button[aria-pressed=true] { background: var(--ink); border-color: var(--ink); color: var(--card-background-color); }
  @container intervals (max-width: 445px) {
    .interval-edit-tools > :is(.interval-value,ha-input) { order: 1; flex-basis: 100%; }
    .interval-toolbar.interval-edit-tools { gap: 3px; }
  }
  @container intervals (min-width: 475px) {
    .interval-form:has(.interval-end) { grid-template-columns: 1fr 1fr 1.65fr; }
    .interval-end { grid-column: auto; }
  }
`;
R(), qr();
var Bo = class extends Ue {
	config;
	host;
	client;
	localNavigation = {
		path: [],
		view: "map",
		filters: /* @__PURE__ */ new Map()
	};
	get navigation() {
		return this.client?.navigation ?? this.localNavigation;
	}
	navigate(e) {
		this.blockSelection = void 0, this.client?.navigate ? this.client.navigate(e) : this.localNavigation = {
			...this.localNavigation,
			...e
		}, this.requestUpdate();
	}
	renderedLocation;
	expandedGroups = /* @__PURE__ */ new Set();
	tablePath = "";
	revealTableFocus = !1;
	get locale() {
		return this.host?.locale ?? { language: this.host?.language };
	}
	get displayHost() {
		let e = this.client?.entityStates?.();
		return e ? {
			...this.host,
			states: e
		} : this.host;
	}
	get t() {
		return Yr(this.locale.language);
	}
	compact(e) {
		return Qr(+e.toFixed(1), this.locale);
	}
	show(e) {
		return typeof e == "boolean" ? this.t(e ? "lightOn" : "lightOff") : Array.isArray(e) ? e.map((e) => this.show(e)).join(" – ") : typeof e == "number" ? Qr(+e.toFixed(2), this.locale) : String(e ?? "—");
	}
	dialog;
	maintenancePanel;
	stopLock;
	lockNode;
	maintenanceRequest = 0;
	devicePanel;
	groupDetails;
	climateGroup;
	lightGroup;
	settingsOpen = !1;
	message = "";
	scheduleConflict;
	directory;
	epoch = 0;
	static styles = [
		ba,
		Bi,
		_i,
		Di,
		Ua,
		Xa,
		sa,
		Oo,
		zo,
		bi,
		_`
    :host {
      container-name: operator-directory operator-map;
      display: block;
      color: var(--primary-text-color);
      --border: var(--divider-color);
    }
    ha-card {
      padding: 12px;
    }
    /* HA transitions padding by default, moving the header during a view change. */
    :host > ha-card { transition-property: background-color, box-shadow; }
    ha-card.map-screen {
      padding: 0;
      border: 0;
      border-radius: 0;
      box-shadow: none;
    }
    .map-status { padding-inline: 12px; }
    header,
    section,
    .row,
    .flex {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    header {
      margin-bottom: 10px;
    }
    section,
    .row {
      padding: 8px;
      border-bottom: 1px solid var(--divider-color);
    }
    .name {
      flex: 1;
      min-width: 125px;
    }
    .directory.blocks-toolbar { display: block; margin: -4px -4px 10px; }
    .workspace-header .block-group-heading {
      background: var(--paper); border: 0; box-shadow: inset 0 0 0 1px var(--primary-color);
      padding: 0; flex-wrap: nowrap; gap: 0;
    }
    .workspace-header .block-group-heading h2 {
      font-size: .875rem; font-weight: 700; padding-inline: 13px; line-height: 44px;
      overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
    }
    .workspace-header .entries { flex: none; flex-wrap: nowrap; }
    .workspace-header .entries ha-button { width: 44px; --ha-button-height: 44px; --wa-form-control-padding-inline: 0; }
    .workspace-header .entries ha-button::part(base) { width: 44px; color: var(--primary-text-color); }
    .workspace-header .entries ha-icon { width: 20px; height: 20px; --mdc-icon-size: 20px; }
    button,
    select,
    input {
      min-height: 34px;
      margin: 2px;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      border-radius: 8px;
      color: inherit;
      padding: 4px 9px;
    }
    button,
    select {
      cursor: pointer;
    }
    button.active {
      background: var(--primary-color);
      color: var(--text-primary-color);
    }
    button:disabled {
      opacity: 0.45;
    }
    .lit {
      color: #b57c00;
    }
    h3 {
      margin: 6px;
    }
    small {
      color: var(--secondary-text-color);
    }
    summary {
      cursor: pointer;
    }
    .button-accessible-name {
      position: absolute;
      width: 1px;
      height: 1px;
      clip-path: inset(50%);
      overflow: hidden;
    }
    .settings {
      margin-inline-start: auto;
    }
    .device-panel { display: grid; gap: 12px; }
    .device-location { color: var(--secondary-text-color); margin: 0 4px; }
    .device-details section { display: grid; gap: 6px; padding: 4px; border: 0; }
    .device-details section + section { border-top: 1px solid var(--divider-color); padding-top: 10px; }
    .device-details h3 { margin: 0 0 2px; }
    .device-detail-fact, .device-detail-action { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .device-detail-row { min-width: 0; padding-block: 3px; }
    .device-detail-fact[data-alert] { color: var(--error-color); }
    .device-sheet, .device-sheet section, .device-sheet .group-setting { min-width: 0; }
    .device-climate { display: grid; justify-items: center; gap: 12px; padding: 8px 12px 12px; }
    .device-climate ha-state-control-climate-temperature { width: min(100%, 320px); }
    .device-climate hui-card-features { width: 100%; min-width: 0; }
    .device-sheet .device-light { display: flex; flex-wrap: nowrap; gap: 12px; min-height: 62px; }
    .device-light .interval-label { font-size: 1rem; font-weight: 500; }
    .device-light .interval-muted { font-size: .875rem; font-weight: 400; }
    .device-light .bulb {
      display: grid; place-items: center; flex: none; width: 44px; height: 44px; border-radius: 50%;
      background: var(--surface); color: var(--muted);
    }
    .device-light .bulb[data-on] {
      color: var(--state-light-active-color, var(--primary-color));
      background: color-mix(in srgb, currentColor 16%, var(--card-background-color));
    }
    .device-sheet .device-detail-fact { min-height: 40px; }
    .device-sheet .device-detail-fact > span:first-child { display: inline-flex; align-items: center; gap: 12px; }
    .device-sheet .device-detail-fact ha-icon { --mdc-icon-size: 21px; }
    .device-sheet .device-detail-fact[data-ok] ha-icon { color: var(--success-color); }
    .device-page-link { display: grid; place-items: center; width: 44px; height: 44px; color: var(--secondary-text-color); }
    .device-page-link ha-icon { --mdc-icon-size: 21px; }
    .group-details .device-detail-fact { padding-block: 4px; }
    .group-details .device-detail-fact ha-icon { --mdc-icon-size: 18px; margin-inline-end: 8px; }
    .group-setting + .group-setting { border-top: 1px solid var(--divider-color); }
    .group-setting small { display: block; }
    :is(.group-light, .group-climate) { display: grid; gap: 12px; }
    .group-climate { align-content: start; }
    :is(.group-light, .group-climate) > section { display: grid; gap: 8px; padding: 0; border: 0; }
    :is(.group-light, .group-climate) :is(h3, h4, p, dl) { margin: 0; }
    .group-action-footer { display: flex; justify-content: flex-end; gap: 8px; }
    :is(.light-recipients, .climate-recipients) { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
    :is(.light-recipient, .climate-recipient) { display: grid; gap: 6px; padding: 6px; border-block-start: 1px solid var(--divider-color); }
    .light-recipient-location { margin-inline: 8px; }
    .light-recipient-control { display: grid; gap: 4px; }
    .light-recipient-control small { margin-inline: 8px; }
    :is(.light-recipient-request, .climate-recipient-heading) { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    :is(.light-recipient-actual, .climate-actual) { padding-inline: 8px; display: grid; gap: 2px; color: var(--secondary-text-color); }
    :is(.group-light, .group-climate) dl > div { display: flex; justify-content: space-between; gap: 8px; }
    .climate-saved { padding-inline: 8px; font-variant-numeric: tabular-nums; }
    .climate-saved dd { font-weight: 600; }
    .climate-fields { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); }
    .climate-fields > * { min-width: 0; }
    :is(.group-light, .group-climate) summary { padding-block: 8px; }
    :is(.light-exclusion, .climate-exclusion) { color: var(--error-color); }
    .view-settings label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
  `
	];
	placeholder() {
		return F`<ha-card>${this.t(this.client?.error || "connecting")}</ha-card>`;
	}
	setDisplayConfig(e) {
		this.config = e, this.resetNavigation(), this.connect();
	}
	resetNavigation() {
		this.localNavigation = {
			path: [],
			view: this.config?.view ?? "map",
			filters: /* @__PURE__ */ new Map()
		}, this.expandedGroups.clear(), this.tablePath = "";
	}
	set hass(e) {
		let t = this.host?.connection !== e.connection || this.host?.connected !== e.connected;
		this.host = e, t && this.connect(), this.requestUpdate();
	}
	connectedCallback() {
		super.connectedCallback(), this.blockResize.observe(this), this.connect();
	}
	disconnectedCallback() {
		this.blockResize.disconnect(), this.blockSelection = void 0, this.dialog?.interval?.detach(), this.client?.close(), super.disconnectedCallback();
	}
	updated() {
		let e = this.renderedLocation;
		this.renderedLocation = void 0, e && this.client === e.client && e.client.location?.(e.path, e.view, e.visible), this.revealTableFocus && (this.revealTableFocus = !1, this.renderRoot.querySelector(".operator-directory tr[aria-current=\"location\"] > th")?.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		}));
	}
	connect() {
		this.client?.close(), this.client = void 0, this.directory = void 0, this.clear(), this.config && this.host && this.isConnected && (this.client = this.createData(this.host, () => {
			let e = this.dialog?.interval;
			if (this.directory !== this.client?.directory) {
				let t = this.directory;
				if (this.directory = this.client?.directory, this.directory && !this.client?.navigation) {
					let e = this.localNavigation.path;
					for (; e.length && !this.directory.nodes[e.at(-1)];) e.pop();
				}
				let n = this.climateGroup, r = this.lightGroup, i = this.directory && t?.revision[0] === this.directory.revision[0], a = t?.revision[2] !== this.directory?.revision[2] || t?.access_verified !== this.directory?.access_verified;
				if ((!i || a) && (this.blockSelection = void 0), e) e.sync() || this.clear();
				else if ((r || n) && this.directory && qa(this.directory.nodes, this.navigation.filters).size) this.clear();
				else if ((r || n) && i) {
					let e = r ?? n;
					if (!this.directory?.nodes[e.args.root]) {
						this.clear();
						return;
					}
					let i = [...e.preview?.recipients ?? [], ...e.preview?.unavailable ?? []].some(({ thing_id: e, control_id: t, settings: n }) => {
						let r = this.directory?.nodes[e], i = r?.group_settings?.[t];
						return !r?.readable || Object.keys(n).some((e) => !Object.hasOwn(i ?? {}, e));
					});
					i || t?.access_verified !== this.directory.access_verified ? (e.result = void 0, this.devicePanel = void 0) : this.devicePanel && this.refreshDevice(this.devicePanel), (this.climateGroup === e || this.lightGroup === e) && this.loadActionGroup(e, i || t?.access_verified !== this.directory.access_verified);
				} else if (this.lockNode) i && this.directory?.nodes[this.lockNode]?.readable || this.clear();
				else if (this.maintenancePanel) {
					if (!i || !this.directory?.admin) this.clear();
					else if (t && (t.revision[1] !== this.directory.revision[1] || a || t.readonly !== this.directory.readonly || t.account_revision !== this.directory.account_revision)) {
						let e = this.maintenancePanel, t = ++this.maintenanceRequest;
						this.run("maintenance", {}, (n) => {
							t === this.maintenanceRequest && this.maintenancePanel === e && this.directory && e.update(n, this.directory);
						});
					}
				} else this.devicePanel && this.directory && t?.revision[0] === this.directory.revision[0] ? this.refreshDevice(this.devicePanel) : this.groupDetails && this.directory?.nodes[this.groupDetails.id]?.readable && t?.revision[0] === this.directory.revision[0] ? this.loadGroupDetails(this.groupDetails) : (!this.settingsOpen && !this.dialog || !i || this.dialog && a) && this.clear();
				if (!t && this.directory && !this.dialog) {
					let e = this.client?.interval?.resume(() => this.requestUpdate(), () => this.closeOperatorDialog());
					e && (this.open("", () => F``), this.dialog.interval = e, e.start());
				}
			} else e && !e.sync() && this.clear();
			if (this.client?.readPreview) {
				let e = this.climateGroup ?? this.lightGroup, t = this.client.readPreview();
				e && t && t !== e.preview && this.setPreview(e, t);
			}
			this.requestUpdate();
		}), this.client?.start());
	}
	clear() {
		this.blockSelection = void 0, this.epoch++, this.client?.clearPanels?.(), this.stopLock?.(), this.stopLock = void 0, this.lockNode = void 0, this.dialog?.interval?.dispose(), this.dialog = void 0, this.maintenancePanel = void 0, this.devicePanel = void 0, this.groupDetails = void 0, this.climateGroup = void 0, this.lightGroup = void 0, this.settingsOpen = !1, this.message = "", this.scheduleConflict = void 0, this.requestUpdate();
	}
	open = (e, t, n, r) => {
		this.epoch++, this.stopLock?.(), this.stopLock = void 0, this.lockNode = void 0, this.maintenancePanel = void 0, this.devicePanel = void 0, this.groupDetails = void 0, this.climateGroup = void 0, this.lightGroup = void 0, this.settingsOpen = !1, this.dialog?.interval?.dispose(), this.dialog = {
			title: e,
			content: t,
			opener: n,
			back: r
		}, this.message = "", this.scheduleConflict = void 0, this.requestUpdate();
	};
	async openInterval(e, t, n) {
		let r = this.client?.interval;
		if (!r) return;
		let i = this.groupDetails, a = this.devicePanel, o = this.settingsOpen, s = n?.getAttribute("aria-label"), c = () => {
			s && this.updateComplete.then(() => {
				let e = this.renderRoot.querySelector(`[aria-label="${CSS.escape(s)}"]`);
				if (!e) return;
				let t = () => {
					e.isConnected && !this.dialog && (e.scrollIntoView({
						block: "nearest",
						behavior: "instant"
					}), e.focus({ preventScroll: !0 }));
				}, r = e.closest("ha-dialog");
				r && n !== e ? r.addEventListener("after-show", t, { once: !0 }) : t();
			});
		}, l = this.lightGroup, u = this.climateGroup, d = this.directory?.revision[0], f = () => {
			if (this.directory?.revision[0] !== d) return;
			i && this.directory?.nodes[i.id]?.readable && (this.groupDetails = i, this.loadGroupDetails(i)), a && this.directory?.nodes[a.id]?.readable && (this.devicePanel = a, this.refreshDevice(a));
			let e = l ?? u;
			e && this.directory?.nodes[e.args.root]?.readable && (this.lightGroup = l, this.climateGroup = u, this.loadActionGroup(e, !0)), this.settingsOpen = o, this.requestUpdate(), c();
		}, p = this.epoch, m;
		try {
			m = await r.open(e, () => this.requestUpdate(), () => this.closeOperatorDialog(!0), t);
		} catch {
			p === this.epoch && (this.message = this.t("changeFailed"), this.requestUpdate());
			return;
		}
		p !== this.epoch || !m.sync() ? m.dispose() : (this.open("", () => F``, n, f), this.dialog.interval = m, this.dialog.group = i, this.dialog.device = a, m.start());
	}
	closeOperatorDialog(e = !1) {
		let t = this.dialog;
		t && (this.clear(), this.client?.details && (this.client.details = void 0, this.client.select()), e && t.back ? t.back() : this.updateComplete.then(() => {
			t.opener?.isConnected && t.opener.focus({ preventScroll: !0 });
		}));
	}
	run = async (e, t, n) => {
		let r = this.client, i = this.epoch;
		e !== "maintenance" && (this.message = "", this.scheduleConflict = void 0);
		try {
			let a = await r.request(e, t);
			if (r !== this.client || i !== this.epoch) return;
			if (n && n(a), !n) {
				let e = (a?.results ?? [a]).filter((e) => e?.status && e.status !== "accepted");
				!e.length && this.dialog && this.closeOperatorDialog(!0), this.message = e.length ? this.t("rejectedFields", { fields: e.map((e) => [
					e.thing_id,
					e.control_id,
					...Object.keys(e.rejected ?? {})
				].filter(Boolean).join(" ")).join(", ") }) : this.t("saved");
			}
		} catch (n) {
			r === this.client && i === this.epoch && n?.name !== "AbortError" && (this.scheduleConflict = n?.message === "stale_review" && (e === "schedule" || e === "catalog") ? { id: e === "catalog" && "id" in t && typeof t.id == "string" ? t.id : void 0 } : void 0, this.message = this.scheduleConflict ? this.t("scheduleReviewConflict") : e === "grant" && n?.message === "stale_review" ? this.t("accessReviewConflict") : n?.message ?? this.t("changeFailed"));
		}
		this.requestUpdate();
	};
	openDevice = (e, t, n) => {
		if (!this.directory?.nodes[e]?.readable) return;
		this.clear();
		let r = this.devicePanel = {
			kind: "controls",
			id: e,
			entity: t,
			previous: n
		};
		this.loadDevice(r);
	};
	openDeviceDetails = (e, t, n, r) => {
		if (!this.directory?.nodes[e]?.readable) return;
		this.clear();
		let i = this.devicePanel = {
			kind: "details",
			id: e,
			entity: n,
			opener: r ?? t?.currentTarget
		};
		this.loadDeviceDetails(i);
	};
	refreshDevice(e) {
		this.directory?.nodes[e.id]?.readable ? e.kind === "details" ? this.loadDeviceDetails(e) : this.loadDevice(e) : this.clear();
	}
	async backToDeviceDetails(e, t) {
		this.devicePanel = e, this.requestUpdate(), this.loadDeviceDetails(e), await this.updateComplete, this.devicePanel === e && t && this.renderRoot.querySelector(`[data-device-control="${CSS.escape(t)}"] :is(ha-button, button)`)?.focus();
	}
	async closeDevice() {
		let e = this.devicePanel, t = e?.kind === "details" ? e.opener : e?.previous?.opener;
		this.clear(), await this.updateComplete, !this.devicePanel && t?.isConnected && t.focus({ preventScroll: !0 });
	}
	async loadDevice(e) {
		let t = this.directory, n = t?.nodes[e.id];
		if (!t || !n?.readable) {
			this.clear();
			return;
		}
		let r = Object.values(n.readouts ?? {}), i = Ma(n, this.t), a = e.entity ?? (i.length === 1 ? i[0].entity : void 0), o = Object.values(n.controls).find((e) => e.entity_id === a), s = o ?? r.find((e) => e.entity_id === a);
		if (!s) {
			e.previous ? this.backToDeviceDetails(e.previous) : !e.entity && !e.key ? this.openDeviceDetails(e.id) : this.clear();
			return;
		}
		let c = t.access_verified ? o?.writable_fields ?? [] : [], l = Object.fromEntries(c.map((e) => [e, { editable: !0 }])), u = r.filter((e) => e !== s).map((e) => ({
			entity: e.entity_id,
			name: e.label
		})), d = JSON.stringify([
			s.entity_id,
			s.label,
			c,
			u
		]);
		if (e.key !== d) {
			e.key = d, e.main = void 0, e.rows = void 0, e.unavailable = !1, this.requestUpdate();
			try {
				let [t, n] = await Promise.all([ka(s.entity_id, {
					fields: l,
					readingLabel: s.label
				}, this.t), u.length ? Aa(u) : void 0]);
				if (this.devicePanel !== e || e.key !== d) return;
				e.main = t?.main, e.rows = n ? [...n.values()] : void 0, e.unavailable = !t;
			} catch {
				if (this.devicePanel !== e || e.key !== d) return;
				e.unavailable = !0;
			}
			this.requestUpdate();
		}
	}
	renderDevice(e) {
		if (!e.main) return F`<p role="status">${e.unavailable ? this.t("deviceCardUnavailable") : this.t("loading")}</p>`;
		e.main.hass = this.host;
		for (let t of e.rows ?? []) t.hass = this.host;
		let t = Object.entries(this.directory.nodes[e.id].controls).filter(([, t]) => !e.entity || t.entity_id === e.entity).flatMap(([t, n]) => this.settingLocks(e.id, t, n)), n = this.client?.interval && Object.values(this.directory.nodes[e.id].controls).filter((t) => !e.entity || t.entity_id === e.entity).flatMap((t) => this.intervalButtons(e.id, t));
		return F`<div class="device-panel">
      ${e.main}
      ${t}
      ${n || I}
      ${e.rows?.length ? F`<ha-card>${e.rows}</ha-card>` : I}
    </div>`;
	}
	async loadDeviceDetails(e) {
		if (this.client?.deviceActions) return this.loadDeviceSheet(e);
		let t = this.directory, { state: n, settings: r, diagnostics: i } = Na(t.nodes[e.id], this.displayHost, t.access_verified, this.t), a = [
			...n,
			...r,
			...i
		], o = JSON.stringify(a);
		if (e.key !== o) {
			e.key = o, e.rows = void 0;
			try {
				let t = await Aa(a);
				if (e.key !== o) return;
				e.rows = t;
			} catch {
				if (e.key !== o) return;
				e.rows = void 0;
			}
			this.devicePanel === e && this.requestUpdate();
		}
	}
	detailRow(e, t) {
		let n = this.host, r = this.displayHost.states[t.entity], i = t.attribute ? r?.attributes[t.attribute] : r?.state, a = t.attribute ? n.config?.unit_system?.temperature : r?.attributes.unit_of_measurement, o = t.attribute && i == null ? void 0 : e.rows?.get(wa(t));
		return o && (o.hass = n), F`<div class="device-detail-row">${o ?? F`<div class="device-detail-fact"><span>${t.name}</span>
      <span>${i == null || i === "unknown" || i === "unavailable" ? this.t("noData") : [this.show(i), a].filter(Boolean).join(" ")}</span>
    </div>`}</div>`;
	}
	sheetLayout(e) {
		let t = this.directory;
		return ja(t.nodes[e.id], this.displayHost, t.access_verified && !t.readonly, e.entity);
	}
	async loadDeviceSheet(e) {
		let { primary: t, settings: n, readings: r, diagnostics: i, sensors: a } = this.sheetLayout(e), o = [
			...r,
			...i,
			...n.filter((e) => !this.client?.interval?.field({ entity_id: e.entity }))
		], s = [...t.filter((e) => e.entity.startsWith("climate.")).map((e) => ({
			entity: e.entity,
			options: {
				fields: Object.fromEntries(e.fields.map((e) => [e, { editable: !0 }])),
				controlLabel: e.label
			}
		})), ...a.map((e) => ({
			entity: e.entity,
			options: { readingLabel: e.name }
		}))], c = JSON.stringify([o, s]);
		if (e.key === c) return;
		e.key = c, e.cards = void 0, e.rows = void 0;
		let l = /* @__PURE__ */ new Map(), u = t.filter((e) => e.entity.startsWith("climate.")).length > 1, [d] = await Promise.all([Aa(o).catch(() => void 0), ...s.map(async ({ entity: e, options: t }) => {
			let n = await Oa(e, t, this.t, u).catch(() => void 0);
			n && l.set(e, n);
		})]);
		e.key === c && (e.cards = l, e.rows = d, this.devicePanel === e && this.requestUpdate());
	}
	deviceLight(e, t) {
		let { key: n, entity: r, label: i, fields: a } = t, o = this.displayHost.states[r]?.state, s = o === "on", c = s || o === "off", l = this.client.deviceActions, u = !c || !a.includes("is_on") || !!e.pending?.has(n);
		return F`<label class="device-light interval-control">
      <span class="bulb" ?data-on=${s}><ha-icon icon=${s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon></span>
      <span class="interval-label">${i}<small class="interval-muted">${c ? this.t(s ? "lightOn" : "lightOff") : this.t("noData")}</small></span>
      ${a.includes("is_on") ? I : No(this.t)}
      ${Po(i, s, u, async (t) => {
			if (!(u || e.pending?.has(n) || this.devicePanel !== e)) {
				(e.pending ??= /* @__PURE__ */ new Set()).add(n), e.failure = void 0, this.requestUpdate();
				try {
					await l.setLight(e.id, n, t);
				} catch {
					e.failure = n;
				} finally {
					e.pending.delete(n), this.requestUpdate();
				}
			}
		})}
    </label>${e.failure === n ? F`<small role="alert">${this.t("changeFailed")}</small>` : I}`;
	}
	renderDeviceSheet(e) {
		let t = this.directory.nodes[e.id], { primary: n, settings: r, readings: i, diagnostics: a, sensors: o } = this.sheetLayout(e), s = (t) => {
			let n = e.cards?.get(t);
			return n ? n(this.host) : F`<p role="status">${this.t(e.cards ? "deviceCardUnavailable" : "loading")}</p>`;
		}, c = (n, r = !1) => {
			let i = t.controls[n];
			return F`${this.settingLocks(e.id, n, i)}
        ${this.client?.interval ? this.intervalButtons(e.id, i, r ? n : void 0) : this.scheduleButtons(e.id, n, i)}`;
		}, l = this.deviceAlerts(e.id), u = this.presetButtons(e.id), d = (t) => this.detailRow(e, t), f = n.length || o.length, p = n.length === 1 && n[0].entity.startsWith("light."), m = r.length || u !== I;
		return F`<div class="device-panel device-details device-sheet">
      ${f ? F`<section>${n.map((t) => F`<div class="group-setting" data-device-control=${t.entity}>
        ${t.entity.startsWith("light.") ? this.deviceLight(e, t) : s(t.entity)}
        ${c(t.key)}</div>`)}
        ${o.map((e) => s(e.entity))}
        ${p ? i.map(d) : I}
      </section>` : I}
      ${i.length && !p ? F`<section>
        <h3>${this.t(n.length ? "actualState" : "readings")}</h3>${i.map(d)}
      </section>` : I}
      ${m ? F`<section><h3>${this.t("settings")}</h3>
        ${r.map((e) => {
			let t = !!this.client?.interval?.field({ entity_id: e.entity });
			return F`<div class="group-setting">${t ? I : d(e)}${c(e.key, t)}</div>`;
		})}${u}</section>` : I}
      ${a.length || l.length ? F`<section class="device-detail-section"><h3>${this.t("diagnostics")}</h3>
        ${a.map(d)}${l.map(({ label: e, reading: t }) => {
			let n = !t.error && t.value === !1, r = t.error || t.value === !0;
			return F`<div class="device-detail-fact" ?data-alert=${r} ?data-ok=${n}>
            <span><ha-icon icon=${n ? "mdi:check-circle-outline" : r ? "mdi:alert-circle-outline" : "mdi:information-outline"}></ha-icon>${e}</span>
            <span>${t.error ? this.t("calculationError") : t.unavailable ? this.t("noData") : typeof t.value == "boolean" ? this.t(t.value ? "yes" : "no") : this.show(t.value)}</span></div>`;
		})}</section>` : I}
      ${!f && !m && !i.length && !a.length && !l.length ? F`<p>${this.t("noDeviceData")}</p>` : I}
    </div>`;
	}
	deviceAlerts(e) {
		return Object.entries(this.directory.indicators).flatMap(([t, n]) => {
			let r = this.client?.readings.get(`${e}.${t}`);
			return n.map?.display === "alert" && r && (r.error || r.unavailable || r.value != null) ? [{
				label: n.label,
				reading: r
			}] : [];
		});
	}
	renderDeviceDetails(e, t) {
		if (this.client?.deviceActions) return this.renderDeviceSheet(e);
		let n = this.directory, r = n.nodes[e.id], { state: i, settings: a, diagnostics: o } = Na(r, this.displayHost, n.access_verified, this.t), s = Ma(r, this.t), c = this.deviceAlerts(e.id), l = (t) => this.detailRow(e, t), u = (e) => /^(select|switch)\./.test(e) && this.client?.interval?.field({ entity_id: e }), d = Object.entries(r.controls).map(([t, n]) => u(n.entity_id) ? this.intervalButtons(e.id, n, t) : this.scheduleButtons(e.id, t, n)), f = Object.entries(r.controls).flatMap(([t, n]) => this.settingLocks(e.id, t, n)), p = this.presetButtons(e.id);
		return F`<div class="device-panel device-details">
      ${t ? F`<p class="device-location">${t}</p>` : I}
      ${s.length || i.length ? F`<section class="device-detail-section"><h3>${this.t("controlsAndState")}</h3>
        ${s.map(({ entity: t, label: n }) => F`<div class="device-detail-action"><span>${n}</span>
          <span data-device-control=${t}>${Q(this.t("openEntity"), () => this.openDevice(e.id, t, e), {
			appearance: "outlined",
			dialog: !0,
			label: s.length > 1 ? this.t("openEntityFor", { name: n }) : void 0
		})}</span></div>`)}
        ${i.map(l)}
      </section>` : I}
      ${a.length || f.length || p !== I || d.some((e) => e.length) ? F`<section class="device-detail-section"><h3>${this.t("settings")}</h3>
        ${a.filter((e) => !u(e.entity)).map(l)}${f}${d}${p}
      </section>` : I}
      ${o.length || c.length ? F`<section class="device-detail-section"><h3>${this.t("diagnostics")}</h3>
        ${o.map(l)}${c.map(({ label: e, reading: t }) => F`<div class="device-detail-fact" ?data-alert=${t.error || t.value === !0}>
          <span>${e}</span><span>${t.error ? this.t("noData") : t.value === !0 ? this.t("yes") : t.value === !1 ? this.t("no") : this.show(t.value)}</span>
        </div>`)}
      </section>` : I}
      ${!s.length && !i.length && !a.length && !o.length && !c.length ? F`<p>${this.t("noDeviceData")}</p>` : I}
    </div>`;
	}
	settingLocks(e, t, n) {
		return Object.entries(n.fields ?? {}).flatMap(([r, i]) => i.locked ? [this.lockButton({
			node: e,
			control: t,
			field: r
		}, r === "value" ? n.label : So(this.t, r))] : []);
	}
	lockButton = (e, t) => Q(F`<ha-icon icon="mdi:lock-outline" aria-hidden="true"></ha-icon>${this.t("lockReason", { name: t })}`, (t) => this.openLock(e, t.currentTarget), {
		appearance: "plain",
		dialog: !0,
		className: "diagnostic-lock"
	});
	openLock(e, t) {
		let n = this.client, r = this.devicePanel, i = this.groupDetails, a = this.lightGroup, o = this.climateGroup, s;
		this.open(this.t("blockedSetting"), () => {
			let e = this.directory?.revision, t = s && e?.[0] === s.access_version[0] && e?.[2] === s.access_version[1] ? s.detail : void 0;
			return F`<section class="diagnostic-panel">
        ${t ? F`<p>${this.t("ruleBlocksWrite")}</p>${To(t, this.t, (e) => Qr(e, this.locale))}` : F`<p role="status">${this.t(s === void 0 ? "loading" : "temporarilyUnavailable")}</p>`}
      </section>`;
		}, t, () => {
			this.directory?.nodes[e.node]?.readable && (this.groupDetails = i, this.devicePanel = r, this.lightGroup = a, this.climateGroup = o, i && this.loadGroupDetails(i), r && this.refreshDevice(r), (a || o) && this.loadActionGroup(a ?? o), this.requestUpdate());
		}), this.lockNode = e.node;
		let c = this.epoch, l = () => {
			this.epoch === c && (s = null, this.requestUpdate());
		};
		n.subscribeLock(e, (e) => {
			if (this.epoch === c) {
				if ("retired" in e) return l();
				e.locked ? (s = e, this.requestUpdate()) : this.closeOperatorDialog(!0);
			}
		}).then((e) => {
			this.epoch === c ? this.stopLock = e : e();
		}, l);
	}
	readingDisplay(e, t) {
		if (!this.directory?.nodes[e]?.readable) return;
		let n = this.client?.readings.get(e + "." + t);
		if (!n || n.value == null && !n.error && !n.unavailable) return;
		let r = this.directory.indicators[t] ?? this.directory.markerIndicators?.[t];
		if (!r) return;
		let i = r.map?.display === "alert";
		if (i && n.value === !1 && !n.error) return;
		let a = r.map?.display === "state" && typeof n.value == "boolean", o = n.error || i && n.value === !0 ? "alert" : a && n.value === !0 ? "active" : "", s = n.value, c = ri(r, n.error || n.unavailable ? void 0 : s), l = typeof s == "number" ? this.compact(s) : Array.isArray(s) ? s.map((e) => typeof e == "number" ? this.compact(e) : this.show(e)).join(" – ") : i && s === !0 ? this.t("yes") : this.show(s), u = n.error ? this.t("calculationError") : n.unavailable ? this.t("noData") : c.label ?? [l, n.unit ?? r.unit].filter(Boolean).join(" ");
		return {
			info: r,
			icon: n.error || i ? c.icon ?? "mdi:alert-circle-outline" : c.icon,
			color: o === "alert" ? void 0 : c.color,
			tone: o,
			text: u,
			missing: !!(n.error || n.unavailable),
			error: !!n.error,
			iconOnly: !!(a || n.error || i)
		};
	}
	deviceMarkerRows(e) {
		let t = this.directory, n = t.nodes[e].marker;
		return !n || !t.nodes[e].readable ? [] : ii(n, (n) => {
			let r = t.indicators[n] ?? t.markerIndicators?.[n], i = this.readingDisplay(e, n);
			return i ? {
				name: i.info.label,
				...i
			} : {
				name: r?.label ?? n,
				...ri(r ?? {}, void 0),
				text: this.t("noData"),
				missing: !0,
				error: !1,
				iconOnly: !1
			};
		});
	}
	indicator(e, t, n = !0) {
		let r = this.readingDisplay(e, t);
		if (!r) return I;
		let { info: i, icon: a, tone: o, text: s } = r, c = i.map?.display === "alert" && o === "alert", l = `${i.label} · ${s}`;
		return F`<span class="operator-reading" data-indicator=${t}>${Q(F`
      <span class="operator-reading-fact" data-tone=${o}>
        ${a ? F`<ha-icon icon=${a} style=${ti({ color: r.color })} aria-hidden="true"></ha-icon>` : I}
        ${n || c ? F`<span>${i.label}</span>` : I}${c ? I : F`<strong>${s}</strong>`}
      </span>`, (n) => this.openIndicator(e, t, n.currentTarget), {
			appearance: "plain",
			dialog: !0,
			label: l,
			title: l
		})}</span>`;
	}
	openIndicator(e, t, n) {
		let r = this.client, i = e + "." + t, a = this.directory.indicators[t];
		r.details = i, this.open(a.label, () => Do(r.readings.get(i), a.views.find((e) => e.id === (r.views.get(t) ?? a.views[0]?.id))?.label, this.t, (e) => Qr(e, this.locale), a.unit, !!r.interval), n), r.select();
	}
	blockSelection;
	blockResize = new ResizeObserver(() => {
		this.blockSelection && this.requestUpdate();
	});
	deviceBlock(e, t) {
		let n = this.directory, r = n.nodes[e], i = Pa(n, this.displayHost, e, t, (e) => this.compact(e)), a = this.blockSelection?.id === e ? this.blockSelection : void 0, o = this.deviceMarkerRows(e), s = () => {
			this.blockSelection = void 0, this.requestUpdate(), a?.opener.focus({ preventScroll: !0 });
		}, c = a && i && i.entity === a.entity ? Si(a, i, o, {
			mobile: this.clientWidth <= 600,
			busy: () => !!(this.climateGroup?.busy || this.lightGroup?.busy),
			current: () => this.blockSelection === a,
			refresh: () => this.requestUpdate(),
			close: s,
			details: (t) => this.openDeviceDetails(e, t, void 0, a.opener)
		}) : void 0, l = async (t) => {
			if (!i) return;
			if (c) return s();
			let n = t.currentTarget.closest("article"), r = n.querySelector(".device-values");
			this.blockSelection = {
				id: e,
				entity: i.entity,
				opener: r,
				pending: !1,
				failed: !1
			}, this.requestUpdate(), t.detail || (await this.updateComplete, n.closest(".plan-blocks")?.querySelector(".quick-details")?.focus({ preventScroll: !0 }));
		}, { caption: u, problem: d } = ki(r, o, this.mapReadings(e), this.t, {
			disabled: !i,
			select: l,
			kind: "block",
			open: c
		}), f = (e) => {
			c && e.key === "Escape" && (e.stopPropagation(), s());
		};
		return F`<article class="plan-block thing-label" data-node=${e} data-kind="thing" aria-label=${r.name}
      ?data-problem=${d} ?data-selected=${!!c}
      @keydown=${f}
      @click=${(e) => {
			let t = e.target;
			(!t.closest("button,ha-button,.quick-panel") || t.closest(".quick-name")) && l(e);
		}}>
      ${Ci(u, this.t, c, r.name)}
      ${o.length ? I : F`<div class="data">${Object.keys(n.indicators).map((t) => this.indicator(e, t))}</div>`}
    </article>
    ${c?.mobile ? F`<div class="phone-controls" @keydown=${f}>${Ti(c, this.t)}</div>` : I}`;
	}
	readingChip(e, t) {
		let n = this.readingDisplay(e, t);
		if (!n) return;
		let { info: r, icon: i, tone: a, text: o, iconOnly: s } = n, c = `${r.label} · ${o}`, l = F`<span class="reading" data-indicator=${t}><button class="reading-chip" type="button"
      data-color=${a === "alert" ? "error" : a} ?data-icon-only=${s}
      aria-label=${c} title=${c} aria-haspopup="dialog"
      @click=${(n) => this.openIndicator(e, t, n.currentTarget)}>
      <ha-icon icon=${i ?? "mdi:gauge"} style=${ti({ color: n.color })} aria-hidden="true"></ha-icon>${s ? I : F`<span>${o}</span>`}
    </button></span>`;
		return {
			id: t,
			label: r.label,
			text: o,
			icon: i,
			state: a === "active",
			alert: a === "alert",
			content: l
		};
	}
	mapReadings(e) {
		return !this.directory?.nodes[e]?.readable || !this.client ? [] : Object.entries(this.directory.indicators).flatMap(([t, { map: n }]) => {
			let r = n && this.readingChip(e, t);
			return n && r ? [{
				...r,
				placement: n
			}] : [];
		});
	}
	openGroupDetails(e, t) {
		if (!this.directory?.nodes[e]?.readable) return;
		this.clear();
		let n = this.groupDetails = {
			id: e,
			opener: t.currentTarget
		};
		this.loadGroupDetails(n);
	}
	async closeGroupDetails(e) {
		this.groupDetails === e && (this.clear(), await this.updateComplete, e.opener?.isConnected && e.opener.focus({ preventScroll: !0 }));
	}
	groupControlRows(e) {
		let t = this.directory;
		return Object.entries(t.nodes[e].controls).map(([e, n]) => {
			let r = n.entity_id, i = t.access_verified ? n.writable_fields ?? [] : [], a = /^(climate|light)\./.test(r) && i.length > 0, o = this.client?.interval && /^(switch|select)\./.test(r) && !!this.client.interval.field({ entity_id: r }), s = {
				entity: r,
				name: n.label,
				editable: !!o || i.includes("value")
			};
			return o ? {
				key: e,
				control: n,
				row: s,
				fields: i,
				compound: a,
				scalar: !0
			} : {
				key: e,
				control: n,
				row: s,
				fields: i,
				compound: a
			};
		});
	}
	async loadGroupDetails(e) {
		let t = this.groupControlRows(e.id), n = Object.values(this.directory.nodes[e.id].readouts ?? {}).map(({ entity_id: e, label: t }) => ({
			entity: e,
			name: t
		})), r = [...t.filter(({ scalar: e }) => !e).map(({ row: e }) => e), ...n], i = t.filter(({ compound: e }) => e).map(({ row: e, fields: t }) => ({
			...e,
			fields: t
		})), a = JSON.stringify([r, i]);
		if (e.key !== a) {
			e.key = a, e.rows = void 0, e.cards = void 0;
			try {
				let [t, n] = await Promise.all([Aa(r), Promise.all(i.map(async ({ entity: e, fields: t }) => [e, (await ka(e, { fields: Object.fromEntries(t.map((e) => [e, { editable: !0 }])) }, this.t))?.main]))]);
				if (this.groupDetails !== e || e.key !== a) return;
				e.rows = t, e.cards = new Map(n.filter((e) => !!e[1]));
			} catch {}
			this.groupDetails === e && e.key === a && this.requestUpdate();
		}
	}
	renderGroupDetails(e) {
		let t = this.directory, n = t.nodes[e.id], r = this.host, i = Object.values(n.readouts ?? {}).map(({ entity_id: e, label: t }) => ({
			entity: e,
			name: t
		})), a = ({ entity: e }) => r.states[e]?.attributes.device_class === "problem", o = Object.entries(t.indicators).flatMap(([t, n]) => {
			let r = this.client?.readings.get(`${e.id}.${t}`);
			return r && (r.value != null || r.error) ? [{
				info: n,
				value: r
			}] : [];
		}), s = (e) => o.filter(({ info: t }) => t.map?.display === "alert" === e).map(({ info: t, value: n }) => F`<div class="device-detail-fact" ?data-alert=${n.error || e && n.value === !0}>
        <span>${t.icon ? F`<ha-icon icon=${t.icon} aria-hidden="true"></ha-icon>` : I}${t.label}</span>
        <span>${n.error ? this.t("calculationError") : e && typeof n.value == "boolean" ? this.t(n.value ? "yes" : "no") : [typeof n.value == "number" ? this.compact(n.value) : this.show(n.value), t.unit].filter(Boolean).join(" ")}</span>
      </div>`), c = (t) => this.detailRow(e, t), l = [...s(!1), ...i.filter((e) => !a(e)).map(c)], u = [...s(!0), ...i.filter(a).map(c)], d = this.groupControlRows(e.id), f = this.presetButtons(e.id);
		return F`<div class="device-panel device-details group-details">
      ${l.length ? F`<section><h3>${this.t("readings")}</h3>${l}</section>` : I}
      ${u.length ? F`<section><h3>${this.t("diagnostics")}</h3>${u}</section>` : I}
      ${d.length || f !== I ? F`<section><h3>${this.t("manage")}</h3>${d.map(({ key: t, control: n, row: i, scalar: a }) => {
			let o = e.cards?.get(i.entity);
			o && (o.hass = r);
			let s = Object.values(n.fields ?? {});
			return F`<div class="group-setting">${a ? this.intervalButtons(e.id, n, t) : F`${o ?? c(i)}${this.intervalButtons(e.id, n)}`}
          ${this.settingLocks(e.id, t, n)}
          ${s.some((e) => e.unsupported) ? F`<small>${this.t("savedSettingUnsupported")}</small>` : I}
          ${this.client?.interval ? I : this.scheduleButtons(e.id, t, n)}
        </div>`;
		})}${f}</section>` : I}
      ${!l.length && !u.length && !d.length && f === I ? F`<p>${this.t("noNodeData")}</p>` : I}
    </div>`;
	}
	intervalButtons(e, t, n) {
		let r = this.client?.interval;
		return r ? Object.entries(t.fields ?? {}).flatMap(([i, a]) => {
			let o = t.entity_id, s = {
				entity_id: o,
				...!/^(switch|select)\./.test(o) && { field: i }
			}, c = r.field(s);
			if (!c || !n && !c.schedule_type && !c.variants && !c.can_edit_options) return [];
			let l = r.state(s), u = !(!this.directory?.access_verified || this.directory.readonly || l?.locked || a.locked || !t.writable_fields?.includes(i)), d = async (t) => {
				if (n && u) {
					try {
						await r.writeValue(e, n, t);
					} catch {
						this.message = this.t("changeFailed");
					}
					this.requestUpdate();
				}
			}, f = {
				address: s,
				label: i === "value" ? t.label : `${t.label} · ${So(this.t, i)}`,
				nodeLabel: this.directory.nodes[e].name
			}, p = (e, t, n) => Fo(`${t} · ${f.label}`, t, n, (t) => this.openInterval(e, f, t.currentTarget), e === "picker" && !!l?.schedule, !1, e === "picker"), m = c.schedule_type ? Mo(l?.schedule, this.t, (e) => this.show(e), this.locale.language, this.host?.config?.time_zone) : "";
			return [F`<div class="interval-control" ?inert=${this.dialog?.interval?.assigning}
        ?data-stack=${o.startsWith("select.") && !!m}>
        <div class="interval-label"><span>${f.label}</span>
          ${m ? F`<small class="interval-muted">${m}</small>` : I}
        </div>
        ${n ? Io(o, this.displayHost.states[o], f.label, c.current_label, u, this.t, d, (e) => this.openInterval("choose", {
				...f,
				choose: d
			}, e.currentTarget)) : l?.locked && !a.locked ? No(this.t) : I}
        ${c.schedule_type ? p("picker", this.t("schedule"), "mdi:calendar-clock-outline") : I}
        ${c.variants ? p("variants", this.t("intervalVariants"), "mdi:layers-triple-outline") : I}
        ${c.can_edit_options ? p("options", this.t("intervalResidents"), "mdi:pencil-outline") : I}
      </div>`];
		}) : [];
	}
	scheduleButtons(e, t, n) {
		return this.client?.interval ? this.intervalButtons(e, n) : Object.entries(n.fields ?? {}).flatMap(([r, i]) => {
			if (!i.schedule) return [];
			let a = {
				node: e,
				control: t,
				field: r
			};
			return [Q(`${n.label} · ${this.t(i.schedule.active ? "scheduled" : "manual")}${i.schedule.empty ? " ⚠" : ""}`, (e) => {
				let t = e.currentTarget, n = this.groupDetails ?? this.devicePanel, r = n && (() => {
					this.directory?.nodes[n.id]?.readable && ("kind" in n ? (this.devicePanel = n, this.refreshDevice(n)) : (this.groupDetails = n, this.loadGroupDetails(n)), this.requestUpdate());
				});
				this.run("schedule_info", a, (e) => {
					let n = aa(e, a, this.run, () => this.requestUpdate());
					this.open(this.t("schedule"), () => n(this.t), t, r), this.dialog.reloadSchedule = () => void this.run("schedule_info", a, (e) => {
						n = aa(e, a, this.run, () => this.requestUpdate());
					});
				});
			}, {
				appearance: "plain",
				disabled: i.writable === !1 && !i.locked,
				dialog: !0
			})];
		});
	}
	presetButtons(e) {
		let t = this.directory, n = t.nodes[e];
		return !t.access_verified || !n.can_edit || !Object.keys(t.presets).length ? I : F`<p>${this.t("preset")} · ${t.presets[n.preset ?? ""] ?? this.t("defaultPreset")}</p>
      <div class="flex">${Q(this.t("clearSelection"), () => void this.run("preset", {
			node: e,
			id: null
		}), { appearance: "plain" })}
        ${Object.entries(t.presets).map(([t, n]) => Q(n, () => void this.run("preset", {
			node: e,
			id: t
		}), { appearance: "plain" }))}</div>`;
	}
	setPreview(e, t) {
		Ro(e, t.reviews), e.preview = ("field" in e, t);
	}
	async loadActionGroup(e, t = !1) {
		let n = this.client, r = ++e.sequence, i = () => (this.climateGroup === e || this.lightGroup === e) && e.sequence === r;
		t && (e.preview = void 0), e.refreshing = !0, this.requestUpdate();
		try {
			let t = await n.request("preview", e.args);
			if (!i()) return;
			this.setPreview(e, t);
		} catch {
			if (!i()) return;
			e.preview = void 0, e.error ??= this.t("recipientsRefreshFailed");
		} finally {
			i() && (e.refreshing = !1, this.requestUpdate());
		}
	}
	async applyClimateGroup(e) {
		let t = e.preview, n = this.client, r = this.directory, i = e.field, a = ao(e);
		if (t && n && r && this.climateGroup === e && a && co(e, r.readonly) && !(n.readPreview && n.readPreview() !== t)) {
			e.busy = !0, e.error = void 0, this.requestUpdate();
			try {
				let o = await n.request("apply", {
					...e.args,
					token: t.reviews[i],
					values: a
				});
				if (this.climateGroup !== e || this.directory?.revision[2] !== r.revision[2] || this.directory?.access_verified !== r.access_verified) return;
				e.result = o, await this.loadActionGroup(e);
			} catch (t) {
				if (this.climateGroup !== e) return;
				let n = t?.code;
				n === "stale_group_preview" || n === "unauthorized" ? e.reviewRequired.add(i) : e.error = this.t("unconfirmedSave"), await this.loadActionGroup(e, !0);
			} finally {
				e.busy = !1, this.requestUpdate();
			}
		}
	}
	async applyLightGroup(e) {
		let t = e.preview, n = this.client, r = this.directory;
		if (n && r && this.lightGroup === e && t && ho(e, r.readonly) && !(n.readPreview && n.readPreview() !== t)) {
			e.busy = !0, e.error = void 0, this.requestUpdate();
			try {
				let i = await n.request("apply", {
					...e.args,
					token: t.reviews.is_on,
					values: { is_on: e.draft === "true" }
				});
				if (this.lightGroup !== e || this.directory?.revision[2] !== r.revision[2] || this.directory?.access_verified !== r.access_verified) return;
				e.result = i, e.draft = "", await this.loadActionGroup(e);
			} catch (t) {
				if (this.lightGroup !== e) return;
				let n = t?.code;
				n === "stale_group_preview" || n === "unauthorized" ? e.reviewRequired.add("is_on") : e.error = this.t("unconfirmedSave"), await this.loadActionGroup(e, !0);
			} finally {
				e.busy = !1, this.requestUpdate();
			}
		}
	}
	openGroupRecipient(e, t) {
		let n = this.directory?.nodes[t.thing_id], r = e.preview?.recipients.some((e) => e === t) || e.preview?.unavailable.some((e) => e === t);
		if (this.lightGroup !== e && this.climateGroup !== e || e.busy || !r || n?.controls[t.control_id]?.entity_id !== t.entity_id) return;
		if (this.client?.deviceActions) {
			let e = this.devicePanel = {
				kind: "details",
				id: t.thing_id,
				entity: t.entity_id
			};
			this.loadDeviceDetails(e);
			return;
		}
		let i = this.devicePanel = {
			kind: "controls",
			id: t.thing_id,
			entity: t.entity_id
		};
		this.loadDevice(i);
	}
	async closeActionGroup(e) {
		this.lightGroup !== e && this.climateGroup !== e || e.busy || (this.clear(), await this.updateComplete, e.opener?.isConnected && e.opener.focus({ preventScroll: !0 }));
	}
	async backToActionGroup(e) {
		this.devicePanel = void 0, this.requestUpdate(), await this.updateComplete, e && this.renderRoot.querySelector(`[data-group-entity="${CSS.escape(e)}"] :is(ha-button, button)`)?.focus();
	}
	actionGroupFooter(e, t, n, r) {
		let i = "field" in e ? e.field : "is_on", a = !t && e.reviewRequired.has(i), o = e.preview?.recipients.some((e) => i.split(",").every((t) => e.fields.includes(t))), s = !this.client?.readPreview || this.client.readPreview() === e.preview;
		return F`${a ? F`<p class="group-review-notice" role="status">${this.t("recipientsChanged")}</p>` : I}
    <div class="group-action-footer">
      ${t ? Q(this.t("back"), () => void this.backToActionGroup(t.entity), { appearance: "plain" }) : I}
      ${Q(this.t(e.result || t ? "close" : "cancel"), () => void this.closeActionGroup(e), { disabled: e.busy })}
      ${a && o ? Q(this.t("confirmGroupReview"), () => {
			e.reviewRequired.delete(i), this.requestUpdate();
		}, {
			appearance: "plain",
			disabled: e.busy || e.refreshing || this.directory?.readonly || !s
		}) : I}
      ${t ? I : Q(e.busy ? this.t("saving") : this.t("apply"), r, {
			appearance: "accent",
			disabled: !n || !s
		})}
    </div>`;
	}
	group(e, t, n, r) {
		this.clear();
		let i = [...this.navigation.filters.values()].map((e) => [...e]), a = n && this.client?.location && this.directory ? Array.from(ai(this.directory.nodes).under(n)) : void 0;
		n && !a && i.push([n]);
		let o = {
			root: e,
			filters: i,
			...a && { things: a }
		}, s = /* @__PURE__ */ new Set();
		if (t === "climate") {
			let e = {
				args: {
					...o,
					domain: t
				},
				field: "target_temperature",
				combined: !!this.client?.readPreview,
				target: "",
				mode: "",
				opener: r.currentTarget,
				busy: !1,
				sequence: 0,
				reviewRequired: s
			};
			this.climateGroup = e, this.loadActionGroup(e);
			return;
		}
		let c = this.lightGroup = {
			args: {
				...o,
				domain: "light"
			},
			opener: r.currentTarget,
			draft: "",
			refreshing: !1,
			busy: !1,
			sequence: 0,
			reviewRequired: s
		};
		this.loadActionGroup(c);
	}
	render() {
		let e = this.client, t = e?.directory;
		if (!t || !e) return this.placeholder();
		let n = t.nodes, { roots: r, children: i, under: a, groupPath: o } = ai(n), s = r.filter((e) => n[e].kind === "group"), c = this.climateGroup, l = this.lightGroup, u = e.planRoots?.() ?? Object.keys(n).filter((e) => n[e].geometry?.plan), d = this.navigation, f = !u.length && e.planRoots && d.view === "map" ? "table" : d.view, p = f === "map", m = u.find((e) => e === this.config?.plan) ?? u[0], h = this.config?.view === "table" || this.config?.view === "blocks" ? this.config.tree ?? m : m ?? this.config?.tree, g = [];
		for (let e of d.path) {
			let t = g.at(-1);
			if (n[e]?.kind !== "group" || !(t ? i.get(t) : s)?.includes(e)) break;
			g.push(e);
		}
		if (!g.length) {
			let t = [
				e.initialGroup?.(),
				h,
				...s,
				...r
			].find((e) => e !== void 0 && n[e]);
			t && g.push(...o(t));
		}
		let _ = g.at(-1), v = [...g].reverse().find((e) => u.includes(e)) ?? m, y = v ? e.readPlan ? e.readPlan(v, this.t) : ci(t, v, i, this.t) : void 0, b = (e) => (this.navigate({ path: [...e] }), this.updateComplete), x = (e) => {
			let t = g.indexOf(e);
			return b(t >= 0 ? g.slice(0, t + 1) : o(e));
		}, S = async (e, t) => {
			let n = (t?.currentTarget)?.closest(".block-group-heading")?.getBoundingClientRect();
			await x(e);
			let r = this.renderRoot.querySelector(".blocks-toolbar .block-group-heading");
			r?.dataset.currentNode === e && (r.querySelector("h2")?.focus({ preventScroll: !0 }), Ka(this.renderRoot, r, n));
		}, ee = d.filters, te = [...ee.values()].flatMap((e) => [...e]), C = qa(n, ee);
		if (e.navigation?.invalidSelection && !C.size) for (let e of te) C.add(e);
		let w = te.map((e) => C.has(e) ? this.t("unavailableFilter", { id: e }) : n[e].name), ne = Object.keys(n).filter((e) => n[e].kind === "thing" && n[e].readable), re = [...ee.values()].map((e) => new Set([...e].flatMap((e) => [...a(e)]))), ie = te.length ? new Set(ne.filter((e) => !C.size && re.every((t) => t.has(e)))) : void 0, T = (e) => Array.from(a(e)).filter((e) => !ie || ie.has(e)), ae = (e) => !ie || !!T(e).length, E = v ? o(v) : [], oe = !_ || !y || g.includes(y.plan_id) || E.includes(_), D = _ && !oe ? new Set(T(_)) : void 0, O = y?.metric && (ie || D) ? new Set(Object.entries(y.placements).filter(([e, t]) => t.opensPlan && T(e).some((e) => !D || D.has(e))).map(([e]) => e)) : void 0, k = () => this.navigate({ filters: /* @__PURE__ */ new Map() }), se = (e, t, n) => {
			let r = new Map(this.navigation.filters), i = new Set(r.get(e));
			n !== i.has(t) && (n ? i.add(t) : i.delete(t), i.size ? r.set(e, i) : r.delete(e), this.navigate({ filters: r }));
		}, A = (r, i, a = !0) => {
			let o = n[r], s = T(r).filter((e) => !i || i.has(e));
			if (o.kind === "thing") return o.readable ? Ma(o, this.t).map(({ entity: t, label: n, icon: i }) => Q(F`<ha-icon icon=${i}></ha-icon>`, (n) => e.deviceActions ? this.openDeviceDetails(r, n, t) : this.openDevice(r, t), {
				label: `${n} · ${o.name}`,
				title: `${n} · ${o.name}`,
				appearance: "plain",
				dialog: !0
			})) : I;
			let c = this.t("detailsFor", { name: o.name }), l = o.readable && a ? Q(F`<ha-icon icon="mdi:tune"></ha-icon>`, (e) => this.openGroupDetails(r, e), {
				label: c,
				title: c,
				appearance: "plain",
				dialog: !0
			}) : I, u = o.kind === "group" && !t.readonly ? ["light", "climate"].map((e) => s.some((t) => n[t].actions?.includes(e)) ? Q(F`<ha-icon icon=${e === "light" ? "mdi:lightbulb-outline" : "mdi:snowflake"}></ha-icon>`, (t) => this.group(r, e, i ? _ : void 0, t), {
				label: `${this.t(e)} · ${o.name}`,
				title: `${this.t(e)} · ${o.name}`,
				appearance: "plain",
				dialog: !0
			}) : I) : I;
			return F`${u}${l}`;
		}, j = (e) => (i.get(e) ?? []).filter(ae), M = (e, t) => {
			n[e].kind === "thing" ? this.openDeviceDetails(e, t) : f === "blocks" ? S(e, t) : x(e);
		}, ce = (e) => {
			let t = y?.placements[e]?.parent;
			if (t) return o(t).map((e) => n[e].name);
			let r = (n[e]?.parents ?? []).map(o).filter((e) => e.some((e) => u.includes(e)));
			return (r.find((e) => v && e.includes(v)) ?? r[0] ?? []).map((e) => n[e].name);
		}, le = (r) => {
			let a = f === "table", o = g.join("/");
			a && this.tablePath !== o && (this.tablePath = o, this.revealTableFocus = g.length > 1, g.forEach((e, t) => this.expandedGroups.add(g.slice(0, t + 1).join("/"))));
			let s = {
				t: this.t,
				directory: t,
				host: this.displayHost,
				path: g,
				children: a ? (e) => (i.get(e) ?? []).filter((e) => ae(e) || g.includes(e)) : j,
				expanded: this.expandedGroups,
				toggle: (e) => {
					this.expandedGroups.has(e) ? this.expandedGroups.delete(e) : this.expandedGroups.add(e), this.requestUpdate();
				},
				select: M,
				details: (e, t) => this.openGroupDetails(e, t),
				actions: (e) => a && e === _ ? I : F`${A(e, void 0, !a || !Object.keys(n[e].controls).length)}`,
				reading: (e, t, n) => this.indicator(e, t, n),
				location: ce
			};
			return a ? Ba(s) : Ha(s, r, e.deviceActions && {
				readings: (e) => this.mapReadings(e),
				device: (t) => this.deviceBlock(t, e.deviceActions)
			});
		}, ue = () => {
			if (e.interval) this.openInterval("access");
			else return this.run("maintenance", {}, (e) => {
				if (!this.directory?.admin) return;
				let t = oa(e, this.directory, this.run, () => this.requestUpdate(), (e) => {
					this.maintenancePanel === t && (e && this.closeOperatorDialog(!0), this.message = this.t("saved"));
				}, (e) => this.client?.selectAccessAccount?.(e));
				this.open(this.t("maintenance"), () => t.render(this.t, (e) => Qr(e, this.locale)), void 0, () => {
					this.settingsOpen = !0, this.requestUpdate();
				}), this.maintenancePanel = t, this.dialog.reloadSchedule = (e) => {
					e && (this.scheduleConflict = void 0, this.message = "", this.run("maintenance", {}, (n) => {
						this.directory?.admin && (t.update(n, this.directory), t.reloadSchedule(e, n));
					}));
				};
			});
		}, de = xa(), fe = this.t("viewSettings"), pe = te.length ? `${fe} · ${te.length}` : fe, me = p && !!y, he = () => {
			this.clear(), this.settingsOpen = !0;
		}, ge = () => {
			this.settingsOpen && (this.clear(), this.updateComplete.then(() => {
				me ? this.renderRoot.querySelector("pentagonhub-plan")?.focusSettings() : this.renderRoot.querySelector(".settings")?.focus();
			}));
		}, _e = [
			t.readonly || !t.access_verified ? this.t("storageReview") : "",
			this.dialog ? "" : this.message,
			e.error ? this.t(e.error) : ""
		].filter(Boolean), N = this.dialog, ve = N?.interval, ye = ve?.picking ? N?.group : void 0, be = ve?.picking ? N?.device : void 0, P = this.devicePanel ?? be, xe = P && n[P.id], Se = this.groupDetails ?? ye, Ce = () => {
			if (this.dialog === N) {
				if (N?.interval) {
					if (N.interval.back(), this.dialog === N) {
						let e = this.renderRoot.querySelector("ha-dialog");
						e && (e.open = !0);
					}
				} else this.closeOperatorDialog(!0);
			}
		}, we = (e) => {
			let t = ce(e);
			if (t.length) return t.join(" › ");
			let r = n[e]?.parents ?? [], i = g.filter((e) => r.includes(e)).at(-1) ?? r[0];
			return i ? o(i).map((e) => n[e].name).join(" › ") : void 0;
		}, Te = P && we(P.id), Ee = (l || c) && xe?.readable ? P : void 0, De = (e) => e.kind === "details" ? this.renderDeviceDetails(e, Te) : this.renderDevice(e), Oe = !!e.deviceActions, ke = xe && [...Object.values(xe.controls), ...Object.values(xe.readouts ?? {})].map(({ entity_id: e }) => this.host?.entities?.[e]?.device_id).find(Boolean), Ae = Oe && ke && t.admin ? F`<a class="device-page-link" href=${`/config/devices/device/${encodeURIComponent(ke)}`}
      target="_blank" rel="noopener" aria-label=${this.t("devicePage")} title=${this.t("devicePage")}>
      <ha-icon icon="mdi:open-in-new"></ha-icon></a>` : void 0;
		if (e.location) {
			let t = new Set(g);
			if (me) for (let e of Object.keys(y.placements)) (!ie || n[e].kind === "group" || ie.has(e)) && t.add(e);
			else if (_ && f === "blocks") for (let e of j(_)) t.add(e);
			else if (g[0]) {
				let e = (n, r) => {
					if (t.add(n), this.expandedGroups.has(r)) for (let t of i.get(n) ?? []) (g.includes(t) || !ie || T(t).length) && e(t, `${r}/${t}`);
				};
				e(g[0], g[0]);
			}
			xe?.readable && P && t.add(P.id), Se && t.add(Se.id);
			for (let e of [...l?.preview?.recipients ?? [], ...c?.preview?.recipients ?? []]) t.add(e.thing_id);
			this.renderedLocation = {
				client: e,
				path: g,
				view: f,
				visible: [...t]
			};
		}
		return F`<ha-card class=${me ? "map-screen" : ""}>
      ${me ? I : F`<div class="directory blocks-toolbar">
        ${yi(this.t, {
			path: g,
			nodes: n,
			select: (e) => f === "blocks" ? S(e) : x(e),
			current: _ ? F`<div class="block-group-heading" data-current-node=${_} aria-current="location">
            <h2 tabindex="-1">${n[_].name}</h2><div class="entries">${A(_)}</div>
          </div>` : I,
			readings: _ && n[_].readable ? Object.keys(t.indicators).flatMap((e) => this.readingChip(_, e)?.content ?? []) : [],
			settings: he,
			settingsLabel: pe,
			filterCount: te.length
		})}
      </div>`}
      ${!me && w.length ? F`<div class="directory-filter-summary active-filters">
        ${Ja(this.t, w)}
        ${Q(this.t("reset"), k, { appearance: "plain" })}
      </div>` : I}
      ${_e.length ? F`<div class="map-status" role="status">${_e.join(" · ")}</div>` : I}
      ${y ? F`<div ?hidden=${!p}>
        <pentagonhub-plan .input=${{
			directory: t,
			plan: y,
			path: g,
			planPath: E,
			visible: p,
			t: this.t,
			filteredThings: ie,
			activeThings: D,
			busy: !!(c?.busy || l?.busy),
			camera: e.camera,
			matchingPlans: O,
			quickControl: e.deviceActions ? (n) => Pa(t, this.displayHost, n, e.deviceActions, (e) => this.compact(e)) : void 0,
			settings: he,
			settingsLabel: pe,
			resetFilters: k,
			filterLabels: w,
			groupActions: (e) => F`${A(e, D)}`,
			readings: (e) => this.mapReadings(e),
			markerRows: (e) => this.deviceMarkerRows(e),
			selectGroup: b,
			openThing: (t, n) => e.deviceActions ? this.openDeviceDetails(t, n) : this.openDevice(t),
			openThingDetails: (e, t, n) => this.openDeviceDetails(e, t, void 0, n),
			openCluster: (e) => this.open(this.t("nearby"), () => F`
            ${e.filter((e) => this.directory?.nodes[e]?.readable).map((e) => Q(n[e].name, (t) => this.openDeviceDetails(e, t), {
				appearance: "plain",
				dialog: !0
			}))}`)
		}}></pentagonhub-plan>
      </div>` : I}
      ${p ? y ? I : this.t("planUnavailable") : _ ? n[_].kind === "group" ? le(_) : I : this.t("noAccess")}
      ${N && !ye && !be ? de({
			title: ve ? ve.heading ?? this.t(ve.title) : N.title,
			subtitle: ve?.breadcrumb ? `${ve.path} · ${this.t(ve.breadcrumb)}` : ve?.path,
			pending: !1,
			body: F`<div class="operator-editor">${N.content()}
          ${N.interval?.render(this.t, this.locale.language, this.host?.config?.time_zone) ?? I}
          ${this.message ? F`<p role="status">${this.message}</p>` : I}
          ${this.scheduleConflict && N.reloadSchedule ? Q(this.t("reloadSchedule"), () => N.reloadSchedule?.(this.scheduleConflict?.id), { appearance: "plain" }) : I}</div>`,
			close: Ce,
			closeLabel: this.t("close"),
			backLabel: ve ? this.t("back") : void 0,
			footer: N.interval?.footer(this.t) ?? Q(this.t(N.back ? "back" : "close"), Ce, { appearance: "plain" })
		}) : I}
      ${this.settingsOpen ? de({
			title: fe,
			pending: !1,
			body: Ya({
				t: this.t,
				directory: t,
				tree: g[0] ?? "",
				view: f,
				hasPlan: !!y,
				roots: s,
				children: i,
				filters: ee,
				labels: w,
				unavailable: C,
				count: ie?.size ?? ne.length,
				placed: y && (ie ? [...ie] : ne).filter((e) => y.placements[e]).length,
				views: e.views,
				toggle: se,
				selectView: (e) => this.navigate({ view: e }),
				selectTree: (e) => {
					e !== g[0] && b([e]);
				},
				selectIndicatorView: (t, n) => {
					e.chooseView ? e.chooseView(t, n) : (e.views.set(t, n), e.select());
				},
				maintenance: t.admin ? ue : void 0,
				accessOnly: !!e.interval,
				browseSites: e.browseSites ? () => {
					this.clear(), e.browseSites?.();
				} : void 0
			}),
			close: ge,
			closeLabel: this.t("done"),
			footer: F`<div class="view-settings-footer">
          ${Q(this.t("reset"), k, {
				appearance: "plain",
				disabled: !te.length
			})}
          ${Q(this.t("done"), ge, { appearance: "accent" })}
        </div>`
		}) : I}
      ${Se && n[Se.id]?.readable ? de({
			title: n[Se.id].name,
			pending: !1,
			body: F`${this.renderGroupDetails(Se)}${ye ? ve?.render(this.t, this.locale.language) : I}`,
			close: ye ? Ce : () => this.closeGroupDetails(Se),
			closeLabel: this.t("close"),
			footer: Q(this.t("close"), () => this.closeGroupDetails(Se))
		}) : I}
      ${l && n[l.args.root] ? de({
			title: Ee ? xe.name : `${this.t("light")} · ${n[l.args.root].name}`,
			subtitle: Ee ? Te : void 0,
			headerActions: Ee ? Ae : void 0,
			body: Ee ? De(Ee) : go(l, t, e.readings, this.t, (e) => Qr(e, this.locale), (e) => {
				l.draft = e, l.result = void 0, this.requestUpdate();
			}, (e) => this.openGroupRecipient(l, e), we, this.lockButton),
			pending: l.busy,
			close: () => void this.closeActionGroup(l),
			closeLabel: this.t(l.result || Ee ? "close" : "cancel"),
			footer: this.actionGroupFooter(l, Ee, ho(l, t.readonly), () => void this.applyLightGroup(l))
		}) : I}
      ${!l && !c && P && xe?.readable ? de({
			title: xe.name,
			subtitle: !Oe && P.kind === "details" ? this.t("device") : Te,
			headerActions: Ae,
			body: F`${De(P)}
          ${be ? ve?.render(this.t, this.locale.language) : I}`,
			pending: !1,
			close: be ? Ce : () => void this.closeDevice(),
			closeLabel: this.t("close"),
			footer: Oe ? void 0 : F`${P.kind === "controls" && P.previous ? Q(this.t("back"), () => void this.backToDeviceDetails(P.previous, P.entity), { appearance: "plain" }) : I}
          ${P.kind === "details" && ke ? Q(this.t("devicePage"), async () => {
				await this.closeDevice(), window.history.pushState(null, "", `/config/devices/device/${encodeURIComponent(ke)}`), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
			}, { appearance: "plain" }) : I}
          ${Q(this.t("close"), () => void this.closeDevice())}`
		}) : I}
      ${c && n[c.args.root] ? de({
			title: Ee ? xe.name : `${this.t("climate")} · ${n[c.args.root].name}`,
			subtitle: Ee ? Te : void 0,
			headerActions: Ee ? Ae : void 0,
			body: Ee ? De(Ee) : fo(c, t, e.readings, this.t, (e) => Qr(e, this.locale), () => this.requestUpdate(), () => void this.applyClimateGroup(c), (e) => this.openGroupRecipient(c, e), we, this.lockButton),
			pending: c.busy,
			close: () => void this.closeActionGroup(c),
			closeLabel: this.t(c.result || Ee ? "close" : "cancel"),
			footer: this.actionGroupFooter(c, Ee, co(c, t.readonly), () => void this.applyClimateGroup(c))
		}) : I}
    </ha-card>`;
	}
};
// src/lovelace/ha-ports.ts
function Vo(e, t) {
	if (t.throwIfAborted(), !e.connection.connected) throw Error("connection_lost");
}
async function Ho(e, t, n) {
	Vo(e, t);
	try {
		let e = await n();
		return t.throwIfAborted(), e;
	} catch (e) {
		t.throwIfAborted();
		let n = e?.code;
		throw typeof n == "string" ? new ut(n) : e;
	}
}
function Uo(e) {
	let t = e, n = /* @__PURE__ */ new Set();
	return {
		ports: {
			subscribe(e, n, r) {
				return Vo(t, r), t.connection.subscribeMessage((e) => {
					r.aborted || n(e);
				}, { ...e }, { resubscribe: !1 });
			},
			call(e, n) {
				return Ho(t, n, () => t.callWS({ ...e }));
			},
			async action({ domain: e, service: n, entity_id: r, data: i }, a) {
				await Ho(t, a, () => t.callService(e, n, i ?? {}, { entity_id: r }, !1));
			},
			observe(e, r, i) {
				let a = /* @__PURE__ */ new Map(), o = (t) => {
					if (i.aborted) return;
					let n = {};
					for (let r of e) {
						let e = t[r] ?? null;
						e !== a.get(r) && (a.set(r, e), n[r] = e && {
							state: e.state,
							attributes: e.attributes
						});
					}
					Object.keys(n).length && r(n);
				};
				return n.add(o), o(t.states), () => {
					n.delete(o);
				};
			}
		},
		update(e) {
			let r = t.states;
			if (t = e, r !== e.states) for (let t of [...n]) t(e.states);
		}
	};
}
// src/lovelace/things-app.ts
Sr();
var Wo = 3e4, Go = { after(e, t) {
	let n = setTimeout(t, e);
	return () => clearTimeout(n);
} }, Ko = class {
	connection;
	account;
	session;
	client;
	transport;
	controllers = /* @__PURE__ */ new Set();
	connected = !1;
	disposed = !1;
	nextWorkspace = 0;
	clock;
	pending;
	update;
	constructor(e, t, n, r, i, a) {
		this.connection = e, this.account = t, this.session = n, this.clock = i, this.transport = Uo(r), this.client = br(i), this.addController({
			hostConnected: () => {
				this.connection.addEventListener("ready", this.online), this.connection.addEventListener("disconnected", this.offline), this.connection.addEventListener("reconnect-error", o), this.online();
			},
			hostDisconnected: () => {
				this.connection.removeEventListener("ready", this.online), this.connection.removeEventListener("disconnected", this.offline), this.connection.removeEventListener("reconnect-error", o);
			}
		});
		function o(e, t) {
			t === 2 && a();
		}
	}
	online = () => {
		!this.connected && this.connection.connected && (this.connected = !0, this.client.connect(this.session, this.transport.ports));
	};
	offline = () => {
		this.connected && (this.connected = !1, this.client.disconnect(this.session));
	};
	addController(e) {
		this.disposed || this.controllers.has(e) || (this.controllers.add(e), e.hostConnected?.());
	}
	removeController(e) {
		this.controllers.delete(e) && e.hostDisconnected?.();
	}
	requestUpdate() {
		this.update ??= Promise.resolve().then(() => {
			if (this.update = void 0, this.disposed) return !0;
			for (let e of this.controllers) e.hostUpdate?.();
			for (let e of this.controllers) e.hostUpdated?.();
			return !this.update;
		});
	}
	get updateComplete() {
		return this.update ?? Promise.resolve(!0);
	}
	receive(e) {
		this.transport.update(e);
	}
	mount(e) {
		let t = `workspace-${++this.nextWorkspace}`;
		return this.client.mount(t, this.session, e), t;
	}
	parkCreation(e, t) {
		if (this.disposed) return;
		this.pending?.cancel();
		let n = this.clock.after(Wo, () => {
			this.pending?.resume === t && (this.pending = void 0);
		});
		this.pending = {
			key: e,
			resume: t,
			cancel: n
		};
	}
	takeCreation(e) {
		if (this.pending?.key !== e) return;
		let t = this.pending;
		return this.pending = void 0, t.cancel(), t.resume;
	}
	dispose() {
		if (!this.disposed) {
			this.disposed = !0, this.pending?.cancel(), this.pending = void 0;
			for (let e of this.controllers) this.removeController(e);
			this.client.disconnect(this.session, !0), this.client.dispose();
		}
	}
};
function qo(e = Go) {
	let t, n = 0;
	function r(e) {
		t === e && (t = void 0, e.cancel?.(), e.app.dispose());
	}
	function i(e) {
		t && (t.app.connection !== e.connection || t.app.account !== e.user?.id ? r(t) : t.app.receive(e));
	}
	return {
		receive: i,
		acquire(a, o) {
			if (i(a), !a.user?.id) return;
			if (!t) {
				let i = new Ko(a.connection, a.user.id, `session-${++n}`, a, e, () => {
					t?.app === i && r(t);
				});
				t = {
					app: i,
					attachments: 0
				};
			}
			let s = t, c = s.app.mount(o);
			s.cancel?.(), s.cancel = void 0, s.attachments++;
			let l = !1;
			return {
				app: s.app,
				workspace: c,
				release() {
					if (!l && (l = !0, s.app.client.unmount(c), --s.attachments === 0 && t === s)) {
						let t = e.after(Wo, () => {
							s.cancel === t && !s.attachments && r(s);
						});
						s.cancel = t;
					}
				}
			};
		}
	};
}
var Jo = qo();
// src/lovelace/controllers.ts
Qt();
function Yo(e, t) {
	let n, r = {
		hostConnected() {
			if (n) return;
			let e = {};
			n = e;
			try {
				e.stop = t(), n !== e && e.stop?.();
			} catch (t) {
				throw n === e && (n = void 0), t;
			}
		},
		hostDisconnected() {
			let e = n;
			n = void 0, e?.stop?.();
		}
	};
	return e.addController(r), () => {
		e.removeController(r), r.hostDisconnected?.();
	};
}
function Xo(...e) {
	let [t, n] = e, r = e.length === 3 ? e[2] : e[0].observer, i = [...n], a;
	function o() {
		let e = r.getState();
		for (let t of i) {
			if (e == null || !Object.hasOwn(e, t)) return;
			e = e[t];
		}
		return e;
	}
	function s() {
		return r.subscribe([i], () => t.requestUpdate());
	}
	return {
		get value() {
			return o();
		},
		bind(e) {
			i.length === e.length && i.every((t, n) => t === e[n]) || (i = [...e], a && (a(), a = s(), t.requestUpdate()));
		},
		dispose: Yo(t, () => (a = s(), t.requestUpdate(), () => {
			a?.(), a = void 0;
		}))
	};
}
// src/lovelace/plan-layout.ts
Sr();
var Zo = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Qo(e) {
	if (!Array.isArray(e) || e.length !== 4 || !e.every(Number.isFinite)) return;
	let t = e;
	if (t[2] > t[0] && t[3] > t[1]) return t;
}
function $o(e) {
	if (e.length) return e.reduce(([e, t, n, r], { bounds: [i, a, o, s] }) => [
		Math.min(e, i),
		Math.min(t, a),
		Math.max(n, o),
		Math.max(r, s)
	], e[0].bounds);
}
function es(e, t, n) {
	return e.layers.map(({ image: r, bounds: [i, a, o, s] }) => ({
		owner: e.id,
		image: r,
		bounds: [
			i + t,
			a + n,
			o + t,
			s + n
		]
	}));
}
function ts(e, t) {
	let n = 0;
	return {
		centers: e.map((e) => {
			let r = n + e / 2;
			return n += e + t, r;
		}),
		extent: n - t
	};
}
function ns(e, t, n) {
	let r = 0, i = [];
	for (let a = 1; a <= e.length; a++) {
		let o = Math.ceil(e.length / a), s = e.map((e) => e(t * o / a)), c = Array(a).fill(0), l = Array(o).fill(0);
		s.forEach(({ width: e, height: t }, n) => {
			let r = n % a, i = Math.floor(n / a);
			c[r] = Math.max(c[r], e), l[i] = Math.max(l[i], t);
		});
		let u = ts(c, n), d = ts(l, n), f = Math.min(t / u.extent, 1 / d.extent);
		f <= r || (r = f, i = s.flatMap((e, t) => {
			let [n, r] = $o(e.layers);
			return es(e, u.centers[t % a] - e.width / 2 - n, d.centers[Math.floor(t / a)] - e.height / 2 - r);
		}));
	}
	return i;
}
function rs(e, t, n, r) {
	let i = vt(e), { plans: a, markers: o } = e.geometry, s = !1;
	function c(n) {
		let r = a[n], l = Zo(r) && Qo(r.bounds);
		if (Zo(r) && typeof r.image == "string" && l) {
			let e = {
				id: n,
				width: l[2] - l[0],
				height: l[3] - l[1],
				layers: [{
					owner: n,
					image: r.image,
					bounds: l
				}]
			};
			return () => e;
		}
		let u = i.get(n), d = u ?? (Zo(r) && Array.isArray(r.markers) ? r.markers : []), f = [];
		for (let r of d) {
			if (typeof r != "string" || !Object.hasOwn(t, r) || !u && e.nodes[r]?.parents[0] !== n) continue;
			let i = c(r);
			if (i) {
				if (u) f.push(i);
				else {
					let e = o[r], t = a[r];
					if (!Zo(e) || !Array.isArray(e.point)) continue;
					let [n, s] = e.point, c = Zo(t) && Qo(t.bounds);
					f.push((e) => {
						let t = i(e);
						return {
							...t,
							layers: es(t, n - (c ? c[0] : 0), s - (c ? c[1] : 0))
						};
					});
				}
			}
		}
		if (!f.length) return;
		u && (s = !0);
		let p = d.some((e) => typeof e == "string" && i.has(e)) ? 2 : 1, m = /* @__PURE__ */ new Map();
		return (e) => {
			let t = m.get(e);
			if (t) return t;
			let r = u ? ns(f, e, p) : f.flatMap((t) => t(e).layers), [i, a, o, s] = $o(r), c = {
				id: n,
				layers: r,
				width: o - i,
				height: s - a
			};
			return m.set(e, c), c;
		};
	}
	return {
		layers: c(n)?.(r).layers ?? [],
		adaptive: s
	};
}
// src/lovelace/site-presentation.ts
Sr();
var is = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function as(e) {
	if (!is(e)) return;
	let { x: t, y: n } = is(e.position) ? e.position : e;
	if ((t === "left" || t === "center" || t === "right") && (n === "top" || n === "center" || n === "bottom")) return {
		x: t,
		y: n,
		display: e.display === "state" || e.display === "alert" ? e.display : "value"
	};
}
function os(e, t, n, r) {
	let i = t === e.root ? void 0 : /* @__PURE__ */ new Set([t]);
	if (i) for (let t of i) for (let n of e.nodes[t].children) i.add(n);
	let a = (e) => !i || i.has(e), o = {}, s = (t) => {
		let r = Pt(n, t);
		if (r.startsWith("@marker:")) {
			let n = e.indicators[t];
			o[r] = {
				...n,
				map: as(n.map)
			};
		}
		return r;
	}, c = Object.fromEntries(Object.entries(e.nodes).filter(([e]) => a(e)).map(([r, i]) => {
		let o = Object.fromEntries(Object.entries(i.controls).map(([e, t]) => {
			let n = { ...t.fields };
			for (let [t, r] of Object.entries(i.settings?.[e] ?? {})) Object.assign(n, { [t]: {
				...n[t],
				schedule: {
					...r,
					selected: r.selected ?? ""
				}
			} });
			return [e, {
				...t,
				fields: n
			}];
		}));
		return [r, {
			...i,
			...i.marker && { marker: { indicators: i.marker.indicators.map(({ targets: t, ...r }) => {
				let i = s(r.id), a = n.find((e) => e.id === i)?.selection?.view ?? e.indicators[r.id].views[0].id, o = t?.find((e) => e.view === a)?.control;
				return {
					...r,
					id: i,
					...o && { targetControl: o },
					icon: typeof r.icon == "object" ? { source: s(r.icon.source) } : r.icon
				};
			}) } },
			kind: i.kind === "thing" ? "thing" : "group",
			parents: r === t || i.hierarchy === r ? [] : i.parents.filter(a),
			controls: o,
			preset: i.preset?.id ?? void 0,
			group_settings: i.group_settings
		}];
	})), l = Object.fromEntries(n.map(({ id: t, label: n, map: r, icon: i, views: a, selection: o }) => {
		let s = o && e.indicators[o.indicator];
		return [t, {
			label: n,
			icon: i ?? s?.icon,
			map: as(r),
			views: a,
			unit: s?.unit,
			color: s?.color,
			states: s?.states
		}];
	}));
	return {
		nodes: c,
		revision: r,
		admin: e.admin,
		readonly: e.readonly,
		access_verified: !0,
		presets: e.presets ?? {},
		indicators: l,
		markerIndicators: o
	};
}
function ss(e) {
	if (!is(e) || typeof e.operation != "string" || !Array.isArray(e.inputs)) return;
	let { status: t, inputs: n, ...r } = e;
	return {
		...r,
		operation: e.operation,
		value: e.value,
		error: t === "error",
		inputs: n.flatMap((e) => ss(e) ?? [])
	};
}
function cs(e, t) {
	if (t.status !== "absent") return {
		node: t.node,
		indicator: e,
		value: t.status === "value" ? t.value : void 0,
		error: t.status === "error",
		unavailable: t.status === "unknown",
		unit: t.unit,
		detail: ss(t.detail)
	};
}
function ls() {
	let e = /* @__PURE__ */ new WeakMap();
	return (t, n, r, i, a) => {
		let o = e.get(n);
		o?.source !== t && (o = {
			source: t,
			plans: /* @__PURE__ */ new Map()
		}, e.set(n, o));
		let { plans: s } = o;
		s.has(r) || s.set(r, us(t, n, r, a));
		let c = s.get(r);
		if (!c) return;
		let l = c.render(i);
		return c.adaptive && !c.aspect && (l.fitLayout = (e) => {
			let a = s.get(r);
			return a?.aspect || (a = us(t, n, r, e), s.set(r, a)), a?.render(i) ?? l;
		}), l;
	};
}
function us(e, t, n, r) {
	let i = vt(e).get(n), a = i ? {
		markers: [...i],
		levels: []
	} : e.geometry.plans[n];
	if (!is(a) || !Array.isArray(a.markers) || !Array.isArray(a.levels)) return;
	let o = typeof a.image == "string" ? a.image : "", { layers: s, adaptive: c } = o ? {
		layers: [],
		adaptive: !1
	} : rs(e, t, n, r ?? 1), l = o ? Qo(a.bounds) : $o(s);
	if (!l) return;
	let [u, d, f, p] = l, m = ([e, t]) => [e - u, t - d], h = Object.create(null);
	for (let r of a.markers) {
		if (typeof r != "string" || !Object.hasOwn(t, r)) continue;
		let i = $o(s.filter((e) => e.owner === r)), a = e.geometry.markers[r], c = e.nodes[r].parents[0] ?? n, l = 0;
		for (let t = c; t && t !== n; t = e.nodes[t]?.parents[0]) l++;
		let u = yt(e, r);
		if (!o && u && !i) continue;
		let d = i ? [i[0], i[1]] : is(a) && Array.isArray(a.point) ? a.point : void 0;
		if (!d) continue;
		let f = i ? [
			[i[0], i[1]],
			[i[2], i[1]],
			[i[2], i[3]],
			[i[0], i[3]]
		] : is(a) && Array.isArray(a.polygon) && a.polygon.length ? a.polygon : void 0;
		h[r] = {
			point: m(d),
			depth: l,
			parent: t[c] ? c : n,
			polygon: f?.map(m),
			opensPlan: u
		};
	}
	let g = Math.max(a.levels.length, 1 + Math.max(0, ...Object.values(h).map((e) => e.depth))), _ = a.levels, v = Array.from({ length: g }, (e, t) => {
		let n = _[t];
		return is(n) && typeof n.name == "string" ? n.name : void 0;
	}), y = _.map((e) => is(e) && typeof e.image == "string" ? e.image : void 0), b = {
		width: f - u,
		height: p - d
	}, x = s.map((e) => {
		let [t, n, r, i] = e.bounds;
		return {
			...e,
			bounds: [
				t - u,
				n - d,
				r - u,
				i - d
			]
		};
	}), S = {
		geometry: JSON.stringify([
			b,
			l,
			h,
			x.map(({ owner: e, bounds: t }) => [e, t])
		]),
		bounds: l,
		backgrounds: y,
		previews: x
	};
	return {
		adaptive: c,
		aspect: r,
		render: (e) => ({
			plan_id: n,
			coordinates: b,
			image: o,
			placements: h,
			metric: S,
			...c && r && { aspect: r },
			levels: v.map((t, n) => t ?? (g > 1 && n + 1 === g ? e?.("devices") ?? "Devices" : e?.("level", { number: n + 1 }) ?? `Level ${n + 1}`))
		})
	};
}
// src/lovelace/operator-projection.ts
Sr();
function ds(e) {
	if (!e) return;
	let { scope: t, directory: n, errors: r, modelStatus: i } = e;
	return {
		scope: t,
		directory: n,
		errors: r,
		modelStatus: i
	};
}
var fs = class {
	directory;
	readings = /* @__PURE__ */ new Map();
	views = /* @__PURE__ */ new Map();
	error = "";
	entities = {};
	presentationVersion = 0;
	accessVersion = 0;
	permissions;
	model;
	choices;
	entityStates() {
		return this.entities;
	}
	observe(e, t, n, r) {
		let i = !0, a = !1, o = !0, s = () => {
			a || o || (a = !0, queueMicrotask(() => {
				a = !1, i && r();
			}));
		}, c = e.observer, l = ["servers", n], u = ["workspaces", t], d = Zt(c, {
			paths: [[...u, "editor"], [...u, "siteKey"]],
			select: (e) => Rt(e, t).filter((e) => e.read.op === "schedule_list" || e.read.op === "setting_list").map(mt),
			equal: (e, t) => e.length === t.length && e.every((e, n) => e === t[n])
		}, (e) => e.length ? c.subscribe(e.map((e) => ["queries", e]), s) : void 0), f = Zt(c, {
			paths: [
				...[
					"siteKey",
					"selected",
					"indicatorViews",
					"preview",
					"filters",
					"invalidSelection",
					"visibleNodes",
					"view"
				].map((e) => [...u, e]),
				[
					...u,
					"panels",
					"explanation"
				],
				...[
					"connectionStatus",
					"catalogStatus",
					"siteOrder"
				].map((e) => [...l, e])
			],
			select: (e) => ({
				w: e.workspaces[t],
				offline: e.servers[n]?.connectionStatus === "offline" || e.servers[n]?.catalogStatus === "error"
			})
		}, ({ w: r, offline: i }) => {
			let a = r?.siteKey;
			if (!a) return this.reset(), this.error = i ? "disconnectedModel" : "", s(), !r || r.binding.site || r.selected ? void 0 : Zt(c, {
				paths: [[...l, "summaries"]],
				select: (e) => e.servers[n]?.summaries
			}, (e) => {
				let t = [];
				for (let i of Object.values(e ?? {})) {
					if (!i.readable) continue;
					let e = U({
						...i,
						session: n
					});
					for (let { selection: n } of wt(r, i, i.site_id)) n && t.push([
						"sites",
						e,
						"readings",
						ht(n)
					]);
				}
				if (s(), t.length) return c.subscribe(t, s);
			});
			let o = ["sites", a];
			return Zt(c, {
				paths: [
					"scope",
					"directory",
					"modelStatus",
					"errors"
				].map((e) => [...o, e]),
				select: (e) => ds(e.sites[a]),
				equal: (e, t) => this.sameDirectory(e, t, r)
			}, (o) => {
				let c = o?.directory, l = c && Et(r, c)?.root;
				if (this.error = i || o?.modelStatus === "error" ? "disconnectedModel" : o?.errors.indicators ? "unavailableReadings" : "", s(), !c || !l) this.reset();
				else {
					if (c !== this.model || r.indicatorViews !== this.choices) {
						let e = JSON.stringify(Object.entries(c.nodes).map(([e, t]) => [
							e,
							t.readable,
							t.can_edit,
							Object.values(t.controls).map((e) => e.entity_id)
						]));
						e !== this.permissions && this.accessVersion++, this.permissions = e, this.model = c, this.choices = r.indicatorViews;
						let t = [
							JSON.stringify([n, o.scope.instance]),
							++this.presentationVersion,
							this.accessVersion
						];
						this.directory = os(c, l, wt(r, c, l), t), this.views = new Map(Object.entries(r.indicatorViews));
					}
					return this.watchValues(e, t, a, r, c, s);
				}
			});
		});
		return o = !1, r(), () => {
			i = !1, d(), f(), this.reset();
		};
	}
	watchValues(e, t, n, r, i, a) {
		let o = e.observer, s = ["sites", n], c = Rt(e.getState(), t).find((e) => e.read.op === "preview"), l = [];
		c && l.push(o.subscribe([["queries", mt(c)]], a)), this.readings.clear();
		for (let { id: e, selection: t } of Ft(r, i)) {
			if (!this.directory?.nodes[t.node]) continue;
			let r = ht(t), i = t.node + "." + e, c = [[
				...s,
				"readings",
				r
			]];
			t.details && c.push([
				...s,
				"explanations",
				r
			]), l.push(Zt(o, {
				paths: c,
				select: (e) => ({
					value: e.sites[n]?.readings[r],
					detail: t.details ? e.sites[n]?.explanations[r] : void 0
				})
			}, ({ value: n, detail: r }) => {
				let o = n && cs(e, t.details ? {
					...n,
					detail: r
				} : n);
				o ? this.readings.set(i, o) : this.readings.delete(i), a();
			}));
		}
		this.entities = {};
		let u = /* @__PURE__ */ new Set();
		for (let e of Nt(r, i)) {
			let t = this.directory?.nodes[e];
			if (t?.readable) for (let e of [...Object.values(t.controls), ...Object.values(t.readouts ?? {})]) u.add(e.entity_id);
		}
		for (let e of u) l.push(Zt(o, {
			paths: [[
				...s,
				"entities",
				e
			]],
			select: (t) => t.sites[n]?.entities[e]
		}, (t) => {
			typeof t?.state == "string" ? this.entities[e] = {
				state: t.state,
				attributes: t.attributes
			} : delete this.entities[e], a();
		}));
		return () => {
			for (let e of l) e();
		};
	}
	sameDirectory(e, t, n) {
		if (!e || !t || e.scope !== t.scope || e.errors !== t.errors || e.modelStatus !== t.modelStatus) return !1;
		let r = e.directory, i = t.directory;
		return r === i ? !0 : !r || !i || !this.directory || !(n.binding.space || n.binding.group) ? !1 : r.geometry === i.geometry && r.indicators === i.indicators && r.presets === i.presets && r.admin === i.admin && r.readonly === i.readonly && r.owner_epoch === i.owner_epoch && r.schema_version === i.schema_version && Object.keys(this.directory.nodes).every((e) => r.nodes[e] === i.nodes[e]);
	}
	reset() {
		this.model = this.directory = void 0, this.choices = void 0, this.readings.clear(), this.entities = {};
	}
};
// src/lovelace/operator-requests.ts
Sr();
function ps(e) {
	switch (e.op) {
		case "apply": return "group-action";
		case "access_save": return JSON.stringify(["access", e.user]);
		case "field_options_save": return JSON.stringify([
			"options",
			e.entity_id,
			e.field
		]);
		case "setting_save": return JSON.stringify([
			"setting",
			e.entity_id,
			e.field,
			e.variant
		]);
		case "schedule_create":
		case "schedule_save":
		case "schedule_delete":
		case "schedule_promote": return JSON.stringify(["definition", e.id]);
		case "grant": return JSON.stringify(["grant", e.user]);
		case "preset": return JSON.stringify(["preset", e.node]);
		case "schedule":
		case "schedule_rules": return _t(e);
		case "shared_schedule_update":
		case "shared_schedule_delete": return JSON.stringify(["shared", e.id]);
		case "new_preset":
		case "shared_schedule_create": return e.op;
		case "native": return JSON.stringify([
			"native",
			e.node,
			e.control
		]);
	}
}
var ms = class {
	client;
	id;
	panels = new AbortController();
	constructor(e, t) {
		this.client = e, this.id = t;
	}
	get state() {
		return this.client.getState();
	}
	get workspace() {
		return this.state.workspaces[this.id];
	}
	get site() {
		return this.state.sites[this.workspace?.siteKey ?? ""];
	}
	cancel() {
		this.panels.abort();
	}
	clear() {
		this.cancel(), this.panels = new AbortController();
		let e = this.workspace;
		e && (e.preview || e.editor || e.panels.lock || e.panels.explanation) && this.client.navigate(this.id, {
			preview: void 0,
			editor: void 0,
			panels: {}
		});
	}
	wait(e, t) {
		let n = this.panels.signal;
		return new Promise((r, i) => {
			let a = () => {
				s(), i(n.reason);
			}, o = this.client.observer.subscribe(t, c);
			function s() {
				o(), n.removeEventListener("abort", a);
			}
			function c() {
				try {
					let t = e();
					t && (s(), r(t.value));
				} catch (e) {
					s(), i(e);
				}
			}
			n.aborted ? a() : (n.addEventListener("abort", a, { once: !0 }), c());
		});
	}
	query(e) {
		return Rt(this.state, this.id).find((t) => t.read.op === e);
	}
	read(e, t = !1) {
		let n = this.query(e);
		if (!n) throw new ut("unavailable");
		return this.awaitQuery(n, t);
	}
	awaitQuery(e, t) {
		let n = this.site?.scope;
		if (!n) throw new ut("unavailable");
		let r = mt(e);
		return t && this.state.queries[r]?.status !== "loading" && this.client.invalidate(r), this.wait(() => {
			if (this.site?.scope !== n) throw new ut("unavailable");
			if (!Rt(this.state, this.id).some((e) => mt(e) === r)) throw new DOMException("Selection changed", "AbortError");
			let e = this.state.queries[r];
			if (e?.status === "failed") throw new ut(e.error ?? "read_failed");
			if (e?.status === "ready" && !e.invalidated) return { value: e.data };
		}, [
			["queries", r],
			["workspaces", this.id],
			[
				"sites",
				this.workspace.siteKey,
				"directory"
			]
		]);
	}
	resources(e) {
		this.editor({
			kind: "resources",
			reads: e
		});
	}
	resource(e, t = !1) {
		let n = this.site?.scope;
		if (!n) throw new ut("unavailable");
		return this.awaitQuery({
			scope: n,
			read: e,
			...e.op === "schedule_preview" && { workspace: this.id }
		}, t);
	}
	writeResource(e) {
		return this.submit(e);
	}
	writeValue(e, t, n) {
		return this.submit({
			op: "native",
			node: e,
			control: t,
			values: { value: n }
		});
	}
	setLight(e, t, n) {
		return this.submit({
			op: "native",
			node: e,
			control: t,
			values: { is_on: n }
		});
	}
	setClimate(e, t, n) {
		return this.submit({
			op: "native",
			node: e,
			control: t,
			values: n
		});
	}
	accounts() {
		return this.administration(), this.read("access_users");
	}
	editor(e) {
		let t = this.workspace;
		JSON.stringify(t?.editor) !== JSON.stringify(e) && this.client.navigate(this.id, { editor: e });
	}
	administration(e = {}) {
		let t = this.workspace?.editor, n = {
			...t?.kind === "administration" ? t : { kind: "administration" },
			...e
		};
		this.editor(n);
	}
	selectAccessAccount(e) {
		this.administration({ user: e });
	}
	async submit(e) {
		let t = ps(e), n = this.client.submit(this.id, t, e);
		try {
			return await this.wait(() => {
				let e = this.state.requests[n];
				if (!e) throw new ut("unavailable");
				if (e.status === "success") return { value: e.outcome };
				if (e.status === "unconfirmed") throw new lt(String(e.outcome));
				if (e.status === "failed") throw new ut(String(e.outcome));
			}, [["requests", n]]);
		} finally {
			this.workspace?.latestRequestBySlot[t] === n && this.client.dismiss(this.id, t);
		}
	}
	readPreview() {
		return Vt(this.state, this.id);
	}
	async action(e, t) {
		let n = this.workspace;
		if (!n || !this.site?.directory) throw new ut("unavailable");
		if (e === "preview") {
			let { domain: e, root: r, filters: i, things: a } = t, o = {
				domain: e,
				root: r,
				...a && { things: a }
			}, s = W(i.flat());
			if (n.invalidSelection || n.filters.length !== s.length || n.filters.some((e, t) => s[t] !== e)) throw new ut("stale_group_preview");
			return JSON.stringify(n.preview) !== JSON.stringify(o) && this.client.navigate(this.id, { preview: o }), this.read("preview");
		}
		if (e === "apply") {
			let { token: n, values: r } = t;
			try {
				return await this.submit({
					op: e,
					token: n,
					values: r
				});
			} catch (e) {
				throw e instanceof Error && ["preview_required", "stale_group_preview"].includes(e.message) ? new ut("stale_group_preview") : e;
			}
		}
		if (e === "schedule_info") {
			this.editor({
				kind: "field",
				...t
			});
			let n = await this.read(e);
			return {
				...n,
				tables: n.schedules,
				rulesEditable: typeof n.token == "string"
			};
		}
		if (e === "schedule") return this.submit({
			op: "rules" in t ? "schedule_rules" : "schedule",
			...t
		});
		if (e === "maintenance") {
			this.administration();
			let [e, t] = await Promise.all([this.read("access_users"), this.read("shared_schedule_list")]), n = this.site?.directory;
			if (!n?.admin) throw new ut("unavailable");
			let { nodes: r } = os(n, n.root, [], [
				n.instance,
				0,
				0
			]);
			return {
				accounts: e,
				accessTree: {
					root: n.root,
					nodes: r
				},
				tables: Object.fromEntries(t.map((e) => [e.id, {
					...e.definition,
					updateToken: e.update_token,
					deleteToken: e.delete_token
				}]))
			};
		}
		if (e === "access_review" || e === "grant") {
			let { user: r, assignment: i, access_version: a, refresh: o } = t;
			if (e === "access_review") this.selectAccessAccount(r);
			else {
				if (n.editor?.kind !== "administration" || n.editor.user !== r) throw new ut("stale_review");
				await this.submit({
					op: e,
					user: r,
					access_version: a,
					node: i.group ?? this.site.directory.root,
					permission: i.level
				});
				let t = this.workspace?.editor;
				if (t?.kind !== "administration" || t.user !== r) throw new DOMException("Account changed", "AbortError");
			}
			let s = await this.read("access_review", e === "access_review" && o), c = this.site.directory.root, l = Object.fromEntries(Object.entries(s.grant.groups ?? {}).map(([e, t]) => [c + "." + e, t.permission]));
			return {
				...s,
				grant: {
					model: s.grant.site,
					groups: l
				}
			};
		}
		if (e === "usage") return this.administration({ usage: t.id }), this.read("shared_schedule_usage");
		if (e === "catalog") {
			this.administration();
			let { id: e, definition: n, token: r } = t;
			return this.submit(n === null ? {
				op: "shared_schedule_delete",
				id: e,
				token: r ?? ""
			} : r ? {
				op: "shared_schedule_update",
				id: e,
				definition: n,
				token: r
			} : {
				op: "shared_schedule_create",
				id: e,
				definition: n
			});
		}
		if (e === "preset" || e === "new_preset") return this.submit({
			op: e,
			...t
		});
		throw new ut("invalid_request");
	}
	async request(e, t = {}) {
		return await this.action(e, t);
	}
}, hs, gs, _s, vs = o((() => {
	R(), Wi(), Sr(), qr(), hs = (e) => F`<ha-icon icon=${"mdi:" + e} aria-hidden="true"></ha-icon>`, gs = () => "option_" + crypto.randomUUID().replaceAll("-", ""), _s = class {
		review;
		rows;
		editing;
		menu;
		constructor(e) {
			this.review = e, this.rows = structuredClone(e.data);
		}
		get dirty() {
			return JSON.stringify(this.rows) !== JSON.stringify(this.review.data);
		}
		get valid() {
			let e = this.rows.map((e) => e.name.trim().toLowerCase());
			return e.length > 0 && e.every(Boolean) && new Set(e).size === e.length;
		}
		remove(e) {
			let t = this.rows.findIndex((t) => t.id === e);
			t < 0 || e === this.review.meta.current || (this.rows.splice(t, 1), this.editing === e && (this.editing = void 0));
		}
		command(e) {
			return {
				...et({
					op: "field_options_save",
					...e
				}, this.review),
				data: this.rows.map((e) => ({
					...e,
					name: e.name.trim()
				}))
			};
		}
		render(e, t, n, r) {
			return F`
      ${Hi(this.rows, (e) => e.id, (i, a) => {
				let o = i.id === this.review.meta.current, s = (e) => {
					this.rows.splice(a, 1), this.rows.splice(a + e, 0, i), n();
				}, c = this.editing === i.id, l = this.menu === i.id, u = this.rows.some((e) => i !== e && i.name.trim().toLowerCase() === e.name.trim().toLowerCase());
				return F`<div class="interval-option">
          <strong>${i.name || e("intervalOptionName")}${o ? F`<small class="interval-now">${e("intervalNow")}</small>` : I}</strong>
          ${Q(hs("pencil-outline"), () => {
					this.editing = c ? void 0 : i.id, n();
				}, {
					label: e("intervalEditOption", { name: i.name }),
					appearance: "plain",
					disabled: t
				})}
          ${Q(hs("dots-vertical"), () => {
					this.menu = l ? void 0 : i.id, n();
				}, {
					label: e("intervalMore", { name: i.name }),
					expanded: l,
					appearance: "plain",
					disabled: t
				})}
          ${l ? F`<div class="interval-toolbar interval-option-tools">
            ${Q(F`${hs("arrow-up")}${e("intervalMoveUp")}`, () => s(-1), {
					appearance: "plain",
					disabled: t || !a
				})}
            ${Q(F`${hs("arrow-down")}${e("intervalMoveDown")}`, () => s(1), {
					appearance: "plain",
					disabled: t || a === this.rows.length - 1
				})}
            ${Q(hs("trash-can-outline"), () => r(i.id, i.name), {
					label: e("remove"),
					appearance: "plain",
					disabled: t || o
				})}
          </div>` : I}
          ${c ? F`<div class="interval-option-edit"><ha-input label=${e("intervalOptionName")} .value=${i.name}
            ?disabled=${t} @input=${(e) => {
					i.name = e.currentTarget.value, n();
				}}></ha-input></div>` : I}
          ${!i.name.trim() || u ? F`<small class="interval-option-edit" role="alert">
            ${e(u ? "intervalSameName" : "intervalMissingName")}</small>` : I}
        </div>`;
			})}
      ${Q(F`${hs("plus")}${e("intervalAddOption")}`, () => {
				this.menu = void 0, this.editing = gs(), this.rows.push({
					id: this.editing,
					name: ""
				}), n();
			}, {
				appearance: "plain",
				disabled: t
			})}`;
		}
	};
}));
// src/interval-access.ts
function ys(e, t, n, r, i, a, o, s, c) {
	let l = Object.entries(n).map(([e, t]) => ({
		value: e,
		label: t.name
	})).sort((e, t) => e.label.localeCompare(t.label)), u = /* @__PURE__ */ new Map();
	for (let { label: e } of l) u.set(e, (u.get(e) ?? 0) + 1);
	for (let e of l) u.get(e.label) > 1 && (e.label = `${e.label} · ${e.value.slice(-6)}`);
	let d = (e, n, r) => {
		if (n === "site") r === "-" ? delete i.site : i.site = r;
		else {
			let a = i.groups ??= {}, o = e.slice(t.root.length + 1);
			r === "-" ? delete a[o] : a[o] = {
				kind: n,
				permission: r
			}, Object.keys(a).length || delete i.groups;
		}
		s();
	}, f = (n) => {
		let r = t.nodes[n], s = n === t.root ? "site" : r.kind;
		if (s !== "site" && s !== "space" && s !== "group") return I;
		let c = s === "site" ? i.site : i.groups?.[n.slice(t.root.length + 1)]?.permission, l = a.meta.sources?.[n];
		return F`<div class="interval-option">
        ${Wr(r.name, [{
			value: "-",
			label: e("unassigned")
		}, ...bs.map((t) => ({
			value: t,
			label: e(xs[t])
		}))], c ?? "-", (e) => d(n, s, e), o || t.readonly, e("choose"))}
        ${bs.map((r) => {
			let i = (l?.[r] ?? []).filter((e) => e !== n);
			return i.length ? F`<small>${e(xs[r])} · ${e("inheritedFrom", { sources: i.map((e) => t.nodes[e]?.name ?? e).join(" · ") })}</small>` : I;
		})}
      </div>`;
	}, p = (e, n) => {
		let r = t.nodes[e], i = [...n, e], a = r.children.filter((e) => !i.includes(e) && t.nodes[e]?.kind !== "thing" && t.nodes[e]);
		return F`<li>${f(e)}
      ${a.length ? F`<ul>${a.map((e) => p(e, i))}</ul>` : I}</li>`;
	};
	return F`${Wr(e("accessAccount"), l, r, c, o, e("choose"))}
    ${n[r]?.admin ? F`<p>${e("adminFullAccess")}</p>` : I}
    ${a ? F`<ul class="interval-access-tree">${p(t.root, [])}</ul>` : I}`;
}
var bs, xs, Ss = o((() => {
	R(), qr(), bs = [
		"read",
		"control",
		"configure"
	], xs = {
		read: "readAccess",
		control: "manage",
		configure: "intervalConfigure"
	};
}));
// src/interval-menu.ts
function Cs(e, t, n, r, i) {
	let a;
	return F`<dialog class="interval-menu" aria-label=${n}
    @cancel=${(e) => {
		e.preventDefault(), e.stopPropagation(), i();
	}}
    @click=${(e) => {
		if (e.target !== e.currentTarget) return;
		let t = e.currentTarget.getBoundingClientRect();
		(e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && i();
	}}
    ${_a((e) => {
		if (a?.(), !(e instanceof HTMLDialogElement)) return;
		let n, r = 0, o = () => {
			if (!e.isConnected) return;
			let t = n?.getBoundingClientRect(), { width: r, height: i } = e.getBoundingClientRect();
			if (!t) {
				e.style.left = (innerWidth - r) / 2 + "px", e.style.top = (innerHeight - i) / 2 + "px", e.style.bottom = "auto", e.style.maxHeight = "";
				return;
			}
			let a = innerHeight - t.bottom - 4 - 8, o = t.top - 4 - 8, s = a < 264 && o > a;
			e.style.left = Math.max(8, Math.min(innerWidth - r - 8, t.right - r)) + "px", e.style.top = s ? "auto" : t.bottom + 4 + "px", e.style.bottom = s ? innerHeight - t.top + 4 + "px" : "auto", e.style.maxHeight = (s ? o : a) + "px";
		}, s = new ResizeObserver(o), c = (t) => {
			t.key === "Escape" && e.open && (t.preventDefault(), t.stopImmediatePropagation(), i());
		};
		r = requestAnimationFrame(() => {
			if (!e.isConnected) return;
			let r = e.closest("ha-dialog, .things-dialog");
			n = r?.querySelector(t), e.open || (n?.scrollIntoView({
				block: "nearest",
				behavior: "instant"
			}), e.showModal()), n?.setAttribute("data-open", ""), o(), s.observe(e), r && s.observe(r), window.addEventListener("resize", o), window.addEventListener("keydown", c, !0);
		}), a = () => {
			n?.removeAttribute("data-open"), cancelAnimationFrame(r), s.disconnect(), window.removeEventListener("resize", o), window.removeEventListener("keydown", c, !0);
		};
	})}>
      ${e}
      <button class="interval-menu-back" type="button" @click=${i}>${r}</button>
    </dialog>`;
}
var ws = o((() => {
	R(), ya();
}));
// src/interval-program.ts
function Ts(e) {
	if (!e.repeat && Bs.test(e.start) && Bs.test(e.end)) return "once";
	if (!e.repeat || !zs.test(e.start) || !zs.test(e.end)) return "advanced";
	let { freq: t, byday: n, ...r } = e.repeat;
	return Object.keys(r).length ? "advanced" : t === "DAILY" && n === void 0 || t === "WEEKLY" && Array.isArray(n) && n.length && n.every((e) => Rs.some((t) => t === e)) ? "weekly" : "advanced";
}
function Es(e) {
	return e.repeat?.freq === "DAILY" ? [...Rs] : e.repeat?.byday ?? [];
}
function Ds(e) {
	return e.end_day_offset ?? Number(e.end <= e.start);
}
function Os(e) {
	return e === "boolean" || typeof e == "object" && e.type === "boolean" ? [!0, !1] : typeof e == "object" && Array.isArray(e.options) ? e.options.filter((e) => typeof e == "string") : [];
}
function ks(e, t, n) {
	return n ? {
		start: t + "T08:00",
		end: t + "T09:00",
		value: e
	} : {
		start: "08:00",
		end: "09:00",
		repeat: { freq: "DAILY" },
		value: e
	};
}
function As(e, t) {
	let n = Os(e);
	return n.length ? n.includes(t) ? t : n[0] : typeof t == "number" && Number.isFinite(t) ? t : typeof e == "object" && typeof e.min == "number" ? e.min : 0;
}
function js(e, t, n = "value") {
	let r = n === "target_temperature" ? t?.attributes.temperature : t?.state;
	return (e === "boolean" || typeof e == "object" && e.type === "boolean") && (r === "on" || r === "off") ? r === "on" : typeof e == "object" && e.type === "number" && typeof r == "string" && r.trim() ? As(e, Number(r)) : As(e, typeof r == "object" ? void 0 : r);
}
function Ms(e, t) {
	let n = Os(t);
	return n.length ? n.includes(e) : typeof t != "object" || t.type !== "number" || typeof e == "number" && Number.isFinite(e) && (typeof t.min != "number" || e >= t.min) && (typeof t.max != "number" || e <= t.max) && (typeof t.step != "number" || Math.abs((e - (Number(t.min) || 0)) / t.step - Math.round((e - (Number(t.min) || 0)) / t.step)) < 1e-8);
}
function Ns(e, t) {
	return e.name.trim().length > 0 && Ms(e.program.default, t) && e.program.rules.every((e) => {
		if (!Ms(e.value, t)) return !1;
		let n = Ts(e);
		return n === "weekly" ? Es(e).length > 0 && (Ds(e) > 0 || e.end > e.start) : n === "once" ? e.end > e.start : zs.test(e.start) && zs.test(e.end) || Bs.test(e.start) && Bs.test(e.end);
	});
}
function Ps(e) {
	if (Ts(e) === "advanced") return;
	let t = (e) => Number(e.slice(0, 2)) * 60 + Number(e.slice(3));
	return Ts(e) === "once" ? (Date.parse(e.end + "Z") - Date.parse(e.start + "Z")) / 6e4 : Ds(e) * 1440 + t(e.end) - t(e.start);
}
function Fs(e = /* @__PURE__ */ new Date(), t) {
	let n = new Intl.DateTimeFormat("en", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		timeZone: t
	}).formatToParts(e);
	return [
		"year",
		"month",
		"day"
	].map((e) => n.find((t) => t.type === e)?.value).join("-");
}
function Is(e, t = Date.now(), n) {
	if (!e.length) return [];
	let r = e[0].start.slice(0, 10), i = Date.parse(r + "T00:00:00Z"), a = 864e5, o = (e) => Date.parse(e.slice(0, 19) + "Z"), s = e.find((e) => Date.parse(e.start) <= t && t < Date.parse(e.end)), c;
	if (s && n) {
		let e = new Intl.DateTimeFormat("en-GB", {
			timeZone: n,
			hourCycle: "h23",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		}).format(new Date(t));
		c = o(Fs(new Date(t), n) + "T" + e);
	} else s && (c = t + o(s.start) - Date.parse(s.start));
	return Array.from({ length: 7 }, (t, n) => {
		let r = i + n * a, s = r + a, l = e.flatMap((e) => {
			let t = Math.max(o(e.start), r), n = Math.min(o(e.end), s);
			return t < n ? [{
				left: (t - r) / a,
				width: (n - t) / a,
				value: e.value,
				start: new Date(t).toISOString().slice(11, 16),
				end: n === s ? "24:00" : new Date(n).toISOString().slice(11, 16)
			}] : [];
		});
		return {
			date: new Date(r).toISOString().slice(0, 10),
			segments: l,
			marker: c !== void 0 && c >= r && c < s ? (c - r) / a : void 0
		};
	});
}
function Ls(e, t, n) {
	let r = new Set(e?.freq === "DAILY" ? Rs : e?.byday ?? []);
	return n ? r.add(t) : r.delete(t), r.size === 7 ? { freq: "DAILY" } : {
		freq: "WEEKLY",
		byday: Rs.filter((e) => r.has(e))
	};
}
var Rs, zs, Bs, Vs = o((() => {
	Rs = [
		"MO",
		"TU",
		"WE",
		"TH",
		"FR",
		"SA",
		"SU"
	], zs = /^(?:[01]\d|2[0-3]):[0-5]\d$/, Bs = /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d$/;
}));
// src/interval-editor.ts
function Hs(e, t) {
	if (e === !1 || e === "off" || e === "after_hours") return Ys;
	if (e === !0 || e === "on" || e === "working_hours") return Xs;
	if (e === "duty") return "#f6a327";
	if (e === "break") return "#9961da";
	if (typeof e == "number") return `hsl(${Math.round(e * 137.508) % 360} 58% 50%)`;
	let n = Os(t).indexOf(e);
	return n >= 0 && n < Zs.length ? Zs[n] : `hsl(${n * 137.508} 56% 50%)`;
}
function Us(e, t) {
	return F`<i class="interval-dot" style=${`--interval-color:${Hs(e, t)}`}></i>`;
}
function Ws(e, t) {
	let n = Math.floor(e / 60), r = e % 60;
	return n ? r ? t("intervalDuration", {
		hours: n,
		minutes: r
	}) : t("intervalHours", { hours: n }) : t("intervalMinutes", { minutes: r });
}
function Gs(e, t) {
	return e === null ? "—" : typeof e == "boolean" ? t(e ? "lightOn" : "lightOff") : typeof e == "string" ? ko(e, t) : String(e);
}
function Ks(e, t, n, r, i, a, o = "draft") {
	let s = Os(e);
	if (s.length) return F`<span class="interval-value">
    ${t === null ? I : Us(t, e)}
    <select aria-label=${n} ?disabled=${a} @change=${(e) => {
		let t = s.find((t) => String(t) === Qs(e));
		t !== void 0 && r(t);
	}}>
      ${t === null ? F`<option value="" disabled selected>—</option>` : I}
      ${s.map((e) => F`<option value=${String(e)} ?selected=${e === t}>${Gs(e, i)}</option>`)}
    </select>
  </span>`;
	let c = typeof e == "object" ? e : {};
	return F`<ha-input type="number" aria-label=${n} label=${n} .value=${t === null ? "" : String(t)}
    .min=${c.min} .max=${c.max} .step=${c.step ?? "any"} .suffix=${c.unit ?? ""}
    ?disabled=${a} @input=${o === "draft" ? (e) => {
		let t = Qs(e);
		r(t.trim() ? Number(t) : NaN);
	} : I} @change=${o === "immediate" ? (n) => {
		let i = Qs(n).trim(), a = i ? Number(i) : NaN;
		Ms(a, e) ? a !== t && r(a) : n.currentTarget.value = t === null ? "" : String(t);
	} : I}></ha-input>`;
}
function qs(e, t, n, r, i) {
	let a = [.../* @__PURE__ */ new Set([
		...t.program.rules.filter((e) => e.enabled !== !1).map((e) => e.value),
		...e.map((e) => e.value),
		t.program.default
	])], o = (e) => Hs(e, t.type), s = new Intl.DateTimeFormat(r, {
		weekday: "short",
		timeZone: "UTC"
	});
	return F`<div class="interval-preview" role="group" aria-label=${n("intervalPreview")}>
    <div class="interval-legend">${a.map((e) => F`<span><i style=${`--interval-color:${o(e)}`}></i>${Gs(e, n)}</span>`)}</div>
    ${Is(e, Date.now(), i).map(({ date: e, segments: t, marker: r }) => F`<details class="interval-day" ?data-today=${r !== void 0}>
      <summary><span>${ec(s.format(/* @__PURE__ */ new Date(e + "T00:00:00Z")))}</span>
        <span class="interval-strip">
          ${t.map((e) => F`<i style=${`left:${e.left * 100}%;width:${e.width * 100}%;--interval-color:${o(e.value)}`} title=${`${e.start}–${e.end} · ${Gs(e.value, n)}`}></i>`)}
          ${r === void 0 ? I : F`<b style=${`left:${r * 100}%`} aria-label=${n("intervalNow")}></b>`}
        </span>
      </summary>
      <ul>${t.map((e) => F`<li>${e.start}–${e.end} · ${Gs(e.value, n)}</li>`)}</ul>
    </details>`)}
    <div class="interval-axis" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
  </div>`;
}
var Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc = o((() => {
	R(), ya(), Ur(), Wi(), qr(), jo(), Vs(), Js = [
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday",
		"sunday"
	], Ys = "#c5d4de", Xs = "#039ed5", Zs = [
		"#45a287",
		"#df7377",
		"#7292e0",
		"#c38452"
	], Qs = (e) => e.currentTarget.value, $s = (e) => F`<ha-icon icon=${"mdi:" + e} aria-hidden="true"></ha-icon>`, ec = (e) => e.charAt(0).toUpperCase() + e.slice(1), tc = class {
		name;
		defaultValue;
		original;
		rows = [];
		next = 0;
		expanded;
		removed;
		addForm = !1;
		reveal;
		type;
		changed;
		constructor(e, t, n) {
			this.type = t, this.changed = n, this.original = structuredClone(e), this.name = e.name, this.defaultValue = e.program.default;
			for (let t of e.program.rules) this.rows.push({
				id: this.next++,
				rule: structuredClone(t),
				form: Ts(t)
			});
		}
		get data() {
			return {
				...this.original,
				name: this.name,
				program: {
					default: this.defaultValue,
					rules: this.rows.map((e) => e.rule)
				}
			};
		}
		get dirty() {
			return JSON.stringify(this.data) !== JSON.stringify(this.original);
		}
		get valid() {
			return this.name.trim().length > 0 && this.validProgram;
		}
		get validProgram() {
			return Ns({
				...this.data,
				name: "preview",
				program: {
					...this.data.program,
					rules: this.rows.filter((e) => e.form !== "advanced").map((e) => e.rule)
				}
			}, this.type) && this.rows.filter((e) => e.form === "weekly").every((e) => Es(e.rule).length > 0);
		}
		render(e, t, n) {
			return F`<div class="interval-program">
      <div class="interval-default"><span>${e("intervalDefault")}</span>${Ks(this.type, this.defaultValue, e("intervalDefault"), (e) => {
				this.defaultValue = e, this.changed();
			}, e, t)}</div>
      ${Hi(this.rows, (e) => e.id, (n, r) => {
				let { id: i, rule: a, form: o } = n, s = this.expanded === i && o !== "advanced", c = (e) => {
					Object.assign(a, e), this.changed();
				}, l = (e) => {
					this.rows.splice(r, 1), this.rows.splice(r + e, 0, n), this.changed();
				}, u = () => {
					this.removed = {
						index: r,
						row: n
					}, this.rows.splice(r, 1), this.expanded = void 0, this.changed();
				}, d = Ps(a), f = o === "weekly" ? Es(a) : [], p = (n, r) => {
					let i = e(n === "start" ? r === "date" ? "intervalStartDate" : "intervalStartTime" : r === "date" ? "intervalEndDate" : "intervalEndTime"), [s, l] = o === "once" ? a[n].split("T") : ["", a[n]];
					return F`<label><span>${r === "time" ? e(n === "start" ? "intervalStart" : "intervalEnd") : i}
            ${n === "end" && r === "time" && d && d > 0 ? F`<span class="interval-duration">${Ws(d, e)}</span>` : I}</span>
            <input type=${r} aria-label=${i} .value=${Vr(r === "date" ? s : l)}
              ?disabled=${t} @input=${(e) => {
						let t = Qs(e);
						c({ [n]: o === "weekly" ? t : r === "date" ? t + "T" + l : s + "T" + t });
					}}></label>`;
				}, m = (t) => f.length === 1 ? e(Js[(Rs.indexOf(f[0]) + t) % 7]) : "", h = (t) => t ? [t === 1 ? e("intervalDayLater") : e("intervalInDays", { days: t }), m(t)].filter(Boolean).join(" · ") : e("intervalSameDay"), g = o === "once" ? [a.start, a.end].map((e) => e.replace("T", " ")).join(" → ") : Ds(a) ? f.length === 1 ? `${m(0)} ${a.start} → ${m(Ds(a))} ${a.end}` : `${a.start} → ${a.end} · ${h(Ds(a))}` : a.start + "–" + a.end, _ = () => {
					this.expanded = s ? void 0 : i, this.changed();
				}, v = (e) => Array.isArray(e) ? e.join(", ") : typeof e == "string" ? e : "";
				return F`<article class="interval-rule" ${_a((e) => {
					e && this.reveal === i && (this.reveal = void 0, requestAnimationFrame(() => e.scrollIntoView({
						block: "nearest",
						behavior: "instant"
					})));
				})} ?data-open=${s} ?data-disabled=${a.enabled === !1}>
          ${o === "advanced" ? F`<div class="interval-rule-summary">
              <strong>${Gs(a.value, e)}</strong>
              <span>${a.start}–${a.end} ${v(a.repeat?.freq)} ${v(a.repeat?.byday)}</span>
              <span>${$s("lock-outline")} ${e("intervalReadOnly")}${a.enabled === !1 ? ` · ${e("lightOff")}` : ""}</span>
            </div>` : s ? F`
              <div class="interval-toolbar interval-edit-tools">
                ${Q($s("close"), _, {
					label: e("close"),
					appearance: "plain"
				})}
                ${Q($s("arrow-up"), () => l(-1), {
					label: e("intervalMoveUp"),
					appearance: "plain",
					disabled: t || !r
				})}
                ${Q($s("arrow-down"), () => l(1), {
					label: e("intervalMoveDown"),
					appearance: "plain",
					disabled: t || r === this.rows.length - 1
				})}
                ${Ks(this.type, a.value, e("ruleValue"), (e) => c({ value: e }), e, t)}
                <ha-switch aria-label=${e("ruleEnabled")} .checked=${a.enabled !== !1} ?disabled=${t}
                  @change=${(e) => c({ enabled: e.currentTarget.checked })}></ha-switch>
                ${Q($s("trash-can-outline"), u, {
					label: e("remove"),
					appearance: "plain",
					disabled: t
				})}
              </div>
              ${o === "weekly" ? F`<div class="interval-week">
                <span>${e("intervalStartDays")}</span>
                <div class="interval-days" role="group" aria-label=${e("intervalStartDays")}>
                  ${Rs.map((n, r) => F`<button type="button" ?disabled=${t}
                    @click=${() => c({ repeat: Ls(a.repeat, n, !f.includes(n)) })}
                    aria-pressed=${String(f.includes(n))}>${e(Js[r])}</button>`)}
                </div>
              </div>` : I}
              <div class="interval-form">
                ${o === "once" ? [p("start", "date"), p("end", "date")] : I}
                ${p("start", "time")}${p("end", "time")}
                ${o === "weekly" ? F`<label class="interval-end"><span>${e("intervalEndDay")}</span>
                  <select aria-label=${e("intervalEndDay")} ?disabled=${t}
                    @change=${(e) => c({ end_day_offset: +Qs(e) })}>
                    ${Array.from({ length: 8 }, (e, t) => F`<option value=${String(t)} ?selected=${t === Ds(a)}>${h(t)}</option>`)}
                  </select>
                </label>` : I}
              </div>
              ${o === "weekly" && !f.length ? F`<small role="alert">${e("intervalMissingDays")}</small>` : d !== void 0 && d <= 0 ? F`<small role="alert">${e("intervalInvalidTime")}</small>` : I}
            ` : F`<button type="button" class="interval-rule-summary" aria-expanded="false" @click=${_}>
                <strong>${Us(a.value, this.type)}${Gs(a.value, e)}</strong><span>${g}</span>
                ${a.enabled === !1 ? F`<span>${e("lightOff")}</span>` : I}
                ${o === "weekly" ? F`<span class="interval-week-chips">
                  ${Rs.map((t, n) => F`<span ?data-set=${f.includes(t)}>${e(Js[n])}</span>`)}
                </span>` : I}
              </button>`}
        </article>`;
			})}
      ${t ? I : F`<div class="interval-toolbar">
        ${this.removed ? Q(e("intervalUndo"), () => {
				this.rows.splice(this.removed.index, 0, this.removed.row), this.removed = void 0, this.changed();
			}, { appearance: "plain" }) : I}
        ${this.addForm ? [!1, !0].map((t) => Q(e(t ? "intervalOnce" : "intervalWeekly"), () => {
				let e = this.next++, r = typeof this.defaultValue == "boolean" ? !this.defaultValue : this.defaultValue;
				this.reveal = e, this.rows.push({
					id: e,
					rule: ks(r, n ?? Fs(), t),
					form: t ? "once" : "weekly"
				}), this.expanded = e, this.addForm = !1, this.changed();
			})) : Q($s("plus"), () => {
				this.addForm = !0, this.changed();
			}, {
				label: e("addRule"),
				className: "interval-add",
				appearance: "accent",
				expanded: !1
			})}
      </div>`}
    </div>`;
		}
	};
})), rc = /* @__PURE__ */ c({
	IntervalPanel: () => fc,
	intervalField: () => ac,
	intervalState: () => oc
});
function ic(e) {
	return e?.schema_version === 6 ? JSON.stringify([
		e.site_id,
		e.instance,
		e.owner_epoch
	]) : void 0;
}
function ac(e, t) {
	let n = e.model();
	return n && $e(n, t);
}
function oc(e, t) {
	return Ze(e.entity(t.entity_id), t.field);
}
var sc, cc, lc, uc, dc, fc, pc = o((() => {
	R(), ya(), vs(), Ss(), Sr(), qr(), Lo(), ws(), nc(), Vs(), sc = {
		local: "intervalLocal",
		system: "intervalSystem",
		shared: "intervalShared"
	}, cc = {
		local: "intervalLocalSchedule",
		system: "intervalSystemSchedule",
		shared: "intervalSharedSchedule"
	}, lc = (e) => F`<ha-icon icon=${"mdi:" + e} aria-hidden="true"></ha-icon>`, uc = (e) => {
		let t = e instanceof Error ? e.message : "";
		return t === "stale_review" ? "intervalConflict" : t === "schedule_in_use" ? "intervalInUse" : t === "schedule_exists" ? "intervalDuplicate" : "changeFailed";
	}, dc = {
		intervalDiscard: "intervalDiscardChanges",
		intervalConfirmShare: "intervalShare",
		intervalConfirmDelete: "intervalDeleteSchedule",
		intervalRemoveOption: "remove"
	}, fc = class e {
		screen;
		owner;
		variant;
		get choices() {
			return this.port.list("schedule_list");
		}
		get variants() {
			return this.port.list("setting_list");
		}
		source;
		draft;
		draftId;
		preview = [];
		previewKey = "";
		previewTimer;
		previewPending = !1;
		previewError = !1;
		options;
		accessAccounts = {};
		account = "";
		accessReview;
		accessDraft = {};
		creation;
		message;
		confirm;
		sequence = 0;
		pending;
		get busy() {
			return this.pending !== void 0;
		}
		disposed = !1;
		port;
		changed;
		close;
		target;
		scope;
		couldAssign;
		constructor(e, t, n, r, i) {
			this.port = e, this.changed = n, this.close = r, this.target = i, this.screen = t, this.owner = ic(e.model()), this.scope = e.scope(), this.couldAssign = !!i && ac(e, i.address)?.can_assign_schedule === !0;
		}
		get title() {
			return this.screen === "schedule" ? cc[this.source?.meta.scope ?? "local"] : {
				picker: "schedule",
				choose: "intervalResidents",
				variants: "intervalVariants",
				options: "intervalResidents",
				access: "accessRights"
			}[this.screen];
		}
		get picking() {
			return this.screen === "choose" || this.screen === "picker" && this.variant === void 0;
		}
		get assigning() {
			return this.pending === "write" && (this.screen === "picker" || this.screen === "choose");
		}
		get showingVariants() {
			return this.screen === "variants" || this.screen === "picker" && this.variant !== void 0;
		}
		get heading() {
			return this.showingVariants || this.screen === "options" ? this.target?.label : void 0;
		}
		get breadcrumb() {
			return this.showingVariants ? "intervalVariants" : this.screen === "options" ? "manage" : void 0;
		}
		get path() {
			return this.heading ? this.target?.nodeLabel : this.target && `${this.target.nodeLabel} · ${this.target.label}`;
		}
		get address() {
			return this.target.address;
		}
		get destination() {
			return this.variant === void 0 ? this.address : {
				...this.address,
				variant: this.variant
			};
		}
		get assignable() {
			return this.validOwner() && ac(this.port, this.address)?.can_assign_schedule === !0;
		}
		validOwner() {
			let e = this.port.model();
			if (this.disposed || this.owner === void 0 || ic(e) !== this.owner || !this.scope || this.port.scope() !== this.scope) return !1;
			if (!this.target) return e?.admin === !0;
			let t = ac(this.port, this.address);
			return !!t && (!this.couldAssign || t.can_assign_schedule === !0) && (!["options", "choose"].includes(this.screen) || t.can_edit_options === !0);
		}
		get dirty() {
			return this.screen === "schedule" ? this.draft?.dirty ?? !1 : this.screen === "options" ? this.options?.dirty ?? !1 : this.screen === "access" && this.accessReview ? JSON.stringify(this.accessDraft) !== JSON.stringify(this.accessReview.data) : !1;
		}
		start() {
			this.creation ? this.recover(this.creation) : this.screen === "picker" ? this.picker() : this.screen === "variants" ? this.loadVariants() : this.screen === "options" ? this.loadOptions() : this.screen === "choose" ? this.load({
				op: "field_options_get",
				...this.address
			}, (e) => {
				this.options = new _s(e);
			}) : this.screen === "access" && this.loadAccounts();
		}
		detach() {
			this.creation && this.target && !this.scope && (this.creation.waiting || this.busy) && this.port.park(e.resumeCheck(this.target, this.creation)), this.dispose();
		}
		static resumeCheck(t, { sent: n, check: r }) {
			return (i, a, o) => {
				if (typeof r(i.session, i.model()) != "object") return;
				let s = new e(i, "schedule", a, o, t);
				if (s.assignable) return s.variant = n.variant, s.draftId = n.id, s.creation = {
					sent: n,
					check: r,
					waiting: !0,
					checking: !1,
					attempted: !1
				}, s.draft = new tc(structuredClone(n.data), n.data.type, () => s.draftChanged()), s.message = "intervalUnconfirmed", s;
			};
		}
		sync() {
			return this.disposed ? !1 : this.port.model() ? (!this.scope && this.creation && (this.scope = this.port.scope()), this.validOwner() ? (this.creation?.waiting && !this.creation.attempted && this.port.online() && this.recover(this.creation), !0) : !1) : (this.creation && (this.creation.attempted = !1, this.scope = void 0), !!this.creation && (this.busy || this.creation.waiting));
		}
		dispose() {
			this.disposed = !0, this.sequence++, this.creation = void 0, clearTimeout(this.previewTimer);
		}
		begin(e) {
			clearTimeout(this.previewTimer), this.draftId = void 0, this.screen = e, this.message = void 0, this.confirm = void 0, this.pending = void 0, this.sequence++, this.changed();
		}
		async activity(e, t, n, r = "write") {
			if (!this.validOwner() || this.busy) return;
			let i = this.sequence;
			this.pending = r, this.message = void 0, this.changed();
			try {
				let n = await e();
				i === this.sequence && this.validOwner() && (this.pending = void 0, t(n));
			} catch (e) {
				if (i !== this.sequence || this.disposed) return;
				n ? n(e) : e instanceof DOMException && e.name === "AbortError" || (this.message = uc(e));
			} finally {
				i === this.sequence && !this.disposed && (this.pending = void 0, this.changed());
			}
		}
		resources(e) {
			this.variant !== void 0 && (e = [{
				op: "setting_list",
				...this.address
			}, ...e]), this.port.reads(e);
		}
		load(e, t, n = !1) {
			this.activity(async () => (this.resources([e]), this.port.read(e, n)), t, void 0, "read");
		}
		picker() {
			this.begin("picker"), this.load({
				op: "schedule_list",
				...this.destination
			}, () => {});
		}
		loadVariants(e = !1) {
			this.begin("variants"), this.variant = void 0, this.load({
				op: "setting_list",
				...this.address
			}, () => {}, e);
		}
		returnToField(e = !1) {
			this.creation = void 0, this.source = void 0, this.draft = void 0, this.variant === void 0 ? this.close() : this.loadVariants(e);
		}
		assign(e) {
			if (!this.assignable || e !== null && !this.choices.some((t) => t.id === e && t.compatible)) return;
			let t = {
				op: "setting_save",
				...this.destination,
				data: { schedule_id: e }
			};
			this.activity(() => this.port.write(t), () => this.returnToField(!0));
		}
		edition(e, t = !1) {
			this.begin("schedule"), this.source = void 0, this.draft = void 0, this.resetPreview(), this.load({
				op: "schedule_get",
				id: e
			}, (e) => {
				this.source = e, this.draft = new tc(e.data, e.meta.type, () => this.draftChanged()), this.draftChanged();
			}, t);
		}
		newDraft(e, t) {
			if (!this.assignable) return;
			let n = t ?? ac(this.port, this.address)?.schedule_type;
			if (!n) return;
			this.begin("schedule"), this.draftId = nt(), this.creation = void 0, this.source = void 0, this.resetPreview();
			let r = this.port.entity(this.address.entity_id), i = this.variant === void 0 ? js(n, r, this.address.field) : As(n, this.variants.find((e) => e.variant === this.variant)?.meta.effective_value), a = e ? {
				...structuredClone(e),
				name: "",
				type: n
			} : {
				name: "",
				type: n,
				editor: "intervals",
				program: {
					default: i,
					rules: []
				}
			};
			this.draft = new tc(a, n, () => this.draftChanged()), this.draftChanged();
		}
		resetPreview() {
			clearTimeout(this.previewTimer), this.preview = [], this.previewKey = "", this.previewError = this.previewPending = !1;
		}
		draftChanged() {
			if (this.changed(), !this.draft || this.disposed) return;
			let e = structuredClone(this.draft.data), t = {
				...e,
				name: e.name.trim() || this.source?.data.name || "Preview"
			}, n = JSON.stringify(t.program);
			if (this.previewKey === n) return;
			if (this.previewKey = n, this.previewError = !1, clearTimeout(this.previewTimer), !this.draft.validProgram) {
				this.previewPending = !1, this.preview = [];
				return;
			}
			let r = this.source, i = {
				op: "schedule_preview",
				...r ? { id: r.id } : this.destination,
				data: t
			}, a = r && {
				op: "schedule_get",
				id: r.id
			};
			this.previewPending = !0;
			let o = this.sequence;
			this.previewTimer = setTimeout(async () => {
				if (o === this.sequence && this.validOwner() && this.port.online()) try {
					this.resources(a ? [a, i] : [i]);
					let e = await this.port.read(i);
					o === this.sequence && this.previewKey === n && this.validOwner() && (this.preview = e);
				} catch (e) {
					o === this.sequence && this.previewKey === n && !(e instanceof DOMException && e.name === "AbortError") && (this.preview = [], this.previewError = !0);
				} finally {
					o === this.sequence && this.previewKey === n && !this.disposed && (this.previewPending = !1, this.changed());
				}
			}, 160);
		}
		saveSchedule() {
			if (!this.draft?.valid || this.previewPending || this.previewError || this.creation?.waiting) return;
			let e = {
				...this.draft.data,
				name: this.draft.name.trim()
			};
			if (this.source) {
				if (!this.source.meta.editable || !this.draft.dirty) return;
				let t = {
					...et({
						op: "schedule_save",
						id: this.source.id
					}, this.source),
					data: e
				};
				this.activity(() => this.port.write(t), () => this.returnToField(!0));
				return;
			}
			let t = this.port.model();
			if (!this.assignable || !t || !this.draftId) return;
			let n = rt(this.destination, e, this.draftId), r = {
				sent: n,
				check: ot(this.port.session, t, n),
				waiting: !1,
				checking: !1,
				attempted: !1
			};
			this.creation = r, this.activity(() => this.port.write(n), () => this.returnToField(), (e) => {
				e instanceof lt ? (r.waiting = !0, this.message = "intervalUnconfirmed", this.port.online() && this.recover(r)) : (this.creation = void 0, this.message = uc(e));
			});
		}
		async recover(e) {
			if (e.checking || !this.validOwner() || !this.port.online()) return;
			let t = this.port.model(), n = e.check(this.port.session, t);
			if (n === "discard") {
				this.close();
				return;
			}
			if (typeof n != "object") return;
			e.attempted = !0, e.checking = !0;
			let r = () => this.creation === e && this.validOwner();
			try {
				this.resources([n]);
				let t = await this.port.read(n, !0);
				if (!r()) return;
				let i = e.check(this.port.session, this.port.model(), t);
				if (typeof i == "object") {
					this.resources([i]);
					let n = await this.port.read(i, !0);
					if (!r()) return;
					i = e.check(this.port.session, this.port.model(), t, n);
				}
				i === "saved" ? this.returnToField() : i === "discard" ? this.close() : i === "conflict" ? (this.creation = void 0, this.message = "intervalDuplicate") : (e.waiting = !1, this.message = i === "retry" ? "intervalRetryCreate" : "intervalUnconfirmed", i !== "retry" && (e.waiting = !0));
			} catch {
				r() && (this.message = "intervalUnconfirmed");
			} finally {
				e.checking = !1, r() && this.changed();
			}
		}
		scheduleOperation(e, t) {
			let n = this.source.id;
			this.confirm = {
				message: e === "schedule_promote" ? "intervalConfirmShare" : "intervalConfirmDelete",
				accept: () => void this.activity(() => this.port.write({
					op: e,
					id: n,
					token: t
				}), () => this.returnToField(!0), (t) => {
					e === "schedule_promote" && t instanceof Error && t.message === "stale_review" ? (this.edition(n, !0), this.message = "intervalShareChanged") : this.message = uc(t);
				})
			}, this.changed();
		}
		loadOptions(e = !1) {
			this.begin("options"), this.options = void 0, this.load({
				op: "field_options_get",
				...this.address
			}, (e) => {
				this.options = new _s(e);
			}, e);
		}
		saveOptions() {
			if (!this.options?.valid || !this.options.dirty || this.confirm) return;
			let e = this.options.command(this.address);
			this.activity(() => this.port.write(e), () => this.close());
		}
		removeOption(e, t) {
			let n = this.options;
			!n || this.confirm || this.busy || (this.confirm = {
				message: "intervalRemoveOption",
				name: t,
				accept: () => {
					n.remove(e), this.changed();
				}
			}, this.changed());
		}
		loadAccounts() {
			this.activity(() => this.port.accounts(), (e) => {
				this.accessAccounts = e;
			});
		}
		loadAccess(e, t = !1) {
			this.begin("access"), this.account = e, this.accessReview = void 0, this.accessDraft = {}, e && !this.accessAccounts[e]?.admin && this.load({
				op: "access_get",
				user: e
			}, (e) => {
				this.accessReview = e, this.accessDraft = structuredClone(e.data);
			}, t);
		}
		saveAccess() {
			if (!this.account || !this.accessReview || !this.dirty) return;
			let e = {
				...et({
					op: "access_save",
					user: this.account
				}, this.accessReview),
				data: this.accessDraft
			};
			this.activity(() => this.port.write(e), () => this.loadAccess(this.account));
		}
		guard(e) {
			!this.busy && this.validOwner() && (this.dirty ? (this.confirm = {
				message: "intervalDiscard",
				accept: e
			}, this.changed()) : e());
		}
		back() {
			(!this.creation || this.scope || this.port.model()) && (this.validOwner() ? this.confirm ? (this.confirm = void 0, this.changed()) : this.pending === "read" && (this.screen === "picker" || this.screen === "choose" || this.screen === "schedule") ? this.returnToField() : this.guard(() => {
				this.screen === "schedule" || this.screen === "picker" ? this.returnToField() : this.close();
			}) : this.close());
		}
		get selected() {
			return this.variant === void 0 ? oc(this.port, this.address)?.schedule?.id : this.variants.find((e) => e.variant === this.variant)?.data.schedule_id;
		}
		renderPicker(e) {
			let t = (t, n, r, i, a) => {
				let o = a?.scope === "local" ? this.assignable : a?.scope === "shared" && this.port.model()?.admin && !this.port.model()?.readonly;
				return F`<div class="interval-choice" ?data-selected=${n}>
        <button type="button" aria-pressed=${n} ?disabled=${r || this.busy} @click=${i}>
          <span>${n ? lc("check") : I}</span>
          <span>${t}${a && !a.compatible ? F`<small>${lc("alert-outline")} ${e("temporarilyUnavailable")}</small>` : I}</span>
        </button>
        ${a ? Fo(e("intervalOpen", { name: t }), e("intervalOpen", { name: t }), o ? "mdi:pencil-outline" : "mdi:eye-outline", () => this.edition(a.id), !1, this.busy) : I}
      </div>`;
			};
			return this.screen === "choose" ? F`${this.options?.rows.map((e) => t(e.name, e.id === this.options.review.meta.current, !1, () => void this.activity(() => this.target.choose(e.id), () => this.close())))}` : F`
      <button type="button" class="interval-create" ?disabled=${!this.assignable || this.busy}
        @click=${() => this.newDraft()}>${lc("plus")}${e("create")}</button>
      ${t(e("intervalWithout"), !this.selected, !this.assignable, () => this.assign(null))}
      ${[
				"local",
				"system",
				"shared"
			].map((n) => {
				let r = this.choices.filter((e) => e.scope === n);
				return r.length ? F`<h3>${e(sc[n])}</h3>
          ${r.map((e) => t(e.name, e.id === this.selected, !this.assignable || !e.compatible, () => this.assign(e.id), e))}` : I;
			})}`;
		}
		variantName(e, t) {
			return e.meta.variant_name ?? Gs(e.variant, t);
		}
		renderVariants(e) {
			let t = ac(this.port, this.address), n = t?.schedule_type ?? t?.variant_type;
			return F`${this.variants[0]?.meta.selector_name ? F`<h3>${this.variants[0].meta.selector_name}</h3>` : I}
      ${this.variants.map((r) => {
				let i = r.data.schedule_id !== null, a = this.variantName(r, e), o = r.meta.effective_value, s = (e) => void this.activity(() => this.port.write({
					op: "setting_save",
					...this.address,
					variant: r.variant,
					data: { value: e }
				}), () => this.loadVariants(!0));
				return F`<div class="interval-option interval-control">
          <div class="interval-label"><span>${a}${r.meta.active ? F`<small class="interval-now">${e("intervalNow")}</small>` : I}</span>
            <small class="interval-muted">${i ? r.meta.schedule_name ? e("intervalAssigned", { name: r.meta.schedule_name }) : e("scheduled") : e("manual")}</small>
            ${r.meta.compatible === !1 ? F`<small role="status">${e("intervalScheduleFallback")}</small>` : I}
          </div>
          ${r.meta.writable ? I : No(e)}
          ${typeof r.data.value == "boolean" ? Po(a, o === !0, this.busy || !r.meta.writable, s) : n ? Ks(n, o, a, s, e, this.busy || !r.meta.writable, "immediate") : Gs(o, e)}
          ${t?.schedule_type ? Fo(`${e("schedule")} · ${a}`, e("schedule"), "mdi:calendar-clock-outline", () => {
					this.variant = r.variant, this.picker();
				}, i, this.busy, !0) : I}
        </div>`;
			})}`;
		}
		renderSchedule(e, t, n) {
			let r = this.draft, i = this.source;
			if (!r) return I;
			let a = i ? !i.meta.editable : !this.assignable;
			return F`
      <ha-input label=${e("scheduleName")} .value=${r.name}
        ?disabled=${a || this.busy || this.creation?.waiting === !0}
        @input=${(e) => {
				r.name = e.currentTarget.value, this.draftChanged();
			}}></ha-input>
      ${i && this.assignable ? F`<div class="interval-tools">
        <button type="button" ?disabled=${this.busy} @click=${() => this.guard(() => this.newDraft(i.data, i.meta.type))}>
          ${lc("content-copy")}${e("intervalCopy")}</button>
        <button type="button" ?disabled=${this.busy} @click=${() => this.guard(() => this.newDraft())}>
          ${lc("plus")}${e("intervalCreateNew")}</button>
      </div>` : I}
      <div class="interval-graph" aria-busy=${String(this.previewPending)}>
        ${this.preview.length ? qs(this.preview, r.data, e, t, n) : F`<p role="status">${e(this.previewPending ? "loading" : "intervalInvalidProgram")}</p>`}
      </div>
      ${r.render(e, a || this.busy || this.creation?.waiting === !0, Fs(/* @__PURE__ */ new Date(), n))}
      ${i && (i.meta.promotion_token || i.meta.delete_token) ? F`<div class="interval-toolbar">
        ${i.meta.promotion_token ? Q(e("intervalShare"), () => this.scheduleOperation("schedule_promote", i.meta.promotion_token), {
				appearance: "plain",
				disabled: this.busy || r.dirty
			}) : I}
        ${i.meta.delete_token ? Q(e("deleteSchedule"), () => this.scheduleOperation("schedule_delete", i.meta.delete_token), {
				appearance: "plain",
				disabled: this.busy || r.dirty
			}) : I}
      </div>` : I}`;
		}
		render(e, t, n) {
			if (!this.validOwner()) return F`<p role="status">${e("loadingModel")}</p>`;
			let r = F`<div class="interval-panel" data-editor=${this.screen}>
      ${{
				picker: () => this.renderPicker(e),
				choose: () => this.renderPicker(e),
				variants: () => this.renderVariants(e),
				schedule: () => this.renderSchedule(e, t, n),
				options: () => this.options?.render(e, this.busy || !!this.confirm, this.changed, (e, t) => this.removeOption(e, t)),
				access: () => ys(e, this.port.model(), this.accessAccounts, this.account, this.accessDraft, this.accessReview, this.busy, this.changed, (e) => this.guard(() => this.loadAccess(e)))
			}[this.screen]()}
      ${this.busy ? F`<p role="status">${e("loading")}</p>` : I}
      ${this.message ? F`<p role="alert">${e(this.message)}</p>` : I}
      ${this.message === "intervalConflict" ? Q(e("reloadSchedule"), () => this.guard(() => {
				this.screen === "schedule" && this.source && this.edition(this.source.id, !0), this.screen === "options" && this.loadOptions(!0), this.screen === "access" && this.loadAccess(this.account, !0);
			}), { appearance: "plain" }) : I}
      ${this.message === "changeFailed" && this.screen === "access" && this.account && !this.accessReview ? Q(e("refreshAccess"), () => this.loadAccess(this.account, !0), { appearance: "plain" }) : I}
      ${this.message === "intervalUnconfirmed" && this.creation ? Q(e("intervalCheckAgain"), () => this.creation && void this.recover(this.creation), {
				appearance: "plain",
				disabled: this.creation.checking
			}) : I}
    </div>`;
			if (this.screen !== "picker" && this.screen !== "choose") return r;
			let i = this.showingVariants ? F`<div class="interval-panel">${this.renderVariants(e)}</div>` : I;
			if (this.assigning) return F`${i}`;
			let a = this.variants.find((e) => e.variant === this.variant), o = a ? this.variantName(a, e) : this.target.label, s = `${e("schedule")} · ${o}`, c = Cs(r, this.screen === "choose" ? ".interval-resident" : `[data-calendar][aria-label="${CSS.escape(s)}"]`, this.screen === "choose" ? o : s, e("back"), () => this.back());
			return F`${i}${c}`;
		}
		confirmation(e) {
			let t = this.confirm;
			if (!t) return I;
			let n = t.message === "intervalDiscard", r = t.message === "intervalConfirmShare", i = (e, n) => {
				this.confirm !== t || n && (this.busy || !this.validOwner()) || (e.currentTarget.closest("dialog")?.close(), this.confirm = void 0, n && t.accept(), this.changed());
			};
			return F`<dialog class="interval-confirm" role="alertdialog" aria-labelledby="interval-question"
      ${_a((e) => {
				e instanceof HTMLDialogElement && queueMicrotask(() => {
					e.isConnected && !e.open && this.confirm === t && e.showModal();
				});
			})}
      @keydown=${(e) => {
				e.key === "Escape" && e.stopPropagation();
			}}
      @cancel=${(e) => {
				e.preventDefault(), e.stopPropagation(), i(e, !1);
			}}>
      <p id="interval-question">${e(t.message, { name: t.name || e("intervalOptionName") })}</p>
      <div class="interval-toolbar">
        ${Q(e(n ? "intervalKeepEditing" : "cancel"), (e) => i(e, !1), { appearance: "outlined" })}
        ${Q(e(dc[t.message]), (e) => i(e, !0), {
				appearance: r ? "accent" : "plain",
				className: r ? "" : "interval-danger",
				disabled: this.busy
			})}
      </div>
    </dialog>`;
		}
		footer(e) {
			if (this.screen === "picker" || this.screen === "choose" || this.screen === "variants") return F``;
			let t = this.draft, n = this.screen === "schedule" ? {
				run: () => this.saveSchedule(),
				allowed: (this.source?.meta.editable ?? this.assignable) && t?.valid && (!this.source || t.dirty) && !this.creation?.waiting && !this.previewError && !this.previewPending
			} : this.screen === "options" ? {
				run: () => this.saveOptions(),
				allowed: this.options?.valid && this.dirty
			} : this.screen === "access" ? {
				run: () => this.saveAccess(),
				allowed: this.dirty && !this.port.model()?.readonly
			} : void 0;
			return F`<div class="interval-toolbar">
      ${Q(e(n ? "cancel" : "back"), () => this.back(), {
				appearance: "plain",
				disabled: this.busy
			})}
      ${n ? Q(e("save"), n.run, {
				appearance: "accent",
				disabled: this.busy || !n.allowed || !this.validOwner()
			}) : I}
    </div>${this.confirmation(e)}`;
		}
	};
}));
// src/lovelace/site-operator-data.ts
Sr();
function mc(e, t) {
	return e?.length === t.length && t.every((t, n) => t === e[n]);
}
var hc = class {
	details;
	stop;
	lock;
	projection = new fs();
	presentPlan = ls();
	planOwners = /* @__PURE__ */ new WeakMap();
	requests;
	intervals;
	attachment;
	notify;
	host;
	constructor(e, t, n) {
		this.attachment = e, this.notify = t, this.host = n, this.requests = new ms(this.client, this.id);
		let r = JSON.stringify([globalThis.location?.pathname, this.workspace?.binding]), i = {
			session: this.app.session,
			park: (e) => this.app.parkCreation(r, e),
			scope: () => this.site?.scope,
			model: () => this.server?.connectionStatus === "online" ? this.site?.directory : void 0,
			list: (e) => {
				let t = Bt(this.client.getState(), this.id, e);
				return t?.status === "ready" && !t.invalidated && Array.isArray(t.data) ? t.data : [];
			},
			entity: (e) => this.site?.entities[e],
			online: () => this.server?.connectionStatus === "online",
			reads: (e) => this.requests.resources(e),
			read: (e, t) => this.requests.resource(e, t),
			write: async (e) => {
				await this.requests.writeResource(e);
			},
			accounts: () => this.requests.accounts()
		};
		this.intervals = {
			resume: (e, t) => this.app.takeCreation(r)?.(i, e, t),
			field: (e) => {
				let t = i.model();
				return t && $e(t, e);
			},
			state: (e) => Ze(i.entity(e.entity_id), e.field),
			writeValue: (e, t, n) => this.requests.writeValue(e, t, n),
			open: async (e, t, n, r) => {
				let { IntervalPanel: a } = await Promise.resolve().then(() => (pc(), rc));
				return new a(i, e, t, n, r);
			}
		};
	}
	get app() {
		return this.attachment.app;
	}
	get client() {
		return this.app.client;
	}
	get state() {
		return this.client.getState();
	}
	get id() {
		return this.attachment.workspace;
	}
	get workspace() {
		return this.state.workspaces[this.id];
	}
	get site() {
		let e = this.workspace?.siteKey;
		return e ? this.state.sites[e] : void 0;
	}
	get server() {
		return this.state.servers[this.app.session];
	}
	get snapshot() {
		return this.state;
	}
	get directory() {
		return this.projection.directory;
	}
	get interval() {
		return this.site?.directory?.schema_version === 6 ? this.intervals : void 0;
	}
	get deviceActions() {
		return this.requests;
	}
	get views() {
		return this.projection.views;
	}
	get readings() {
		return this.projection.readings;
	}
	get error() {
		return this.projection.error;
	}
	entityStates() {
		return this.projection.entityStates();
	}
	readPreview() {
		return this.requests.readPreview();
	}
	request(e, t = {}) {
		return this.requests.request(e, t);
	}
	selectAccessAccount(e) {
		this.requests.selectAccessAccount(e);
	}
	get browseSites() {
		if (!this.workspace?.binding.site && this.server && this.server.siteOrder.length > 1) return () => this.choose();
	}
	async start() {
		if (this.stop) return;
		let e = () => this.projection.observe(this.client, this.id, this.app.session, this.notify), t = this.host;
		if (!t) {
			this.stop = e();
			return;
		}
		let n = Yo(t, e), r = [
			"view",
			"path",
			"filters"
		].map((e) => Xo(t, [
			"workspaces",
			this.id,
			e
		], this.client.observer));
		this.stop = () => {
			for (let e of r) e.dispose();
			n();
		};
	}
	close() {
		this.requests.cancel(), this.stop?.(), this.attachment.release();
	}
	choose(e) {
		this.clearPanels(), this.client.choose(this.id, e);
	}
	readRoot() {
		let e = this.site?.directory;
		return e && this.workspace && Et(this.workspace, e)?.root;
	}
	initialGroup() {
		if (this.workspace?.binding.space || this.workspace?.binding.group || !this.planRoots().length) return this.readRoot();
		let e = this.site?.directory;
		if (!e) return;
		let t = vt(e);
		if (!t.has(e.root)) return;
		let n = e.root;
		for (; t.get(n)?.length === 1;) n = t.get(n)[0];
		if (this.readPlan(n)) return n;
	}
	planRoots() {
		let e = this.site?.directory, t = this.directory;
		if (!e || !t || this.workspace?.binding.group) return [];
		let n = this.planOwners.get(t.nodes);
		if (n) return n;
		let r = Object.keys(e.nodes).filter((t) => yt(e, t) && this.readPlan(t));
		return this.planOwners.set(t.nodes, r), r;
	}
	readPlan(e, t) {
		let n = this.site?.directory, r = this.directory;
		if (!n || !r) return;
		let i = this.readRoot(), a = n.nodes[i ?? ""] && n.geometry.markers[i ?? ""];
		if (r.nodes[e] || a && typeof a == "object" && "plan" in a && a.plan === e) return this.presentPlan(n, r.nodes, e, t, this.camera.read(e)?.aspect);
	}
	camera = {
		read: (e) => this.workspace?.planCameras[e],
		save: (e, t) => {
			let n = this.workspace, r = this.site?.directory;
			if (!n || !r || !yt(r, e)) return;
			let i = this.camera.read(e);
			i?.geometry === t.geometry && i.aspect === t.aspect && i.detail === t.detail && i.relativeZoom === t.relativeZoom && mc(i.center, t.center) || this.client.navigate(this.id, { planCameras: {
				...n.planCameras,
				[e]: t
			} });
		}
	};
	get navigation() {
		let e = this.workspace;
		if (!e) return;
		let t = this.directory?.nodes, n = /* @__PURE__ */ new Map();
		for (let r of e.filters) {
			let e = r;
			for (; t?.[e]?.parents[0];) e = t[e].parents[0];
			n.has(e) || n.set(e, /* @__PURE__ */ new Set()), n.get(e).add(r);
		}
		return {
			view: e.view,
			path: e.path,
			filters: n,
			invalidSelection: e.invalidSelection
		};
	}
	navigate({ filters: e, ...t }) {
		if (!this.workspace) return;
		let n = e && [...e.values()].flatMap((e) => [...e]);
		this.client.navigate(this.id, n ? {
			...t,
			filters: W(n)
		} : t);
	}
	location(e, t, n) {
		let r = this.workspace;
		if (!r) return;
		let i = W(n), a = {};
		mc(r.path, e) || (a.path = e), r.view !== t && (a.view = t), mc(r.visibleNodes, i) || (a.visibleNodes = i), Object.keys(a).length && this.client.navigate(this.id, a);
	}
	chooseView(e, t) {
		let n = this.workspace;
		n && this.client.navigate(this.id, { indicatorViews: {
			...n.indicatorViews,
			[e]: t
		} });
	}
	async select() {
		let e = this.workspace, t = this.site?.directory;
		if (!e || !t) return;
		let n;
		if (this.details) {
			let r = this.details.lastIndexOf("."), i = this.details.slice(0, r), a = this.details.slice(r + 1);
			n = wt(e, t, i).find(({ id: e }) => a === e)?.selection;
		}
		this.client.navigate(this.id, { panels: {
			explanation: n,
			lock: this.lock
		} });
	}
	clearPanels() {
		this.details = void 0, this.lock = void 0, this.requests.clear();
	}
	async subscribeLock(e, t) {
		this.lock = e, this.select();
		let n = this.workspace?.siteKey ?? "", r = this.site?.scope, { node: i, control: a, field: o } = e, s = () => {
			l(), this.lock === e && (this.lock = void 0, this.select());
		}, c = () => {
			let n = this.site?.directory?.nodes[i], c = n?.controls[a], l = c?.fields?.[o], u = this.site?.locks[_t(e)], d = this.directory?.revision;
			if (!r || this.site?.scope !== r || !n?.readable || !n.can_edit || !c || l?.writable === !1 && !l.locked) s(), t({ retired: !0 });
			else if ((!l?.locked || u) && d) {
				let e = !!(l?.locked && u?.locked);
				e || s(), t({
					locked: e,
					detail: e ? ss(u?.detail) ?? null : null,
					access_version: [d[0], d[2]]
				});
			}
		}, l = this.client.observer.subscribe([
			[
				"workspaces",
				this.id,
				"siteKey"
			],
			[
				"sites",
				n,
				"directory",
				"nodes",
				i
			],
			[
				"sites",
				n,
				"locks",
				_t(e)
			]
		], c);
		return c(), s;
	}
};
R(), qr();
var gc = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
function _c(e) {
	if (e.length < 2) return e[0] ?? 0;
	let t = [...e].sort((e, t) => e - t), n = t[0], r = t[0] + 360 - t.at(-1);
	for (let e = 1; e < t.length; e++) {
		let i = t[e] - t[e - 1];
		i <= r || (r = i, n = t[e]);
	}
	return n;
}
function vc({ id: e, label: t, icon: n, value: r, status: i, level: a }) {
	return F`<span class="operator-reading-fact" data-indicator=${e} data-status=${i} data-level=${a ?? ""}>
    ${n ? F`<ha-icon icon=${n} aria-hidden="true"></ha-icon>` : I}
    <span>${t}</span><strong>${r}</strong></span>`;
}
var yc = class extends Ue {
	static properties = {
		input: { attribute: !1 },
		backgroundFailed: { state: !0 }
	};
	static styles = [g(oi), _`
    :host { display: block; --overview-paper: var(--card-background-color, white); --overview-ink: var(--primary-text-color, #212121); }
    .overview { border: 1px solid var(--divider-color); border-radius: var(--ha-card-border-radius, 12px); overflow: hidden; }
    .viewport { position: relative; isolation: isolate; }
    .map { height: clamp(270px, 51dvh, 560px); background: var(--secondary-background-color, #e9edef); font-family: inherit; }
    .controls { position: absolute; inset: auto 8px 8px auto; z-index: 900; display: grid; gap: 4px; }
    .controls ha-button, .controls button { background: var(--overview-paper); border-radius: 50%; }
    .controls ha-button::part(base) { width: 44px; height: 44px; padding: 0; }
    .controls button { min-width: 44px; min-height: 44px; border: 1px solid var(--divider-color); color: var(--overview-ink); }
    .controls ha-icon { --mdc-icon-size: 18px; }
    .pin { position: absolute; bottom: 5px; left: 50%; width: max-content; max-width: min(16rem, calc(100vw - 36px));
      transform: translateX(calc(-50% + var(--dx, 0px))); color: var(--overview-ink); background: var(--overview-paper);
      border-radius: 10px; box-shadow: 0 1px 3px rgb(0 0 0 / .28); pointer-events: auto; }
    .pin::after { content: ""; pointer-events: none; position: absolute; top: 100%; left: calc(50% - 5px - var(--dx, 0px));
      border: 5px solid transparent; border-top-color: var(--overview-paper); }
    .pin[data-below] { top: 5px; bottom: auto; }
    .pin[data-below]::after { top: auto; bottom: 100%; transform: rotate(180deg); }
    button.pin-label { min-height: 44px; max-width: 100%; text-align: start; font: inherit; font-size: 14px;
      padding: 7px 10px; border: 0; border-radius: 10px; color: inherit; background: transparent; cursor: pointer; }
    button.pin-label:hover { background: color-mix(in srgb, var(--primary-color) 8%, transparent); }
    .pin-content { display: flex; align-items: center; gap: 6px; max-width: 100%; color: var(--overview-ink); }
    .pin-content > ha-icon { color: var(--primary-color); flex: none; --mdc-icon-size: 20px; }
    .pin-content > span { display: grid; min-width: 0; gap: 2px; }
    .pin-content strong { white-space: normal; overflow-wrap: anywhere; }
    .pin-readings { display: flex; flex-wrap: wrap; gap: 3px 8px; }
    .operator-reading-fact { display: inline-flex; align-items: center; gap: 3px; color: var(--secondary-text-color); font-size: .75rem; }
    .operator-reading-fact strong { color: var(--overview-ink); font-variant-numeric: tabular-nums; }
    .operator-reading-fact ha-icon { --mdc-icon-size: 14px; }
    .operator-reading-fact[data-status="error"], .operator-reading-fact[data-level="alert"] { color: var(--error-color); }
    .operator-reading-fact[data-level="active"] ha-icon { color: var(--state-active-color, var(--primary-color)); }
    .overview-footer { display: flex; justify-content: end; flex-wrap: wrap; gap: 4px 12px; padding: 5px 8px;
      font-size: .75rem; color: var(--secondary-text-color); background: var(--overview-paper); }
    .overview-footer a { color: var(--primary-color); }
    .overview-footer [role=status] { margin-inline-end: auto; }
    .button-accessible-name { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: hidden; }
  `];
	map;
	viewport;
	pinSizes = new ResizeObserver(() => this.layoutPins());
	key = "";
	locations = "";
	bounds;
	fitting = !1;
	changedByUser = !1;
	markers = /* @__PURE__ */ new Map();
	render() {
		let { t: e, plan: t, tiles: n } = this.input, r = !t && n !== !1, i = n || void 0, a = e(t ? "siteIllustration" : "siteGeography"), o = (e, t, n) => Q(F`<ha-icon icon=${e}></ha-icon>`, n, {
			label: t,
			title: t,
			appearance: "plain"
		});
		return F`<section class="overview" aria-label=${a} data-mode=${t ? "illustration" : "geographic"}>
      <div class="viewport"><div class="map" aria-label=${a}></div>
        <div class="controls" role="group" aria-label=${e("mapZoom")}>
          ${o("mdi:fit-to-page-outline", e("fitSites"), () => this.fit())}
          ${o("mdi:plus", e("mapZoomIn"), () => this.map?.zoomIn())}
          ${o("mdi:minus", e("mapZoomOut"), () => this.map?.zoomOut())}
        </div>
      </div>
      ${r || this.backgroundFailed ? F`<div class="overview-footer">
        ${this.backgroundFailed ? F`<span role="status">${e(t ? "planUnavailable" : "baseMapUnavailable")}</span>` : I}
        ${r ? i ? F`<span>${i.attribution}</span>` : F`
          <span>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors</span>
          <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer">${e("reportMapIssue")}</a>` : I}
      </div>` : I}
    </section>`;
	}
	updated() {
		let { plan: e, tiles: t, sites: n } = this.input, r = JSON.stringify([e, t]);
		this.map && this.key === r || this.mount(r);
		let i = n.flatMap((e) => e.position ? [{
			...e,
			position: e.position
		}] : []), a = _c(i.flatMap(({ position: e }) => Array.isArray(e) ? [] : [e.longitude])), o = i.map((t) => {
			let n = t.position;
			return {
				site: t,
				location: Array.isArray(n) ? $.default.latLng(e.coordinates.height - n[1], n[0]) : $.default.latLng(n.latitude, n.longitude < a ? n.longitude + 360 : n.longitude)
			};
		}), s = JSON.stringify(o.map(({ site: e, location: t }) => [
			e.id,
			t.lat,
			t.lng
		]).sort()), c = this.map;
		s !== this.locations && (this.locations = s, this.bounds = e ? $.default.latLngBounds([0, 0], [e.coordinates.height, e.coordinates.width]) : $.default.latLngBounds(o.map(({ location: e }) => e)), this.fit());
		let l = new Set(i.map((e) => e.id));
		for (let [e, t] of this.markers) l.has(e) || (this.pinSizes.unobserve(t.element), Be(I, t.element), t.item.remove(), this.markers.delete(e));
		for (let { site: e, location: t } of o) {
			let n = this.markers.get(e.id);
			if (n) n.item.getLatLng().equals(t, 0) || n.item.setLatLng(t);
			else {
				let r = document.createElement("div");
				r.dataset.site = e.id, r.className = "pin", $.default.DomEvent.disableClickPropagation(r), n = {
					element: r,
					item: $.default.marker(t, {
						keyboard: !1,
						interactive: !1,
						icon: $.default.divIcon({
							html: r,
							className: "overview-marker",
							iconSize: [0, 0]
						})
					}).addTo(c)
				}, this.markers.set(e.id, n), this.pinSizes.observe(r);
			}
			Be(F`<button type="button" class="pin-label" title=${e.name}
        @click=${() => this.input.open(e.id)}><span class="pin-content">
        <ha-icon icon="mdi:map-marker" aria-hidden="true"></ha-icon>
        <span><strong>${e.name}</strong>${e.readings.length ? F`<span class="pin-readings">${e.readings.map(vc)}</span>` : I}</span>
      </span></button>`, n.element, { host: this });
		}
		this.layoutPins();
	}
	layoutPins = () => {
		let e = this.map;
		if (!e) return;
		let { x: t, y: n } = e.getSize(), r = this.renderRoot.querySelector(".controls"), i = [{
			left: r.offsetLeft,
			top: r.offsetTop,
			right: t,
			bottom: n
		}], a = [...this.markers.values()].map(({ item: t, element: n }) => ({
			element: n,
			point: e.latLngToContainerPoint(t.getLatLng()),
			w: n.offsetWidth,
			h: n.offsetHeight
		})).sort((e, t) => e.point.y - t.point.y);
		for (let { element: e, point: { x: r, y: o }, w: s, h: c } of a) {
			if (!s || r < 0 || o < 0 || r > t || o > n) continue;
			let a = Math.round(Math.max(6, Math.min(t - s - 6, r - s / 2))), l = [a, ...i.flatMap((e) => [e.left - s - 8, e.right + 8])], u = (e) => l.find((a) => e >= 4 && e + c <= n - 4 && a >= 4 && a + s <= t - 4 && a + 10 <= r && a + s - 10 >= r && i.every((t) => a > t.right + 4 || a + s < t.left - 4 || e > t.bottom + 4 || e + c < t.top - 4)), d = u(o - c - 5), f = d == null ? u(o + 5) : void 0, p = f != null, m = d ?? f ?? a, h = p ? o + 5 : o - c - 5;
			e.toggleAttribute("data-below", p), e.style.setProperty("--dx", `${m - r + s / 2}px`), i.push({
				left: m,
				right: m + s,
				top: h,
				bottom: h + c
			});
		}
	};
	disconnectedCallback() {
		this.releaseMap(), super.disconnectedCallback();
	}
	connectedCallback() {
		super.connectedCallback(), this.requestUpdate();
	}
	mount(e) {
		this.releaseMap(), this.key = e, this.backgroundFailed = !1;
		let { plan: t, tiles: n } = this.input, r = this.renderRoot.querySelector(".map"), i = this.map = $.default.map(r, {
			crs: t ? $.default.CRS.Simple : $.default.CRS.EPSG3857,
			minZoom: t ? -24 : 1,
			maxZoom: t ? 20 : 19,
			zoomSnap: +!t,
			trackResize: !1,
			zoomControl: !1,
			attributionControl: !1,
			scrollWheelZoom: !1,
			maxBoundsViscosity: 1
		});
		if (t) {
			let e = $.default.latLngBounds([0, 0], [t.coordinates.height, t.coordinates.width]);
			i.setMaxBounds(e), $.default.imageOverlay(t.image, e, { alt: "" }).on("error", () => this.backgroundFailed = !0).addTo(i);
		} else if (n !== !1) {
			let e = 0, t = 0;
			$.default.tileLayer(n?.url ?? gc, {
				maxZoom: 19,
				keepBuffer: 1,
				referrerPolicy: "strict-origin-when-cross-origin"
			}).on("loading", () => {
				e = t = 0;
			}).on("tileload", () => {
				t++;
			}).on("tileerror", () => {
				e++;
			}).on("load", () => {
				this.backgroundFailed = e > 0 && t === 0;
			}).addTo(i);
		}
		i.on("dragstart zoomstart", () => {
			this.fitting || (this.changedByUser = !0);
		}), i.on("zoomend moveend resize", this.layoutPins), this.viewport = new ResizeObserver(() => {
			this.map === i && (this.changedByUser ? i.invalidateSize({ pan: !0 }) : this.fit());
		}), this.viewport.observe(r);
	}
	fit() {
		let { map: e, bounds: t } = this;
		if (e && t?.isValid()) {
			this.fitting = !0, this.changedByUser = !1;
			try {
				e.invalidateSize({ pan: !1 });
				let { x: n, y: r } = e.getSize();
				if (n <= 24 || r <= 24) return;
				if (this.input.plan) {
					let { width: i, height: a } = this.input.plan.coordinates, o = Math.min(20, Math.log2(Math.min((n - 24) / i, (r - 24) / a)));
					e.setMinZoom(o + Math.log2(.8)), e.setView(t.getCenter(), o, { animate: !1 });
				} else e.fitBounds(t, {
					paddingTopLeft: [Math.min(136, n * .24), 76],
					paddingBottomRight: [Math.min(154, n * .26), 54],
					maxZoom: 13,
					animate: !1
				});
			} finally {
				this.fitting = !1;
			}
		}
	}
	releaseMap() {
		this.viewport?.disconnect(), this.pinSizes.disconnect(), this.map?.off("zoomend moveend resize", this.layoutPins);
		for (let { element: e } of this.markers.values()) Be(I, e);
		this.markers.clear(), this.map?.remove(), this.map = void 0, this.locations = "";
	}
};
customElements.get("pentagonhub-site-overview") || customElements.define("pentagonhub-site-overview", yc), R(), Sr(), qr();
var bc = class extends Bo {
	binding;
	static styles = [...Bo.styles, _`
    .site-overview { display: grid; gap: 10px; padding: 10px; }
    .overview-views { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .overview-views :is(ha-select, label) { min-width: min(100%, 13rem); }
    .site-overview .operator-catalog { margin: 0; }
    .operator-catalog .operator-reading-fact { display: inline-flex; align-items: center; gap: 4px; }
    .operator-catalog .operator-reading-fact ha-icon { --mdc-icon-size: 16px; }
    .operator-catalog [data-status="error"], .operator-catalog [data-level="alert"] { color: var(--error-color); }
    .operator-catalog [data-level="active"] ha-icon { color: var(--state-active-color, var(--primary-color)); }
  `];
	setConfig(e) {
		St(e), this.binding = structuredClone(e), this.setDisplayConfig({ view: e.view ?? (e.group ? "table" : "map") });
	}
	set hass(e) {
		let t = e, n = this.host;
		this.host = e, Jo.receive(t), n?.user?.id && n.user.id !== t.user?.id && this.resetNavigation(), this.client?.workspace && n?.connection === t.connection && n.user?.id === t.user?.id || this.connect(), (n?.locale !== t.locale || n?.language !== t.language || n?.config !== t.config || n?.entities !== t.entities) && this.requestUpdate();
	}
	createData(e, t) {
		if (!this.binding) return;
		let n = Jo.acquire(e, this.binding);
		if (n) return new hc(n, t, this);
	}
	placeholder() {
		let e = this.client, t = e?.server, n = e?.workspace;
		if (!e || !t || t.catalogStatus !== "ready") return super.placeholder();
		if (n?.binding.site || n?.selected || n?.siteKey || !t.siteOrder.length) return !n?.siteKey || e.site?.directory ? F`<ha-card class="directory" role="status">${this.t("noAccess")}
        ${e.browseSites ? Q(this.t("chooseSite"), () => e.browseSites?.()) : I}</ha-card>` : super.placeholder();
		if (!n) return super.placeholder();
		let r = e.snapshot, { binding: i, indicatorViews: a } = n, o = this.host?.locale ?? { language: this.host?.language }, s = /* @__PURE__ */ new Map(), c = t.siteOrder.map((e) => {
			let a = t.summaries[e], c = U({
				...a,
				session: n.session
			}), l = a.readable ? wt(n, a, e).flatMap((e) => {
				let { id: t, label: n, icon: i, map: a, selection: l, views: u } = e;
				if (u.length) {
					let e = s.get(t) ?? {
						label: n,
						views: /* @__PURE__ */ new Map()
					};
					for (let t of u) e.views.has(t.id) || e.views.set(t.id, t.label);
					s.set(t, e);
				}
				let d = l && jt(r, c, l);
				if (!d || d.status === "absent") return [];
				let f = d.status;
				if (f !== "value") return [{
					id: t,
					label: n,
					icon: i,
					status: f,
					value: this.t(f === "error" ? "readingError" : "noData")
				}];
				let p = a && typeof a == "object" && !Array.isArray(a) ? a.display : void 0, m = d.value === !0 ? p === "alert" ? "alert" : p === "state" ? "active" : void 0 : void 0, h = [d.value].flat().map((e) => typeof e == "number" ? Qr(+e.toFixed(1), o) : typeof e == "boolean" ? this.t(p === "state" ? e ? "lightOn" : "lightOff" : e ? "yes" : "no") : e).join(" – ");
				return [{
					id: t,
					label: n,
					icon: i,
					status: f,
					level: m,
					value: d.unit ? `${h} ${d.unit}` : h
				}];
			}) : [];
			return {
				id: e,
				name: a.name,
				position: Tt(i, a),
				readings: l
			};
		}), l = (t) => {
			e.server?.summaries[t] && (this.resetNavigation(), e.choose(t));
		}, u = [...s].flatMap(([t, { label: n, views: r }]) => r.size > 1 ? [Wr(n, Array.from(r, ([e, t]) => ({
			value: e,
			label: t
		})), a[t] ?? r.keys().next().value ?? "", (n) => e.chooseView(t, n), !1, this.t("choose"))] : []);
		return F`<div class="site-overview">
      ${u.length ? F`<div class="overview-views">${u}</div>` : I}
      ${c.some((e) => e.position) ? F`<pentagonhub-site-overview
        .input=${{
			sites: c,
			plan: i.plan,
			tiles: i.tiles,
			open: l,
			t: this.t
		}}></pentagonhub-site-overview>` : I}
      <ha-card class="directory operator-catalog">
        <h2>${this.t("chooseSite")}</h2>
        ${c.map(({ id: e, name: t, readings: n }) => F`<div class="row" data-site=${e}>
          ${Q(t, () => l(e), { appearance: "plain" })}${n.map(vc)}</div>`)}
      </ha-card></div>`;
	}
};
customElements.get("pentagonhub-things") || customElements.define("pentagonhub-things", bc);
export { bc as SiteOperator };
