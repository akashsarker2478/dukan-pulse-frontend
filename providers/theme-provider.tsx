import { ReactNode } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function themeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
