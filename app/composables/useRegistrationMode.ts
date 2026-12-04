/**
 * Returns helpers to adapt the UI depending on the registration mode configured
 * via the NUXT_PUBLIC_REGISTRATION_MODE environment variable (the same values
 * as the API's REGISTRATION_MODE; keep both in step).
 *
 * - 'waiting_list' (default, also when unset): pre-launch. Every sign-up
 *   button opens the RequestAccessDialog (waitlist) and says so.
 * - 'open': sign-up buttons open app.pictoreka.com/auth in a new tab.
 */
export const useRegistrationMode = () => {
  const config = useRuntimeConfig();

  const isOpenMode = computed(
    () => (config.public.registrationMode as string) === "open",
  );

  /** Label for short CTA buttons (e.g. the hero's second button) */
  const signupButtonLabel = computed(() =>
    isOpenMode.value ? "Create Account" : "Join the Waitlist",
  );

  /** Label for long CTA buttons */
  const joinButtonLabel = computed(() =>
    isOpenMode.value ? "Create Account" : "Join the Waitlist",
  );

  /** Call this instead of showing the RequestAccessDialog. */
  const openSignup = () => {
    if (isOpenMode.value) {
      window.open(`${config.public.appUrl}/auth`, "_blank");
    }
  };

  return { isOpenMode, signupButtonLabel, joinButtonLabel, openSignup };
};
