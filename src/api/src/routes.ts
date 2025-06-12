import { Router } from "express";
import { WelcomeController } from "./controllers/WelcomeController";
import { RegisterController } from "./controllers/RegisterController";
import { requireValidSessionMiddleware, sessionMiddleware } from "./middleware/sessionMiddleware";
import { LoginController } from "./controllers/LoginController";
import { UserController } from "./controllers/UserController";
import { FavoriteGameController } from "./controllers/WishGameController";
import { ProductController } from "./controllers/ProductController";
import { ContactFormController } from "./controllers/ContactFormController";
import { LibraryController } from "./controllers/LibraryController";
import { MailController } from "./controllers/MailController";
import { CartController } from "./controllers/CartController";
import { DiscountController } from "./controllers/DiscountController"; // NIEUWE IMPORT
import { ImportPriceController } from "./controllers/ImportPriceController";
import { ProfileController } from "@api/controllers/ProfileController";

// Create a router
export const router: Router = Router();

//  Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to the API!");
    res.send("Welcome to the API!");
});

// Forward endpoint other routers
// Forward endpoint other routers
const welcomeController: WelcomeController = new WelcomeController();
const contactFormController: ContactFormController = new ContactFormController();
const registerController: RegisterController = new RegisterController();
const loginController: LoginController = new LoginController();
const userController: UserController = new UserController();
const libraryController: LibraryController = new LibraryController();
const favoriteGameController: FavoriteGameController = new FavoriteGameController();
const mailController: MailController = new MailController();
const cartController: CartController = new CartController();
const discountController: DiscountController = new DiscountController(); // NIEUWE CONTROLLER
const importPriceController: ImportPriceController = new ImportPriceController();
const profileController: ProfileController = new ProfileController();

// Import prices
router.get("/prices", (req, res) => importPriceController.importPrices(req, res));

// Creates a user after registration
router.post("/check-user", (req, res) => registerController.checkExistingUser(req, res));
router.post("/register", (req, res) => registerController.createUser(req, res));

// Sends verification email and verifies the code - BEFORE session middleware
router.post("/send-verification-email", (req, res) => mailController.sendVerificationEmail(req, res));
router.post("/verify-email-code", (req, res) => mailController.verifyCode(req, res));
router.post("/resend-verification-code", (req, res) => mailController.resendVerificationCode(req, res));
router.get("/verification-status", (req, res) => mailController.getVerificationStatus(req, res));

// Profile
router.get("/profile", sessionMiddleware, (req, res) => profileController.getCurrentUserProfile(req, res));
router.put("/profile", sessionMiddleware, (req, res) => profileController.updateCurrentUserProfile(req, res));
router.get("/profile/:id", sessionMiddleware, (req, res) => profileController.getUserProfile(req, res));
router.put("/profile/:id", sessionMiddleware, (req, res) => profileController.updateUserProfile(req, res));

// Logs user in
router.post("/login", (req, res) => loginController.loginUser(req, res));

// NOTE: After this line, all endpoints will check for a session.
// NOTE: After this line, all endpoints will check for a session.
router.use(sessionMiddleware);

router.get("/session", (req, res) => welcomeController.getSession(req, res));
router.delete("/session", (req, res) => welcomeController.deleteSession(req, res));
router.get("/welcome", (req, res) => welcomeController.getWelcome(req, res));
router.get("/games/wishlist", (req, res) => favoriteGameController.getFavoriteGames(req, res));

router.get("/games/images", (req, res) => new ProductController().getAllGameImages(req, res));
router.get("/games/images/:id", (req, res) => new ProductController().getGameImageById(req, res));
// router.get("/games/images", (req, res) => new GetGameController().getAllGameImages(req, res));
// router.get("/games/images/:id", (req, res) => new GetGameController().getGameImageById(req, res));
router.get("/games", (req, res) => new ProductController().getAllGames(req, res));
router.get("/games/:id", (req, res) => new ProductController().getGameById(req, res));
// router.get("/game/:id", (req, res) => new LibraryController().getGameById(req, res));
router.post("/contact", (req, res) => contactFormController.createContactForm(req, res));
// router.get("/contact", (req, res) => contactFormController.getAllContactForms(req, res));
// router.get("/contact/:id", (req, res) => contactFormController.getContactFormById(req, res));
// router.put("/contact/:id/status", (req, res) => contactFormController.updateStatus(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.post("/games/favorite/:id", (req, res) => favoriteGameController.addFavorite(req, res));
router.get("/games/favorite", (req, res) => favoriteGameController.getFavoriteGames(req, res));
router.delete("/games/favorite/:id", (req, res) => favoriteGameController.deleteFavorite(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.use(requireValidSessionMiddleware);

// Gets user info

router.get("/games", (req, res) => new ProductController().getAllGames(req, res));
router.get("/games/:id", (req, res) => new ProductController().getGameById(req, res));
router.post("/contact", (req, res) => contactFormController.createContactForm(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.post("/games/wishlist/:id", (req, res) => favoriteGameController.addFavorite(req, res));
router.delete("/games/wishlist/:id", (req, res) => favoriteGameController.deleteFavorite(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.use(requireValidSessionMiddleware);

router.delete("/usersession", (req, res) => userController.deleteUserSession(req, res));

// Gets user info
router.get("/user", (req, res) => userController.getLoggedInUser(req, res));

// Gets game from user
router.get("/usergame", (req, res) => libraryController.getOwnedGamesByUser(req, res));
router.get("/usergame/favorite", (req, res) => libraryController.getFavoritedGamesByUser(req, res));
router.get("/game/:id", (req, res) => libraryController.getGameById(req, res));

// Add/Remove game from favorites
router.get("/addfavorite/:id", (req, res) => libraryController.addGameFavorite(req, res));
router.get("/deletefavorite/:id", (req, res) => libraryController.removeGameFavorite(req, res));

router.get("/secret", (req, res) => welcomeController.getSecret(req, res));

// TODO: The following endpoints have to be implemented in their own respective controller
router.get("/products", (_req, _res) => {
    throw new Error("Return a list of products");
});

router.get("/products/:id", (_req, _res) => {
    throw new Error("Return a specific product");
    throw new Error("Return a specific product");
});

// ─── CART ENDPOINTS ────────────────────────────────────────────────
// adds a product to the cart
router.post("/cart", (req, res) => cartController.addToCart(req, res));

router.post("/cart/add", (_req, _res) => {
    throw new Error("Add product to the cart");
    throw new Error("Add product to the cart");
});

// gets all products in the cart
router.get("/cart", (req, res) => cartController.getCart(req, res));

// Deletes a product from the cart
router.delete("/cart/:id", (req, res) => cartController.removeFromCart(req, res));

// ─── DISCOUNT CODE ENDPOINTS (NIEUWE ROUTES) ───────────────────────
// Validate discount code (doesn't apply it)
router.get("/discount/validate/:code", (req, res) => discountController.validateDiscountCode(req, res));

// Get all available discount codes
router.get("/discount/all", (req, res) => discountController.getAllDiscountCodes(req, res));

// Apply discount code to user's cart
router.post("/discount/apply", (req, res) => discountController.applyDiscountCode(req, res));
