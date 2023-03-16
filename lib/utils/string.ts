export const stringToId = (text: string): string => {
  let str = text
    .replace(/\s+/g, "-")
    .normalize("NFD")
    .replace(/[^a-zA-Z0-9-]+/g, "")
    .toLowerCase();

  if (str.startsWith("-")) str = str.substring(1);

  return str;
};