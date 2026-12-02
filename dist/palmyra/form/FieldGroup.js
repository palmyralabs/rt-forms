import { FieldGroupManagerContext as e, FormManagerContext as t } from "./formContext.js";
import { forwardRef as n, useContext as r, useImperativeHandle as i, useRef as a } from "react";
import { Fragment as o, jsx as s } from "react/jsx-runtime";
//#region src/palmyra/form/FieldGroup.tsx
var c = n(function(n, c) {
	let l = c || a(null), u = r(t).registerFieldGroupManager(n);
	return i(l, () => ({}), [n.name, u]), /* @__PURE__ */ s(o, { children: /* @__PURE__ */ s(e.Provider, {
		value: u,
		children: n.children
	}) });
});
//#endregion
export { c as FieldGroup };
