import type { ReactElement, ReactNode } from "react";
import type { NextPage } from "next";



export type NextPageWithLayout<P = {}> = NextPage<P> & {
  getLayout?: (page: ReactElement) => ReactNode;
};