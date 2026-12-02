import { getValueAccessor as e, getValueSetter as t, setValueByKey as n } from "@palmyralabs/ts-utils";
//#region src/palmyra/form/useHelpers/ServerLookupCustomizer.ts
var r = (e) => e.queryOptions?.idAttribute || e.lookupOptions?.idAttribute || "id", i = (e) => e.lookupOptions?.displayAttribute ? e.queryOptions?.labelAttribute || e.lookupOptions?.displayAttribute || "code" : e.queryOptions?.labelAttribute || e.lookupOptions?.labelAttribute || "code", a = (e) => e.lookupOptions?.idAttribute || e.queryOptions?.idAttribute || "id", o = (e) => e.lookupOptions?.displayAttribute ? e.lookupOptions.displayAttribute : e.lookupOptions?.labelAttribute || e.queryOptions?.labelAttribute || "code", s = (e, { getOptionKey: r, getOptionValue: i }) => {
	let { attribute: a, lookupOptions: o } = e, s = t(a);
	if (o?.displayAttribute) return (e, t) => {
		if (e != null && e != null) {
			let a = r(e), c = i(e);
			n(o.displayAttribute, t, c), s(t, a);
		} else s(t, null);
	};
	if (o?.idAttribute) return (e, t) => {
		if (typeof e != "object") s(t, null);
		else if (e) {
			let n = r(e), a = i(e), c = o.idAttribute, l = o.labelAttribute;
			s(t, {
				[c]: n,
				[l]: a
			});
		} else s(t, null);
	};
	throw Error("lookupOptions must be provided in the field options");
}, c = (n) => {
	let { attribute: s } = n, c = n.lookupOptions, l = r(n), u = i(n), d = e(s), f = t(l), p = t(u), m = (e, t) => {
		var n = {};
		return f(n, e), p(n, t), n;
	};
	if (c?.displayAttribute) {
		let t = e(c.displayAttribute);
		return (e) => {
			let n = d(e);
			if (n) {
				let r = t(e);
				return m(n, r);
			}
			return null;
		};
	}
	{
		let t = a(n), r = o(n);
		if (l != t || u != r) return (n) => {
			let i = e(t), a = e(r), o = d(n);
			if (o) {
				let e = i(o), t = a(o);
				if (e || t) {
					var s = {};
					return f(s, e), p(s, t), s;
				}
			}
		};
	}
};
//#endregion
export { c as generateFieldAccessor, s as generateFieldWriter, a as getLookupIdKey, o as getLookupValueKey, r as getOptionIdKey, i as getOptionValueKey };
