import { c as e } from "../../chunks/fa.js";
import { CheckBoxIcon as t } from "./CheckBoxIcon.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/palmyra/menu/AsyncTreeCrudDropDown.tsx
var i = (i) => {
	let a = i.handleSelect, o = i.isHalfSelected, s = i.isSelected, c = {
		unchecked: e,
		...i.icons
	};
	return /* @__PURE__ */ n("div", {
		className: "crud-dropdown-content",
		children: /* @__PURE__ */ r("div", {
			className: "crud-checkbox-list",
			children: [
				/* @__PURE__ */ r("div", {
					className: "crud-checkbox",
					children: [/* @__PURE__ */ n("div", { children: /* @__PURE__ */ n(t, {
						className: "checkbox-icon",
						icons: c,
						onClick: (e) => {
							a(e), e.stopPropagation();
						},
						variant: o ? "some" : s ? "all" : "none"
					}) }), /* @__PURE__ */ n("div", { children: /* @__PURE__ */ n("span", {
						className: "crud-checkbox-label",
						children: "Create"
					}) })]
				}),
				/* @__PURE__ */ r("div", {
					className: "crud-checkbox",
					children: [/* @__PURE__ */ n("div", { children: /* @__PURE__ */ n(t, {
						className: "checkbox-icon",
						icons: c,
						onClick: (e) => {
							a(e), e.stopPropagation();
						},
						variant: o ? "some" : s ? "all" : "none"
					}) }), /* @__PURE__ */ n("div", { children: /* @__PURE__ */ n("span", {
						className: "crud-checkbox-label",
						children: "Update"
					}) })]
				}),
				/* @__PURE__ */ r("div", {
					className: "crud-checkbox",
					children: [/* @__PURE__ */ n("div", { children: /* @__PURE__ */ n(t, {
						className: "checkbox-icon",
						icons: c,
						onClick: (e) => {
							a(e), e.stopPropagation();
						},
						variant: o ? "some" : s ? "all" : "none"
					}) }), /* @__PURE__ */ n("div", { children: /* @__PURE__ */ n("span", {
						className: "crud-checkbox-label",
						children: "Delete"
					}) })]
				})
			]
		})
	});
};
//#endregion
export { i as default };
