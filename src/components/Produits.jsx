
import { useContext } from "react"
import { productContext } from "../context/DataContext"
export default function Produit({id,nom,prix,categorie,stock}){
    const {supprimerProduit} = useContext(productContext)
    return(
        <div style={{display:'inline-block',width:"300px",margin:"10px"}}>
        <div style={{backgroundColor:"#0001"}}>
            <div style={{fontSize:"18px"}}>{nom}</div>
            <div style={{}}>
                <div>Prix: {prix}</div>
                <div>Categorie: {categorie}</div>
                <div>Stock : {stock}</div>
                <button onClick={()=>supprimerProduit(id)}>Supprimer</button>
            </div>
        </div>
        </div>
    )
}