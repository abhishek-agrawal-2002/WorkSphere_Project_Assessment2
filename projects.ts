import type {ProjectInput} from "./validation";
export type Project=ProjectInput&{id:string;createdAt:string;createdBy:string};
const projects:Project[]=[{id:"p1",name:"Website Revamp",organization:"Acme Studio",description:"Redesign the organization website.",createdAt:new Date().toISOString(),createdBy:"u2"}];
export function listProjects(){return [...projects];}
export function addProject(input:ProjectInput,createdBy:string):Project{const p={...input,id:crypto.randomUUID(),createdAt:new Date().toISOString(),createdBy};projects.push(p);return p;}
