const path = require("path");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pinoHttp = require("pino-http");
const { getConfig } = require("./config");
const { createDatabase } = require("./database");
const { registrationSchema, loginSchema, validateImage } = require("./validation");

const config = getConfig();
const database = createDatabase(config);
const app = express();
const root = path.join(__dirname, "..");
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, callback) => callback(null, ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype))
});

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(pinoHttp({ enabled: config.NODE_ENV !== "test", redact: ["req.headers.authorization", "req.body.password"] }));
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://api.qrserver.com", "https://thumb.wikimedia.org", "https://upload.wikimedia.org"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'"],
      frameSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"]
    }
  },
  crossOriginResourcePolicy: { policy: "same-origin" }
}));
app.use(cors({
  origin: config.APP_ORIGIN || false,
  methods: ["GET", "POST"],
  maxAge: 86_400
}));
app.use(express.json({ limit: "32kb", type: "application/json" }));

function serviceUnavailable(response, code, message) {
  return response.status(503).json({ error: { code, message } });
}

function issueToken(user) {
  return jwt.sign(
    { sub: user.user_id, role: user.role_name, name: user.full_name },
    config.JWT_SECRET,
    { expiresIn: "8h", issuer: "epics-plant-intelligence", audience: "epics-web" }
  );
}

function requireDatabase(request, response, next) {
  if (!database) return serviceUnavailable(response, "DATABASE_UNAVAILABLE", "The account service is not configured yet.");
  return next();
}

function requireAuth(request, response, next) {
  if (!config.authEnabled) return serviceUnavailable(response, "AUTH_UNAVAILABLE", "Authentication is not configured yet.");
  const token = request.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return response.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Sign in is required." } });
  try {
    request.auth = jwt.verify(token, config.JWT_SECRET, { issuer: "epics-plant-intelligence", audience: "epics-web" });
    return next();
  } catch {
    return response.status(401).json({ error: { code: "INVALID_SESSION", message: "Your session has expired. Please sign in again." } });
  }
}

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-8", legacyHeaders: false, message: { error: { code: "TOO_MANY_ATTEMPTS", message: "Please wait before trying again." } } });
const analysisLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 12, standardHeaders: "draft-8", legacyHeaders: false, message: { error: { code: "TOO_MANY_ANALYSES", message: "Too many analysis requests. Please try again later." } } });

app.get("/api/health", async (_request, response) => {
  let databaseStatus = "not_configured";
  if (database) {
    try {
      await database.query("select 1");
      databaseStatus = "connected";
    } catch {
      databaseStatus = "unavailable";
    }
  }
  response.status(databaseStatus === "unavailable" ? 503 : 200).json({
    status: databaseStatus === "unavailable" ? "degraded" : "ok",
    capabilities: {
      accounts: config.authEnabled && databaseStatus === "connected",
      analysis: config.modelEnabled,
      database: databaseStatus
    }
  });
});

app.post("/api/auth/register", authLimiter, requireDatabase, async (request, response, next) => {
  try {
    if (!config.authEnabled) return serviceUnavailable(response, "AUTH_UNAVAILABLE", "Set DATABASE_URL and JWT_SECRET before enabling accounts.");
    const input = registrationSchema.parse(request.body);
    const passwordHash = await bcrypt.hash(input.password, 12);
    const role = await database.query("select role_id, role_name from roles where role_name = 'User' limit 1");
    if (!role.rowCount) throw new Error("The default User role is missing. Run the database schema first.");
    const created = await database.query(
      "insert into users(full_name, email, password_hash, role_id) values ($1, $2, $3, $4) returning user_id, full_name, email",
      [input.fullName, input.email.toLowerCase(), passwordHash, role.rows[0].role_id]
    );
    const user = { ...created.rows[0], role_name: role.rows[0].role_name };
    response.status(201).json({ user: { id: user.user_id, name: user.full_name, email: user.email, role: user.role_name }, token: issueToken(user) });
  } catch (error) {
    if (error?.code === "23505") return response.status(409).json({ error: { code: "EMAIL_EXISTS", message: "An account already exists for this email." } });
    return next(error);
  }
});

app.post("/api/auth/login", authLimiter, requireDatabase, async (request, response, next) => {
  try {
    if (!config.authEnabled) return serviceUnavailable(response, "AUTH_UNAVAILABLE", "Set DATABASE_URL and JWT_SECRET before enabling accounts.");
    const input = loginSchema.parse(request.body);
    const result = await database.query(
      "select u.user_id, u.full_name, u.email, u.password_hash, r.role_name from users u left join roles r on r.role_id = u.role_id where lower(u.email) = lower($1) limit 1",
      [input.email]
    );
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(input.password, user.password_hash))) {
      return response.status(401).json({ error: { code: "INVALID_CREDENTIALS", message: "Email or password is incorrect." } });
    }
    response.json({ user: { id: user.user_id, name: user.full_name, email: user.email, role: user.role_name }, token: issueToken(user) });
  } catch (error) {
    return next(error);
  }
});

app.get("/api/auth/me", requireDatabase, requireAuth, async (request, response, next) => {
  try {
    const result = await database.query("select u.user_id, u.full_name, u.email, r.role_name from users u left join roles r on r.role_id = u.role_id where u.user_id = $1", [request.auth.sub]);
    if (!result.rowCount) return response.status(404).json({ error: { code: "USER_NOT_FOUND", message: "Account not found." } });
    const user = result.rows[0];
    response.json({ user: { id: user.user_id, name: user.full_name, email: user.email, role: user.role_name } });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/analysis", analysisLimiter, upload.single("image"), async (request, response, next) => {
  try {
    const image = validateImage(request.file);
    if (!image.ok) return response.status(422).json({ error: { code: "INVALID_IMAGE", message: image.message } });
    if (!config.modelEnabled) return serviceUnavailable(response, "MODEL_UNAVAILABLE", "A validated image-analysis model is not configured. Your image was not analysed or stored.");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);
    const form = new FormData();
    form.append("image", new Blob([request.file.buffer], { type: request.file.mimetype }), request.file.originalname || "plant-image");
    form.append("sha256", image.sha256);
    const modelResponse = await fetch(config.MODEL_API_URL, {
      method: "POST",
      headers: config.MODEL_API_TOKEN ? { Authorization: `Bearer ${config.MODEL_API_TOKEN}` } : undefined,
      body: form,
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (!modelResponse.ok) throw new Error(`Model service returned ${modelResponse.status}`);
    const result = await modelResponse.json();
    const confidence = Number(result.confidence);
    if (!result?.label || !Number.isFinite(confidence) || confidence < 0 || confidence > 1) {
      throw new Error("Model service returned an invalid result.");
    }
    response.json({
      result: {
        label: String(result.label),
        confidence,
        visibleFeatures: Array.isArray(result.visibleFeatures) ? result.visibleFeatures.slice(0, 8) : [],
        explanation: typeof result.explanation === "string" ? result.explanation : "",
        modelVersion: typeof result.modelVersion === "string" ? result.modelVersion : "unknown"
      },
      disclaimer: "Image outputs are observations, not diagnoses; consult a qualified expert."
    });
  } catch (error) {
    if (error?.name === "AbortError") return response.status(504).json({ error: { code: "MODEL_TIMEOUT", message: "The analysis service took too long. Please try again." } });
    return next(error);
  }
});

// API routes above are intentionally registered before the public-file allowlist.
// This keeps source and configuration files private without blocking the app's
// own health, account, and analysis endpoints.
app.use((request, response, next) => {
  const isPublicAsset = request.path === "/" || /^\/(?:index\.html|styles\.css|script\.js|plant-catalog\.js|plant-image-sources\.js|CNAME|assets\/)/.test(request.path);
  if (!isPublicAsset) return response.status(404).end();
  return next();
});
app.use(express.static(root, { etag: true, maxAge: config.NODE_ENV === "production" ? "1h" : 0 }));

app.use((error, _request, response, _next) => {
  if (error?.name === "ZodError") return response.status(422).json({ error: { code: "INVALID_REQUEST", message: "Please check the highlighted form values." } });
  if (error instanceof multer.MulterError) return response.status(413).json({ error: { code: "UPLOAD_REJECTED", message: "Upload one image smaller than 10 MB." } });
  response.log?.error(error);
  return response.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Something went wrong. Please try again." } });
});

if (require.main === module) {
  app.listen(config.PORT, () => console.log(`EPICS is running on http://localhost:${config.PORT}`));
}

module.exports = { app };
