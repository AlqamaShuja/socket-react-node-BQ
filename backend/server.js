const { createServer } = require("http");
const express = require("express");
const { Server } = require("socket.io");

const app = express();

const userInfo = {};

const httpServer = createServer(app); // app -> all route are sync

const io = new Server(httpServer, {
    cors: 'http://localhost:5173'
});


app.get("/", (req, res) => {
    res.send({ message: 'Test Route', })
})

io.on("connection", (socket) => {
    const userData = socket.handshake.auth;
    userInfo[userData.userName] = socket
    // console.log("A connection Requested! ", userData);

    console.log("User Data Of Socket: ", Object.keys(userInfo));
    // console.log(callback);

    socket.on("newMessage", (data, callback) => {
        console.log(data);
        // console.log(callback);
        Object.keys(userInfo).forEach(key => {
            const socketData = userInfo[key];
            socketData.emit("messageReceived", data)
        })
    })

})



const port = 5005;
httpServer.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
})