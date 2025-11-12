const express = require('express');
const router = express.Router();
const UModel = require('../models/users.model');
const jwt=require('jsonwebtoken');
const EModel=require('../models/exams.model')
const verifyToken=require('../middleware/auth.middleware')


router.post("/register",(req,res)=>{
    const {username,password,email}=req.body;
    const user=new UModel({
        username,
        password,
        email,
        role:"student"
    })
    user.save()
    .then(()=>{
        res.send({msg:"register successfully"})
    })
    .catch((err)=>{
        res.send({msg:"register failed"})
    })
})
router.post("/login",(req,res)=>{
    const {username,password}=req.body;
    UModel.findOne({username,password})
    .then((user)=>{
        if(user){
            const token=jwt.sign({username: user.username,role:user.role},"narendrak")
            

            res.send({msg:"login successfully",token,role:user.role,username:user.username})
        }else{
            res.send({msg:"login failed"})
        }
    })
    .catch((err)=>{
        res.send({msg:"login failed"})
    })
})
router.get("/profile",verifyToken,(req,res)=>{
    const {username}=req.query
    EModel.find({username})
    .then((exams)=>{
        res.send(exams)
    })
    .catch((err)=>{
        res.send({msg:"failed"})
    })
})

module.exports = router;