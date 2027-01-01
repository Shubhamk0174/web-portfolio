export const filters = ['All', 'Websites', 'Products', '3D'] as const;
export type Filter = (typeof filters)[number];
export type Layout = 'grid' | 'list';
type Link = [label: string, href: string];
type Shot = [file: string, caption: string];
export interface Project {
  id: string;
  title: string;
  label: string;
  action: string;
  filters: Exclude<Filter, 'All'>[];
  wide: boolean;
  thumb: string;
  art: { kind: 'phones'; images: string[] } | { kind: 'keyboard' | 'game' | 'cover'; src: string };
  line: string;
  intro: string;
  build: string;
  note: string;
  stack: string;
  links: [Link, ...Link[]];
  shots: [Shot, ...Shot[]];
}
