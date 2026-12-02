import { a as e, n as t, o as n } from "../../chunks/fa.js";
import '../../assets/AsyncTreeMenu.css';/* empty css                         */
import { jsx as r } from "react/jsx-runtime";
import i from "classnames";
//#region src/palmyra/menu/CheckBoxIcon.tsx
var a = {
	all: "checked",
	none: "unchecked",
	some: "indeterminate"
}, o = {
	checked: t,
	unchecked: n,
	indeterminate: e
}, s = (e) => {
	let { variant: t, icons: n, readOnly: s, className: c, onClick: l } = e, u = a[t];
	if (!u) return null;
	let d = n?.[u] || o[u], f = "checkbox-icon", p = i(c, `${f}--${u}`, { [`${f}--readonly`]: s });
	return /* @__PURE__ */ r(d, {
		className: p,
		onClick: l
	});
};
//#endregion
export { s as CheckBoxIcon };
