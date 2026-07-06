import type { FormEvent } from "react";

type DummyActionOptions = {
  section?: string;
  detail?: string;
};

type LoginValues = {
  employeeId: string;
  password: string;
  rememberMe: boolean;
};

export function handleDummyAction(label: string, options: DummyActionOptions = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const prefix = options.section ? `${options.section}: ` : "";
  const suffix = options.detail ? `\n${options.detail}` : "\nThis is dummy UI and can be replaced with backend logic later.";

  window.alert(`${prefix}${label}${suffix}`);
}

export function handleFormPreview(label: string, section: string) {
  handleDummyAction(label, {
    section,
    detail: "Draft data is kept on this screen only until backend integration is connected.",
  });
}

export function handleLoginSubmit(
  event: FormEvent<HTMLFormElement>,
  values: LoginValues,
  onSuccess: () => void
) {
  event.preventDefault();

  if (!values.employeeId.trim() || !values.password.trim()) {
    handleDummyAction("Missing login details", {
      section: "Login",
      detail: "Enter any employee ID and password to continue in this UI-only version.",
    });
    return;
  }

  if (typeof window !== "undefined") {
    window.sessionStorage.setItem(
      "qaswa-demo-login",
      JSON.stringify({ employeeId: values.employeeId, rememberMe: values.rememberMe })
    );
  }

  onSuccess();
}