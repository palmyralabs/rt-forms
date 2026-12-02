import { useEffect as e, useState as t } from "react";
import { topic as n } from "@palmyralabs/ts-utils";
//#region src/palmyra/utils/pubsub/PubSubHelper.ts
function r(e, t) {
	n.publish("_keyValue-" + e, t);
}
function i(r, i) {
	let [a, o] = t(i), s = (e, t) => {
		o(t);
	};
	return e(() => {
		var e = n.subscribe("_keyValue-" + r, s);
		return () => {
			n.unsubscribe(e);
		};
	}, []), [a, o];
}
function a(e, t) {
	n.publish("_execute-" + e, t);
}
function o(t, r) {
	let i = r, a = (e, t) => {
		i(t);
	};
	return e(() => {
		var e = n.subscribe("_execute-" + t, a);
		return () => {
			n.unsubscribe(e);
		};
	}, []), (e) => {
		i(e);
	};
}
//#endregion
export { a as execute, r as setKeyValue, o as useExecute, i as useKeyValue };
