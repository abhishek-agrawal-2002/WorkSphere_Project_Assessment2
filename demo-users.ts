import type {Role} from "./roles";
export const demoUsers:Array<{id:string;email:string;password:string;role:Role;name:string}>=[
{id:"u1",email:"admin@worksphere.test",password:"Admin123!",role:"PLATFORM_ADMIN",name:"Aarav Admin"},
{id:"u2",email:"owner@worksphere.test",password:"Owner123!",role:"OWNER",name:"Isha Owner"},
{id:"u3",email:"manager@worksphere.test",password:"Manager123!",role:"PROJECT_MANAGER",name:"Kabir Manager"},
{id:"u4",email:"member@worksphere.test",password:"Member123!",role:"MEMBER",name:"Meera Member"}];
