import "./style.css";
import "./background.ts";
import {
  IndividualProjects,
  type IndividualDeveloperProject,
  type IndividualDeveloper,
  type GroupProject,
  GroupProjects,
  type GroupProjectDeveloper,
} from "./projects.ts";

function toRoman(num: number): string {
  const map: [number, string][] = [
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];

  let result = "";

  for (const [value, symbol] of map) {
    while (num >= value) {
      result += symbol;
      num -= value;
    }
  }

  return result;
}

function groupProjectDeveloper(developer: GroupProjectDeveloper) {
  const template = document.getElementById(
    "group-project__developer",
  ) as HTMLTemplateElement;
  const element = template.content.cloneNode(true) as DocumentFragment;

  (element.getElementById("name") as HTMLHeadingElement).textContent =
    developer.name;
  (element.getElementById("role") as HTMLHeadingElement).textContent =
    developer.role;

  return element;
}

function groupProject(project: GroupProject, index: number) {
  const template = document.getElementById(
    "group-project",
  ) as HTMLTemplateElement;
  const element = template.content.cloneNode(true) as DocumentFragment;
  const descriptionElement = element.getElementById(
    "description",
  ) as HTMLParagraphElement;

  (element.getElementById("name") as HTMLHeadingElement).textContent =
    project.name;
  descriptionElement.textContent = project.description;
  (element.getElementById("link") as HTMLAnchorElement).href = project.link;
  (element.getElementById("index") as HTMLParagraphElement).textContent =
    toRoman(index);

  (element.getElementById("link") as HTMLAnchorElement).textContent =
    project.link.includes("github.com") ? "github" : "site";

  const developersElement = element.getElementById(
    "developers",
  ) as HTMLDivElement;
  for (const developer of project.developers) {
    developersElement.appendChild(groupProjectDeveloper(developer));
  }

  return element;
}

function individualProject(project: IndividualDeveloperProject, index: number) {
  const template = document.getElementById(
    "individual-project-developer__project",
  ) as HTMLTemplateElement;
  const element = template.content.cloneNode(true) as DocumentFragment;
  const descriptionElement = element.getElementById(
    "description",
  ) as HTMLParagraphElement;

  (element.getElementById("name") as HTMLHeadingElement).textContent =
    project.name;
  descriptionElement.textContent = project.description;
  (element.getElementById("link") as HTMLAnchorElement).href = project.link;
  (element.getElementById("index") as HTMLParagraphElement).textContent =
    toRoman(index);

  (element.getElementById("link") as HTMLAnchorElement).textContent =
    project.link.includes("github.com") ? "github" : "site";

  return element;
}

function individualDeveloperProject(developer: IndividualDeveloper) {
  const template = document.getElementById(
    "individual-project-developer",
  ) as HTMLTemplateElement;
  const element = template.content.cloneNode(true) as DocumentFragment;

  (element.getElementById("developer-name") as HTMLHeadingElement).textContent =
    developer.name;
  (
    element.getElementById("developer-registration") as HTMLHeadingElement
  ).textContent = developer.registration;

  const projectsElement = element.getElementById("projects") as HTMLDivElement;
  let index = 1;
  for (const project of developer.projects) {
    projectsElement.appendChild(individualProject(project, index));
    index++;
  }
  return element;
}

function addIndividualProjects() {
  const container = document.getElementById(
    "individual-projects__outer",
  ) as HTMLDivElement;
  for (const developer of IndividualProjects) {
    container.appendChild(individualDeveloperProject(developer));
  }
}

function addGroupProjects() {
  const container = document.getElementById(
    "group-projects__outer",
  ) as HTMLDivElement;
  let index = 1;
  for (const projects of GroupProjects) {
    container.appendChild(groupProject(projects, index));
    index++;
  }
}

addIndividualProjects();
addGroupProjects();
