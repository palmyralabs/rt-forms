import { getValueByKey as e } from "@palmyralabs/ts-utils";
//#region src/palmyra/grid/base/utils/DataFetchUtil.ts
var t = (t, r) => n(t, e(t.attribute, r)), n = (e, t) => {
	switch (e.type || "string") {
		case "date": return r(t, e);
		case "radio":
		case "select":
		case "checkbox": return d(t, e);
		case "switch": return d(t, e);
		case "datetime": return i(t, e);
		case "serverlookup": return f(t, e);
		case "textarea": return o(t, e);
		case "password": return u(t, e);
		case "numbersOnly": return s(t, e);
		case "integer": return c(t, e);
		case "autoComplete": return l(t, e);
		default: return a(t, e);
	}
}, r = (e, t) => e, i = (e, t) => e, a = (e, t) => e instanceof Object ? JSON.stringify(e) : e, o = (e, t) => e, s = (e, t) => e, c = (e, t) => e, l = (e, t) => e, u = (e, t) => e, d = (e, t) => t.options[e], f = (e, t) => e;
//#endregion
export { n as formatValue, t as getDisplayValue };
