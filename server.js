const http =require('http')
const  fs =require('fs')
const path =require('path')
const { MongoClient,ObjectId, HostAddress} =require('mongodb')


const client =new MongoClient("mongodb://127.0.0.1:27017");
let studentDetails;

client.connect().then(()=>{
    const db=client.db("smDB");
    studentDetails=db.collection("studentDetails");
    console.log("mongoDB connected");
});

const server=http.createServer(async(req,res)=>{

     if(req.method==="POST"&& req.url==="/studentDetails"){
        let body="";

        req.on("data",chunk=>body+=chunk);
        req.on("end",async()=>{
            await studentDetails.insertOne(JSON.parse(body));
            res.end("student details added sucessfully");

        });
        return;
     }


     if (req.method ==="GET" && req.url ==="/studentDetails"){
        const data =await studentDetails.find().toArray();
        res.writeHead(200,{"content-Type":"application/json"});
        res.end(JSON.stringify(data));
        return;
     }
     if (req.method === "PUT" && req.url.startsWith("/studentDetails/") ){
        const data = JSON.parse(body);
        await studentDetails.updateone(
            {_id: new ObjectId(id)},
            {$set :{
                name:data.name,
                age:data.age,
                Address:data.Address
            }}
        );
        res.end("student details updated successfully");
     }

    res.writeHead(200,{"content-type":"text/html"});
    res.end("not found");

});
server.listen(5000,()=>{
    console.log("server running at http://localhost:5000");
});
 
