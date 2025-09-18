import React from 'react';
import image1 from '../assets/1.jpg';
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, Removeitem } from '../redux/cardSlice';

function Card2({name,id,price,image,qty}) {
  const dispatch=useDispatch()
  return (
    <div className='w-full h-[120px] p-2'>
      <div className='w-full h-full bg-white rounded-lg shadow-md flex justify-between items-center px-4'>

        {/* Left: Image + Info */}
        <div className='flex items-center gap-4 w-[70%] h-full'>
          {/* Image */}
          <div className='w-[100px] h-[100px] overflow-hidden rounded-lg'>
            <img src={image} alt="" className='object-cover w-full h-full' />
          </div>

          {/* Name + Qty */}
          <div className='flex flex-col gap-3'>
            <div className='text-lg text-gray-700 font-semibold'>{name}</div>
            <div className='w-[110px] h-[40px] bg-slate-100 flex rounded-lg overflow-hidden shadow font-semibold border-2 border-green-400 text-xl'>
              <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400
               hover:bg-gray-200'onClick={()=>{
                dispatch(DecrementQty(id))
               }}>-</button>



              <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center text-green-400'>{qty}</span>
              <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400
               hover:bg-gray-200'onClick={()=>{
                dispatch(IncrementQty(id))
               }} >+</button>
            </div>
          </div>
        </div>

        {/* Right: Price + Delete */}
        <div className='flex flex-col items-end gap-2'>
          <span className='text-green-500 font-bold text-lg'> Rs {price} /-</span>
          <RiDeleteBin6Line className='text-red-500 text-xl  hover:text-red-700
           cursor-pointer' onClick={()=>dispatch(Removeitem(id))} />
        </div>

      </div>
    </div>
  );
}

export default Card2;
