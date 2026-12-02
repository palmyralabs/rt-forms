import { getValueByKey as e } from "@palmyralabs/ts-utils";
//#region src/palmyra/form/validator/errorMessageHelper.ts
var t = {
	"length.eq": [
		"length.errorMessage.equal",
		"length.errorMessage",
		"invalidMessage"
	],
	"length.min": [
		"length.errorMessage.minimum",
		"length.errorMessage",
		"invalidMessage"
	],
	"length.max": [
		"length.errorMessage.maximum",
		"length.errorMessage",
		"invalidMessage"
	],
	"range.start": [
		"range.errorMessage.start",
		"range.errorMessage",
		"invalidMessage"
	],
	"range.end": [
		"range.errorMessage.end",
		"range.errorMessage",
		"invalidMessage"
	],
	rule: ["validRule.errorMessage", "invalidMessage"],
	regex: ["regExp.errorMessage", "invalidMessage"],
	required: ["missingMessage"]
}, n = (e, t) => {
	let n = e.reason;
	if (!n) return "";
	switch (n) {
		case "rule": return i(e.reason, t);
		case "regex": return a(e, t);
	}
	return i(e.reason, t) || r(n, t) || (t.invalidMessage ? t.invalidMessage : n);
}, r = (n, r) => {
	let i = t[n];
	for (let t in i) {
		let n = i[t], a = e(n, r);
		if (a && typeof a == "string") return a;
	}
}, i = (e, t) => {
	let n = typeof t.validRule;
	if (Array.isArray(t.validRule)) {
		let n = t.validRule.find((t) => t.rule == e);
		if (n && n.errorMessage) return n.errorMessage;
	} else if (n == "object") {
		let { rule: n, errorMessage: r } = t.validRule;
		if (r && (e == "rule" || e == n)) return r;
	}
	return r(e, t);
}, a = (e, t) => r(e.reason, t);
//#endregion
export { n as getErrorMessage };
