const express = require("express")
const multer = require("multer")

const parseCsv = require("../utils/parseCsv")
const generateSummary = require("../services/aiService")
const sendEmail = require("../services/emailService")

const router = express.Router()

const upload = multer({ dest: "uploads/" })

router.post("/upload", upload.single("file"), async (req, res) => {

    try {

        const email = req.body.email
        const filePath = req.file.path

        const salesData = await parseCsv(filePath)

        const summary = await generateSummary(salesData)

        await sendEmail(email, summary)

        res.json({
            message: "Summary generated and email sent successfully"
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({
            error: "Something went wrong"
        })

    }

})

module.exports = router