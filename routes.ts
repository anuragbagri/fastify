import { type FastifyInstance } from "fastify";
import { userRoute } from "./modules/user/user.route";

const routeInfo = [
    userRoute
];

// plugin creation using all the routes given 
export async function customRoutes(fastify : FastifyInstance) {
    for(const router of routeInfo) {
        fastify.route(router)
    }
}