"use client";

import { Lightning } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { ToastProvider, useToast } from "@/components/ui/Toast";

function Trigger() {
  const { show } = useToast();
  return (
    <Button onClick={() => show("+20 XP", <Lightning weight="fill" aria-hidden="true" />)}>
      Tampilkan toast
    </Button>
  );
}

export function ToastDemo() {
  return (
    <ToastProvider>
      <Trigger />
    </ToastProvider>
  );
}
