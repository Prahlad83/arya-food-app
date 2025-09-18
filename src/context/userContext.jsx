import { createContext, useState } from 'react';
import { food_items } from '../food';

// 1. Create context
export const dataContext = createContext();

function UserContextProvider({ children }) {

  // 2. useState calls must be inside the function body
  const [input, setInput] = useState(""); // for search input
  const [cate, setcate] = useState(food_items); // for full food items list
  const [showCart,setShowCart]=useState(false)

  // 3. Provide both values to children
  return (
    <dataContext.Provider value={{ input, setInput, cate, setcate,showCart,setShowCart }}>
      {children}
    </dataContext.Provider>
  );
}

export default UserContextProvider;
