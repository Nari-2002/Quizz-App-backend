var express=require('express');
var fs=require('fs');
var app=express();
var cors=require('cors');
var jwt=require('jsonwebtoken');
var question=require('./routes/quiz.routes')
var user=require('./routes/user.route')
var mongoose=require('mongoose');

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/quiz',question)
app.use('/user',user)

mongoose.connect('mongodb+srv://Faang:hello123@faang.v9xzp9j.mongodb.net/Faang?appName=Faang')
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.error("MongoDB connection error:", err));

app.get('/', (req, res) => {
  res.send("Hello World");               
});




app.listen(3000,()=>{
  console.log("http://localhost:3000")
})