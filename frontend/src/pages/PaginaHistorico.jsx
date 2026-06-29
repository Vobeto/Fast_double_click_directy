import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function formatMs(ms){
    if (ms < 1000) return `${ms} ms`
    return `${(ms / 1000).toFixed(3)} s`


}

function formatData(iso){
    const d = new Date(iso)
    return d.toLocaleDateString('pt-br', {day: '2-digit', month: '2-digit', year: 'numeric'})
}

function formatHora(iso){
    const d = new Date (iso)
    return d.toLocaleTimeString('pt-br', {hour: '2-digit', minute : '2-digit', second: '2-digit'})

}

function PaginaHistorico(){
    const [registros, setRegistros] = useState([])
    const [carregamento, setCarregamento] = useState(true)

    const [dataInicio, setDataInicio] = useState('')
    const [dataFim, setDataFim] = useState('')

    const [ ordenarPor, setOrdenarPor] = useState('data')
    const [ordem, setOrdem] = useState('desc')

    useEffect(() => {
        buscar()
    }, [dataInicio, dataFim, ordenarPor, ordem])

    async function buscar(){
        setCarregamento(true)
        try{
            const params = new URLSearchParams({ordenarPor, ordem})
            if (dataInicio) params.append('dataInicio', dataInicio)
            if (dataFim) params.append('dataFim', dataFim)

            const res = await fetch(`/registros?${params}`)
            const data = await res.json()
            setRegistros(data)   
        }   catch (err){
            console.error(err)
        } finally {
            setCarregamento(false)
        }
    }

    function handleSort(campo){
        if(ordenarPor === campo){
            setOrdem(o => o === 'asc' ? 'desc' : 'asc')
        } else{
            setOrdenarPor(campo)
            setOrdem('desc')

        }
    }
    function limparFiltros(){
        setDataInicio('')
        setDataFim('')
        setOrdenarPor('data')
        setOrdem('desc')

    }
    function iconeOrdem(campo){
        if(ordenarPor !== campo) return '↕'
        return ordem === 'asc' ? 'Decre -' : 'Cres -'

    }

    return(
        <div>
            <nav>
                <Link to="/">Pagina Principal</Link>
            </nav>

            <h1>Historico de registros</h1>
        

        <div>
            <label >
                Data Inicio:
                <input type="date" value={dataInicio} 
                onChange={e => setDataInicio(e.target.value)} 
                />
            </label>

            <label >
                Data Fim:
                <input type="date"
                value={dataFim}
                onChange={e => setDataFim(e.target.value)} />
            </label>
            <br />
            <button onClick={limparFiltros}>Limpar Filtros</button>
        </div>

        <div>
            <button onClick={() => handleSort('data')}>
                {iconeOrdem('data')} Ordenar por data
            </button>

            <button onClick={() => handleSort('tempo')}>
                {iconeOrdem('tempo')} Ordenar por intervalo
            </button>

        </div>

        {carregamento ?(
            <p>Carregando...</p>

        ) : registros.length === 0 ? (
            <p>Nenhum registro.</p>
        ) : (
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Intervalo</th>
                        <th>Data</th>
                        <th>Horário</th>

                    </tr>
                </thead>

                <tbody>
                    {registros.map((r, i) => (
                        <tr key={r.id}>
                            <td>{i + 1}</td>
                            <td>{formatMs(r.tempoMs)} </td>
                            <td>{formatData(r.dataHora)}</td>
                            <td>{formatHora(r.dataHora)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )
    
    }
        </div>
    )
}

export default PaginaHistorico