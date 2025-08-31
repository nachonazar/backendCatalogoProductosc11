import mongoose, { mongo } from "mongoose";

try {
    mongoose.connect(process.env.MONGODB).then(()=>{
        console.info("BD conectada")
    }) 
} catch (error) {
console.error(error)
}

export default mongoose