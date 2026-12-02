//#region src/palmyra/utils/ObjectUtils.ts
function e(e) {
	return e && typeof e == "object" && !Array.isArray(e);
}
function t(n, ...r) {
	if (!r.length) return n;
	let i = r.shift();
	if (e(n) && e(i)) for (let r in i) e(i[r]) ? (n[r] || Object.assign(n, { [r]: {} }), t(n[r], i[r])) : Object.assign(n, { [r]: i[r] });
	return t(n, ...r);
}
var n = (e) => {
	var n = {};
	return t(n, e), n;
};
//#endregion
export { n as cloneDeep, e as isObject, t as mergeDeep };
