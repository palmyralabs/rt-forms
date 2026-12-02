import { formatValue as e } from "./DataFetchUtil.js";
//#region src/palmyra/grid/base/utils/CellFormatter.ts
var t = (e) => {
	var t = e.displayPattern || [{ 1: "Yes" }, { 0: "No" }], n = {};
	if (Array.isArray(t)) for (var r in t) n = {
		...n,
		...t[r]
	};
	return (e) => {
		let t = e.getValue();
		return t && n[t] ? n[t] : t ? n[1] : n[0];
	};
}, n = (t) => (n) => e(t, n.getValue()), r = (e) => ({ cell: n(e) });
//#endregion
export { t as formatBIT, n as formatColumn, r as getFormatFn };
