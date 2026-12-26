import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type AppType } from "next/app";
import { type Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import { useState } from "react";

import { makeTRPCClient, TRPCProvider } from "ideas/utils/api";

import "ideas/styles/globals.css";

const MyApp: AppType<{ session: Session | null }> = ({
  Component,
  pageProps: { session, ...pageProps },
}) => {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(makeTRPCClient);

  return (
    <SessionProvider session={session}>
      <QueryClientProvider client={queryClient}>
        <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
          <Component {...pageProps} />
        </TRPCProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
};

export default MyApp;
