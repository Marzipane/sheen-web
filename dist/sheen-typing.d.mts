/** How long typing pauses before it asks, in ms: tokens.json's time.typingPause. The lookup and the scope picker wait as long. */
export declare const TYPING_PAUSE_MS: number;

/**
 * Searches as the person types: `search(text)` once the typing pauses, never while an input method composes a word, and at
 * once on Enter and on the field's own clear button. Returns a function that stops it.
 */
export declare function searchAsYouType(
  field: HTMLInputElement,
  search: (text: string) => void,
  options?: {
    /** The pause in ms, in place of TYPING_PAUSE_MS. */
    readonly pause?: number;
  },
): () => void;
