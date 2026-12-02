import { FormManagerContext as e, StoreFactoryContext as t } from "./formContext.js";
import { FieldGroup as n } from "./FieldGroup.js";
import { useFormManager as r } from "./useHelpers/useFormManager.js";
import { forwardRef as i, useContext as a, useEffect as o, useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u } from "react/jsx-runtime";
//#region src/palmyra/form/PalmyraForm.tsx
var d = i(function(i, d) {
	let f = d || c(null), p = i.storeFactory || a(t), m = c(null), h = i.formData, g = i.onValidChange, _ = r(i);
	return s(f, () => ({
		getData() {
			return _.getData();
		},
		isValid() {
			return _.isValid();
		},
		setData(e) {
			_.setData(e);
		}
	}), [h, g]), o(() => {
		_.isValid() && i.onValidChange && i.onValidChange(!0);
	}, [h]), /* @__PURE__ */ u(l, { children: /* @__PURE__ */ u(t.Provider, {
		value: p,
		children: /* @__PURE__ */ u(e.Provider, {
			value: _,
			children: /* @__PURE__ */ u(n, {
				name: "_default",
				ref: m,
				children: i.children
			})
		})
	}) });
});
//#endregion
export { d as PalmyraForm };
