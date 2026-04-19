"use server";

import { revalidatePath } from "next/cache";
import { ActionState, idleActionState } from "@/lib/action-state";
import {
  changePassword,
  registerUser,
  requestPasswordReset,
  resendVerificationEmail,
  resetPassword,
  updateProfile,
} from "@/lib/auth-service";

function toActionState(result: {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
}): ActionState {
  return {
    status: result.ok ? "success" : "error",
    message: result.message,
    fieldErrors: result.fieldErrors,
  };
}

export async function registerAction(_: ActionState = idleActionState, formData: FormData) {
  const result = await registerUser(formData);
  return toActionState(result);
}

export async function forgotPasswordAction(_: ActionState = idleActionState, formData: FormData) {
  const result = await requestPasswordReset(formData);
  return toActionState(result);
}

export async function resetPasswordAction(_: ActionState = idleActionState, formData: FormData) {
  const result = await resetPassword(formData);
  return toActionState(result);
}

export async function updateProfileAction(_: ActionState = idleActionState, formData: FormData) {
  const result = await updateProfile(formData);

  if (result.ok) {
    revalidatePath("/profil");
    revalidatePath("/");
  }

  return toActionState(result);
}

export async function changePasswordAction(_: ActionState = idleActionState, formData: FormData) {
  const result = await changePassword(formData);
  return toActionState(result);
}

export async function resendVerificationAction(_: ActionState = idleActionState, formData: FormData) {
  const result = await resendVerificationEmail(formData);
  return toActionState(result);
}
