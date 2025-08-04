var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cors = require("cors");

var userRouter = require("./routes/user");
var contentRouter = require("./routes/content");
var communityRouter = require("./routes/community");
var historySessionRouter = require("./routes/historySession");
var app = express();
app.use(express.static(path.join(__dirname, 'upload')));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/user", userRouter);
app.use("/content", contentRouter);
app.use("/community", communityRouter);
app.use("/history", historySessionRouter);

module.exports = app;
