import '../../assets/FieldGroupContainer.css';/* empty css                               */
import { Fragment as e, jsx as t } from "react/jsx-runtime";
//#region src/palmyra/form/FieldGroupContainer.tsx
var n = (n) => {
	let r = n.columns ? "py-field-group-container py-field-group-container-" + n.columns + "columns" : "py-field-group-container";
	return /* @__PURE__ */ t(e, { children: /* @__PURE__ */ t("div", {
		className: r,
		children: n.children
	}) });
};
//#endregion
export { n as FieldGroupContainer };
