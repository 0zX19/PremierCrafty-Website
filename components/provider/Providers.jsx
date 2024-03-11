"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * @param {{theme: Omit<import("next-themes/dist/types").ThemeProviderProps, "children">}} param0
 */
export default function Providers({ theme, children }) {
  return <NextThemesProvider {...theme}>{children}</NextThemesProvider>;
}
