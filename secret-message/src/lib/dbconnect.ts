import mongoose, { mongo } from 'mongoose'
type connectionobject ={
    isConnected?:Number
}
const connection:connectionobject = {}
async function dbconnect():Promise<void>{
    if(connection.isConnected){
        console.log("Already connected to database")
        return
    }
    try {
       const db = await mongoose.connect(process.env.MONGO_URI || '')
       connection.isConnected = db.connections[0].readyState
       console.log("DB Connected Successfully")
    } catch (error) {
        console.log("Database connection failed" , error)
        process.exit(1)
    }
}
export default dbconnect;