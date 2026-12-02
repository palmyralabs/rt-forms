//#region src/palmyra/grid/base/GridColumnCustomizer.ts
var e = (e, t) => ({
	formatCell: (t, n) => {
		let r = t.attribute;
		return e[r] ? e[r](n) : n;
	},
	formatHeader: (e, n) => {
		let r = e.attribute;
		return t?.header?.[r] ? t.header[r](e, n) : n;
	},
	formatFooter: (e, n) => {
		let r = e.attribute;
		return t?.footer?.[r] ? t.footer[r](e, n) : n;
	}
});
//#endregion
export { e as useGridColumnCustomizer };
