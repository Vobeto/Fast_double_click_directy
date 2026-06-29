const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3001
const DATA_FILE = path.join(__dirname, 'registros.json')

app.use(cors());
app.use(express.json())

function ensureFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8')
  }
}

function readRecords() {
  ensureFile()
  const raw = fs.readFileSync(DATA_FILE, 'utf-8')
  return JSON.parse(raw)
}

function writeRecords(records) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(records, null, 2), 'utf-8')
}

app.post('/registros', (req, res) => {
  const { tempoMs } = req.body

  if (typeof tempoMs !== 'number' || tempoMs < 0) {
    return res.status(400).json({ error: 'tempoMs inválido' })
  }

  const records = readRecords()

  const novo = {
    id: Date.now().toString(),
    tempoMs,
    dataHora: new Date().toISOString(),
  }

  records.push(novo)
  writeRecords(records)

  return res.status(201).json(novo)
})

app.get('/registros', (req, res) => {
  let records = readRecords()

  const { dataInicio, dataFim, ordenarPor, ordem } = req.query

  if (dataInicio) {
    const inicio = new Date(dataInicio)
    inicio.setHours(0, 0, 0, 0)
    records = records.filter(r => new Date(r.dataHora) >= inicio)
  }

  if (dataFim) {
    const fim = new Date(dataFim)
    fim.setHours(23, 59, 59, 999)
    records = records.filter(r => new Date(r.dataHora) <= fim)
  }

  const campo = ordenarPor === 'tempo' ? 'tempoMs' : 'dataHora'
  const asc = ordem !== 'desc'

  records.sort((a, b) => {
    const va = campo === 'tempoMs' ? a.tempoMs : new Date(a.dataHora).getTime()
    const vb = campo === 'tempoMs' ? b.tempoMs : new Date(b.dataHora).getTime()
    return asc ? va - vb : vb - va
  })

  return res.json(records)
})

app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`)
  ensureFile()
})