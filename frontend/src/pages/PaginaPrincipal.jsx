import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../index.css'

function formatMs(ms) {
  if (ms === null) return '--';
  if (ms < 1000) return `${ms} ms`
  return `${(ms / 1000).toFixed(3)} s`
}

function PaginaPrincipal(){
    const [rodando, setRodando] = useState(false)
    const [ultimoTempo, setUltimoTempo] = useState(null)
    const [mensagem, setMensagem] = useState('')
    const [salvando, setSalvando ] = useState(false)
    const inicioRef = useRef(null)
    
function handleIniciar(){
    inicioRef.current = Date.now()
    setRodando(true)
    setMensagem('Contando tempo...')
}
async function handleParar(){
    const agora = Date.now()
    const diff = agora - inicioRef.current
    inicioRef.current = null 
    setRodando(false)
    setUltimoTempo(diff)
    setSalvando(true)
    setMensagem('Salvando tempo')

    try {
        const resposta = await fetch('/registros',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({tempoMs: diff})
            
        })
        
        if (!resposta.ok) throw new Error('Erro no servidor')

            setMensagem(`Salvo! Intervalo de ${formatMs(diff)}`)

    }
    catch (err){
        setMensagem(`Erro: ${err.message}`)
    } finally{
        setSalvando(false)
    }
}

return (
    <div>
        <nav>
            <Link to="/historico">Ver Historico</Link> 
        </nav>

        <h1>Temporizador entre cliques</h1>
        <p>Clique em iniciar, depois em parar para registrar o tempo</p>

        {!rodando && (
            <button onClick={handleIniciar} disabled={salvando}>Iniciar </button>
        )}

        {rodando && (
            <button onClick={handleParar}>Parar </button>
        )}

        <p>{mensagem}</p>
        {ultimoTempo !== null && (
            <p>Último intervalo: <strong>{formatMs(ultimoTempo)}</strong></p>
        )}
    </div>
)
}

export default PaginaPrincipal

