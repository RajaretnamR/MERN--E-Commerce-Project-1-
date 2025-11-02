
import { User } from "../models/User.js";
import bcrypt, { hash } from "bcryptjs"
import jwt from "jsonwebtoken"

export async function testup(req,res) {
    
    try{
        res.status(200).json({message:"Success.."})
    }catch(e){
        res.status(500).json({message:"SignUp Failed bro..."})
    }
}
const signToken = (user) => {
    //JWT.sign( Payload , SECRET_KEY , option or expriresIn)
    return jwt.sign(
        {_id:user._id ,
         name:user.name ,
        email:user.email ,
        isAdmin:user.isAdmin},
        process.env.JWT_SECRET,
        {expiresIn : process.env.TOKEN_EXPRIES_IN || "7 Days"}
    )
}
 
export async function SignUp(req,res) {
    
    try{ 
        const {name , email , password} = (req.body)
        // console.log(name , email , password)
        
        if(!name || !email || !password ) 
            return res.status(400).json({message:"All Fields are Required bro ..."});
        
        const exists = await User.findOne({email});

        if(exists) 
            return res.status(409).json({message:"Email Already Registered.."})

        const hashed = await bcrypt.hash(password , 10)


        // Mongo DB la User la Create panuradhuku:
        const user = await User.create({name , email , password:hashed});

        const token = signToken(user)

            res.status(201).json({token , user:{_id:user._id , name:user.name , email:user.email , isAdmin:user.isAdmin}});

    }catch(e){
        res.status(500).json({message:"SignUp Failed bro..."})
    }
}

export async function login(req,res) {
    
    try{ 
        const { email , password} = (req.body)
        
        const user = await User.findOne({email})

        if(!user) return res.status(401).json({message:"Invalid Creadintials"});

        const ok = await bcrypt.compare(password, user.password);

        if(!ok) return res.status(401).json({message:"invalid creadintials"})
        
        const token = signToken(user);
        
        res.status(201).json({token , user:{_id:user._id , name:user.name , email:user.email , isAdmin:user.isAdmin}});

    }catch(e){
        res.status(500).json({message:"Login Failed bro..."})
    }
}