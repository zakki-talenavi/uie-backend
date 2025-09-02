import "hono";

declare module "hono" {
  interface ContextVariableMap {
    validated: any; // bisa diganti z.infer<typeof SomeSchema> per usecase
  }
}
