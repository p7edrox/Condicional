import Button from "./evento/Button"

function Fifa(){
    function primeiraFifa(){
        console.log(`Gios`)
    }
    return(
        <>
            <p>Clique para ver o nome da Fifa</p>
            <Button event ={primeiraFifa} text="Fifa"/>
        </>
    )
}

export default Fifa