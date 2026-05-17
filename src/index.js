const express = require('express')
const cors = require('cors')

const { createClient } = require('@supabase/supabase-js')

const app = express()

app.use(cors())

app.use(express.json())

// CONEXÃO SUPABASE
const WebSocket = require('ws')
const supabaseUrl = 'https://ryyuzwxvvydpakqnsasf.supabase.co'

const supabaseKey = 'sb_publishable_GWWcD83MFC0uuXaj3-1W-Q_-7em_FTJ'

const supabase = createClient(
  supabaseUrl,
  supabaseKey,
  {
    realtime:{
        transport: WebSocket
    }
  }
)


// LISTAR RECEITAS
app.get('/receitas', async (req, res) => {

  const { data, error } = await supabase
    .from('receitas')
    .select('*')


  if (error) {

    return res.status(500).json(error)
  }

  res.json(data)
})


// CADASTRAR RECEITA
app.post('/receitas', async (req, res) => {

  const {
    nome,
    ingredientes,
    modo_preparo,
    tempo_preparo
  } = req.body


  const { data, error } = await supabase
    .from('receitas')
    .insert([
      {
        nome,
        ingredientes,
        modo_preparo,
        tempo_preparo
      }
    ])
    .select()


  if (error) {

    return res.status(500).json(error)
  }

  res.status(201).json(data)
})


// ATUALIZAR RECEITA
app.patch('/receitas/:id', async (req, res) => {

  const { id } = req.params

  const {
    nome,
    ingredientes,
    modo_preparo,
    tempo_preparo
  } = req.body


  const { data, error } = await supabase
    .from('receitas')
    .update({
      nome,
      ingredientes,
      modo_preparo,
      tempo_preparo
    })
    .eq('id', Number(id))
    .select()


  if (error) {

    return res.status(500).json(error)
  }

  res.json(data)
})


// REMOVER RECEITA
app.delete('/receitas/:id', async (req, res) => {

  const { id } = req.params


  const { error } = await supabase
    .from('receitas')
    .delete()
    .eq('id', id)


  if (error) {

    return res.status(500).json(error)
  }

  res.json({
    mensagem: 'Receita removida com sucesso'
  })
})


// INICIAR SERVIDOR
app.listen(3000, () => {

  console.log('Servidor rodando em http://localhost:3000')
})
