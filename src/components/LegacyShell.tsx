import "@/scss/legacy";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/contexts/AuthContext";

/** Sign-in state, messages and template styles for the admin area and the template demos. */
const LegacyShell = ({ children }: { children: ReactNode }) => (
  <AuthProvider>
    {children}
    <Toaster position="top-center" />
  </AuthProvider>
);

export default LegacyShell;
