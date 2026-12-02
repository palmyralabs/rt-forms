import { i as e, r as t } from "../../chunks/fa.js";
import { useState as n } from "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import '../../assets/FormGroup.css';//#region src/palmyra/form/FormGroup.tsx
var a = ({ title: a, titleIcon: o, description: s, children: c, headerContent: l, collapsible: u, defaultCollapsed: d, borderless: f, icons: p, className: m, style: h, headerClassName: g, titleClassName: _, bodyClassName: v, bodyStyle: y }) => {
	let [b, x] = n(!!d), S = a || o || s || l || u, C = b ? p?.collapsed ?? /* @__PURE__ */ r(e, {}) : p?.expanded ?? /* @__PURE__ */ r(t, {});
	return /* @__PURE__ */ i("div", {
		className: "py-form-group" + (f ? " py-form-group-flat" : "") + (m ? " " + m : ""),
		style: h,
		children: [S && /* @__PURE__ */ i("div", {
			className: "py-form-group-header" + (u ? " py-form-group-header-clickable" : "") + (g ? " " + g : ""),
			onClick: u ? () => x((e) => !e) : void 0,
			children: [
				o && /* @__PURE__ */ r("span", {
					className: "py-form-group-title-icon",
					children: o
				}),
				/* @__PURE__ */ i("div", {
					className: "py-form-group-title" + (_ ? " " + _ : ""),
					children: [a && /* @__PURE__ */ r("span", {
						className: "py-form-group-title-text",
						children: a
					}), s && /* @__PURE__ */ r("span", {
						className: "py-form-group-desc",
						children: s
					})]
				}),
				l && /* @__PURE__ */ r("div", {
					className: "py-form-group-actions",
					onClick: (e) => e.stopPropagation(),
					children: l
				}),
				u && /* @__PURE__ */ r("button", {
					type: "button",
					className: "py-form-group-collapse",
					"aria-label": b ? "Expand" : "Collapse",
					onClick: (e) => {
						e.stopPropagation(), x((e) => !e);
					},
					children: C
				})
			]
		}), !b && /* @__PURE__ */ r("div", {
			className: "py-form-group-body" + (v ? " " + v : ""),
			style: y,
			children: c
		})]
	});
};
//#endregion
export { a as FormGroup };
