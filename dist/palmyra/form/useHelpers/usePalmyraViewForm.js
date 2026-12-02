import { StoreFactoryContext as e } from "../formContext.js";
import { useContext as t, useEffect as n, useRef as r } from "react";
//#region src/palmyra/form/useHelpers/usePalmyraViewForm.tsx
var i = (i) => {
	let a = i.storeFactory || t(e), o = i.formRef || r(null), s = r(null), c = i.idKey || "id", l = i.endPointOptions || {}, u = (e, t) => typeof e == "string" ? e + "/{" + t + "}" : e, d = () => {
		let e = i.id, t = c;
		var n = u(i.endPoint, t);
		let r = a.getFormStore({}, n, t);
		var d = {
			options: {
				...l,
				[t]: e
			},
			errorHandler: i.onQueryFailure
		};
		return r.get(d).then((e) => {
			let t = i.onQueryData, n = t ? t(e) : e;
			return o.current && o.current.setData(n), s.current = n, Promise.resolve(n);
		});
	};
	return n(() => {
		d();
	}, [i.id]), {
		getData: () => s.current,
		formRef: o,
		refresh: () => {
			d();
		}
	};
};
//#endregion
export { i as usePalmyraViewForm };
