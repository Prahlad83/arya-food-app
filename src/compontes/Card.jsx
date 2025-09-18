import React from 'react';
import { useDispatch } from 'react-redux';
import image1 from '../assets/1.jpg';
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { Additem } from '../redux/cardSlice'; // Make sure it's the right path and named export
import { toast } from 'react-toastify'; // ✅ import toast

function Card({ name, image, id, price, type }) {
  const dispatch = useDispatch();

  // ✅ Toast handler
  const handleAdd = () => {
    dispatch(Additem({ id, name, price, image, qty: 1 }));
    toast.success(`${name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      pauseOnHover: true,
    });
  };

  return (
    <div className='w-[280px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-300'>
      <div className='w-full h-[60%] overflow-hidden'>
        <img src={image} alt="Card Image" className='object-cover w-full h-full' />
      </div>

      <div className='text-2xl font-semibold'>{name}</div>

      <div className='w-full flex justify-between items-center'>
        <div className='text-lg font-bold text-green-500'>Rs {price}</div>
        <div className='flex justify-center items-center gap-2 text-green-500'>
          {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
          <span>{type}</span>
        </div>
      </div>

      <button
        className='w-full p-3 rounded-lg bg-green-500 text-white hover:bg-green-400 transition-all'
        onClick={handleAdd} 
      >
        Add to dish
      </button>
    </div>
  );
}

export default Card;
