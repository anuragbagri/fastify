import { type FastifyReply , type FastifyRequest} from "fastify";
import prisma from "../../utils/db";
import type { CreateUserRouter } from "./user.types";
// this handler executes after the schema has validated the data incomming
async function userHandler(request : FastifyRequest<CreateUserRouter>, reply : FastifyReply) {
    // this comes from the type check done using the interface 
    const { name , email , password  , salt } = request.body;
   const user = await prisma.user.create({
    data : {
        name : name,
        email : email,
        password : password,
        salt : salt
    }
   });
   return reply.code(201).send({
    success: true,
    message : "user created successfully",
    data : {
        name : user.name,
        email : user.email
    }
   })
} 

export default userHandler;