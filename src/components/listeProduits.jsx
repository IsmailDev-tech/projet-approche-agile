import Produit from "./Produits"
import { useContext} from "react"
import { productContext } from "../context/DataContext"

export default function ListeProduits(){
    const {produits} = useContext(productContext)
    return(
        <>
        {produits.map((e,i)=>{
            return <Produit key={i} id={e.id} nom={e.nom} prix={e.prix} categorie={e.categorie} stock={e.stock}/>
        })}
        </>
    )
}