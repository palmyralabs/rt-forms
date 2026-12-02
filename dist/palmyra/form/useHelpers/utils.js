//#region src/palmyra/form/useHelpers/utils.ts
var e = (e) => ({
	onSaveFailure: e.onSaveFailure || (() => {}),
	onSaveSuccess: e.onSaveSuccess || (() => {}),
	preSave: e.preSave || ((e) => e)
});
//#endregion
export { e as getHandlers };
