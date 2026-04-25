import {
  AccessDeniedAlertOptions,
  alertDialogManagerStore,
  ConfirmAlertOptions,
  ErrorAlertOptions,
  InfoAlertOptions,
  SuccessAlertOptions,
  WarningAlertOptions,
} from "./alert-dialog-manager-store";

class AlertDialogManager {
  /**
   * Shows a confirmation alert dialog with "Confirm" and "Cancel" buttons.
   *
   * @example
   * ```ts
   * const confirmed = await alertDialogManager.confirm({
   *   title: "Confirm Action",
   *   description: "Are you sure you want to proceed?",
   *   confirmText: "Yes, proceed",
   *   cancelText: "No, stop",
   *   onConfirm: async () => {
   *     // Perform some async operation
   *     await someAsyncAction();
   *   }
   * });
   *
   * if (confirmed) {
   *   // Action confirmed
   * }
   * ```
   *
   * @param options - Configuration options for the confirmation dialog.
   * @returns A promise that resolves to `true` if confirmed, and `false` if canceled or dismissed.
   */
  confirm(options: ConfirmAlertOptions) {
    return alertDialogManagerStore.confirm(options);
  }

  /**
   * Shows an information alert dialog.
   *
   * @example
   * ```ts
   * await alertDialogManager.info({
   *   title: "Information",
   *   description: "This is an important message.",
   *   okText: "Got it",
   * });
   * ```
   *
   * @param options - Configuration options for the information dialog.
   * @returns A promise that resolves to `true` when the user clicks the OK button, or `false` if dismissed.
   */
  info(options: InfoAlertOptions) {
    return alertDialogManagerStore.info(options);
  }

  /**
   * Shows a success alert dialog.
   *
   * @example
   * ```ts
   * await alertDialogManager.success({
   *   title: "Success",
   *   description: "Data saved successfully!",
   * });
   * ```
   *
   * @param options - Configuration options for the success dialog.
   * @returns A promise that resolves to `true` when the user clicks the OK button, or `false` if dismissed.
   */
  success(options: SuccessAlertOptions) {
    return alertDialogManagerStore.success(options);
  }

  /**
   * Shows a warning alert dialog.
   *
   * @example
   * ```ts
   * await alertDialogManager.warning({
   *   title: "Warning",
   *   description: "This action cannot be undone.",
   * });
   * ```
   *
   * @param options - Configuration options for the warning dialog.
   * @returns A promise that resolves to `true` when the user clicks the OK button, or `false` if dismissed.
   */
  warning(options: WarningAlertOptions) {
    return alertDialogManagerStore.warning(options);
  }

  /**
   * Shows an error alert dialog.
   *
   * @example
   * ```ts
   * await alertDialogManager.error({
   *   title: "Error",
   *   description: "An unexpected error occurred. Please try again.",
   * });
   * ```
   *
   * @param options - Configuration options for the error dialog.
   * @returns A promise that resolves to `true` when the user clicks the OK button, or `false` if dismissed.
   */
  error(options: ErrorAlertOptions) {
    return alertDialogManagerStore.error(options);
  }

  /**
   * Shows an access denied alert dialog.
   *
   * @example
   * ```ts
   * await alertDialogManager.accessDenied({
   *   title: "Access Denied",
   *   description: "You do not have permission to perform this action.",
   * });
   * ```
   *
   * @param options - Configuration options for the access denied dialog.
   * @returns A promise that resolves to `true` when the user clicks the OK button, or `false` if dismissed.
   */
  accessDenied(options: AccessDeniedAlertOptions) {
    return alertDialogManagerStore.accessDenied(options);
  }
}

/**
 * alertDialogManager provides a programmatic interface to show different types of alert dialogs.
 * It uses a global store to manage the state of active alerts.
 *
 * Ensure to include `<AlertDialogManagerProvider />` at the root of your application.
 *
 * @example
 * ```ts
 * import { alertDialogManager } from "@workspace/ui";
 *
 * const confirmed = await alertDialogManager.confirm({
 *   title: "Delete Account",
 *   description: "This action cannot be undone. Are you sure?",
 *   confirmText: "Delete",
 *   cancelText: "Cancel",
 * });
 *
 * if (confirmed) {
 *   // Perform deletion
 * }
 * ```
 */
const alertDialogManager = new AlertDialogManager();

export { alertDialogManager };
