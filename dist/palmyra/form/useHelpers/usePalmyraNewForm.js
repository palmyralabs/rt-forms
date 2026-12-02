import { StoreFactoryContext as e } from "../formContext.js";
import { getHandlers as t } from "./utils.js";
import { useContext as n, useRef as r } from "react";
//#region src/palmyra/form/useHelpers/usePalmyraNewForm.tsx
var i = (i) => {
	let a = i.storeFactory || n(e), o = i.formRef || r(null), s = i.endPointOptions || {}, { onSaveFailure: c, onSaveSuccess: l, preSave: u } = t(i), d = () => o.current ? o.current.getData() : i.initialData, f = (e) => {
		o.current && o.current.setData(e);
	};
	return {
		getData: d,
		saveData: (e) => {
			if (e || o && o.current) {
				var t = i.endPoint;
				let n = a.getFormStore({}, t, "id"), r = e || d(), o = u(r);
				return n.post(o, { endPointVars: s }).then((e) => (i.refreshOnSaveResponse != 0 && f(e), l(e), Promise.resolve(e))).catch((e) => (c(e), Promise.reject(e)));
			}
			return Promise.reject("invalid data");
		},
		formRef: o
	};
};
//#endregion
export { i as usePalmyraNewForm };
