import { jsx as e, jsxs as t } from "react/jsx-runtime";
//#region src/palmyra/grid/useFieldGenerator.tsx
var n = () => ({
	getInvalidField: (e) => {
		let { fieldDef: n } = e;
		return /* @__PURE__ */ t("div", { children: ["invalid type " + n.type, " "] });
	},
	getReactField: (t, n) => {
		let r = t.fieldDef;
		return /* @__PURE__ */ e(n, {
			...r,
			label: t.title
		}, r.title + r.attribute);
	}
});
//#endregion
export { n as useFieldGenrator };
