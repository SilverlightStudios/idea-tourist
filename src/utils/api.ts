/**
 * This is the client-side entrypoint for your tRPC API. `_app.tsx` mounts `TRPCProvider`, and
 * components call `useTRPC` to get type-safe options for the TanStack Query hooks.
 *
 * We also create a few inference helpers for input and output types.
 */
import {
  createTRPCClient,
  httpBatchLink,
  loggerLink,
  routerType,
} from "@trpc/client";
import { type inferRouterInputs, type inferRouterOutputs } from "@trpc/server";
import { createTRPCContext } from "@trpc/tanstack-react-query";
import superjson from "superjson";

import { type AppRouter } from "ideas/server/api/root";

export const { TRPCProvider, useTRPC } = createTRPCContext({
  router: routerType<AppRouter>(),
});

/** Creates the tRPC client. Queries only run in the browser, so a relative URL is enough. */
export const makeTRPCClient = () =>
  createTRPCClient({
    router: routerType<AppRouter>(),

    /**
     * Links used to determine request flow from client to server.
     *
     * @see https://trpc.io/docs/client/links
     */
    links: [
      loggerLink({
        enabled: (opts) =>
          process.env.NODE_ENV === "development" ||
          (opts.direction === "down" && opts.result instanceof Error),
      }),
      httpBatchLink({
        url: "/api/trpc",
        /**
         * Transformer used for data de-serialization from the server.
         *
         * @see https://trpc.io/docs/server/data-transformers
         */
        transformer: superjson,
      }),
    ],
  });

/**
 * Inference helper for inputs.
 *
 * @example type HelloInput = RouterInputs['example']['hello']
 */
export type RouterInputs = inferRouterInputs<AppRouter>;

/**
 * Inference helper for outputs.
 *
 * @example type HelloOutput = RouterOutputs['example']['hello']
 */
export type RouterOutputs = inferRouterOutputs<AppRouter>;
