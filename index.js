const express = require('express')
const app = express()
app.use(express.json())

app.post('/tst/:page/:size', async (req, res) => {
  try {
    const { page, size } = req.params
    const r = await fetch(
      `https://jurisprudencia-backend2.tst.jus.br/rest/pesquisa-textual/${page}/${size}?a=${Math.random()}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Referer': 'https://jurisprudencia.tst.jus.br/',
          'Origin': 'https://jurisprudencia.tst.jus.br',
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/json',
        },
        body: JSON.stringify(req.body),
        signal: AbortSignal.timeout(10000),
      }
    )
    const data = await r.json()
    res.json(data)
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

app.get('/health', (_, res) => res.json({ ok: true }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`TST proxy on ${PORT}`))
