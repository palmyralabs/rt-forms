import '../../assets/AsyncTreeMenu.css';/* empty css                         */
import { r as e, t } from "../../chunks/io.js";
import { SimpleIconProvider as n } from "./IconProvider.js";
import { useEffect as r, useRef as i, useState as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import l from "react-accessible-treeview";
import u from "classnames";
import { useNavigate as d } from "react-router-dom";
//#region src/palmyra/menu/AsyncTreeMenu.tsx
var f = "palmyra.rui.sidemenu.expanded", p = "palmyra.rui.sidemenu.expanded.selected";
function m(t) {
	let u = d(), m = i(null), [g, _] = a({
		data: [{
			name: "",
			id: -1,
			parent: null,
			children: [],
			isBranch: !0
		}],
		expandedIds: [],
		selectedId: []
	}), v = t.store, y = i([]), b = (e, t, n) => e.map((e) => (e.id === t && !e.loaded && (e.loaded = !0, e.children = n.filter((e) => t == e.parent).map((e) => e.id)), e)).concat(n), x = (e) => e.split(",").map((e) => parseInt(e)), S = (e, t) => e && Array.isArray(e) ? e.map((e) => {
		let n = e.children || "";
		return {
			id: e.id,
			name: e.name,
			parent: e.parent ? e.parent : t,
			children: e.children ? x(e.children) : [],
			isBranch: n.length > 0,
			loaded: !0,
			metadata: {
				code: e.code,
				action: e.action,
				target: e.target
			}
		};
	}) : [];
	function C(e) {
		return typeof e == "number" ? e : parseInt(e);
	}
	r(() => {
		v.getRoot().then((e) => {
			var t = S(e.result, -1);
			let n = b(g.data, -1, t), r = (localStorage.getItem(f) || "").split(",");
			y.current = r.map((e) => C(e)).filter((e) => t.some((t) => t.id == e));
			let i = (localStorage.getItem(p) || "").split(",").map((e) => C(e)).filter((e) => t.some((t) => t.id == e));
			_({
				data: n,
				expandedIds: y.current,
				selectedId: i
			});
		});
	}, []);
	let w = () => {
		localStorage.setItem(f, y.current.join());
	}, T = (e) => {
		localStorage.setItem(p, e);
	}, E = (e) => {
		if (!e.isBranch && e.metadata?.code) {
			let t = e.metadata.code;
			u(t);
		} else if (e.metadata?.target) {
			let t = e.metadata.target;
			u(t);
		}
	}, D = (e) => {
		y.current = y.current.filter((t) => t !== e), (g?.data.filter((t) => t.parent === e)).forEach((e) => D(e.id));
	}, O = t.iconProvider || n, k = t.icons, A = k?.loading || e;
	return /* @__PURE__ */ s(o, { children: /* @__PURE__ */ c("div", {
		className: "sidebar-asyn-menu",
		children: [/* @__PURE__ */ s("div", {
			className: "visually-hidden",
			ref: m,
			role: "alert",
			"aria-live": "polite"
		}), /* @__PURE__ */ s("div", {
			className: "checkbox",
			children: g.data.length > 1 && /* @__PURE__ */ s(l, {
				className: "async-tree-menu-container",
				data: g.data,
				"aria-label": "Checkbox tree",
				onExpand: (e) => {
					let t = e.isExpanded, n = e.element;
					t ? n.id !== "" && !y.current.includes(n.id) && y.current.push(n.id) : D(n.id), w();
				},
				onSelect: (e) => {
					let t = e.isSelected, n = e.element;
					t && !e.isHalfSelected && n.id !== "" && T(n.id);
				},
				propagateSelect: !1,
				togglableSelect: !0,
				multiSelect: !1,
				selectedIds: g.selectedId,
				expandedIds: g.expandedIds,
				propagateSelectUpwards: !0,
				nodeRenderer: ({ element: e, isBranch: t, isExpanded: n, isSelected: r, isHalfSelected: i, getNodeProps: a, level: l, handleSelect: u, handleExpand: d }) => {
					let f = (e, t) => e && t.children.length === 0 ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ c("span", {
						role: "alert",
						"aria-live": "assertive",
						className: "visually-hidden",
						children: ["loading ", t.name]
					}), /* @__PURE__ */ s(A, {
						"aria-hidden": !0,
						className: "loading-icon"
					})] }) : /* @__PURE__ */ s(h, {
						isOpen: e,
						icon: k?.arrow
					}), p = O.getIcon(e.metadata.code);
					return /* @__PURE__ */ s("div", {
						...a({ onClick: d }),
						style: { marginLeft: 5 * (l - 1) },
						children: /* @__PURE__ */ c("div", {
							className: r ? "async-tree-menu-selected-list" : "async-tree-menu-list",
							onClick: (t) => {
								r || u(t), E(e);
							},
							children: [/* @__PURE__ */ c("div", {
								className: "async-tree-menu-list-text-container",
								children: [/* @__PURE__ */ s("div", {
									className: "menu-icon",
									children: p && /* @__PURE__ */ s(p, {})
								}), /* @__PURE__ */ s("span", {
									className: "menu-name",
									children: e.name
								})]
							}), /* @__PURE__ */ s("div", {
								className: "async-tree-menu-list-arrow-container",
								children: t && f(n, e)
							})]
						})
					});
				}
			})
		})]
	}) });
}
var h = (e) => {
	let { isOpen: n, className: r } = e, i = e.icon || t, a = "arrow", o = u(a, { [`${a}--closed`]: !n }, { [`${a}--open`]: n }, r);
	return /* @__PURE__ */ s(i, { className: o });
};
//#endregion
export { m as default };
