// Contract between the pages and the game data exporter. `null` means "not revealed" and renders as ???.
import recipes from './recipes.json';
import skills from './skills.json';
import slimes from './slimes.json';
import spirits from './spirits.json';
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

/** A recipe of the alchemy book; `group` is the lower case title of its page. */
export interface Recipe {
  id: string;
  group: 'recipes' | 'transmute' | 'infuse' | 'salvage';
  name: string;
  slot: string;
  /** Sprite of the result, or `any-<group>` for a generic one. */
  art: string;
  bonus: string | null;
  text: string;
  requires: string | null;
  known: boolean;
  /** The craft grid cells row by row: a sprite name, `any-<group>`, `?` for a secret ingredient or null. */
  cells: (string | null)[];
  /** Color of the element glow behind the result. */
  glow?: string;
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
export const RECIPES = generated('recipes', recipes as Recipe[]);
export const SPIRITS = generated('spirits', spirits as Spirit[]);
export const SKILLS = generated('skills', skills as Skill[]);
