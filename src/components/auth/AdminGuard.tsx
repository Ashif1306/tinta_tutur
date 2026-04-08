"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      router.replace("/admin-login");
      return;
    }

    try {
      const user = JSON.parse(userStr);
      if (user.role === "admin") {
        setIsAuthorized(true);
      } else {
        router.replace("/admin-login");
      }
    } catch {
      router.replace("/admin-login");
    }
  }, [router]);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex text-center items-center justify-center bg-gray-50">
        <p className="text-gray-500">Checking credentials...</p>
      </div>
    );
  }

  return <>{children}</>;
}
