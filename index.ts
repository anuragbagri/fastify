import prisma from "./utils/db";
import Fastify from "fastify";

const server = Fastify({logger : true});

async function main(){
    server.get('/user' , async function(request, reply){
     const user = await prisma.user.create({
            data : {
                name : "anurag bagri",
                email : "@gmail.com",
                password : "234567dfg",
                salt : "23eds23d"
            }
        });
     reply.code(200).send({ data : user})
    })

    try {
        server.listen({port : 6100} , ()=> {
        console.log("server listening on the port 3000")
    });
}
    catch(err){
        server.log.error(err);
    }
}

main();