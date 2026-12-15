// Own placeholder pixel art, one character per pixel; the exporter replaces it with the game sprites.
export const ART = {
  slime: ['................', '......XXXX......', '....XXooooXX....', '...Xo++oooooX...', '..Xo++ooooooXX..', '.XooooooooooooX.', '.XoobwooooobwoX.', 'XooobbooooobboX.', 'XoooooooooooooXX', 'XOooooooooooooOX', '.XOOooooooooOOX.', '..XXXXXXXXXXXX..'],
  boss: ['...X...XX...X...', '...XX.XyyX.XX...', '...XyXyyyyXyX...', '...XXXXXXXXXX...', '..XooooooooooX..', '.Xo++ooooooooX..', 'Xo++oooooooooooX', 'XoowwbooooowwboX', 'XoowwbooooowwboX', 'XoooooXXXXoooooX', '.XOOOOXwwXOOOOX.', '..XXXXXXXXXXXX..'],
  hero: ['....XXXX....', '...XhhhhX...', '..XhhhhhhX..', '..XhsssshX..', '..XssbsbsX..', '...XssssX...', '..XXrrrrXX..', '.XsXrrrrXsXw', '..XXttttXXw.', '...XttttXw..', '...XllXllX..', '...XXX.XXX..'],
  alchemist: ['.....XXXX...', 'yy..XppppX..', 'yy.XppppppX.', '.n.XprrsrpX.', '.n.XpsbsbpX.', '.n..XssssX..', '.n.XXggggXX.', '.nsXggyyggsX', '.n.XggggggX.', '.n.XggggggX.', '.n..XggggX..', '....XX..XX..'],
  fire: ['......X.....', '.....XoX....', '....XooX.X..', '...XoooXXoX.', '..Xoo+oooX..', '.Xoo+++ooX..', '.Xo+bw+bwoX.', '.Xo+bb+bboX.', '.Xoo++++ooX.', '..XooooooX..', '...XXXXXX...'],
  wind: ['............', '...XXXXXX...', '..XoooooooX.', '.Xoo++++ooX.', 'XoobwoobwoX.', 'XoobboobboX.', '.XooooooooX.', '..XXoooooX..', '.XooXXXXX...', '..XX..XooX..', '.......XX...'],
  water: ['.....XX.....', '....XooX....', '...Xo+ooX...', '..Xo++oooX..', '.Xo++ooooX..', '.XobwoobwoX.', 'XoobboobboX.', 'XooooooooooX', '.XooooooooX.', '..XXooooXX..', '....XXXX....'],
  nature: ['...XX..XX...', '..XggXXggX..', '...XggggX...', '....XggX....', '..XXXXXXXX..', '.Xoo++ooooX.', '.XobwoobwoX.', '.XobboobboX.', '.XooooooooX.', '..XooooooX..', '...XXXXXX...'],
  essence: ['....XX....', '...XooX...', '..XooooX..', '..Xo+ooX..', '.Xo++oooX.', '.Xo+ooooX.', 'XXo+ooooOX', 'Xo+oooooOX', 'Xo+ooooooX', 'XoooooooOX', 'XXooooooOX', '.XXoooooXX', '..XXOOOXX.', '...XXXXX..', '....XX....'],
  goo: ['....XXXX....', '..XXooooXX..', '.Xo++ooooOX.', 'Xo++ooooooOX', 'XoooooooooOX', 'XOooooooooOX', '.XXOOOOOOXX.', '...XXXXXX...'],
  cap: ['..........', '...XXXX...', '..Xo++oX..', '.Xo+ooooX.', '.XooooooX.', 'XXXXXXXXXX', 'XOOOOOOOOX', '.XXXXXXXX.'],
  armor: ['.XX....XX.', 'XooXXXXooX', 'Xo+ooooooX', 'XXo++oooXX', '.Xo+ooooX.', '.XooooooX.', '.XOOOOOOX.', '..XXXXXX..'],
  sword: ['........XX', '.......X+X', '......X+oX', '.....X+oX.', '.X..X+oX..', '.XXX+oX...', '..XXoX....', '..XXXX....', '.XO..XX...', 'XX........'],
  shield: ['XXXXXXXXXX', 'Xo++ooooXX', 'Xo+ooooooX', 'XooooooooX', '.XooooooX.', '.XOooooOX.', '..XOOOOX..', '....XX....'],
  leaf: ['......XXX.', '....XXoooX', '...Xo++oX.', '..Xo+oXoX.', '..XooXooX.', '..XoXooX..', '...XooX...', '..XXXX....', '.X........'],
  rock: ['..........', '....XXX...', '..XX++oXX.', '.X++oooooX', 'X+ooooooXX', 'XoooooXXXX', '.XXXXXXXX.'],
  root: ['...XX.....', '...XoX....', '....XoX...', '..XXXooX..', '.XoooXoX..', 'XoX..XooXX', 'X....XoXoo', '....XX..XX'],
  branch: ['.......XX.', '......XoX.', '.XX..XoX..', '.XoXXoX...', '..XooX....', '..XoXXXX..', '.XoX..XoX.', 'XoX....XX.', 'XX........'],
  mushroom: ['...XXXX...', '.XXoowoXX.', 'XowwooooXX', 'XooooowwoX', '.XXXXXXXX.', '...X++X...', '...X++X...', '..X++++X..', '..XXXXXX..'],
} satisfies Record<string, string[]>;

export type ArtName = keyof typeof ART;

/** Placeholder art of the items of a recipe that the game sprites replace, by their equipment slot. */
export const SLOT_ART: Record<string, ArtName> = { Head: 'cap', Body: 'armor', Gloves: 'armor', Boots: 'armor', Weapon: 'sword', Shield: 'shield' };

/** Generic stand-ins for "any item of this group" in a recipe: the shape of the item without its details. */
export const ANY: Record<string, { art: ArtName; label: string }> = {
  'any-essence': { art: 'essence', label: 'any essence' },
  'any-goo': { art: 'goo', label: 'any goo' },
  'any-armor': { art: 'armor', label: 'any armor piece' },
  'any-weapon': { art: 'sword', label: 'any weapon' },
  'any-shield': { art: 'shield', label: 'any shield' },
  'any-gear': { art: 'cap', label: 'any gear' },
};
