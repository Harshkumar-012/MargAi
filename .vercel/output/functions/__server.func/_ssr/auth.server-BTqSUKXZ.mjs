import { t as createServerClient } from "../_libs/@supabase/ssr+[...].mjs";
import { a as TSS_SERVER_FUNCTION } from "./createServerFn-yTfeHp1H.mjs";
import { a as setResponseHeader, i as setCookie$1, t as getCookies } from "./request-response-CEuRornm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.server-BTqSUKXZ.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function createClient() {
	const supabaseUrl = process.env.VITE_SUPABASE_URL;
	const supabasePublishableKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
	if (!supabaseUrl || !supabasePublishableKey) throw new Error("Supabase environment variables are missing");
	return createServerClient(supabaseUrl, supabasePublishableKey, { cookies: {
		getAll() {
			return Object.entries(getCookies()).map(([name, value]) => ({
				name,
				value
			}));
		},
		setAll(cookies, headers) {
			cookies.forEach(({ name, value, options }) => {
				setCookie$1(name, value, options);
			});
			Object.entries(headers).forEach(([name, value]) => {
				setResponseHeader(name, value);
			});
		}
	} });
}
async function requireVerifiedUser() {
	const { data: { user }, error } = await createClient().auth.getUser();
	if (error || !user) throw new Error("Please log in to continue.");
	if (!user.email_confirmed_at) throw new Error("Please verify your email before continuing.");
	return user;
}
//#endregion
export { createServerRpc as n, requireVerifiedUser as r, createClient as t };
