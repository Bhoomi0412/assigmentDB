const mongoose= require('mongoose');
const bcrypt= require('bcrypt');
const userSchema= new mongoose.Schema({
    name:{
        type: String,
        required: [true,"Enter your name"],
    },
    email:{
        type: String,
        required: true,
        unique: [true,"Email already exists!" ],
    },
    password:{
        type:String,
        required: true,
        unique: true,
        min: 6,
    }
})



//Hashing
 userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
    this.password= await bcrypt.hash(this.password,10);
    next();
 });

 
//Comparing password

userSchema.method.comparePassword= async function(enteredPassword){
    return await bcrypt.compare(enteredPassword,this.password);
};

module.exports= mongoose.model("User",userSchema);


