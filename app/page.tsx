"use client";

import { Button } from "@/components/ui/button";
import { useSignOut, useUser } from "@/lib/hooks/useLogin";

export default function Home() {
  const signOutMutation = useSignOut();
  const { data } = useUser();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Home</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
      <Button
        onClick={() => signOutMutation.mutate()}
        disabled={signOutMutation.isPending}
        variant={"destructive"}
      >
        {signOutMutation.isPending ? "Signing Out..." : "Sign Out"}
      </Button>
    </div>
  );
}
