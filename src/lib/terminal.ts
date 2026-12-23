export const terminalId = "terminal";

export function openTerminal() {
  const dialog = document.getElementById(terminalId);
  if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
  dialog.showModal();
  dialog.querySelector("input")?.focus();
}
