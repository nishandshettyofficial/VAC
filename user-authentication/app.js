const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const path = require("path");

const app = express();
const PORT = 3001;

const users = [];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: "dev-session-secret",
    resave: false,
    saveUninitialized: false,
  })
);

function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.redirect("/login");
  }
  next();
}

app.get("/", (req, res) => {
  if (req.session.user) {
    return res.redirect("/dashboards");
  }
  res.redirect("/login");
});

app.get("/login", (req, res) => {
  res.render("login", { error: null });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.render("login", { error: "Invalid email or password" });
  }

  req.session.user = { name: user.name, email: user.email };
  res.redirect("/dashboards");
});

app.get("/signup", (req, res) => {
  res.render("signup", { error: null });
});

app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.render("signup", { error: "All fields are required" });
  }

  if (users.some((u) => u.email === email)) {
    return res.render("signup", { error: "Email already registered" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  users.push({ name, email, passwordHash });
  req.session.user = { name, email };
  res.redirect("/dashboards");
});

app.get("/dashboards", requireAuth, (req, res) => {
  res.render("dashboards", { user: req.session.user });
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
