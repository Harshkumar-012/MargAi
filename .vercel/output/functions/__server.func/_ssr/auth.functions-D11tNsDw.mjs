import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { n as createServerRpc, r as requireVerifiedUser } from "./auth.server-BTqSUKXZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.functions-D11tNsDw.js
var checkVerifiedUser_createServerFn_handler = createServerRpc({
	id: "4d8e9b43a63ebf717b95b27b82be2b955d071b0570193ed592178ddc3ddc885c",
	name: "checkVerifiedUser",
	filename: "src/lib/auth.functions.ts"
}, (opts) => checkVerifiedUser.__executeServer(opts));
var checkVerifiedUser = createServerFn({ method: "GET" }).handler(checkVerifiedUser_createServerFn_handler, async () => {
	const user = await requireVerifiedUser();
	return {
		id: user.id,
		email: user.email
	};
});
//#endregion
export { checkVerifiedUser_createServerFn_handler };
