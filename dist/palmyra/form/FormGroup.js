import { i as e, r as t } from "../../chunks/fa.js";
import { useState as n } from "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import '../../assets/FormGroup.css';//#region src/palmyra/form/FormGroup.tsx
var a = ({ title: a, titleIcon: o, description: s, children: c, headerContent: l, collapsible: u, defaultCollapsed: d, icons: f, className: p, style: m, headerClassName: h, titleClassName: g, bodyClassName: _, bodyStyle: v }) => {
	let [y, b] = n(!!d), x = a || o || s || l || u, S = y ? f?.collapsed ?? /* @__PURE__ */ r(e, {}) : f?.expanded ?? /* @__PURE__ */ r(t, {});
	return /* @__PURE__ */ i("div", {
		className: "py-form-group" + (p ? " " + p : ""),
		style: m,
		children: [x && /* @__PURE__ */ i("div", {
			className: "py-form-group-header" + (u ? " py-form-group-header-clickable" : "") + (h ? " " + h : ""),
			onClick: u ? () => b((e) => !e) : void 0,
			children: [
				o && /* @__PURE__ */ r("span", {
					className: "py-form-group-title-icon",
					children: o
				}),
				/* @__PURE__ */ i("div", {
					className: "py-form-group-title" + (g ? " " + g : ""),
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
					"aria-label": y ? "Expand" : "Collapse",
					onClick: (e) => {
						e.stopPropagation(), b((e) => !e);
					},
					children: S
				})
			]
		}), !y && /* @__PURE__ */ r("div", {
			className: "py-form-group-body" + (_ ? " " + _ : ""),
			style: v,
			children: c
		})]
	});
};
//#endregion
export { a as FormGroup };
