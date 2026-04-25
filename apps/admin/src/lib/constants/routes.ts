export const routes = {
  home: "/",
  dashboard: "/dashboard",
  auth: {
    index: "/auth",
    signIn: {
      index: "/auth/sign-in",
      enterOtp: "/auth/sign-in/enter-otp",
    },
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
  },
};
