"use client";

import { ReactNode, useEffect, useState } from "react";
import {
  CircleCheckIcon,
  CircleXIcon,
  InfoIcon,
  ShieldAlertIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Spinner } from "../spinner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "../alert-dialog";

export type AlertType =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "confirm"
  | "accessDenied";

export type BaseAlertOptions = {
  title?: string;
  description: ReactNode;
};

export type InfoAlertOptions = BaseAlertOptions & {
  okText?: string;
  onOk?: () => Promise<void> | void;
};

export type SuccessAlertOptions = BaseAlertOptions & {
  okText?: string;
  onOk?: () => Promise<void> | void;
};

export type WarningAlertOptions = BaseAlertOptions & {
  okText?: string;
  onOk?: () => Promise<void> | void;
};

export type ErrorAlertOptions = BaseAlertOptions & {
  okText?: string;
  onOk?: () => Promise<void> | void;
};

export type ConfirmAlertOptions = BaseAlertOptions & {
  cancelText?: string;
  confirmText?: string;
  onCancel?: () => Promise<void> | void;
  onConfirm?: () => Promise<void> | void;
};

export type AccessDeniedAlertOptions = BaseAlertOptions & {
  okText?: string;
  onOk?: () => Promise<void> | void;
};

export type AlertOptions =
  | InfoAlertOptions
  | SuccessAlertOptions
  | WarningAlertOptions
  | ErrorAlertOptions
  | ConfirmAlertOptions
  | AccessDeniedAlertOptions;

const translations = {
  ConfirmAlertDialog: {
    title: "Confirm Action",
    accept: "Confirm",
    dismiss: "Cancel",
  },
  InfoAlertDialog: {
    title: "Information",
    ok: "Ok",
  },
  SuccessAlertDialog: {
    title: "Success",
    ok: "Ok",
  },
  WarningAlertDialog: {
    title: "Warning",
    ok: "Ok",
  },
  ErrorAlertDialog: {
    title: "Error",
    ok: "Ok",
  },
  AccessDeniedAlertDialog: {
    title: "Access denied",
    ok: "Ok",
  },
};

export type AlertDialogState = {
  alerts: {
    id: number;
    node: ReactNode;
  }[];
};

function AlertWrapper({
  id,
  type,
  options,
  resolve,
  onRemove,
}: {
  id: number;
  type: AlertType;
  options: AlertOptions;
  resolve: (value: boolean) => void;
  onRemove: (id: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  const handleClose = (value: boolean) => {
    setOpen(false);
    resolve(value);
  };

  const handleAction = async (
    callback?: () => Promise<void> | void,
    value = true,
  ) => {
    const result = callback?.();
    if (result instanceof Promise) {
      try {
        setPending(true);
        await result;
        handleClose(value);
      } finally {
        /**
         * Don't need setting pending to false, for prevent layout shift
         */
      }
    } else {
      handleClose(value);
    }
  };

  const { title, description } = options;

  let okText: string | undefined;
  let cancelText: string | undefined;
  let confirmText: string | undefined;
  let onOk: (() => Promise<void> | void) | undefined;
  let onCancel: (() => Promise<void> | void) | undefined;
  let onConfirm: (() => Promise<void> | void) | undefined;

  let defaultTitle = "";
  let Icon = InfoIcon;
  let iconColor = "text-info";
  let variant:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link" = "default";

  switch (type) {
    case "success": {
      const { okText: optOkText, onOk: optOnOk } =
        options as SuccessAlertOptions;
      defaultTitle = translations.SuccessAlertDialog.title;
      Icon = CircleCheckIcon;
      iconColor = "text-success";
      variant = "default";
      okText = optOkText || translations.SuccessAlertDialog.ok;
      onOk = optOnOk;
      break;
    }
    case "error": {
      const { okText: optOkText, onOk: optOnOk } = options as ErrorAlertOptions;
      defaultTitle = translations.ErrorAlertDialog.title;
      Icon = CircleXIcon;
      iconColor = "text-destructive";
      variant = "destructive";
      okText = optOkText || translations.ErrorAlertDialog.ok;
      onOk = optOnOk;
      break;
    }
    case "warning": {
      const { okText: optOkText, onOk: optOnOk } =
        options as WarningAlertOptions;
      defaultTitle = translations.WarningAlertDialog.title;
      Icon = TriangleAlertIcon;
      iconColor = "text-warning";
      variant = "default";
      okText = optOkText || translations.WarningAlertDialog.ok;
      onOk = optOnOk;
      break;
    }
    case "info": {
      const { okText: optOkText, onOk: optOnOk } = options as InfoAlertOptions;
      defaultTitle = translations.InfoAlertDialog.title;
      Icon = InfoIcon;
      iconColor = "text-info";
      variant = "default";
      okText = optOkText || translations.InfoAlertDialog.ok;
      onOk = optOnOk;
      break;
    }
    case "confirm": {
      const {
        confirmText: optConfirmText,
        cancelText: optCancelText,
        onConfirm: optOnConfirm,
        onCancel: optOnCancel,
      } = options as ConfirmAlertOptions;
      defaultTitle = translations.ConfirmAlertDialog.title;
      Icon = TriangleAlertIcon;
      iconColor = "text-warning";
      variant = "default";
      confirmText = optConfirmText || translations.ConfirmAlertDialog.accept;
      cancelText = optCancelText || translations.ConfirmAlertDialog.dismiss;
      onConfirm = optOnConfirm;
      onCancel = optOnCancel;
      break;
    }
    case "accessDenied": {
      const { okText: optOkText, onOk: optOnOk } =
        options as AccessDeniedAlertOptions;
      defaultTitle = translations.AccessDeniedAlertDialog.title;
      Icon = ShieldAlertIcon;
      iconColor = "text-destructive";
      variant = "destructive";
      okText = optOkText || translations.AccessDeniedAlertDialog.ok;
      onOk = optOnOk;
      break;
    }
  }

  const handleOpenChange = (open: boolean) => {
    if (pending) return;
    setOpen(open);
    if (open) return;
    void handleAction(type === "confirm" ? onCancel : onOk, false);
  };

  return (
    <AlertDialog
      open={open}
      onOpenChange={handleOpenChange}
      onOpenChangeComplete={(open) => {
        if (!open) onRemove(id);
      }}
    >
      <AlertDialogContent className="w-full lg:max-w-96">
        <AlertDialogHeader>
          <AlertDialogMedia className={iconColor}>
            <Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>{title || defaultTitle}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          {type === "confirm" ? (
            <>
              <AlertDialogCancel
                disabled={pending}
                className="min-w-20"
                onClick={(e) => {
                  e.preventDefault();
                  void handleAction(onCancel, false);
                }}
              >
                {cancelText}
              </AlertDialogCancel>
              <AlertDialogAction
                autoFocus
                disabled={pending}
                className="min-w-20"
                variant={variant}
                onClick={(e) => {
                  e.preventDefault();
                  void handleAction(onConfirm, true);
                }}
              >
                {pending && <Spinner />}
                {confirmText}
              </AlertDialogAction>
            </>
          ) : (
            <AlertDialogAction
              autoFocus
              disabled={pending}
              className="min-w-20"
              variant={variant}
              onClick={(e) => {
                e.preventDefault();
                void handleAction(onOk, true);
              }}
            >
              {pending && <Spinner />}
              {okText}
            </AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

class AlertDialogManagerStore {
  private state: AlertDialogState = {
    alerts: [],
  };
  private observers: (() => void)[] = [];
  private count = 0;

  subscribe = (observer: () => void) => {
    this.observers.push(observer);
    return () => {
      this.observers = this.observers.filter((fn) => fn !== observer);
    };
  };

  private addAlert = (node: ReactNode) => {
    const id = this.count++;
    this.state = {
      ...this.state,
      alerts: [...this.state.alerts, { id, node }],
    };
    this.notify();
    return id;
  };

  private removeAlert = (id: number) => {
    this.state = {
      ...this.state,
      alerts: this.state.alerts.filter((alert) => alert.id !== id),
    };
    this.notify();
  };

  private showAlert = (type: AlertType, options: AlertOptions) => {
    return new Promise<boolean>((resolve) => {
      const id = this.count;
      this.addAlert(
        <AlertWrapper
          key={id}
          id={id}
          type={type}
          options={options}
          resolve={resolve}
          onRemove={(id) => this.removeAlert(id)}
        />,
      );
    });
  };

  info = (options: InfoAlertOptions) => this.showAlert("info", options);
  success = (options: SuccessAlertOptions) =>
    this.showAlert("success", options);
  warning = (options: WarningAlertOptions) =>
    this.showAlert("warning", options);
  error = (options: ErrorAlertOptions) => this.showAlert("error", options);
  accessDenied = (options: AccessDeniedAlertOptions) =>
    this.showAlert("accessDenied", options);
  confirm = (options: ConfirmAlertOptions) =>
    this.showAlert("confirm", options);

  notify = () => {
    this.observers.forEach((listener) => listener());
  };

  getSnapshot = () => {
    return this.state;
  };

  getServerSnapshot = () => {
    return this.state;
  };
}

const alertDialogManagerStore = new AlertDialogManagerStore();

export { alertDialogManagerStore };
