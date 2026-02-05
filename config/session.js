const session = require("express-session");
const RedisStore = require("connect-redis").default;
const redisClient = require("./redis");

module.exports = session({
  store: new RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 600000 }
});
