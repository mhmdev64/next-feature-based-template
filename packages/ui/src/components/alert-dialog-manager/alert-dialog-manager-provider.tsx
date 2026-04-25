"use client";

import { Fragment, useSyncExternalStore } from "react";
import { alertDialogManagerStore } from "./alert-dialog-manager-store";

export function AlertDialogManagerProvider() {
  const state = useSyncExternalStore(
    alertDialogManagerStore.subscribe,
    alertDialogManagerStore.getSnapshot,
    alertDialogManagerStore.getServerSnapshot,
  );

  return (
    <>
      {state.alerts.map((alert) => (
        <Fragment key={alert.id}>{alert.node}</Fragment>
      ))}
    </>
  );
}
