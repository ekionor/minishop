import app from "./app.js";

function startServer(port) {
  return app.listen(port);
}

export default startServer;
