import React, { useContext, useEffect } from 'react';
import Card from '../compontes/card';
import Card2 from '../compontes/card2';
import categories from '../categories';
import { food_items } from '../food';
import { dataContext } from '../context/userContext';
import { RxCross2 } from "react-icons/rx";
import { useSelector } from 'react-redux';

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Home() {
  
  useEffect(() => {
    document.title = "🍽️ Order Now - Food App";
  }, []);

  const { cate, setcate, input, showCart, setShowCart } = useContext(dataContext);

  function filter(category) {
    if (category === "All") {
      setcate(food_items);
    } else {
      const newList = food_items.filter((item) => item.food_category === category);
      setcate(newList);
    }
  }

  const items = useSelector(state => state.cart);

  const subtotal = items.reduce((total, item) => total + item.qty * item.price, 0);
  const deliveryFee = 20;
  const taxes = subtotal * 0.5 / 100;
  const total = Math.floor(subtotal + deliveryFee + taxes);

  return (
    <div className='bg-slate-200 w-full min-h-screen'>

      {/* Category section only when input is empty */}
      {!input && (
        <div className='flex flex-wrap justify-center items-center gap-5 p-6'>
          {categories.map((item, index) => (
            <div
              key={index}
              className='w-[140px] h-[150px] bg-white rounded-md text-black
                flex flex-col justify-center items-center shadow-xl hover:bg-green-200 cursor-pointer
                transition-all duration-200'
              onClick={() => filter(item.name)}
            >
              <div className='text-4xl mb-2'>{item.icon}</div>
              <div className='text-base font-medium'>{item.name}</div>
            </div>
          ))}
        </div>
      )}

      {/* Cards Container */}
      <div className='w-full flex flex-wrap gap-5 justify-center items-center pt-7 pb-7'>
        {cate.length > 0 ? (
          cate.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))
        ) : input ? (
          <div className="text-center text-gray-500 text-xl mt-10">No dish found.</div>
        ) : null}
      </div>

      {/* Side Cart Panel */}
      <div className={`w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 transition-transform duration-300 
         overflow-auto ${showCart ? "translate-x-0" : "translate-x-full"}`}>
        <header className='w-full flex justify-between items-center'>
          <span className='text-green-400 text-[18px] font-semibold'>Order Items</span>
          <RxCross2
            className='w-[30px] h-[30px] text-green-400 font-semibold cursor-pointer hover:text-green-600'
            onClick={() => setShowCart(false)}
          />
        </header>

        {/* Cart Items */}
        <div>
          {items.length > 0 ? (
            items.map((item) => (
              <Card2
                key={item.id}
                name={item.name}
                price={item.price}
                image={item.image}
                id={item.id}
                qty={item.qty}
              />
            ))
          ) : (
            <div className='text-center text-green-500 mt-10 text-lg pt-5'>Empty Cart</div>
          )}
        </div>

        {/* Total Summary */}
        {items.length > 0 && (
          <div className='w-full border-t-2 border-gray-400 mt-7 p-8'>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
              <span className='text-green-500 font-semibold text-lg'>Rs {subtotal} /-</span>
            </div>

            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
              <span className='text-green-500 font-semibold text-lg'>Rs {deliveryFee} /-</span>
            </div>

            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
              <span className='text-green-500 font-semibold text-lg'>Rs {taxes.toFixed(2)} /-</span>
            </div>

            <div className='w-full flex justify-between items-center mt-3'>
              <span className='text-lg text-gray-800 font-bold'>Total</span>
              <span className='text-green-600 font-bold text-lg'>Rs {total.toFixed(2)} /-</span>
            </div>

            <button
              className='w-full p-2 m-3 rounded-lg bg-green-500 text-white hover:bg-green-400 transition-all'
              onClick={() => toast.success("Order Placed Successfully!")}
            >
              Place Order
            </button>
          </div>
        )}
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
}

export default Home;
