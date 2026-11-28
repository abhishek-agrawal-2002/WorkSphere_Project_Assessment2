import {canAccess} from "./roles";
describe("role access",()=>{test("owner can view owner pages",()=>expect(canAccess("OWNER","/owner/projects")).toBe(true));test("member is denied admin page",()=>expect(canAccess("MEMBER","/admin")).toBe(false));test("manager can open member workspace",()=>expect(canAccess("PROJECT_MANAGER","/member/projects")).toBe(true));});
