export type ActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  redirectTo?: string;
};

export const idleActionState: ActionState = {
  status: "idle",
};
