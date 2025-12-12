import { DEVELOPMENT, PORT } from "@config/env";

import "../app";

import chalk from "@base/utils/colors";
import { httpServer } from "./index";

const at = "🐿️\t";
const address = DEVELOPMENT ? "development" : "production";

httpServer.listen(PORT, () =>
  console.info(
    chalk.blue(`${at} Yey! at Express is listening at ${address}:${PORT}`)
  )
);
