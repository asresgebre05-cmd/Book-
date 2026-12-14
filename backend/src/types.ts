import type { Request } from 'express';
export type AuthUser={id:string;roles:string[]};
export type AuthedRequest=Request & {user?:AuthUser};
