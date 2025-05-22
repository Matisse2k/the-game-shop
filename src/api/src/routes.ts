import { Router } from "express";
import { WelcomeController } from "./controllers/WelcomeController";
import { RegisterController } from "./controllers/RegisterController";
import { requireValidSessionMiddleware, sessionMiddleware } from "./middleware/sessionMiddleware";
import { LoginController } from "./controllers/LoginController";
import { UserController } from "./controllers/UserController";
import { ProductController } from "./controllers/ProductController";
// import { GetGameController } from "./controllers/GetGameController";
import { ContactFormController } from "./controllers/ContactFormController";
// import { LoginController } from "./controllers/LoginController";
// import { UserController } from "./controllers/UserController";
import { CartController } from "./controllers/CartController";

// Create a router
export const router: Router = Router();

// Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to the API!");
});

// Forward endpoints to other routers
const welcomeController: WelcomeController = new WelcomeController();
const contactFormController: ContactFormController = new ContactFormController();
const registerController: RegisterController = new RegisterController();
const loginController: LoginController = new LoginController();
const userController: UserController = new UserController();
const cartController: CartController = new CartController();

// Creates a user after registration
router.post("/check-user", (req, res) => registerController.checkExistingUser(req, res));
router.post("/register", (req, res) => registerController.createUser(req, res));

// Logs user in
router.post("/login", (req, res) => loginController.loginUser(req, res));

// NOTE: After this line, all endpoints will check for a session.
router.use(sessionMiddleware);

router.get("/session", (req, res) => welcomeController.getSession(req, res));
router.delete("/session", (req, res) => welcomeController.deleteSession(req, res));
router.delete("/session/expired", (req, res) => welcomeController.deleteExpiredSessions(req, res));
router.get("/welcome", (req, res) => welcomeController.getWelcome(req, res));

router.get("/games/images", (req, res) => new ProductController().getAllGameImages(req, res));
router.get("/games/images/:id", (req, res) => new ProductController().getGameImageById(req, res));
// router.get("/games/images", (req, res) => new GetGameController().getAllGameImages(req, res));
// router.get("/games/images/:id", (req, res) => new GetGameController().getGameImageById(req, res));
router.get("/games", (req, res) => new ProductController().getAllGames(req, res));
router.get("/games/:id", (req, res) => new ProductController().getGameById(req, res));
router.post("/contact", (req, res) => contactFormController.createContactForm(req, res));
// router.get("/contact", (req, res) => contactFormController.getAllContactForms(req, res));
// router.get("/contact/:id", (req, res) => contactFormController.getContactFormById(req, res));
// router.put("/contact/:id/status", (req, res) => contactFormController.updateStatus(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.use(requireValidSessionMiddleware);

// Gets user info
router.get("/user", (req, res) => userController.getLoggedInUser(req, res));

router.get("/secret", (req, res) => welcomeController.getSecret(req, res));

// TODO: The following endpoints have to be implemented in their own respective controller
router.get("/products", (_req, _res) => {
    throw new Error("Return a list of products");
});

router.get("/products/:id", (_req, _res) => {
    throw new Error("Return a specific product");
});
// adds a product to the cart
router.post("/cart", (req, res) => cartController.addToCart(req, res));

// gets all products in the cart
router.get("/get/cart/", (req, res) => cartController.getCart(req, res));

// Deletes a product from the cart
router.delete("/cart/:id", (req, res) => cartController.removeFromCart(req, res));
