export const ROLES=["PLATFORM_ADMIN","OWNER","PROJECT_MANAGER","MEMBER"] as const;
export type Role=(typeof ROLES)[number];
export const ROLE_HOME:Record<Role,string>={PLATFORM_ADMIN:"/admin",OWNER:"/owner",PROJECT_MANAGER:"/manager",MEMBER:"/member"};
export function canAccess(role:Role,path:string):boolean {
 if(path.startsWith("/admin")) return role==="PLATFORM_ADMIN";
 if(path.startsWith("/owner")) return role==="OWNER"||role==="PLATFORM_ADMIN";
 if(path.startsWith("/manager")) return role==="PROJECT_MANAGER"||role==="OWNER"||role==="PLATFORM_ADMIN";
 if(path.startsWith("/member")) return true;
 return true;
}
