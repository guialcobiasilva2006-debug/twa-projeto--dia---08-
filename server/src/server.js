import mongoose from 'mongoose'
import app from './app.js'

const PORT = process.env.PORT || 3000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/twa-projeto'

async function start() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log(`MongoDB ligado: ${MONGODB_URI}`)
    app.listen(PORT, () => {
      console.log(`http://localhost:${PORT} (${process.env.NODE_ENV || 'development'})`)
    })
  } catch (err) {
    console.error('Erro ao ligar ao MongoDB:', err)
    process.exit(1)
  }
}

start()