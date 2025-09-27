import Button from "./evento/Button"

function Jogo(){
    function primeiraJogo(){
        console.log(`Jogo`)
    }
    return(
        <>
            <p>Clique para ver a Jogo</p>
            <Button event ={primeiraJogo} text="Jogo"/>
        </>
    )
}

export default Jogo