export const userSchema = {
    summary: "Create a new user",
    description: "Creates a user using name, email and password",
    body: {
      type: "object",
      required: ["name", "email", "password"],
      properties: {
        name: { type: "string" },
        email: { type: "string", format: "email" },
        password: { type: "string", minLength: 6 },
        salt : {type : "string"}
      }
    },
    response: {
      201: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          message: { type: "string" },
          data : {
            type : "object",
            properties : {
            name : {
                type : "string",
                description : "name of the person"
            },
            email : {
                type : "string",
                description : "email of the user"
            },
           }
        }
        }
      }
    }
  } as const;
  