
import { createContext,useState } from "react";
import { AllProduits } from "../data/produits";
export const productContext = createContext();

export function ProductProvider({children}){

    const [produits,setProduits] = useState(AllProduits);
    const ajouterPoduits = (product) => {
        setProduits([...produits,product])
    }
    const supprimerProduit = (id) => {
        setProduits(produits.filter((e) => e.id !== id))
    }

    return(
        <>
        <productContext.Provider value={{produits,ajouterPoduits,supprimerProduit}}>
                {children}
            </productContext.Provider>
        </>
    )
}
