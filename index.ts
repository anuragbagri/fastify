import Fastify from "fastify";
import { customRoutes } from "./routes";


const server = Fastify({logger : true});

async function main(){
    // plugon to register all the routes
    await server.register(customRoutes , {prefix : "/api"});
    try {
        server.listen({port : 6100} , ()=> {
        console.log("server listening on the port 6100")
    });
    }
    catch(err){
        server.log.error(err);
    }
}
main();