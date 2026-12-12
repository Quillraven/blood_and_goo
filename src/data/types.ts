// Contract between the pages and the game data exporter. `null` means "not revealed" and renders as ???.
import items from './items.json';
import skills from './skills.json';
import slimes from './slimes.json';
import spirits from './spirits.json';
import type { ArtName } from '../lib/art';
import { generated } from '../lib/generated';

export type Element = 'fire' | 'wind' | 'nature' | 'water' | 'neutral';

export interface Slime {
  id: string;
  name: string;
  /** Colour of the placeholder sprite. */
  color?: string;
  boss: boolean;
  rarity: string | null;
  hp: number | null;
  damage: number | null;
  xp: number | null;
  drops: string[] | null;
  ability: string | null;
  text: string | null;
}

export interface Item {
  id: string;
  name: string;
  /** Placeholder sprite and its colour. */
  art?: ArtName;
  color?: string;
  slot: string;
  bonus: string | null;
  text: string;
  craftable: boolean;
  /** The craft grid cells row by row; null for a craftable item means the recipe is a secret. */
  recipe: (string | null)[] | null;
}

export interface SpellSkill {
  id?: string;
  name: string;
  kind: string;
  cost: number;
  maxLevel: number;
  text: string;
}

export interface Spirit {
  id: 'fire' | 'wind' | 'water' | 'nature';
  name: string;
  color?: string;
  cost: number;
  text: string;
  skills: SpellSkill[];
}

export interface Skill extends SpellSkill {
  id: string;
  element: Element;
}

export const SLIMES = generated('slimes', slimes as Slime[]);
export const ITEMS = generated('items', items as Item[]);
export const SPIRITS = generated('spirits', spirits as Spirit[]);
export const SKILLS = generated('skills', skills as Skill[]);
