import mongoose ,{Schema,Document} from "mongoose"
export interface message extends Document{
    content:string,
    createdAt:Date
}
const Messageschema:Schema<message> = new Schema({
    content:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        required:true,
        default:Date.now
    }
},{timestamps:true})

export interface User extends Document{
    username:string,
    email:string,
    password:string,
    verifycode:string,
    verifycodeexpiry:Date,
    isverified:boolean,
    isacceptingmessage:boolean,
    message:message[],
    createdAt:Date
}
const userschema:Schema<User> = new Schema({
    username:{
        type:String,
        required:true,
        trim:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/,'please use a valid email address']
    },
    password:{
        type:String,
        required:true
    },
    verifycode:{
        type:String,
        required:true
    },
    verifycodeexpiry:{
        type:Date,
        required:true
    },
    isverified:{
        type:Boolean,
        default:false,
    },
    isacceptingmessage:{
        type:Boolean,
        default:true,
    },
    message:[Messageschema]
},{timestamps:true})

const usermodel = (mongoose.models.User as mongoose.Model<User>) || (mongoose.model<User>("User",userschema))
export default usermodel