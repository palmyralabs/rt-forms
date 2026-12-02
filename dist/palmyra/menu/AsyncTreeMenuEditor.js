import '../../assets/AsyncTreeMenu.css';/* empty css                         */
import { n as e, r as t } from "../../chunks/io.js";
import { CheckBoxIcon as n } from "./CheckBoxIcon.js";
import { forwardRef as r, useEffect as i, useImperativeHandle as a, useRef as o, useState as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
import d from "react-accessible-treeview";
import f from "classnames";
//#region src/palmyra/menu/AsyncTreeMenuEditor.tsx
var p = r(function(e, r) {
	let f = e.groupId, p = o(null), g = r || o(null), [_, v] = s([{
		name: "",
		id: -1,
		parent: null,
		children: [],
		isBranch: !0
	}]), [y, b] = s([]), x = e.storeFactory.getTreeStore({ endPointOptions: { groupId: f } }, e.endPoint);
	a(g, () => ({ getValue() {
		return T();
	} }), [
		f,
		_,
		y
	]);
	let S = (e, t, n) => e.map((e) => (e.id === t && !e.loaded && (e.loaded = !0, e.children = n.filter((e) => t == e.parent).map((e) => e.id)), e)).concat(n), C = (e) => e.split(",").map((e) => parseInt(e)), w = (e, t) => e.map((e) => {
		let n = e.children || "";
		return {
			id: e.id,
			name: e.name,
			parent: e.parent ? e.parent : t,
			children: e.children ? C(e.children) : [],
			isBranch: n.length > 0,
			loaded: !0,
			metadata: { menuCode: e.code }
		};
	});
	i(() => {
		x.getRoot().then((e) => {
			let t = e?.result.filter((e) => e.mask == 2).map((e) => e.id);
			var n = w(e.result, -1);
			let r = S(_, -1, n);
			v(r), b(t);
		});
	}, [f]);
	let T = () => {
		let e = {}, t = {
			name: "root",
			children: [],
			id: -1
		};
		return _.forEach((n) => {
			if (n.metadata?.selected == null) return;
			let r = n.parent > 0 ? n.parent : null;
			e[n.id] = {
				menuId: n.id,
				parent: r,
				name: n.name,
				mask: n.metadata?.selected,
				menuCode: n.metadata?.menuCode,
				children: []
			}, r == null && n.id > 0 && t.children.push(e[n.id]);
		}), _.forEach((t) => {
			let n = t.id, r = e[n];
			r && t.children && t.children.forEach((t) => {
				let n = e[t];
				n && r.children.push(n);
			});
		}), t;
	}, E = e.icons, D = E?.loading || t;
	return /* @__PURE__ */ l(c, { children: /* @__PURE__ */ u("div", { children: [/* @__PURE__ */ l("div", {
		className: "visually-hidden",
		ref: p,
		role: "alert",
		"aria-live": "polite"
	}), /* @__PURE__ */ l("div", {
		className: "checkbox",
		children: /* @__PURE__ */ l(d, {
			data: _,
			selectedIds: y,
			"aria-label": "Checkbox tree",
			multiSelect: !0,
			propagateSelect: !0,
			togglableSelect: !0,
			propagateSelectUpwards: !0,
			nodeRenderer: ({ element: t, isBranch: r, isExpanded: i, isSelected: a, isHalfSelected: o, getNodeProps: s, level: d, handleSelect: f, handleExpand: p }) => {
				let g = o ? 1 : a ? 2 : 0;
				t.metadata ? t.metadata.selected = g : t.metadata = { selected: g };
				let _ = (e, t) => e && t.children.length === 0 ? /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ u("span", {
					role: "alert",
					"aria-live": "assertive",
					className: "visually-hidden",
					children: ["loading ", t.name]
				}), /* @__PURE__ */ l(D, {
					"aria-hidden": !0,
					className: "loading-icon"
				})] }) : /* @__PURE__ */ l(m, {
					isOpen: e,
					icon: E?.arrow
				}), v = (t) => {
					e.readOnly || (f(t), t.stopPropagation);
				};
				return /* @__PURE__ */ u("div", {
					...s({ onClick: p }),
					children: [/* @__PURE__ */ l(n, {
						className: "checkbox-icon",
						onClick: v,
						icons: E,
						readOnly: e.readOnly,
						variant: o ? "some" : a ? "all" : "none"
					}), /* @__PURE__ */ u("div", {
						className: "menu-list",
						children: [/* @__PURE__ */ l("div", {
							className: "text-icon",
							children: /* @__PURE__ */ l("span", {
								className: "menu-name",
								children: t.name
							})
						}), /* @__PURE__ */ l("div", { children: r ? _(i, t) : /* @__PURE__ */ l(c, { children: e.fineGrained ? "" : /* @__PURE__ */ l(h, {
							element: t,
							isSelected: a
						}) }) })]
					})]
				});
			}
		})
	})] }) });
}), m = (t) => {
	let { isOpen: n, className: r } = t, i = t.icon || e, a = "arrow", o = f(a, { [`${a}--closed`]: !n }, { [`${a}--open`]: n }, r);
	return /* @__PURE__ */ l(i, { className: o });
}, h = (e) => {
	let [t, n] = s(!1);
	return /* @__PURE__ */ l(c, { children: /* @__PURE__ */ l("div", {
		className: "crud-dropdown-container",
		children: /* @__PURE__ */ l("span", {
			className: "crud-dropdown-text",
			onClick: () => {
				n(!t);
			},
			children: "crud - under construction"
		})
	}) });
};
//#endregion
export { p as AsyncTreeMenuEditor, n as CheckBoxIcon };
