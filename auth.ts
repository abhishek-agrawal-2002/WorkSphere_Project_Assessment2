import {SignJWT,jwtVerify} from "jose";
import type {Role} from "./roles";
const secret=new TextEncoder().encode(process.env.AUTH_SECRET||"development-only-secret-change-this-32chars");
export type SessionUser={id:string;email:string;role:Role;name:string};
export async function createSession(user:SessionUser){return new SignJWT(user).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(secret);}
export async function readSession(token?:string):Promise<SessionUser|null>{
 if(!token)return null; try{const {payload}=await jwtVerify(token,secret);if(!payload.id||!payload.email||!payload.role||!payload.name)return null;return payload as unknown as SessionUser;}catch{return null;}
}
