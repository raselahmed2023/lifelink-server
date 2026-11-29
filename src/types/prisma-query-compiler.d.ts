declare module "@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs" {
  type Config = import("@prisma/client/runtime/client").GetPrismaClientConfig;
  type Loader = NonNullable<Config["compilerWasm"]>["getRuntime"];
  type Runtime = Awaited<ReturnType<Loader>>;

  export const QueryCompiler: Runtime["QueryCompiler"];
  export const __wbg_set_wasm: Runtime["__wbg_set_wasm"];
}

declare module "@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs" {
  export const wasm: string;
}
