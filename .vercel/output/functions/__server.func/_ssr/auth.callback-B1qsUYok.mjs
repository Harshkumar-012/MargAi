import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createClient } from "./client-BhUNaNip.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.callback-B1qsUYok.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuthCallbackPage() {
	const navigate = useNavigate();
	const [message, setMessage] = (0, import_react.useState)("Verifying your account...");
	const [error, setError] = (0, import_react.useState)("");
	const hasRun = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (hasRun.current) return;
		hasRun.current = true;
		const completeAuthentication = async () => {
			try {
				const supabase = createClient();
				const params = new URLSearchParams(window.location.search);
				const authError = params.get("error_description") || params.get("error");
				if (authError) throw new Error(authError);
				const code = params.get("code");
				if (!code) throw new Error("Verification link is invalid or has expired.");
				const { data, error } = await supabase.auth.exchangeCodeForSession(code);
				if (error) throw error;
				if (!data.user?.email_confirmed_at) {
					await supabase.auth.signOut();
					throw new Error("Please verify your email before continuing.");
				}
				setMessage("Verification successful! Redirecting...");
				await navigate({
					to: "/resume",
					replace: true
				});
			} catch (err) {
				setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
				setMessage("");
			}
		};
		completeAuthentication();
	}, [navigate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "wrap flex min-h-[75vh] items-center justify-center py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-lg",
			children: error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold text-destructive",
					children: "Verification Failed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					className: "mt-6 inline-block font-semibold text-primary hover:underline",
					children: "Go to Login"
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold text-primary",
				children: "MargAi Authentication"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: message
			})] })
		})
	});
}
//#endregion
export { AuthCallbackPage as component };
