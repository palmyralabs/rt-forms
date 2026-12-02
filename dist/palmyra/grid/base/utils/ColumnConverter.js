import { NoopGridCustomizer as e } from "../NoopGridCustomizer.js";
import { formatColumn as t } from "./CellFormatter.js";
import { getFormatConverter as n } from "../../utils/FormatterFactory.js";
import { jsx as r } from "react/jsx-runtime";
import { getValueByKey as i, hasDot as a } from "@palmyralabs/ts-utils";
import { createColumnHelper as o } from "@tanstack/react-table";
//#region src/palmyra/grid/base/utils/ColumnConverter.tsx
var s = o();
function c(t, n) {
	let r = n || e;
	return t.every((e) => e.columnGroup == null) ? t.map((e) => u(e, r)) : l(t, r);
}
function l(e, t) {
	let n = [];
	var r = void 0;
	return e.map((e) => {
		let i = u(e, t);
		e.columnGroup ? ((!r || r.header != e.columnGroup) && (r = {}, r.header = e.columnGroup, r.columns = [], n.push(r)), r.columns.push(i)) : n.push(i);
	}), n;
}
function u(e, n) {
	let r = e.sortable, i = e.searchable;
	var a = e.cellRenderer;
	let o = n.formatHeader(e, p(e)), c = n.formatFooter(e, m(e));
	if (a) return s.display({
		id: f(e),
		meta: {
			attribute: e.attribute,
			columnDef: e
		},
		enableSorting: r,
		enableColumnFilter: i,
		header: o,
		footer: c,
		cell: a
	});
	let l = n.formatCell(e, t(e));
	return s.accessor(d(e), {
		id: f(e),
		meta: {
			attribute: e.attribute,
			columnDef: e
		},
		enableSorting: r,
		enableColumnFilter: i,
		header: o,
		footer: c,
		cell: l
	});
}
function d(e) {
	var t = e.attribute ? e.attribute : e.name;
	let r = n(e);
	return a(t) ? (e) => r.convert(i(t, e)) : (e) => r.convert(e[t]);
}
function f(e) {
	return e.name ? e.name : e.attribute;
}
function p(e) {
	return () => /* @__PURE__ */ r("span", { children: e.label });
}
function m(e) {
	return (e, t) => {};
}
//#endregion
export { c as generateColumns };
