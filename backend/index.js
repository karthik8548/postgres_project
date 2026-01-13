const express = require('express')
const { Client } = require('pg')
const cors = require('cors')

let app = express();
app.use(express.json())
app.use(cors())

//*-------CONNECTION FOR DATABASE & SERVER---------------------
let getClient = async () => {
    const client = new Client('postgresql://neondb_owner:npg_loxRBprqE23t@ep-old-grass-ahtx6xa2-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require')
    await client.connect()
    return client
}

//*--------ADD DATA-------------
app.post('/add', async (req, res) => {

    try {
        const note = req.body;
        let client = await getClient()
        addNoteQuery = "insert into notes(id, title, content) values($1, $2, $3)"
        values = [note.id, note.title, note.content]
        await client.query(addNoteQuery, values)
        return res.json({
            msg: "note added"
        })
    } catch (error) {
        return res.json({
            msg: 'internal server error',
        })
    }
})

//*---------FETCH DATA-----------------
app.get('/notes', async (req, res) => {
    try {
        const client = await getClient()
        const selectQuery = "select * from notes"
        const response = await client.query(selectQuery)
        return res.json({
            data: response.rows,
        })
    } catch (error) {
        return res.json({
            data:'internal server error'
        })
    }
})

const PORT = 5000
app.listen(PORT, (err) => {
    if (err) throw err
    console.log(`Server Started at http://localhost:${PORT}`);
})