import { useValidityTracker as e } from "./useValidityTracker.js";
import { useRef as t } from "react";
//#region src/palmyra/form/useHelpers/useFormManager.ts
var n = (n) => {
	let i = t(n.formData || {}), a = t({}), o = n.onValidChange || ((e) => {
		console.log(e);
	}), s = t({}), { isValid: c, setValidity: l } = e((e) => {
		o(e);
	}, 200), u = () => ({
		...i.current,
		...a.current
	}), d = () => i.current, f = () => {
		let e = u(), t = s.current;
		for (let n in t) t[n].setData(e);
	}, p = (e) => {
		let t = s.current;
		for (let n in t) t[n].setData(e);
		i.current = e;
	}, m = (e) => s.current[e], h = (e) => {
		let t = s.current, n = g(e);
		return t[e.name] = n, n;
	}, g = (n) => {
		let o = t({}), s = e((e) => {
			l(c(), e);
		}), c = () => n.name;
		return {
			setData: (e) => {
				i.current = e, r(o.current, e);
			},
			getName: c,
			getFieldGroupData: () => {
				var e = {};
				let t = o.current;
				return Object.keys(t).every((n) => {
					let r = t[n].field;
					return r.valueWriter(e, r.getValue()), !0;
				}), e;
			},
			registerFieldManager: (e, t) => {
				o.current[t.attribute] = {
					field: e,
					options: t
				};
				let n = e.isValid();
				l(t.attribute, n);
			},
			hasField: (e) => o.current[e] != null,
			getFieldRawData: (e) => e(a.current) ?? e(i.current),
			setFieldData: (e, t) => {
				let n = o.current[e]?.field;
				n && n.valueWriter(a.current, t);
			},
			setFieldValidity: s.setValidity,
			isValid: s.isValid
		};
	};
	return {
		getData: u,
		getPropsData: d,
		isValid: c,
		reset: f,
		setData: p,
		registerFieldGroupManager: h,
		getFieldGroupManager: m,
		errorVariant: n.errorVariant
	};
}, r = (e, t) => {
	Object.keys(e).every((n) => {
		let r = e[n].field, i = r.valueAccessor;
		return r.setValue(i(t), !1, !1, !0), !0;
	});
};
//#endregion
export { n as useFormManager };
