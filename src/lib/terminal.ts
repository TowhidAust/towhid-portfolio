import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

const list = (id: string) =>
  skillGroups
    .find((group) => group.id === id)
    ?.skills.map((skill) => `  ${skill.name}`)
    .join("\n") ?? "";

/** Output for each command, built on the server from the same data as the pages. */
export function buildTerminalCommands(): Record<string, string> {
  return {
    help: [
      "Available commands:",
      "  about       who I am",
      "  skills      everything, by category",
      "  frontend    frontend technologies",
      "  backend     backend technologies",
      "  database    databases and data management",
      "  projects    what I have worked on",
      "  experience  where I have worked",
      "  contact     how to reach me",
      "  clear       clear the screen",
    ].join("\n"),
    about: `${profile.name}, ${profile.title}\n${profile.location}, ${profile.yearsOfExperience} years of experience\n\n${profile.intro}`,
    skills: skillGroups
      .map(
        (group) =>
          `${group.title}\n  ${group.skills.map((skill) => skill.name).join(", ")}`,
      )
      .join("\n\n"),
    frontend: list("frontend"),
    backend: list("backend"),
    database: list("databases"),
    projects: projects
      .map(
        (project) =>
          `${project.title} (${project.category})\n  ${project.technologies.join(", ")}\n  /projects/${project.slug}`,
      )
      .join("\n\n"),
    experience: experiences
      .map((item) => `${item.role}, ${item.company}\n  ${item.summary}`)
      .join("\n\n"),
    contact: [
      profile.email && `Email     ${profile.email}`,
      profile.links.linkedin && `LinkedIn  ${profile.links.linkedin}`,
      `GitHub    ${profile.links.github}`,
      "Form      /contact",
    ]
      .filter(Boolean)
      .join("\n"),
  };
}
