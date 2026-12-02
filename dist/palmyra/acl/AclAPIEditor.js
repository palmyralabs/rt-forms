import { i as e, r as t, s as n, t as r } from "../../chunks/fa.js";
import { CheckBoxIcon as i } from "../menu/CheckBoxIcon.js";
import { forwardRef as a, useEffect as o, useImperativeHandle as s, useRef as c, useState as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
import '../../assets/AclAPIEditor.css';//#region src/palmyra/acl/AclAPIEditor.tsx
var p = a(function(a, p) {
	let [m, h] = l(a.data);
	o(() => {
		h(a.data);
	}, [a.data]);
	let g = p || c(null);
	s(g, () => ({ getValue() {
		return m;
	} }), [m]);
	let [_, v] = l(""), [y, b] = l({}), [x, S] = l("idle"), C = (e, t, n) => {
		h((r) => r.map((r) => r.className === e ? {
			...r,
			permissions: (r.permissions || []).map((e) => e.id === t ? {
				...e,
				mask: n
			} : e)
		} : r));
	}, w = (e, t) => {
		h((n) => n.map((n) => n.className === e ? {
			...n,
			permissions: (n.permissions || []).map((e) => ({
				...e,
				mask: t
			}))
		} : n));
	}, T = (e) => {
		h((t) => t.map((t) => ({
			...t,
			permissions: (t.permissions || []).map((t) => ({
				...t,
				mask: e
			}))
		})));
	}, E = (e) => {
		b((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, D = (e) => {
		let t = e.permissions || [];
		if (t.length === 0) return "none";
		let n = t.filter((e) => e.mask > 0).length;
		return n === 0 ? "none" : n === t.length ? "all" : "some";
	}, O = _.trim().toLowerCase(), k = (e) => {
		let t = e.permissions || [];
		return !O || (e.className || "").toLowerCase().includes(O) ? t : t.filter((e) => (e.name || "").toLowerCase().includes(O) || (e.code || "").toLowerCase().includes(O));
	}, A = () => {
		if (!a.onSave) return;
		let e = a.onSave(m);
		e && typeof e.then == "function" ? (S("saving"), e.then(() => S("saved")).catch(() => S("error"))) : S("saved");
	}, j = a.gutter || "12px", M = !!a.readOnly, N = a.collapsible !== !1, P = a.showGroupCount !== !1, F = m.filter((e) => k(e).length > 0), I = !!a.onSave && a.showSaveButton !== !1 && !M, L = a.title || I, R = a.showSearch !== !1, z = a.showSelectAll !== !1 && !M, B = R || z, V = !!a.isLoading, H = !a.isLoading && !!a.error, U = !a.isLoading && !a.error && m.length === 0, W = m.reduce((e, t) => e.concat(t.permissions || []), []), G = W.filter((e) => e.mask > 0).length, K = W.length > 0 && G === W.length, q = G === 0;
	return /* @__PURE__ */ f("div", {
		className: "acl-editor" + (M ? " acl-readonly" : ""),
		children: [L && /* @__PURE__ */ f("div", {
			className: "acl-header",
			children: [a.title && /* @__PURE__ */ d("h2", {
				className: "acl-title",
				children: a.title
			}), I && /* @__PURE__ */ d("div", {
				className: "acl-save-area",
				children: /* @__PURE__ */ f("button", {
					type: "button",
					className: "acl-btn acl-btn-primary",
					disabled: x === "saving",
					onClick: A,
					children: [x === "saving" ? /* @__PURE__ */ d("span", { className: "acl-spinner" }) : /* @__PURE__ */ d(r, { className: "acl-btn-icon" }), /* @__PURE__ */ d("span", { children: x === "saving" ? "Saving…" : a.saveLabel || "Save Changes" })]
				})
			})]
		}), V ? /* @__PURE__ */ d("div", {
			className: "acl-state acl-state-loading",
			children: a.loadingMessage || "Loading permissions…"
		}) : H ? /* @__PURE__ */ d("div", {
			className: "acl-state acl-state-error",
			children: a.errorMessage || "Could not load permissions."
		}) : U ? /* @__PURE__ */ d("div", {
			className: "acl-state",
			children: a.emptyMessage || "No permissions to display."
		}) : /* @__PURE__ */ f(u, { children: [B && /* @__PURE__ */ f("div", {
			className: "acl-toolbar",
			children: [R && /* @__PURE__ */ f("div", {
				className: "acl-search-wrap",
				children: [/* @__PURE__ */ d(n, { className: "acl-search-icon" }), /* @__PURE__ */ d("input", {
					className: "acl-search",
					placeholder: a.searchPlaceholder || "Search APIs or groups",
					value: _,
					onChange: (e) => v(e.target.value)
				})]
			}), z && /* @__PURE__ */ f("div", {
				className: "acl-toolbar-actions",
				children: [/* @__PURE__ */ d("button", {
					type: "button",
					className: "acl-btn acl-btn-select",
					disabled: K,
					onClick: () => T(1),
					children: /* @__PURE__ */ d("span", { children: "Select All" })
				}), /* @__PURE__ */ d("button", {
					type: "button",
					className: "acl-btn acl-btn-clear",
					disabled: q,
					onClick: () => T(0),
					children: /* @__PURE__ */ d("span", { children: "Clear All" })
				})]
			})]
		}), F.length === 0 ? /* @__PURE__ */ f("div", {
			className: "acl-empty",
			children: [
				"No APIs match \"",
				_,
				"\""
			]
		}) : /* @__PURE__ */ d("div", {
			className: "acl-masonry",
			style: { columnGap: j },
			children: F.map((n) => {
				let r = D(n), o = N && !O && y[n.className], s = n.permissions || [], c = s.filter((e) => e.mask > 0).length;
				return /* @__PURE__ */ f("div", {
					className: "parent-list",
					style: { marginBottom: j },
					children: [/* @__PURE__ */ f("div", {
						className: "acl-group-header",
						onClick: M ? void 0 : () => w(n.className, r === "all" ? 0 : 1),
						children: [
							/* @__PURE__ */ d(i, {
								className: "checkbox-icon",
								icons: a.icons,
								variant: r,
								readOnly: M
							}),
							/* @__PURE__ */ d("h3", { children: n.className }),
							P && /* @__PURE__ */ f("span", {
								className: "acl-group-count",
								children: [
									c,
									"/",
									s.length
								]
							}),
							N && /* @__PURE__ */ d("button", {
								type: "button",
								className: "acl-collapse-btn",
								"aria-label": o ? "Expand" : "Collapse",
								onClick: (e) => {
									e.stopPropagation(), E(n.className);
								},
								children: d(o ? e : t, {})
							})
						]
					}), !o && k(n).map((e, t) => {
						let r = e.mask > 0;
						return /* @__PURE__ */ f("div", {
							className: "child-list",
							onClick: M ? void 0 : () => C(n.className, e.id, +!r),
							children: [/* @__PURE__ */ d("div", { children: /* @__PURE__ */ d(i, {
								className: "checkbox-icon",
								icons: a.icons,
								variant: r ? "all" : "none",
								readOnly: M
							}) }), /* @__PURE__ */ f("div", {
								className: "api-label-field",
								children: [/* @__PURE__ */ f("span", {
									className: "operation-name-text",
									children: [" ", e.name]
								}), /* @__PURE__ */ f("span", {
									className: "operation-code-text",
									children: [
										"(",
										e.code,
										")"
									]
								})]
							})]
						}, e.id ?? e.code ?? t);
					})]
				}, n.className);
			})
		})] })]
	});
});
//#endregion
export { p as AclAPIEditor };
