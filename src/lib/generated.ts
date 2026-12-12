// Real game data and art in src/generated (git-ignored); the placeholders remain where it is missing.
const data = import.meta.glob<unknown>('../generated/*.json', { eager: true, import: 'default' });
const images = import.meta.glob<ImageMetadata>('../generated/sprites/*.png', { eager: true, import: 'default' });
import.meta.glob('../generated/theme.css', { eager: true });

export const generated = <T>(name: string, fallback: T) => (data[`../generated/${name}.json`] as T | undefined) ?? fallback;
export const image = (name: string) => images[`../generated/sprites/${name}.png`];
