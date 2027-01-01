import type { Filter, Project } from '../content/types';

export function gallery(projects: Project[], filter: Filter) {
  const visible = filter === 'All' ? projects : projects.filter((p) => p.filters.includes(filter));
  const singles = visible.filter((p) => !p.wide);
  const fill = singles.length % 2 ? singles[0] : undefined;
  return { visible, fill };
}
export function nextProject(projects: Project[], visible: Project[], current: Project) {
  const sequence = visible.length < 2 || !visible.includes(current) ? projects : visible;
  return sequence[(sequence.indexOf(current) + 1) % sequence.length];
}
export function findProject(projects: Project[], hash: string) {
  return projects.find((project) => hash === '#project/' + project.id);
}
