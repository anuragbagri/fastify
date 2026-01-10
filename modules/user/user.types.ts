// type safety check happens at compile time ... before the server starts ... and the schema check happens when the request start from client and check happens and then after check ,handler is called(runtime)

import type { RouteGenericInterface } from "fastify";

export interface CreateUserRouter extends RouteGenericInterface {
    Body : {
        name : string;
        email : string;
        password : string;
        salt : string;
    }
}