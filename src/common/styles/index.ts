export const focusRingStyle =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700";

/** Fields show focus with their own border, without a second line around it. */
const focusBorderStyle = "outline-hidden transition-colors focus:border-green-700";
export const focusBorderWithinStyle = "transition-colors focus-within:border-green-700";

const buttonStyle = `inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${focusRingStyle}`;

export const buttonPrimaryStyle = `${buttonStyle} bg-green-700 text-white hover:bg-green-800`;
export const buttonSecondaryStyle = `${buttonStyle} border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 aria-pressed:border-green-700 aria-pressed:bg-green-50 aria-pressed:text-green-800`;

export const iconStyle = "size-4 shrink-0 fill-none stroke-current stroke-[1.5]";

export const inputStyle = `min-w-0 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm disabled:bg-stone-100 ${focusBorderStyle}`;
