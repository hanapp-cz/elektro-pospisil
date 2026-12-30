const NON_BREAKING_SPACE = "\u00a0";

/**
 * Czech typography doesn't allow one-letter prepositions and conjunctions
 * ("v", "s", "a", …) at the end of a line, so they stick to the next word.
 */
export const bindShortWords = (text: string) =>
  text.replace(/(?<=^|\s)([aikosuvz]) /gi, `$1${NON_BREAKING_SPACE}`);
