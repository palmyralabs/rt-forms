import '../../../assets/CardLayout.css';/* empty css                         */
import { EmptyChildCard as e, NoopEmptyChildCard as t } from "./EmptyChildCard.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/palmyra/layout/card/CardLayout.tsx
var i = (i) => {
	let { children: a, dataList: o, Child: s } = i;
	if (!o) {
		let e = i.Loading || t;
		return /* @__PURE__ */ n(e, {});
	}
	let c = i.childProps || {}, l = i.childKeyProvider || ((e, t) => t), u = i.preProcess || ((e, t) => e), d = i.EmptyChild || e;
	return /* @__PURE__ */ n("div", { children: o.length == 0 ? /* @__PURE__ */ n(d, {}) : /* @__PURE__ */ r("div", {
		className: "card-container",
		children: [
			i.title && /* @__PURE__ */ n("div", {
				className: "card-header",
				children: i.title
			}),
			a,
			/* @__PURE__ */ n("div", {
				className: "card-wrapper",
				children: o.map((e, t) => {
					let r = u(e, t);
					return /* @__PURE__ */ n(s, {
						...c,
						data: r,
						index: t,
						elementCount: o.length
					}, l(r, t));
				})
			})
		]
	}) });
};
//#endregion
export { i as CardLayout };
