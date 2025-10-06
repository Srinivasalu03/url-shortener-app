const express = require('express');
const cors = require('cors');
const { connecttoMongoDB } = require("./connect");
const urlRoute = require('./Routes/route')
const URL = require('./Models/model')

const app = express();
const PORT = 8001;

connecttoMongoDB("mongodb://localhost:27017/URL").then(() => console.log("MongoDb connected"))

app.use(cors());
app.use(express.json());
app.use("/url", urlRoute);

app.get('/:shortId', async (req, res) => {
    //console.log("req", req)
    const shortId = req.params.shortId;


    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: { visitHistory: { timestamp: Date.now() } },
        }
    );
    console.log("entry", entry)
    if (!entry) {
        return res.status(404).send("Short URL Not Found");
    }
    return res.redirect(entry.redirectURL);
}
);
app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}`))