import { n as e, t } from "../../chunks/customParseFormat.js";
import n from "dayjs";
//#region src/palmyra/utils/DateFormatUtil.tsx
var r = /* @__PURE__ */ e(t(), 1);
n.extend(r.default);
var i = (e) => {
	let t = e.serverPattern, r = e.displayPattern || "YYYY-MM-DD", i = (e, t) => {
		let r = n(e, t, !0);
		return r.isValid() ? r.toDate() : null;
	}, a = (e, t) => n(e).format(t);
	return (e) => {
		let n = i(e, t);
		return a(n, r);
	};
};
//#endregion
export { i as default };
