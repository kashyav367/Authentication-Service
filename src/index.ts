import { createServer } from "node:http";
import { createApplication } from "./app";

async function main() {
  try {
    const server = createServer(createApplication());
    const PORT = 8080;

    server.listen(PORT, () => {
      console.log(`Http server is running on PORT at ${PORT}`);
    });
  } catch (error) {
    console.log(`Error starting http server`);
    throw error;
  }
}
main();
