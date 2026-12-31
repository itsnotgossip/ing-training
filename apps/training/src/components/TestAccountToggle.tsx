"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

// Admin only: marks an account as a test account, so it is left out of the
// figures. The account itself stays active.
export function TestAccountToggle({
  userId,
  isTest,
}: {
  userId: string;
  isTest: boolean;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  async function toggle() {
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase.rpc("set_test_account", {
      target: userId,
      value: !isTest,
    });
    setSaving(false);
    if (error) {
      alert("Sorry, that didn't save. Please try again.");
      return;
    }
    router.refresh();
  }

  return (
    <label className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-xs font-bold text-muted">
      <input
        type="checkbox"
        checked={isTest}
        disabled={saving}
        onChange={toggle}
        className="h-4 w-4 accent-purple"
      />
      Test
    </label>
  );
}
