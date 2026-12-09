import React, { useState } from 'react'
import Button from '../Components/Button'
import { LucideMenu, Star, ChevronDown, ChevronUp, Heart, Phone, MessageCircle, Clock, LocationEdit } from 'lucide-react';
import { LucideSettings2 ,Filter,X} from 'lucide-react';
const communityFilters = [
    {
        id: 1,
        label: "Subcategory",
        input: (
            <div className="flex gap-2 flex-col w-full">
                {["Carpool", "Lost", "Activities", 'Artist', 'Number Plates'].map((spec) => (
                    <label key={spec} className="flex items-center text-gray-400 gap-2 cursor-pointer">
                        <input type="checkBox" name="regionalSpecs" value={spec} />
                        <span>{spec}</span>
                    </label>
                ))}
            </div>
        ),
    },
    {
        id: 2,
        label: "Price(AED)",
        input: (

            <div className="flex gap-4 w-full">
                <input type="number" placeholder="Min" className="w-1/2 bg-gray-100  rounded  px-2 py-2 border outline-blue-500" />
                <input type="number" placeholder="Max" className="w-1/2 bg-gray-100 px-2 py-1 border outline-blue-500" />
            </div>
        ),
    },
    {
        id: 3,
        label: "Condition",
        input: (
            <div className="flex flex-col gap-2">
                {['New', 'Used', 'Open Box', 'Refurbished'].map((spec) => (
                    <label key={spec} className="flex items-center text-gray-400 gap-2 cursor-pointer">
                        <input type="checkBox" name="regionalSpecs" value={spec} />
                        <span>{spec}</span>
                    </label>
                ))}
            </div>
        ),
    },
    {
        id: 4,
        label: "City",
        input: (

            <div className="">
                {["Dubai", "Abu Dhabi", "Sharjah", 'Ajman', 'Security', 'Property Consultant'].map((spec) => (
                    <label key={spec} className="flex items-center text-gray-400 gap-2 cursor-pointer">
                        <input type="checkBox" name="regionalSpecs" value={spec} />
                        <span>{spec}</span>
                    </label>
                ))}
            </div>
        ),
    },
    {
        id: 5,
        label: "Warrenty",
        input: (

            <div className="">
                {['Yes', 'No', 'Does Not apply'].map((spec) => (
                    <label key={spec} className="flex items-center text-gray-400 gap-2 cursor-pointer">
                        <input type="checkBox" name="regionalSpecs" value={spec} />
                        <span>{spec}</span>
                    </label>
                ))}
            </div>
        ),
    },
];

function Community() {
    const [mobileOpen, setMobileOpen] = useState(false)
const [openid, setOpenId] = useState(null);
const toggleId = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
}
    return (
        <div className='py-10'>
            <section className='mt-20 h-120'>
                <div className="relative h-100">
                    <img className='w-full h-full object-cover ' src="Community_hero-Img.avif" alt="" />
                    <div className='bg-linear-to-b absolute inset-0 from-white/10  to-black' />
                    <div className="absolute top-30 left-0 md:left-20">
                        <h1 className='text-white py-3 max-w-100 md:max-w-full text-center md:text-start font-bold text-lg  md:text-5xl'>Community </h1>
                        <p className='text-white max-w-100 px-5 md:px-0 md:text-start text-center md:max-w-full  font-semibold py-4'>
                            Explore the best deals in Community. Find exactly what you need today.
                        </p>
                        <div className="bg-white px-2 rounded-2xl gap-5 py-1 w-[95%] mx-auto md:w-150 grid grid-cols-1 md:grid-cols-4">
                            <input type="text" placeholder='Search in Mobile' className='border border-none outline-red-400 py-4 px-2 col-span-1 md:col-span-3 rounded-2xl' />
                            <Button label={'Search'} style={'bg-red-500 rounded-2xl text-white font-semibold cursor-pointer py-2 md:py-0    '} />
                        </div>
                    </div>
                </div>
                <div className="relative px-5">
                    <ul className='flex gap-5 overflow-x-auto py-5'>
                        <li className='text-gray-500 py-1 uppercase'>Popular</li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Carpool</li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Last & Found </li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Activities </li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Artist </li>
                    </ul>
                </div>
            </section>

            <section className='mt-10 w-[95%] mx-auto gap-10 grid grid-cols-1 md:grid-cols-5'>
                <div onClick={() => setMobileOpen(true)} className="w-[80%] flex md:hidden justify-center border border-gray-300 rounded-xl font-semibold items-center gap-5 mx-auto shadow-2xl mb-5 bg-white px-5 py-3 ">
                          <Filter className='w-5 h-5' />
                          <h1>Filter & Sort</h1>
                        </div>
                <div className="col-span-1">
                    <div className="bg-white h-220 p-5 border hidden md:block border-gray-300 shadow-2xl rounded-xl">
                        <div className="flex gap-10">
                            <span><LucideSettings2 /></span>
                            <p>Refine Search </p>
                        </div>
                        <div className="mt-4 ">
                            {
                                communityFilters.map((f) => {
                                    const isOpen = openid === f.id
                                    return <div key={f.id} className="flex flex-col gap-3 py-4 border-b border-gray-200">
                                        <div onClick={()=>toggleId(f.id)} className="flex cursor-pointer justify-between items-center">
                                            <label className="font-semibold uppercase text-sm text-gray-700">{f.label}</label>
                                            {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> :
                                                <ChevronDown className="w-5 h-5 text-gray-500" />}
                                        </div>
                                        {isOpen && (
                                            <div className=" py-3 flex gap-4 rounded">
                                                {f.input}
                                            </div>
                                        )}
                                    </div>
                                })
                            }
                        </div>
                    </div>
                </div>
                <div className="col-span-1 md:col-span-4 flex flex-col gap-5">
                    <div className="">
                        <h1 className='text-3xl font-semibold'>Top Picks</h1>
                        <p className='text-sm text-gray-600 py-2'>Curated listings Just for you</p>
                    </div>
                    <div className="w-full flex-col h-100 rounded-2xl flex justify-center items-center bg-white shadow-2xl border border-gray-300 mt-10  ">
                        <LucideSettings2 className='w-15 h-15 bg-gray-100 rounded-full p-4' />
                        <p className='py-2 text-lg md:text-2xl font-bold'>No listing found</p>
                        <p className='text-sm max-w-100 px-5 md:px-0 text-center'>We couldn't find any items in this category right now. Be the first to post!</p>
                        <Button label={'Post an Ad in Mobile Phones'} style={'bg-red-700 px-4 py-2 text-white rounded-xl font-bold my-4 text-xs md:text-sm cursor-pointer'} />
                    </div>

                    <div className="w-full h-100 md:h-80 py-5  bg-linear-to-r from-gray-800 to-gray-100 mt-5 rounded-2xl">
                        <div className="flex flex-col md:flex-row  justify-between w-full h-full items-center px-10">   
                            <div className="">
                                <span className='px-3 py-1 border border-gray-500 font-bold text-white rounded-full '>Verified Sellers</span>
                                <h1 className='py-2 text-2xl font-semibold text-white'>Safe & Secure Trading</h1>
                                <p className='text-sm text-gray-300 max-w-100 py-2'>Join the UAE's most trusted marketplace. We verify users so you can trade with confidence.</p>
                                <Button label={'Learn More'} style={'px-4 py-3 bg-white text-black mt-3 rounded-xl w-full md:w-fit font-semibold cursor-pointer'} />
                            </div>
                            <div className="">
                                <Star className='w-25 h-25 text-none icon_animation' />
                            </div>
                        </div>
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
                      communityFilters.map((f) => {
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

export default Community