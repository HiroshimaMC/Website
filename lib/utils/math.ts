export const random = (min: number, max: number): number => Math.floor(Math.random() * (max - min)) + min;

export const neededXp = (level: number): number => 5 * (level * level) + 60 * level + 80;
export const pastNeededXp = (level: number): number => level > 1 ? 5 * ((level - 1) * (level - 1)) + 60 * (level - 1) + 80 : 0;