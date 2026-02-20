import { useState } from "react";
import Card from "./card";

export default function App() {
  const[x, setX] = useState(1)

  return (
    <div>
      {
        x
      }
      <button onClick={()=>setX(x+1)}>+</button>
      <Card
        image={
          "https://static.ferju.com.br/public/ferju/imagens/produtos/blusa-manga-curta-feminina-adulto-lisa-gola-alta-v561m-vila-flor-cappuccino-638a19af3f0df.jpg"
        }
        title={"Blusa"}
        price={"R$ 350"}
      />
      <Card
        image={
          "https://images.tcdn.com.br/img/img_prod/825554/blusa_infantil_menina_girl_elian_3160_1_201bc0bc9ea82874723c74229d29930d.jpg"
        }
        title={"Blusa"}
        price={"R$ 30"}
      />
    </div>
  );
}