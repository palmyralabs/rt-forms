//#region src/palmyra/form/utils/getFieldHandler.ts
var e = (e) => {
	let { getError: t, getValue: n, setValue: r, setMutateOptions: i, setError: a } = e;
	return {
		isValid() {
			return !t().status;
		},
		setValue: r,
		getValue: n,
		clear() {
			r("");
		},
		refreshError() {
			e.refreshError();
		},
		setError: a,
		setVisible(e) {
			i((t) => ({
				...t,
				visible: e
			}));
		},
		setRequired(e) {
			i((t) => ({
				...t,
				required: e
			}));
		},
		setReadOnly(e) {
			i((t) => ({
				...t,
				readOnly: e
			}));
		},
		setDisabled(e) {
			i((t) => ({
				...t,
				disabled: e
			}));
		},
		setAttribute(e) {
			i((t) => ({
				...t,
				...e
			}));
		}
	};
};
//#endregion
export { e as getFieldHandler };
