import Server from "./db/server/config.js";
import router from "./db/server/src/routes/index.routes.js";

const server = new Server();

//agregar las rutas
server.app.use("/api", router)

server.listen()

