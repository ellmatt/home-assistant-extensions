// src/shared/utils.ts
function e(e = 0, t = /* @__PURE__ */ new Date()) {
	let n = new Date(t.getFullYear(), t.getMonth(), t.getDate() + e), r = (e) => String(e).padStart(2, "0");
	return `${n.getFullYear()}-${r(n.getMonth() + 1)}-${r(n.getDate())}`;
}
function t(e, t = {}, ...n) {
	let r = Object.assign(document.createElement(e), t);
	return r.append(...n), r;
}
function n(e) {
	let t = document.createElement("ha-icon");
	return t.setAttribute("icon", e), t;
}
function r(e) {
	return e && typeof e == "object" && "message" in e ? String(e.message) : String(e);
}
// src/todo-today-card/components/add-item-form/add-item-form.ts
var i = class {
	onAdd;
	input = t("input", {
		type: "text",
		placeholder: "Neue Aufgabe"
	});
	select = t("select", { title: "Liste" });
	element = t("form", { className: "add-item" }, this.input, this.select, t("button", {
		type: "submit",
		textContent: "+"
	}));
	constructor(e) {
		this.onAdd = e, this.element.addEventListener("submit", (e) => {
			e.preventDefault(), this.submit();
		});
	}
	setLists(e) {
		let n = this.select.value;
		this.select.replaceChildren(...e.map(({ id: e, name: n }) => t("option", {
			value: e,
			textContent: n
		}))), e.some(({ id: e }) => e === n) && (this.select.value = n), this.element.hidden = !e.length;
	}
	async submit() {
		let e = this.input.value.trim(), t = this.select.value;
		e && t && await this.onAdd(t, e) && (this.input.value = "");
	}
};
function a(e, r, i, a, s) {
	let c = a === i, l = t("button", {
		type: "button",
		className: o(c),
		title: c ? "Datum entfernen" : r
	}, n(e));
	return l.onclick = () => s(c ? null : i), l;
}
function o(e) {
	return e ? "due-button on" : "due-button";
}
// src/todo-today-card/components/item-row/item-row.ts
function s(r, i, s) {
	let { canUpdate: l, canSetDue: u } = r.list, d = t("input", {
		type: "checkbox",
		title: "Erledigt",
		disabled: !l
	});
	d.onchange = () => s.complete(r);
	let f = t("div", { className: "row" }, d, t("div", { className: "text" }, t("div", { textContent: r.summary }), c(r, i)));
	return l && u && f.append((
	// src/todo-today-card/components/due-buttons/due-buttons.ts
	function(r, i) {
		return t("div", { className: "due-buttons" }, a("mdi:white-balance-sunny", "Heute fällig", e(), r, i), a("mdi:arrow-right", "Morgen fällig", e(1), r, i), function(r, i) {
			let a = t("input", {
				type: "date",
				value: r ?? "",
				title: "Anderes Datum"
			});
			return a.onclick = () => {
				try {
					a.showPicker();
				} catch {}
			}, a.onchange = () => i(a.value || null), t("div", { className: o(r !== null && r !== e() && r !== e(1)) }, n("mdi:calendar"), a);
		}(r, i));
	})(r.day, (e) => s.setDue(r, e))), f;
}
function c({ list: n, day: r }, i) {
	let a = t("div", { className: "details" });
	if (i && a.append(n.name, r ? " · " : ""), r) {
		let n = r < e(), i = function(t) {
			return t === e() ? "heute" : t === e(1) ? "morgen" : (/* @__PURE__ */ new Date(`${t}T00:00`)).toLocaleDateString("de", {
				weekday: "short",
				day: "numeric",
				month: "numeric"
			});
		}(r);
		a.append(t("span", {
			className: n ? "late" : "",
			textContent: n ? `überfällig (${i})` : i
		}));
	}
	return a;
}
function l() {
	return t("div", {
		className: "empty",
		textContent: "Nichts offen 🎉"
	});
}
// src/todo-today-card/styles.ts
var u = ".wrap{padding:12px 16px 16px}h2{margin:4px 0 12px;font-size:1.3em;font-weight:500}button{font:inherit;color:inherit;cursor:pointer;background:0 0;border:0}[hidden]{display:none!important}.error{color:var(--error-color,#db4437);padding-top:8px}\nh3{color:var(--primary-color,#03a9f4);margin:16px 0 4px;font-size:1em;font-weight:500}.empty{color:var(--secondary-text-color,#777);padding:16px 0}\n.row{border-bottom:1px solid var(--divider-color,#ddd);align-items:center;gap:8px;padding:6px 0;display:flex}.row input[type=checkbox]{width:20px;height:20px;accent-color:var(--primary-color,#03a9f4);flex:none}.text{overflow-wrap:anywhere;flex:1;min-width:0}.details{color:var(--secondary-text-color,#777);font-size:.8em}.late{color:var(--error-color,#db4437)}\n.due-buttons{flex:none;display:flex}.due-button{box-sizing:border-box;width:36px;height:36px;color:var(--secondary-text-color,#777);border-radius:50%;padding:6px;position:relative;overflow:hidden}.due-button:hover{background:var(--secondary-background-color,#eee)}.due-button.on{color:var(--text-primary-color,#fff);background:var(--primary-color,#03a9f4)}.due-button input{opacity:0;cursor:pointer;width:100%;height:100%;position:absolute;inset:0}\n.add-item{flex-wrap:wrap;gap:6px;margin-top:12px;display:flex}.add-item input,.add-item select{font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:8px}.add-item input{flex:1;min-width:120px}.add-item button{color:var(--text-primary-color,#fff);background:var(--primary-color,#03a9f4);border-radius:6px;padding:8px 14px}", 
// src/todo-today-card/todo-store.ts
d = {
	create: 1,
	update: 4,
	dueDate: 16
}, f = class {
	onChange;
	onError;
	lists = [];
	ha;
	items = {};
	subscriptions = {};
	syncKey = null;
	constructor(e, t) {
		this.onChange = e, this.onError = t;
	}
	sync(e, t) {
		this.ha = e;
		let n = (t ?? Object.keys(e.states).filter((e) => e.startsWith("todo.")).sort()).map((e) => typeof e == "string" ? e : e.entity).filter((t) => e.states[t] && e.states[t].state !== "unavailable").map((t) => p(t, e.states[t])), r = JSON.stringify(n);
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
		return this.lists.flatMap((t) => (this.items[t.id] ?? []).filter((e) => e.status === "needs_action").map((n) => {
			var r;
			return {
				...n,
				list: t,
				day: (r = n.due) ? r.includes("T") ? e(0, new Date(r)) : r : null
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
		}).catch((e) => this.onError(`${t}: ${r(e)}`));
	}
	unsubscribe(e) {
		this.subscriptions[e].then((e) => e?.()).catch(() => {}), delete this.subscriptions[e], delete this.items[e];
	}
	async call(e, t, n) {
		if (!this.ha) return !1;
		try {
			return this.onError(""), await this.ha.callService("todo", e, n, { entity_id: t }), !0;
		} catch (e) {
			return this.onError(`Fehler: ${r(e)}`), this.onChange(), !1;
		}
	}
};
function p(e, { attributes: t }) {
	let n = t.supported_features ?? 0;
	return {
		id: e,
		name: t.friendly_name ?? e,
		canCreate: (n & d.create) !== 0,
		canUpdate: (n & d.update) !== 0,
		canSetDue: (n & d.dueDate) !== 0
	};
}
// src/todo-today-card/todo-today-card.ts
var m = {
	today: "Heute",
	tomorrow: "Morgen",
	all: "Alle"
};
(
// src/shared/home-assistant.ts
function(e, t, n) {
	customElements.get(e) || (customElements.define(e, t), (window.customCards ??= []).push({
		type: e,
		...n
	}));
})("todo-today-card", class extends HTMLElement {
	config;
	view = "all";
	ha;
	day = e();
	timer;
	store = new f(() => this.render(), (e) => this.showError(e));
	actions = {
		complete: (e) => void this.store.complete(e),
		setDue: (e, t) => void this.store.setDue(e, t)
	};
	titleEl = t("h2");
	listEl = t("div");
	form = new i((e, t) => this.store.add(e, t, this.newItemDay()));
	errorEl = t("div", {
		className: "error",
		hidden: !0
	});
	constructor() {
		super();
		let e = document.createElement("ha-card");
		e.append(t("div", { className: "wrap" }, this.titleEl, this.listEl, this.form.element, this.errorEl)), this.attachShadow({ mode: "open" }).append(t("style", { textContent: u }), e);
	}
	static getStubConfig() {
		return { view: "all" };
	}
	getCardSize() {
		return 6;
	}
	setConfig(e) {
		if (e.entities && !Array.isArray(e.entities)) throw Error("entities muss eine Liste sein");
		if (e.view && !Object.hasOwn(m, e.view)) throw Error("view muss today, tomorrow oder all sein");
		this.config = e, this.view = e.view ?? "all", this.sync(), this.render();
	}
	set hass(e) {
		this.ha = e, this.sync();
	}
	connectedCallback() {
		this.sync(), this.day = e(), this.timer = window.setInterval(() => {
			this.day !== e() && (this.day = e(), this.render());
		}, 6e4);
	}
	disconnectedCallback() {
		window.clearInterval(this.timer), this.store.stop();
	}
	sync() {
		this.ha && this.config && this.isConnected && this.store.sync(this.ha, this.config.entities);
	}
	render() {
		let e = this.store.openItems().filter((e) => this.inView(e.day)).sort((e, t) => (e.day ?? "9999").localeCompare(t.day ?? "9999"));
		this.titleEl.textContent = `${this.config?.title || m[this.view]} (${e.length})`, this.listEl.replaceChildren(this.view === "all" ? function(e, n, r) {
			return n.length ? t("div", {}, ...e.flatMap((e) => {
				let i = n.filter((t) => t.list.id === e.id).map((e) => s(e, !1, r));
				return i.length ? [t("section", {}, t("h3", { textContent: e.name }), ...i)] : [];
			})) : l();
		}(this.store.lists, e, this.actions) : (
		// src/todo-today-card/components/item-list/item-list.ts
		function(e, n) {
			return e.length ? t("div", {}, ...e.map((e) => s(e, !0, n))) : l();
		})(e, this.actions)), this.form.setLists(this.store.lists.filter((e) => e.canCreate && (this.view === "all" || e.canSetDue)));
	}
	inView(t) {
		return this.view === "all" ? !0 : t ? this.view === "today" ? t <= e() : t === e(1) : !1;
	}
	newItemDay() {
		return this.view === "all" ? null : this.view === "today" ? e() : e(1);
	}
	showError(e) {
		this.errorEl.textContent = e, this.errorEl.hidden = !e;
	}
}, {
	name: "Todo Today",
	description: "Alle To-do-Listen zusammen, mit Heute/Morgen-Knöpfen"
});
