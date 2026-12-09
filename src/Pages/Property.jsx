import React, { useState } from 'react'
import Button from '../Components/Button';
import { ArrowRight, Heart, Phone, MessageCircle, Clock, LocationEdit, LucideMenu, ChevronDown, Building2, ChevronUp, BuildingComplex, HomeIcon, Key, Link, LucideSettings2, Filter, X } from 'lucide-react';
import { property } from '../data'
function Property() {
    const list = ['Buy', 'Rent', 'New Project'];
    const [filter, setFilter] = useState('Buy');

    const propertyApartments = [
        {
            icon: <Key className='text-yellow-500  w-12 h-12 bg-pink-100 p-3 rounded-xl' />,
            title: 'Property For Rent',
            subtitle: 'Find your next home',
            list: ['Apartments', 'Villas', 'Short Term', 'Commercial For Rent',],
        },
        {
            icon: <HomeIcon className='text-blue-600  w-12 h-12 bg-blue-100 p-3 rounded-xl' />,
            title: 'Property For Sale',
            subtitle: 'Invest in your future ',
            list: ['Apartments', 'Villas', 'Short Term', 'Commercial For Rent',],
        },
        {
            icon: <Building2 className='text-green-700 w-12 h-12 bg-green-100 p-3 rounded-xl' />,
            title: 'New Projects',
            subtitle: 'Find your next home',
            list: ['Apartments', 'Villas', 'Short Term', 'Commercial For Rent',],
        },
    ]

    const propertyFilters = [
        {
            id: 1,
            label: "Property Type",
            input: (

                <div className="flex flex-col gap-2">
                    {["Apartment", "Villa", "Townhouse", "Penthouse", 'Hotel Apartment'].map((spec) => (
                        <label key={spec} className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="regionalSpecs" value={spec} />
                            <span>{spec}</span>
                        </label>
                    ))}
                </div>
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
            label: "Bed Rooms",
            input: (
                <div className="">
                    <ul className='flex gap-5 flex-wrap'>
                        {['Studio', '1', '2', '3', '4', '5+'].map((s) => (
                            <li className='bg-white border cursor-pointer hover:border-red-500 hover:bg-pink-200/50 border-gray-500 px-3 rounded-lg '>{s}</li>
                        ))}
                    </ul>
                </div>
            ),
        },
        {
            id: 4,
            label: "BathRooms",
            input: (

                <div className="">
                    <ul className='flex gap-5 flex-wrap'>
                        {['1', '2', '3', '4', '5+'].map((s) => (
                            <li className='bg-white border cursor-pointer hover:border-red-500 hover:bg-pink-200/50 border-gray-500 px-3 rounded-lg '>{s}</li>
                        ))}
                    </ul>
                </div>
            ),
        },
        {
            id: 5,
            label: "Area (SQFT)",
            input: (
                <div className="flex gap-4 w-full">
                    <input type="number" placeholder="Min Sqft" className="w-1/2 bg-gray-100  rounded  px-2 py-2 border outline-blue-500" />
                    <input type="number" placeholder="Max Sqft" className="w-1/2 bg-gray-100 px-2 py-1 border outline-blue-500" />
                </div>
            ),
        },
        {
            id: 6,
            label: "Furnishing",
            input: (

                <div className="flex flex-col gap-2">
                    {["Furnished", "Unfurnshied", "Partly Furnished"].map((spec) => (
                        <label key={spec} className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="regionalSpecs" value={spec} />
                            <span>{spec}</span>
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
        <div className='py-10'>
            <div className="mt-28">
                <div className="h-130 md:h-150 relative">
                    <img src='Property_Hero_Img.avif' className='w-full brightness-50 h-full object-cover' alt="" />
                    <div className="absolute top-40 left-0 md:left-120">
                        <h1 className='text-2xl md:text-6xl text-center max-w-100  md:max-w-full text-white font-bold '>Find your  <span className='text-red-500'>perfect home</span></h1>
                        <p className='text-white max-w-150 font-semibold mt-5 text-center'>Discover the best apartments, villas, and townhouses in Dubai and across the UAE.</p>
                        <div className="bg-white w-[95%] mx-auto md:w-full p-3 mt-5 rounded-2xl">
                            <div className="">
                                <ul className='flex  gap-10 bg-gray-100 px-2 rounded-2xl py-1 w-fit'>
                                    {list.map((l) => (
                                        <li onClick={() => setFilter(l)} className={`cursor-pointer whitespace-nowrap px-4 py-1 rounded-2xl ${l === filter ? 'bg-white' : 'bg-gray-100'}`}>{l}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-4 w-full gap-5 grid grid-cols-3">
                                <input type="text" className='px-4 outline-red-600 py-3 bg-gray-100 rounded-2xl col-span-2' placeholder='City,Community or Building ' />
                                <Button label={'Serach'} style={'px-4 py-2 bg-red-600 rounded-2xl text-white cursor-pointer font-bold'} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid  grid-cols-1 md:grid-cols-3 px-2 md:px-10 mt-10 gap-10 ">
                    {propertyApartments.map((a) => (
                        <div className="border border-gray-200 p-5 rounded-2xl shadow">
                            <div className="flex items-center gap-5">
                                <div className="">{a.icon}</div>
                                <div className="">
                                    <h1 className='text-xl font-bold'>{a.title}</h1>
                                    <p className=' text-gray-600 font-[Lato]'>{a.subtitle}</p>
                                </div>
                            </div>
                            <div className="py-5 ">
                                <ul className='flex flex-col gap-5'>
                                    {a.list.map((li) => (
                                        <li className='hover:bg-pink-200/50 cursor-pointer hover:text-red-700 flex items-center justify-between group rounded-2xl px-3 py-2'>{li}<ArrowRight className='opacity-0 group-hover:opacity-50 w-5 h-5' /></li>
                                    ))}
                                </ul>
                            </div>
                            <Button style={'w-full font-semibold border border-gray-300 rounded-xl cursor-pointer  py-3 hover:bg-pink-200/50 hover:text-red-700'} label={'View All Properties'} />
                        </div>
                    ))}
                </div>
                <div className="mt-10 w-[95%] mx-auto">
                    <div className="bg-white shadow-2xl rounded-2xl border border-gray-400 px-5 py-4 flex justify-between items-center">
                        <div className="flex gap-5 items-center">
                            <BuildingComplex className='w-12 h-12 bg-blue-200/50 p-3 rounded-2xl text-blue-600' />
                            <div className="">
                                <h1 className='text-2xl font-semibold '>Commercial Properties</h1>
                                <p className='text-gray-500 text-sm py-1'>Office, Warehouses, Shops & Labour Camps</p>
                            </div>
                        </div>
                        <div className="">
                            <Button label={'Browse Commercial'} style={'flex text-blue-600 gap-3 items-center font-semibold'} icon={<ArrowRight className='w-5 h-5' />} />
                        </div>
                    </div>
                </div>
            </div>
            <section className='mt-10 w-[95%] mx-auto gap-10 grid grid-cols-1 md:grid-cols-4 '>
                <div onClick={() => setMobileOpen(true)} className="w-[80%] flex md:hidden justify-center border border-gray-300 rounded-xl font-semibold items-center gap-5 mx-auto shadow-2xl mb-5 bg-white px-5 py-3 ">
                    <Filter className='w-5 h-5' />
                    <h1>Filter & Sort</h1>
                </div>
                <div className=" ">
                    <div className="bg-white h-280 hidden md:block  p-5 border border-gray-300 shadow-2xl rounded-xl">
                        <div className="">
                            <span><LucideSettings2 /></span>
                            <p>Filter </p>
                        </div>
                        <div className="mt-4 ">
                            {
                                propertyFilters.map((f) => {
                                    const isOpen = openid === f.id
                                    return (<div key={f.id} className="flex flex-col gap-3 py-4 border-b border-gray-200">
                                        <div onClick={() => toggleId(f.id)} className="flex cursor-pointer justify-between items-center">
                                            <label className="font-semibold uppercase text-sm text-gray-700">{f.label}</label>
                                            {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> :
                                                <ChevronDown className="w-5 h-5 text-gray-500" />}
                                        </div>
                                        {isOpen && (
                                            <div className=" py-3 flex gap-4 rounded">
                                                {f.input}
                                            </div>
                                        )}
                                    </div>)
                                })
                            }
                        </div>
                    </div>
                </div>
                <div className="col-span-3">
                    <div className="">
                        <h1 className='text-2xl font-semibold'>Premium Properties</h1>
                        <p className='text-gray-500'>Exclusive homes curated for you.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-5">
                        {property.map((p) => (
                            <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                                <img src={p.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                                <div className="absolute top-3 left-75 ">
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
                        propertyFilters.map((f) => {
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

export default Property;