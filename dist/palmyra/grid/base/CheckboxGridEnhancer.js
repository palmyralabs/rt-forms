import { useEffect as e, useRef as t, useState as n } from "react";
import { jsx as r } from "react/jsx-runtime";
import { getFilteredRowModel as i } from "@tanstack/react-table";
//#region src/palmyra/grid/base/CheckboxGridEnhancer.tsx
var a = () => {
	let [e, a] = n({}), [, s] = n(!1), c = t(!1), l = t({}), u = t({}), d = t(null), f = (e) => {
		c.current = e, s(e);
	};
	return {
		getTableOptions: () => ({
			state: { rowSelection: e },
			enableRowSelection: !0,
			onRowSelectionChange: a,
			getFilteredRowModel: i(),
			getRowId: (e) => String(e.id),
			debug: !0
		}),
		preProcessColumns: (e) => {
			e.push({
				id: "select",
				header: ({ table: e }) => /* @__PURE__ */ r(o, {
					checked: c.current || (() => {
						try {
							return e.getIsAllRowsSelected();
						} catch {
							return !1;
						}
					})(),
					indeterminate: !c.current && e.getIsSomeRowsSelected(),
					onChange: (t) => {
						t?.stopPropagation?.();
						let n = t.target?.checked, r = e.getFilteredRowModel().rows;
						n ? r.forEach((e) => {
							let t = e.original.id;
							l.current[t] = !0, u.current[t] = e.original;
						}) : (f(!1), r.forEach((e) => {
							let t = e.original.id;
							delete l.current[t], delete u.current[t];
						})), e.getToggleAllRowsSelectedHandler()(t);
					}
				}),
				cell: ({ row: e }) => /* @__PURE__ */ r("div", {
					className: "px-1",
					onClick: (e) => e.stopPropagation(),
					children: /* @__PURE__ */ r(o, {
						checked: e.getIsSelected(),
						disabled: !e.getCanSelect(),
						indeterminate: e.getIsSomeSelected(),
						onChange: (t) => {
							t?.stopPropagation?.();
							let n = e.original, r = n.id;
							e.getIsSelected() ? (delete l.current[r], delete u.current[r]) : (l.current[r] = !0, u.current[r] = n), e.getToggleSelectedHandler()(t);
						}
					})
				})
			});
		},
		getTableRef: () => d,
		getSelectedIds: () => l.current,
		getSelectedRows: () => Object.keys(u.current).map((e) => u.current[e]),
		isSelectAllPages: () => c.current,
		resetSelectAll: () => {
			c.current = !1, s(!1), l.current = {}, u.current = {}, a({});
		}
	};
};
function o({ indeterminate: n, className: i = "", ...a }) {
	let o = t(null);
	return e(() => {
		typeof n == "boolean" && (o.current.indeterminate = !a.checked && n);
	}, [o, n]), /* @__PURE__ */ r("input", {
		type: "checkbox",
		ref: o,
		className: i + " cursor-pointer",
		...a
	});
}
//#endregion
export { a as CheckboxGridEnhancer };
