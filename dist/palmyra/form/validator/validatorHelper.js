import { getErrorMessage as e } from "./errorMessageHelper.js";
import { getPredicate as t } from "@palmyralabs/ts-predicates";
//#region src/palmyra/form/validator/validatorHelper.ts
var n = (e) => t(r(e)), r = (e) => {
	var t = {};
	if (t.required = e.required == 1, e.range) {
		let n = e.range;
		t.range = { negate: !1 }, a(n, t.range, "start"), a(n, t.range, "end");
	}
	if (e.length) {
		let n = e.length;
		typeof n == "number" ? t.length = { is: n } : (t.length = {}, i(n.eq) ? t.length.is = n.eq : (a(n, t.length, "min"), a(n, t.length, "max")));
	}
	if (e.regExp) {
		let n = e.regExp;
		if (typeof n == "string" || typeof n.test == "function") t.regExp = n;
		else if (n.regex) {
			let e = n.regex;
			e && (t.regExp = e);
		}
	}
	if (e.validRule) {
		let n = e.validRule;
		typeof n == "string" ? t.rules = [n] : Array.isArray(n) ? t.rules = n.map((e) => e.rule) : typeof n == "object" && (n.rule ? t.rules = [n.rule] : Object.entries(n).map(([e, n]) => {
			t.rules = [e];
		}));
	}
	return t;
}, i = (e) => !isNaN(e), a = (e, t, n, r) => {
	let a = r || n, o = e[n];
	i(e[n]) && (t[a] = o);
}, o = (t, n, r) => {
	let i = n(t);
	return i.valid ? {
		status: !1,
		message: ""
	} : {
		status: !0,
		message: e(i, r)
	};
};
//#endregion
export { n as generatePredicate, o as validate };
