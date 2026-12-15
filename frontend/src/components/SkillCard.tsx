import type { Skill } from "../types";

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <article className="skill-card">
      <span className="card-eyebrow">{skill.category}</span>
      <h3>{skill.title}</h3>
      <p>{skill.description}</p>
    </article>
  );
}