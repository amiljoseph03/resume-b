//import json server
const jsonServer=require('json-server')

// create server for resume builder
const resumeServer=jsonServer.create()

//connect with db
const router = jsonServer.router('db.json')

//middleware
const middleware= jsonServer.defaults()

//port
const PORT = 3000 || process.env.PORT

// return json
resumeServer.use(middleware)
// return client request to db.json
resumeServer.use(router)

resumeServer.listen(PORT,()=>{
    console.log(`resume builder start eunning at port  ${PORT} and waiting for client rqst`)
})


