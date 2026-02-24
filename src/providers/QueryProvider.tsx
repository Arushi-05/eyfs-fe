"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";
declare global {
  interface Window {
    __TANSTACK_QUERY_CLIENT__:
      import("@tanstack/query-core").QueryClient;
  }
}
export default function QueryProvider({ children }: { children: ReactNode }) {
  
  const [client] = useState(() => new QueryClient());
  
  
  // This code is for all users
  window.__TANSTACK_QUERY_CLIENT__ = client;
  return (
    <QueryClientProvider client={client}>
      {children}
    </QueryClientProvider>
  );
}
