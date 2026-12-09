import React, { useState } from 'react'
import Button from '../Components/Button'
import { Car, DiamondIcon, LucideTruck, Truck, ArrowRight, Heart, Phone, MessageCircle, Clock, LocationEdit, LucideMenu, ChevronDown, ChevronUp, LucideSettings2, Filter,X } from 'lucide-react'
import {Outlet} from 'react-router-dom'

import { motors } from '../data'

function Motors() {

  const filters = [
    {
      id: 1,
      label: "MAKE MODEL",
      input: (
        <select className="w-full  bg-gray-100 px-2 py-3 rounded border border-gray-300 outline-none">
          <option value="">Make Model</option>
          <option value="Toyota">Toyota</option>
          <option value="Nissan">Nissan</option>
          <option value="BMW">BMW</option>
          <option value="Ford">Ford</option>
          <option value="Audi">Audi</option>
        </select>
      ),
    },
    {
      id: 2,
      label: "PRICE",
      input: (
        <div className="flex gap-4 w-full">
          <input type="number" placeholder="Min" className="w-1/2 bg-gray-100  rounded  px-2 py-2 border outline-blue-500" />
          <input type="number" placeholder="Max" className="w-1/2 bg-gray-100 px-2 py-1 border outline-blue-500" />
        </div>
      ),
    },
    {
      id: 3,
      label: "YEAR",
      input: (
        <div className="flex gap-4 w-full">
          <input type="number" placeholder="From" className="w-1/2 bg-gray-100 rounded px-2 py-2 border outline-blue-500" />
          <input type="number" placeholder="To" className="w-1/2 bg-gray-100 px-2 py-2 border outline-blue-500" />
        </div>
      ),
    },
    {
      id: 4,
      label: "KILOMETERS",
      input: (
        <div className="flex gap-4 w-full">
          <input type="number" placeholder="Min km" className="w-1/2 bg-gray-100 px-2 py-2 border outline-blue-500 rounded" />
          <input type="number" placeholder="Max km" className="w-1/2 bg-gray-100 px-2 py-2 border outline-blue-500 rounded" />
        </div>
      ),
    },
    {
      id: 5,
      label: "REGIONAL SPECS",
      input: (
        <div className="flex flex-col gap-2">
          {["GCC", "American", "European", "Japanese"].map((spec) => (
            <label key={spec} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="regionalSpecs" value={spec} />
              <span>{spec}</span>
            </label>
          ))}
        </div>
      ),
    },
    {
      id: 6,
      label: "SELLER TYPE",
      input: (
        <div className="flex flex-col gap-2">
          {["Owner", "Dealer", "Certified Pre-Owned"].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="sellerType" value={type} />
              <span>{type}</span>
            </label>
          ))}
        </div>
      ),
    },
    {
      id: 7,
      label: "FUEL TYPE",
      input: (
        <div className="flex flex-col gap-2">
          {["Petrol", "Diesel", "Hybrid", "Electric"].map((fuel) => (
            <label key={fuel} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="fuelType" value={fuel} />
              <span>{fuel}</span>
            </label>
          ))}
        </div>
      ),
    },
  ];

  const [mobileOpen, setMobileOpen] = useState(false)

  const [openid, setOpenId] = useState(null);
  const toggleId = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }
  return (
    <div className='py-30 h-auto w-full'>
      
            <Outlet/>
      <section className='mt-10'>
        <div className="w-full h-120 relative">
          <img className='w-full h-full object-cover' src="Motors_Hero_Img.avif" alt="" />
          <div className="absolute   top-30 left-5 md:left-10">
            <span className='w-fit   px-5 py-1 rounded font-semibold text-sm bg-blue-700 text-white '>UAE'S #1 AUTO MARKET</span>
            <h1 className='text-xl md:text-5xl  font-bold text-white pt-3'>Find your dream car</h1>
            <h1 className='text-xl md:text-5xl  font-bold text-blue-500 py-3'>driven by passion.</h1>
            <div className="bg-white mt-3 w-[90%] md:w-150 rounded-xl px-4 py-1 md:py-2 gap-5 grid grid-cols-3">
              <input type="text" className='outline-blue-600 px-4 col-span-2' placeholder='Search .....' />
              <Button style={'px-4 py-2 bg-blue-600 rounded cursor-pointer text-white'} label={'Search'} />
            </div>
          </div>


          <div className="absolute py-6 top-110 left-2 overflow-x-auto md:left-10 rounded-xl border border-gray-300 shadow-xl bg-white flex justify-between px-10 gap-10 md:gap-1  w-[95%] mx-auto">
            <div className="flex gap-10">
              <Car className='w-8 h-8 fill-green-500' />
              <Truck className='w-8 h-8 fill-red-500' />
              <DiamondIcon className='w-8 h-8 fill-blue-500' />
              <LucideTruck className='w-8 h-8 fill-yellow-500' />

            </div>
            <div className="">
              <ul className='flex gap-5 '>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>Toyota</li>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>Nissan</li>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>Mercedes</li>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>BMW</li>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>Ford</li>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>Lexus</li>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>Porshe</li>
                <li className='bg-gray-100 font-semibold rounded px-5 py-1 '>Audi</li>
              </ul>
            </div>
          </div>


        </div>
      </section>


      <section className='py-10 grid grid-cols-1 md:grid-cols-4 w-[95%] mx-auto mt-10 '>
        <div onClick={() => setMobileOpen(true)} className="w-[80%] flex md:hidden justify-center border border-gray-300 rounded-xl font-semibold items-center gap-5 mx-auto shadow-2xl mb-5 bg-white px-5 py-3 ">
          <Filter className='w-5 h-5' />
          <h1>Filter & Sort</h1>
        </div>
        <div className="bg-white  hidden md:block h-auto p-5 border border-gray-300 shadow-2xl rounded-xl">
          <div className="">
            <span><LucideSettings2 /></span>
            <p>Filter Cars</p>
          </div>
          <div className="mt-4 ">
            {
              filters.map((f) => {
                const isOpen = openid === f.id
                return (<div key={f.id} className="flex flex-col gap-3 py-4 border-b border-gray-200">
                  <div onClick={() => toggleId(f.id)} className="flex cursor-pointer justify-between items-center">
                    <label className="font-semibold text-sm text-gray-700">{f.label}</label>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> :
                      <ChevronDown className="w-5 h-5 text-gray-500" />}
                  </div>
                  {isOpen && (
                    <div className=" py-3 flex gap-4 rounded">
                      {f.input}
                    </div>
                  )}
                </div>
                )
              })
            }
          </div>
        </div>
        <div className="flex flex-col w-[95%] mx-auto col-span-1 md:col-span-3">
          <div className="flex justify-between">
            <h1 className='text-lg md:text-2xl font-bold font-serif flex gap-4 items-center'><Car className='text-blue-900 font-semibold' />Top Motors</h1>
            <Button label={'View All Projects'} style={'text-blue-800 text-sm md:text-lg flex font-bold  gap-1 md:gap-3'} icon={<ArrowRight className='w-5 h-5 mt-[3px]' />} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-5">
            {motors.map((p) => (
              <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                <img src={p.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                <div className="absolute top-3 left-70 ">
                  <Heart className='cursor-pointer text-gray-700 w-10 h-10 p-2 bg-gray-300 rounded-full' />
                </div>
                <div className="grid opacity-0 group-hover:opacity-100 duration-200 grid-cols-2 absolute gap-10  w-full  top-57  px-5">
                  <Button style={'bg-white hover:text-red-700 cursor-pointer py-2 w-full justify-center flex items-center px-5 py-1 rounded-xl text-sm gap-3'} icon={<Phone className='w-3 h-3  text-red-700' />} label={'Call'} />
                  <Button style={'bg-red-700 hover:bg-red-800 cursor-pointer py-2 justify-center flex items-center px-5 py-1 rounded-xl text-white font-semibold text-sm gap-3'} icon={<MessageCircle className='w-3 h-3' />} label={'Chat'} />
                </div>
                <div className="px-5 py-3 mt-4 overflow-hidden">
                  <div className="flex justify-between">
                    <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-300/40'>{p.category}</h1>
                    <p className='flex items-center text-sm gap-1 font-semibold text-gray-500'><Clock className='w-3 h-3' />{p.time}</p>
                  </div>
                  <h1 className='py-3 font-semibold '>{p.title}</h1>
                  <p className='flex items-center text-gray-400 gap-3 mb-3 text-sm'><LocationEdit className='w-3 h-3 ' />{p.location}</p>
                  <div className="flex  py-4 justify-between border-t border-gray-300">
                    <h1 className='text-red-600 font-bold'>AED {p.price}</h1>
                    <p className='flex items-center text-gray-400 gap-3 text-sm'><LocationEdit className='w-3 h-3 ' />{p.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {mobileOpen && (
        <div className="mt-4 fixed px-4   bg-white inset-0 z-100 w-full h-full top-10  ">
          <div className="flex justify-between px-2 py-10 ">
            <h1 className='text-2xl font-semibold'>Filters</h1>
            <X onClick={()=>setMobileOpen(false)} />
          </div>
          {
            filters.map((f) => {
              const isOpen = openid === f.id
              return (<div key={f.id} className="flex flex-col gap-3 py-4 border-b border-gray-200">
                <div onClick={() => toggleId(f.id)} className="flex cursor-pointer justify-between items-center">
                  <label className="font-semibold text-sm text-gray-700">{f.label}</label>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> :
                    <ChevronDown className="w-5 h-5 text-gray-500" />}
                </div>
                {isOpen && (
                  <div className=" py-3 flex gap-4 rounded">
                    {f.input}
                  </div>
                )}
              </div>
              )
            })
          }
        </div>
      )}
    </div>
  )
}

export default Motors