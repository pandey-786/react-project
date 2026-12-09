
import {createRoot} from "react-dom/client"
import Brain from "./Brain";

function Snap(){
    
    return(
        <Brain/>
    )
}

createRoot(document.getElementById('root')).render(<Snap/>)