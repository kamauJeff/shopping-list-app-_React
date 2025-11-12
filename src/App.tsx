import {useState} from "react";

interface Item{
  name: string;
  quantity: number;
  price: number;
}

function App() {
    const [item, setItem]=useState("");
    const [quantity, setQuantity] = useState<number>(1);
    const [price, setPrice] = useState<number>(0);
    const [allItems, setAllItems]=useState<Item[]>([])
    const [error, setError] = useState("")
  
    
    function handleAddItem(ev: React.MouseEvent<HTMLButtonElement>) {
      ev.preventDefault();
      if (item === "" || quantity<=0 || price<=0) {
        setError("please pick an Item, quantity and price");
        return;
      }
      setAllItems((prevItems) =>[
        ...prevItems, {name: item, quantity, price }
      ]);
      setItem("");
      setQuantity(1);
      setPrice(0);
      setError("");
    }

    const grandTotal = allItems.reduce(
      (total, curr) => total + curr.quantity * curr.price, 0
    );
      
    return(
      <div>
        <form>
          <input
           type= "text"
           placeholder="Item e.g Sugar"
           value = {item}
           onChange = {(e) => setItem(e.target.value)}
           />
           <input
           type="number"
           placeholder="Quantity"
           value={quantity}
           onChange={(e) => setQuantity(Number(e.target.value))}
           />
           <input
           type="number"
           placeholder="Price per item"
           value={price}
           onChange={(e) => setPrice(Number(e.target.value))}
            />
          <button onClick={handleAddItem}>Add Item</button>
        </form>
        {error && <p style={{ color: "red"}}>{error}</p>}
        <div>
          {
            allItems.map((currItem, idx) =>(
               <h3 key={idx}>
                {currItem.name} - Qty: {currItem.quantity}, Price: {currItem.price} {" "}, Subtotal: {currItem.quantity * currItem.price}

               </h3>
            ))}
        </div>
        <h2>Grand Total: {grandTotal}</h2>
      </div>
    );

  
}

export default App;

