import { LoginManager } from "./js/LoginManager.js";
import { LoginUi } from "./js/LoginUi.js";

const manager = new LoginManager();
new LoginUi(manager);
