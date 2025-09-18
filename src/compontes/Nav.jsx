import React, { useContext, useEffect } from 'react';
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { Link } from "react-router-dom"; // ✅ import Link
import { dataContext } from '../context/userContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {
  const { input, setInput, cate, setcate, showCart, setShowCart } = useContext(dataContext);

  useEffect(() => {
    const newlist = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    );
    setcate(newlist);
  }, [input]);

  const items = useSelector(state => state.cart);

  return (
    <div className='w-full h-[100px] flex justify-between items-center px-8'>

      {/* Left Icon */}
      <div className='w-[60px] h-[60px] bg-amber-100 flex justify-center items-center rounded-md shadow-xl'>
        <MdFastfood className='w-[30px] h-[30px] text-green-500' />
      </div>

      {/* Search Bar */}
      <form
        className='flex items-center bg-slate-100 w-[400px] h-[60px] px-4 gap-4 rounded-md shadow-xl'
        onSubmit={(e) => e.preventDefault()}
      >
        <IoSearch className='text-green-500 w-[50px]  h-[20px]' />
        <input
          type="text"
          placeholder='Search items...'
          className='bg-transparent outline-none w-full text-sm'
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
      </form>

      {/* Right Section */}
      <div className='flex items-center gap-6'>

        {/* Cart */}
        <div
          className='w-[60px] h-[60px] bg-amber-100 flex justify-center items-center rounded-md shadow-xl relative cursor-pointer'
          onClick={() => setShowCart(true)}
        >
          <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>
            {items.length}
          </span>
          <LuShoppingBag className='w-[30px] h-[30px] text-green-500' />
        </div>

        {/* Login / Register Links */}
        <div className='flex gap-4'>
          <Link to="/login" className="text-green-600 font-semibold hover:underline">Login</Link>
          <Link to="/register" className="text-green-600 font-semibold hover:underline">Register</Link>
        </div>

      </div>
    </div>
  );
}

export default Nav;
