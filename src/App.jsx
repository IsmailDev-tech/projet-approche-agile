import { useContext, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { productContext, ProductProvider } from './context/DataContext'
import ListeProduits from './components/listeProduits'
import Produits from './components/Produits'
import { AllProduits } from './data/produits'
function FormProduits() {
    const [formInputs, setFormInputs] = useState({
    nom:"",prix:0,categorie:"",stock:0
  })
  const {ajouterPoduits,produits} = useContext(productContext)
  const lesId = produits.map((e)=>{
    return e.id
  })
  function handleSubmit(e){
    e.preventDefault()
    const produits = {
      id:Math.max(...lesId) + 1,
      nom:formInputs.nom,
      prix:formInputs.prix,
      categorie:formInputs.categorie,
      stock:formInputs.stock,
    }
    ajouterPoduits(produits)
  }

    // هنا دير formInputs و handleSubmit ديالك

    return (
        // هنا دير form
        <form onSubmit={(e) => handleSubmit(e)} style={{marginBottom:"60px"}}>
    <div style={{ display: "grid",gridTemplateColumns: "100px 200px 100px 200px",gap: "10px",alignItems: "center",marginBottom: "15px"}}>
        <span>Nom :</span>
        <input type="text" value={formInputs.nom} onChange={(e) => setFormInputs({...formInputs, nom:e.target.value})}/>

        <span>Prix :</span>
        <input type="text" value={formInputs.prix} onChange={(e) => setFormInputs({...formInputs, prix:e.target.value})}/>

        <span>Categorie :</span>
        <input type="text" value={formInputs.categorie} onChange={(e) => setFormInputs({...formInputs, categorie:e.target.value})}/>

        <span>Stock :</span>
        <input type="text" value={formInputs.stock} onChange={(e) => setFormInputs({...formInputs, stock:e.target.value})}/>
    </div>
    <div style={{position:"relative"}}>
    <input type="submit" value="Ajouter" style={{padding:"6px 92px",position:"absolute",top:"-10px" }}/>
    </div>
</form>
    );
}

function App() {
  
  return (
    <>
    <ProductProvider>
      <FormProduits />
      <ListeProduits />
    </ProductProvider>
    </>
  )
}

export default App
