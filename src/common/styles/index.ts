export const focusRingStyle =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700";

export const textLinkStyle = `underline underline-offset-2 hover:no-underline ${focusRingStyle}`;

/** A field shows focus with its own border, without a second line around it. */
export const focusBorderWithinStyle = "transition-colors focus-within:border-green-700";

const buttonStyle = `inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${focusRingStyle}`;

export const buttonPrimaryStyle = `${buttonStyle} bg-green-700 text-white hover:bg-green-800`;
export const buttonSecondaryStyle = `${buttonStyle} border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 aria-pressed:border-green-700 aria-pressed:bg-green-50 aria-pressed:text-green-800`;

/** A square button of the header, without the size of its text. */
export const squareButtonStyle = `size-9 cursor-pointer rounded-md border border-stone-300 bg-white font-semibold text-stone-700 transition-colors hover:bg-stone-100 ${focusRingStyle}`;

export const iconStyle = "size-4 shrink-0 fill-none stroke-current stroke-[1.5]";
