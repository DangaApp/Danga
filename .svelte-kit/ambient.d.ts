
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * Environment variables [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env`. Like [`$env/dynamic/private`](https://kit.svelte.dev/docs/modules#$env-dynamic-private), this module cannot be imported into client-side code. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://kit.svelte.dev/docs/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://kit.svelte.dev/docs/configuration#env) (if configured).
 * 
 * _Unlike_ [`$env/dynamic/private`](https://kit.svelte.dev/docs/modules#$env-dynamic-private), the values exported from this module are statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * ```ts
 * import { API_KEY } from '$env/static/private';
 * ```
 * 
 * Note that all environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * 
 * ```
 * MY_FEATURE_FLAG=""
 * ```
 * 
 * You can override `.env` values from the command line like so:
 * 
 * ```bash
 * MY_FEATURE_FLAG="enabled" npm run dev
 * ```
 */
declare module '$env/static/private' {
	export const ACSvcPort: string;
	export const ALLUSERSPROFILE: string;
	export const APPDATA: string;
	export const ChocolateyInstall: string;
	export const ChocolateyLastPathUpdate: string;
	export const CHROME_CRASHPAD_PIPE_NAME: string;
	export const COLORTERM: string;
	export const CommonProgramFiles: string;
	export const CommonProgramW6432: string;
	export const COMPUTERNAME: string;
	export const ComSpec: string;
	export const DriverData: string;
	export const GameFirstUserPath: string;
	export const GameTurbo: string;
	export const GIT_ASKPASS: string;
	export const HOMEDRIVE: string;
	export const HOMEPATH: string;
	export const INIT_CWD: string;
	export const JAVA_HOME: string;
	export const LANG: string;
	export const LERNA_PACKAGE_NAME: string;
	export const LOCALAPPDATA: string;
	export const LOGONSERVER: string;
	export const NODE: string;
	export const NODE_ENV: string;
	export const npm_config_argv: string;
	export const npm_config_bin_links: string;
	export const npm_config_ignore_optional: string;
	export const npm_config_ignore_path: string;
	export const npm_config_ignore_scripts: string;
	export const npm_config_init_license: string;
	export const npm_config_init_version: string;
	export const npm_config_registry: string;
	export const npm_config_save_prefix: string;
	export const npm_config_strict_ssl: string;
	export const npm_config_user_agent: string;
	export const npm_config_version_commit_hooks: string;
	export const npm_config_version_git_message: string;
	export const npm_config_version_git_sign: string;
	export const npm_config_version_git_tag: string;
	export const npm_config_version_tag_prefix: string;
	export const npm_config_yarn_path: string;
	export const npm_execpath: string;
	export const npm_lifecycle_event: string;
	export const npm_node_execpath: string;
	export const npm_package_dependencies_archiver: string;
	export const npm_package_dependencies_axios: string;
	export const npm_package_dependencies_axios_retry: string;
	export const npm_package_dependencies_bcrypt: string;
	export const npm_package_dependencies_body_parser: string;
	export const npm_package_dependencies_cors: string;
	export const npm_package_dependencies_dotenv: string;
	export const npm_package_dependencies_enmap: string;
	export const npm_package_dependencies_express: string;
	export const npm_package_dependencies_express_fileupload: string;
	export const npm_package_dependencies_express_session: string;
	export const npm_package_dependencies_file_stream_rotator: string;
	export const npm_package_dependencies_lodash: string;
	export const npm_package_dependencies_mangadex_full_api: string;
	export const npm_package_dependencies_nanoid: string;
	export const npm_package_dependencies_node_schedule: string;
	export const npm_package_dependencies_passport: string;
	export const npm_package_dependencies_passport_local: string;
	export const npm_package_dependencies_prettier_plugin_svelte: string;
	export const npm_package_dependencies_puppeteer: string;
	export const npm_package_dependencies_stumper: string;
	export const npm_package_dependencies_tslib: string;
	export const npm_package_dependencies_unzipper: string;
	export const npm_package_description: string;
	export const npm_package_devDependencies_esbuild: string;
	export const npm_package_devDependencies_eslint: string;
	export const npm_package_devDependencies_eslint_config_prettier: string;
	export const npm_package_devDependencies_eslint_plugin_svelte: string;
	export const npm_package_devDependencies_jest: string;
	export const npm_package_devDependencies_jest_environment_node: string;
	export const npm_package_devDependencies_jsdom: string;
	export const npm_package_devDependencies_nx: string;
	export const npm_package_devDependencies_prettier: string;
	export const npm_package_devDependencies_svelte: string;
	export const npm_package_devDependencies_ts_jest: string;
	export const npm_package_devDependencies_ts_node: string;
	export const npm_package_devDependencies_typescript: string;
	export const npm_package_devDependencies_vite: string;
	export const npm_package_devDependencies_vitest: string;
	export const npm_package_devDependencies__nxext_sveltekit: string;
	export const npm_package_devDependencies__nx_esbuild: string;
	export const npm_package_devDependencies__nx_eslint: string;
	export const npm_package_devDependencies__nx_eslint_plugin: string;
	export const npm_package_devDependencies__nx_jest: string;
	export const npm_package_devDependencies__nx_js: string;
	export const npm_package_devDependencies__nx_node: string;
	export const npm_package_devDependencies__nx_vite: string;
	export const npm_package_devDependencies__nx_workspace: string;
	export const npm_package_devDependencies__sveltejs_adapter_auto: string;
	export const npm_package_devDependencies__sveltejs_kit: string;
	export const npm_package_devDependencies__swc_core: string;
	export const npm_package_devDependencies__swc_node_register: string;
	export const npm_package_devDependencies__typescript_eslint_eslint_plugin: string;
	export const npm_package_devDependencies__typescript_eslint_parser: string;
	export const npm_package_devDependencies__types_express: string;
	export const npm_package_devDependencies__types_express_fileupload: string;
	export const npm_package_devDependencies__types_jest: string;
	export const npm_package_devDependencies__types_node: string;
	export const npm_package_devDependencies__types_passport: string;
	export const npm_package_devDependencies__vitest_ui: string;
	export const npm_package_license: string;
	export const npm_package_name: string;
	export const npm_package_private: string;
	export const npm_package_readmeFilename: string;
	export const npm_package_version: string;
	export const NUMBER_OF_PROCESSORS: string;
	export const NX_CLI_SET: string;
	export const NX_LOAD_DOT_ENV_FILES: string;
	export const NX_STREAM_OUTPUT: string;
	export const NX_TASK_HASH: string;
	export const NX_TASK_TARGET_CONFIGURATION: string;
	export const NX_TASK_TARGET_PROJECT: string;
	export const NX_TASK_TARGET_TARGET: string;
	export const NX_TERMINAL_OUTPUT_PATH: string;
	export const NX_WORKSPACE_ROOT: string;
	export const OneDrive: string;
	export const ORIGINAL_XDG_CURRENT_DESKTOP: string;
	export const OS: string;
	export const Path: string;
	export const PATHEXT: string;
	export const PROCESSOR_ARCHITECTURE: string;
	export const PROCESSOR_IDENTIFIER: string;
	export const PROCESSOR_LEVEL: string;
	export const PROCESSOR_REVISION: string;
	export const ProgramData: string;
	export const ProgramFiles: string;
	export const ProgramW6432: string;
	export const PROMPT: string;
	export const PSModulePath: string;
	export const PUBLIC: string;
	export const RlsSvcPort: string;
	export const SystemDrive: string;
	export const SystemRoot: string;
	export const TEMP: string;
	export const TERM_PROGRAM: string;
	export const TERM_PROGRAM_VERSION: string;
	export const TMP: string;
	export const USERDOMAIN: string;
	export const USERDOMAIN_ROAMINGPROFILE: string;
	export const USERNAME: string;
	export const USERPROFILE: string;
	export const VITE_CJS_IGNORE_WARNING: string;
	export const VSCODE_GIT_ASKPASS_EXTRA_ARGS: string;
	export const VSCODE_GIT_ASKPASS_MAIN: string;
	export const VSCODE_GIT_ASKPASS_NODE: string;
	export const VSCODE_GIT_IPC_HANDLE: string;
	export const windir: string;
	export const YARN_IGNORE_PATH: string;
	export const YARN_WRAP_OUTPUT: string;
}

/**
 * Similar to [`$env/static/private`](https://kit.svelte.dev/docs/modules#$env-static-private), except that it only includes environment variables that begin with [`config.kit.env.publicPrefix`](https://kit.svelte.dev/docs/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Values are replaced statically at build time.
 * 
 * ```ts
 * import { PUBLIC_BASE_URL } from '$env/static/public';
 * ```
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to runtime environment variables, as defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/master/packages/adapter-node) (or running [`vite preview`](https://kit.svelte.dev/docs/cli)), this is equivalent to `process.env`. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://kit.svelte.dev/docs/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://kit.svelte.dev/docs/configuration#env) (if configured).
 * 
 * This module cannot be imported into client-side code.
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * console.log(env.DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 * 
 * > In `dev`, `$env/dynamic` always includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 */
declare module '$env/dynamic/private' {
	export const env: {
		ACSvcPort: string;
		ALLUSERSPROFILE: string;
		APPDATA: string;
		ChocolateyInstall: string;
		ChocolateyLastPathUpdate: string;
		CHROME_CRASHPAD_PIPE_NAME: string;
		COLORTERM: string;
		CommonProgramFiles: string;
		CommonProgramW6432: string;
		COMPUTERNAME: string;
		ComSpec: string;
		DriverData: string;
		GameFirstUserPath: string;
		GameTurbo: string;
		GIT_ASKPASS: string;
		HOMEDRIVE: string;
		HOMEPATH: string;
		INIT_CWD: string;
		JAVA_HOME: string;
		LANG: string;
		LERNA_PACKAGE_NAME: string;
		LOCALAPPDATA: string;
		LOGONSERVER: string;
		NODE: string;
		NODE_ENV: string;
		npm_config_argv: string;
		npm_config_bin_links: string;
		npm_config_ignore_optional: string;
		npm_config_ignore_path: string;
		npm_config_ignore_scripts: string;
		npm_config_init_license: string;
		npm_config_init_version: string;
		npm_config_registry: string;
		npm_config_save_prefix: string;
		npm_config_strict_ssl: string;
		npm_config_user_agent: string;
		npm_config_version_commit_hooks: string;
		npm_config_version_git_message: string;
		npm_config_version_git_sign: string;
		npm_config_version_git_tag: string;
		npm_config_version_tag_prefix: string;
		npm_config_yarn_path: string;
		npm_execpath: string;
		npm_lifecycle_event: string;
		npm_node_execpath: string;
		npm_package_dependencies_archiver: string;
		npm_package_dependencies_axios: string;
		npm_package_dependencies_axios_retry: string;
		npm_package_dependencies_bcrypt: string;
		npm_package_dependencies_body_parser: string;
		npm_package_dependencies_cors: string;
		npm_package_dependencies_dotenv: string;
		npm_package_dependencies_enmap: string;
		npm_package_dependencies_express: string;
		npm_package_dependencies_express_fileupload: string;
		npm_package_dependencies_express_session: string;
		npm_package_dependencies_file_stream_rotator: string;
		npm_package_dependencies_lodash: string;
		npm_package_dependencies_mangadex_full_api: string;
		npm_package_dependencies_nanoid: string;
		npm_package_dependencies_node_schedule: string;
		npm_package_dependencies_passport: string;
		npm_package_dependencies_passport_local: string;
		npm_package_dependencies_prettier_plugin_svelte: string;
		npm_package_dependencies_puppeteer: string;
		npm_package_dependencies_stumper: string;
		npm_package_dependencies_tslib: string;
		npm_package_dependencies_unzipper: string;
		npm_package_description: string;
		npm_package_devDependencies_esbuild: string;
		npm_package_devDependencies_eslint: string;
		npm_package_devDependencies_eslint_config_prettier: string;
		npm_package_devDependencies_eslint_plugin_svelte: string;
		npm_package_devDependencies_jest: string;
		npm_package_devDependencies_jest_environment_node: string;
		npm_package_devDependencies_jsdom: string;
		npm_package_devDependencies_nx: string;
		npm_package_devDependencies_prettier: string;
		npm_package_devDependencies_svelte: string;
		npm_package_devDependencies_ts_jest: string;
		npm_package_devDependencies_ts_node: string;
		npm_package_devDependencies_typescript: string;
		npm_package_devDependencies_vite: string;
		npm_package_devDependencies_vitest: string;
		npm_package_devDependencies__nxext_sveltekit: string;
		npm_package_devDependencies__nx_esbuild: string;
		npm_package_devDependencies__nx_eslint: string;
		npm_package_devDependencies__nx_eslint_plugin: string;
		npm_package_devDependencies__nx_jest: string;
		npm_package_devDependencies__nx_js: string;
		npm_package_devDependencies__nx_node: string;
		npm_package_devDependencies__nx_vite: string;
		npm_package_devDependencies__nx_workspace: string;
		npm_package_devDependencies__sveltejs_adapter_auto: string;
		npm_package_devDependencies__sveltejs_kit: string;
		npm_package_devDependencies__swc_core: string;
		npm_package_devDependencies__swc_node_register: string;
		npm_package_devDependencies__typescript_eslint_eslint_plugin: string;
		npm_package_devDependencies__typescript_eslint_parser: string;
		npm_package_devDependencies__types_express: string;
		npm_package_devDependencies__types_express_fileupload: string;
		npm_package_devDependencies__types_jest: string;
		npm_package_devDependencies__types_node: string;
		npm_package_devDependencies__types_passport: string;
		npm_package_devDependencies__vitest_ui: string;
		npm_package_license: string;
		npm_package_name: string;
		npm_package_private: string;
		npm_package_readmeFilename: string;
		npm_package_version: string;
		NUMBER_OF_PROCESSORS: string;
		NX_CLI_SET: string;
		NX_LOAD_DOT_ENV_FILES: string;
		NX_STREAM_OUTPUT: string;
		NX_TASK_HASH: string;
		NX_TASK_TARGET_CONFIGURATION: string;
		NX_TASK_TARGET_PROJECT: string;
		NX_TASK_TARGET_TARGET: string;
		NX_TERMINAL_OUTPUT_PATH: string;
		NX_WORKSPACE_ROOT: string;
		OneDrive: string;
		ORIGINAL_XDG_CURRENT_DESKTOP: string;
		OS: string;
		Path: string;
		PATHEXT: string;
		PROCESSOR_ARCHITECTURE: string;
		PROCESSOR_IDENTIFIER: string;
		PROCESSOR_LEVEL: string;
		PROCESSOR_REVISION: string;
		ProgramData: string;
		ProgramFiles: string;
		ProgramW6432: string;
		PROMPT: string;
		PSModulePath: string;
		PUBLIC: string;
		RlsSvcPort: string;
		SystemDrive: string;
		SystemRoot: string;
		TEMP: string;
		TERM_PROGRAM: string;
		TERM_PROGRAM_VERSION: string;
		TMP: string;
		USERDOMAIN: string;
		USERDOMAIN_ROAMINGPROFILE: string;
		USERNAME: string;
		USERPROFILE: string;
		VITE_CJS_IGNORE_WARNING: string;
		VSCODE_GIT_ASKPASS_EXTRA_ARGS: string;
		VSCODE_GIT_ASKPASS_MAIN: string;
		VSCODE_GIT_ASKPASS_NODE: string;
		VSCODE_GIT_IPC_HANDLE: string;
		windir: string;
		YARN_IGNORE_PATH: string;
		YARN_WRAP_OUTPUT: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * Similar to [`$env/dynamic/private`](https://kit.svelte.dev/docs/modules#$env-dynamic-private), but only includes variables that begin with [`config.kit.env.publicPrefix`](https://kit.svelte.dev/docs/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Note that public dynamic environment variables must all be sent from the server to the client, causing larger network requests — when possible, use `$env/static/public` instead.
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.PUBLIC_DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
