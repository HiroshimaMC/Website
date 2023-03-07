export const stringToId = (text: string): string => {
  return text
    .toLowerCase()
    .replace("é", "e")
    .replace("è", "e")
    .replace("à", "a")
    .replace("â", "a")
    .replace("ô", "o")
    .replace(/\W/g, "_");
};