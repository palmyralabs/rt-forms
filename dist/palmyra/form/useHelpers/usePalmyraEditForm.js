import { StoreFactoryContext as e } from "../formContext.js";
import { getHandlers as t } from "./utils.js";
import { useContext as n, useRef as r } from "react";
//#region src/palmyra/form/useHelpers/usePalmyraEditForm.tsx
var i = (i) => {
	let a = i.storeFactory || n(e), o = i.formRef || r(null), s = i.idKey || "id", c = i.mode == "save" ? "save" : "put", l = i.endPointOptions || {}, { onSaveFailure: u, onSaveSuccess: d, preSave: f } = t(i), p = (e, t) => typeof e == "string" ? e + "/{" + t + "}" : e, m = () => {
		let e = i.id, t = s;
		var n = p(i.endPoint, t);
		let r = a.getFormStore({}, n, t);
		var c = {
			endPointVars: {
				...l,
				[t]: e
			},
			errorHandler: i.onQueryFailure
		};
		return r.get(c).then((e) => {
			let t = i.onQueryData, n = t ? t(e) : e;
			return o.current && o.current.setData(n), Promise.resolve(n);
		});
	}, h = () => o.current ? o.current.getData() : {}, g = (e) => {
		o.current && o.current.setData(e);
	};
	return {
		getData: h,
		saveData: (e) => {
			if (e || o && o.current) {
				let r = i.idKey || "id";
				var t = p(i.endPoint, r);
				let s = a.getFormStore({}, t, r), m = i.id, h = e || o.current.getData(), _ = f(h);
				var n = { endPointVars: {
					...l,
					[r]: m
				} };
				return s[c](_, n).then((e) => (i.refreshOnSaveResponse != 0 && g(e), d(e), Promise.resolve(e))).catch((e) => (u(e), Promise.reject(e)));
			}
			return Promise.reject("invalid data");
		},
		fetchData: m,
		formRef: o,
		refresh: () => {
			m();
		}
	};
};
//#endregion
export { i as usePalmyraEditForm };
