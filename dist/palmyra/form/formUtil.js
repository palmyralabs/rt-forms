//#region src/palmyra/form/formUtil.ts
var e = (e, t, n) => ({
	saveData: e,
	refresh: n,
	getData() {
		if (t.current) return t.current.getData();
	},
	setData(e) {
		if (t.current) return t.current.setData(e);
		throw Error("formRef.current is null");
	},
	isValid() {
		if (t.current) return t.current.isValid();
		throw Error("formRef.current is null");
	}
});
//#endregion
export { e as getSaveFormHandle };
