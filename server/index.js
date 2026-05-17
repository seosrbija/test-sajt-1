const express = require('express')
const path = require('path')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {}
  // In production: validate + send email or persist to DB.
  console.log('Contact form submission:', { name, email, message })
  res.json({ ok: true })
})

// Serve static build
app.use(express.static(path.join(__dirname, '..', 'dist')))

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'))
})

app.listen(port, () => {
  console.log('Server started on port', port)
})
