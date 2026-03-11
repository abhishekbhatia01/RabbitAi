import { useState } from "react"

function App() {

  const [file, setFile] = useState(null)
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e) => {

    e.preventDefault()

    const formData = new FormData()
    formData.append("file", file)
    formData.append("email", email)

    try {

      const res = await fetch("http://localhost:3000/api/upload", {
        method: "POST",
        body: formData
      })

      const data = await res.json()
      setMessage(data.message)

    } catch (err) {
      setMessage("Error uploading file")
    }

  }

  return (

    <div>

      <h2>Upload CSV</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        </div>

        <br/>

        <div>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <br/>

        <button type="submit">
          Upload
        </button>

      </form>

      <p>{message}</p>

    </div>

  )
}

export default App