const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;


app.use(cors())
app.use(express.json())

// 9RS3MJJ0yCTEcXk4
// simpleDBUser
// const uri = "mongodb+srv://simpleDBUser:<db_password>@cluster0.gs1mqwb.mongodb.net/?appName=Cluster0";
const uri = "mongodb+srv://simpleDBUser:9RS3MJJ0yCTEcXk4@cluster0.gs1mqwb.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res)=>{
    res.send("Mal set done")
})

async function run() {
   try {
    await client.connect();
    
    const usersDB = client.db('usersDB');
    const userCollection = usersDB.collection('users');

    app.get('/users', async (req, res)=>{
        
        const cursor = userCollection.find();
        const result = await cursor.toArray();
        res.send(result)

    })

    app.get('/users/:id', async (req, res)=>{
        const id = req.params.id;
        console.log('need user with id', id);
        const query = {_id: new ObjectId(id)};
        const result = await userCollection.findOne(query);
        res.send(result)
    })

    // ekhane database connect hosce opurer line theke :
    app.post("/users", async (req, res)=>{
        const newUser = req.body;
        console.log("user info", newUser);
        const result = await userCollection.insertOne(newUser);
        res.send(result);
    })

    app.patch('/users/:id', async (req, res)=>{
        const id = req.params.id;
        const updatedUser = req.body;
        console.log('to update', id, updatedUser)
        const query = {_id : new ObjectId(id)};
        const update = {
            $set: {
                  name : updatedUser.name,
                  email : updatedUser.email
            }
        };
        const result = await userCollection.updateOne(query, update);
        res.send(result)
    })

    app.delete('/users/:id', async (req, res)=>{
        const id = req.params.id;
        const query = {_id : new ObjectId(id)}
        const result = await userCollection.deleteOne(query);
        res.send(result)
    })


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
  

  }
}

run().catch(console.dir)

app.listen(port, ()=>{
    console.log(`This is port ${port}`)
})