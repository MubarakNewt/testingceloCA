"use client";
import { celo } from "wagmi/chains";
import { createConfig, http } from "wagmi";
import { injected, walletConnect } from "wagmi/connectors";

export const config = createConfig({
  chains: [celo],
  connectors: [
    injected(),
    walletConnect({
      projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
    }),
  ],
  transports: {
    [celo.id]: http("https://forno.celo.org"),
  },
});
