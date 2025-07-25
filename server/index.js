import express from 'express'
import {createServer} from 'node:http'
import { Server } from 'socket.io'
import cors from 'cors'

//cofigurations
const app = express()
const server = createServer(app)
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173', methods: ['GET', 'POST']
  },
});

//middelware
app.use(cors())

//socket.io stuff
io.on('connection', (socket) => {
  console.log('new client connected')

  socket.on('message', (message) => {
    console.log('Message received', message);
    io.emit('message', message);
  })
  socket.on('disconnect', () => {

    
    console.log('client disconnected')
  })
})



//run the server
const PORT = 5000
server.listen(PORT, ()=>console.log(`server is listening on port: ${PORT}`))