import { EmptyChildTable as e } from "./EmptyChildTable.js";
import { useEffect as t, useState as n } from "react";
import { getCoreRowModel as r } from "@tanstack/react-table";
//#region src/palmyra/grid/base/useBaseGridManager.tsx
var i = (i) => {
	let { columnDefs: a, rowData: o, customizer: s } = i, c = i.onColumnSort || (() => void 0), l = i.EmptyChild || e, u = i.onRowClick || (() => void 0), d = s?.preProcessData || ((e) => e), f = s?.getTableOptions ? s.getTableOptions() : {}, [p, m] = n(i.initParams?.sort || {});
	s?.preProcessColumns && s?.preProcessColumns(a);
	let h = {
		data: d(o),
		manualSorting: !0,
		manualFiltering: !0,
		manualPagination: !0,
		columns: a,
		getCoreRowModel: r(),
		...f
	};
	return t(() => {
		c(p);
	}, [p]), {
		onColumnSort: i.onColumnSort ? (e, t) => {
			var n = { ...p };
			t == "" ? delete n[e] : n[e] = t, m(n);
		} : () => void 0,
		onRowClick: u,
		options: h,
		EmptyChildren: l
	};
};
//#endregion
export { i as useBaseGridManager };
