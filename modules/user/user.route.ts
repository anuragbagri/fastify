import userHandler from "./user.handler";
import { userSchema } from "./user.schema";

export const userRoute = {
    method : "POST",
    url : "/users",
    handler : userHandler,
    schema : userSchema
}

