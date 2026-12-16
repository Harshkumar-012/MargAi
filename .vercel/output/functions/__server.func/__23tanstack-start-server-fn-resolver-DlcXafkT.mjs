//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DlcXafkT.js
var manifest = {
	"4d8e9b43a63ebf717b95b27b82be2b955d071b0570193ed592178ddc3ddc885c": {
		functionName: "checkVerifiedUser_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-D11tNsDw.mjs")
	},
	"576384123f18226b823909ab674030c5df3e9439e118c81afa4c60e9dd407ba8": {
		functionName: "improveResume_createServerFn_handler",
		importer: () => import("./_ssr/coach.functions-Mil6vnxB.mjs")
	},
	"8c8b6e99a5f80d50b4e159f2ce9ac0d067c55c582bb02b50c17887334ea874ec": {
		functionName: "analyzeResume_createServerFn_handler",
		importer: () => import("./_ssr/coach.functions-Mil6vnxB.mjs")
	},
	"9d5e6ebbdfe0bc0caa1e3e67c70271811e768557a7d4c7bb4016fdf12dad0b53": {
		functionName: "careerGuidanceFromResume_createServerFn_handler",
		importer: () => import("./_ssr/coach.functions-Mil6vnxB.mjs")
	},
	"9f70467713bdac62c596b3da1d35ef8d6fb0560dc3cb5822a87aea9176f1e8fd": {
		functionName: "careerGuidance_createServerFn_handler",
		importer: () => import("./_ssr/coach.functions-Mil6vnxB.mjs")
	},
	"bd97c3905dc3e537e1ba95477f67aac460b44d7ae419141ccc49e95ef1f1bb51": {
		functionName: "extractResumeText_createServerFn_handler",
		importer: () => import("./_ssr/coach.functions-Mil6vnxB.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
