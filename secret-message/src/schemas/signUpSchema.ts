import {z} from 'zod'
export const usernamevalidation = z
    .string()
    .min(4,"Username must be at least four characters")
    .max(12,"Username must be less then 12 characters")
    .regex(/^[a-zA-Z0-9_]+$/,"Username mst not contain special character")
export const signupschema = z.object({
    username:usernamevalidation,
    email:z.string().email({message:"invalid email address"}),
    password:z.string().min(6,{message:"Password must be atleast 6 characters"}).max(15,{message:"Password must not be greater than 15 characters"})
})