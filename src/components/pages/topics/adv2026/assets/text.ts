import { labels } from "./text.json";

export type DiagramId = keyof typeof labels;

/** Every label rendered in the diagram. The font subset is derived from these. */
export function diagramLabel(id: DiagramId): string {
  return labels[id];
}

export const textCharsets = getUsedCharsets();
function getUsedCharsets() {
  const allCharsSet = new Set(Object.values(labels).join(""));
  const allChars = allCharsSet.values().toArray().join("") + "?";

  return allChars;
}

