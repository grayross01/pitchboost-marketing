/**
 * Where the "what is it about?" boxes lead: the app's sign-up, with what was
 * typed.
 *
 * The boxes are plain forms that put the topic in the address, so they work
 * without JavaScript. An address holds only so much and no line breaks,
 * though: until Dec 2026 the boxes stopped at 1,000 characters without a word,
 * and someone who pasted a whole assignment lost the end of it. So a longer
 * topic, or one written over several lines, goes behind the address's "#" as
 * well, whole. A browser sends that part to no server, and it has room for far
 * more than anyone types. The app's sign-up page takes it out of there first
 * of all (its lib/whole-topic).
 */

/** The most a box takes once its script is there. The app builds from 50,000 characters, and says so itself about a text that is longer. */
export const LONGEST_TOPIC = 60_000;

/** How much of a topic goes in the address itself, counted as it is written there. The app keeps about 1,900 of these through sign-in. */
const IN_ADDRESS = 1_500;

/** The first whole words of a topic, on one line, that an address has room for. */
function opening(topic: string): string {
  const line = topic.replace(/\s+/g, " ");
  let room = IN_ADDRESS;
  let end = 0;
  // By whole characters: half an emoji cannot be written in an address.
  for (const letter of line) {
    room -= encodeURIComponent(letter).length;
    if (room < 0) break;
    end += letter.length;
  }
  if (end === line.length) return line;
  // Back to the last whole word, unless the script has no spaces to go back to.
  const space = line.lastIndexOf(" ", end);
  return line.slice(0, space > end * 0.8 ? space : end);
}

/** The address for a topic the form cannot carry by itself, or null for one it can. */
export function longTopicAddress(action: string, sent: FormData): string | null {
  // A lone half of an emoji, left by a box that was full, cannot be written in an address.
  const topic = String(sent.get("prompt") ?? "").replace(/\p{Cs}/gu, "").trim();
  const short = opening(topic);
  if (short === topic) return null;
  const query = new URLSearchParams();
  for (const [name, value] of sent) query.set(name, name === "prompt" ? short : String(value));
  return `${action}?${query}#brief=${encodeURIComponent(topic)}`;
}
