import type z from "zod";

export function nullableObject<T extends Record<string, z.ZodType>>(
  shape: T,
): {
  [K in keyof T]: z.ZodNullable<T[K]>;
} {
  return Object.fromEntries(
    Object.entries(shape).map(([key, value]) => [key, value.nullable()]),
  ) as any;
}
