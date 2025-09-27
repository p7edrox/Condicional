import Button from "./evento/Button"

function Celular(){
    function primeiroCelular(){
        console.log(`I30`)
    }
    return(
        <>
            <p>Clique para ver o nome do Celular</p>
            <Button event ={primeiroCarro} text="Celular"/>
        </>
    )
}

export default Celular