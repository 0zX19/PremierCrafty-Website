"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 *
 * @param {import("next-themes/dist/types").ThemeProviderProps} param0
 * @returns
 */
export default function Providers({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
