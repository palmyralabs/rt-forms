import { useState as e } from "react";
//#region src/palmyra/grid/base/useSortColumn.tsx
var t = ({ sortDisabled: t, onSortChange: n, initMode: r = "" }) => {
	let [i, a] = e(r == "desc" || r == "asc" ? r : "");
	var o = i;
	return {
		sortColumn: () => {
			if (!(n === void 0 || t)) {
				switch (o) {
					case "asc":
						o = "desc";
						break;
					case "desc":
						o = "";
						break;
					default: o = "asc";
				}
				a(o);
			}
		},
		order: o,
		sortOrder: i
	};
};
//#endregion
export { t as useSortColumn };
