const { GoogleGenerativeAI } = require("@google/generative-ai")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

async function generateSummary(data) {

    const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash"
    })

    const prompt = `
    Analyze the following sales data and generate a short business summary.

    Data:
    ${JSON.stringify(data)}
    `

    const result = await model.generateContent(prompt)

    const response = await result.response

    return response.text()
}

module.exports = generateSummary