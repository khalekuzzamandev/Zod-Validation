import z, { safeParse } from "zod"

// object zod validation here is all zod data declearations system
const user =z.object({
  name:z.string(),
  image:z.url().optional(),
  role:z.enum(["admin","user"]),
  age:z.number().default(18),
  email:z.email({error:"error for email"}),
  id:z.union([z.string(),z.number()]) 
})

const result = user.safeParse({
  name: "murad",
  role: "admin",
  email: "murad@gmail.com",
  id: 1,
});

// console.log(result);


