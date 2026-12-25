const app = require("./src/app");
const config = require("./src/config/config");
const http = require("http");
const server = http.createServer(app);

const PORT = config.PORT;
server.listen(PORT, () => {
  console.log(`Gateway server is running on port ${PORT}`);
});
