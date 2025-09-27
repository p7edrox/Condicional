import Button from "./Festa/Button"

function Evento(){
    function primeiroFesta(){
        console.log(`primeiro Festa`)
    }
    return(
        <>
            <p>Clique para disparar um Festa</p>
            <Button event ={primeiroFesta} text="Primeiro Disparo"/>
        </>
    )
}

export default Festa