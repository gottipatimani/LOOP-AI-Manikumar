import { type ReactNode, useEffect, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { AppSidebar } from "./AppSidebar";
import { TopBar } from "./TopBar";
import { AuroraBackground } from "./AuroraBackground";
import { getCurrentUser } from "@/lib/api";

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        await getCurrentUser();
        setVerifying(false);
      } catch {
        localStorage.removeItem("loop_token");
        router.navigate({ to: "/login" });
      }
    }
    checkAuth();
  }, [router]);

  if (verifying) {
    return <div className="min-h-screen bg-[#070B14] flex items-center justify-center text-sm text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex w-full text-foreground relative">
      <AuroraBackground />
      <AppSidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar />
        <main className="flex-1 px-4 md:px-8 pb-16">{children}</main>
      </div>
    </div>
  );
}
