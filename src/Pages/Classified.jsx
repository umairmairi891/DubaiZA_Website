import React, { useState } from 'react'
import Button from '../Components/Button';
import {
    LucideSettings2, ChevronDown, ChevronUp, Heart, Phone, MessageCircle, Clock, LocationEdit, Star, X,Filter
} from 'lucide-react';
function Classified() {
    const classifiedFilters = [
        {
            id: 1,
            label: "Subcategory",
            input: (
                <div className="flex gap-2 flex-col w-full">
                    {["Pets ", "Business For Sale", "Tickets", 'Books', 'Musical Instruments'].map((spec) => (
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
    const classifiedPicks = [

        {
            img: 'recommanded_Image3.avif',
            category: 'Pets',
            time: '4 Hours Ago',
            title: 'British Shorthair Kitten',
            location: "Mirdif",
            price: '2500'
        },
    ]
    
      const [mobileOpen, setMobileOpen] = useState(false)
    const [openid, setOpenId] = useState(null);
    const toggleId = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    }
    return (
        <div className='py-10'>
            <section className='mt-20 h-120'>
                <div className="relative h-100">
                    <img className='w-full h-full object-cover ' src="Classified_hero_img.avif" alt="" />
                    <div className='bg-linear-to-b absolute inset-0 from-white/10  to-black' />
                    <div className="absolute top-30 left-0 md:left-20">
                        <h1 className='text-white py-3 max-w-100 md:max-w-full text-center md:text-start font-bold text-lg  md:text-5xl'>Classifieds </h1>
                        <p className='text-white max-w-100 px-5 md:px-0 md:text-start text-center md:max-w-full  font-semibold py-4'>
                            Explore the best deals in Classifieds. Find exactly what you need today.
                        </p>
                        <div className="bg-white px-2 rounded-2xl gap-5 py-1 w-[95%] mx-auto md:w-150 grid grid-cols-1 md:grid-cols-4  ">
                            <input type="text" placeholder='Search in Classified...' className='border border-none outline-red-400 py-4 px-2 col-span-1 md:col-span-3 rounded-2xl' />
                            <Button label={'Search'} style={'bg-red-500 rounded-2xl text-white font-semibold cursor-pointer py-2 md:py-0'} />
                        </div>
                    </div>
                </div>
                <div className="relative px-5">
                    <ul className='flex gap-5  py-5 overflow-x-auto'>
                        <li className='text-gray-500 py-1 uppercase'>Popular</li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800  '>Pets</li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Business for Sale </li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Tickets </li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Books </li>
                        <li className='px-3 py-1 rounded-full bg-gray-100 border border-gray-600 text-gray-800 whitespace-nowrap'>Musical Instruments </li>
                    </ul>
                </div>
            </section>

            <section className='mt-10 w-[95%] mx-auto gap-10 grid grid-cols-1 md:grid-cols-5'>
                <div onClick={() => setMobileOpen(true)} className="w-[80%] flex md:hidden justify-center border border-gray-300 rounded-xl font-semibold items-center gap-5 mx-auto shadow-2xl mb-5 bg-white px-5 py-3 ">
                          <Filter className='w-5 h-5' />
                          <h1>Filter & Sort</h1>
                        </div>
                <div className="col-span-1">
                    <div className="bg-white h-250 p-5 hidden md:block border border-gray-300 shadow-2xl rounded-xl">
                        <div className="flex gap-10">
                            <span><LucideSettings2 /></span>
                            <p>Refine Search </p>
                        </div>
                        <div className="mt-4 ">
                            {
                                classifiedFilters.map((f) => {

                                    const isOpen = openid === f.id
                                    return <div key={f.id} className="flex flex-col gap-3 py-4 border-b border-gray-200">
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

                    <div className="grid mt-5 grid-cols-1 md:grid-cols-3 gap-5">
                        {classifiedPicks.map((t) => (
                            <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                                <img src={t.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                                <div className="absolute top-3 left-78 ">
                                    <Heart className='cursor-pointer text-gray-700 w-10 h-10 p-2 bg-gray-300 rounded-full' />
                                </div>
                                <div className="grid opacity-0 group-hover:opacity-100 duration-200 grid-cols-2 absolute gap-10  w-full  top-57  px-5">
                                    <Button style={'bg-white hover:text-red-700 cursor-pointer py-2 w-full justify-center flex items-center px-5 py-1 rounded-xl text-sm gap-3'} icon={<Phone className='w-3 h-3  text-red-700' />} label={'Call'} />
                                    <Button style={'bg-red-700 hover:bg-red-800 cursor-pointer py-2 justify-center flex items-center px-5 py-1 rounded-xl text-white font-semibold text-sm gap-3'} icon={<MessageCircle className='w-3 h-3' />} label={'Chat'} />
                                </div>
                                <div className="px-5 py-3 overflow-hidden">
                                    <div className="flex justify-between">
                                        <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-100/40'>{t.category}</h1>
                                        <p className='flex items-center text-sm gap-1 font-semibold text-gray-500'><Clock className='w-3 h-3' />{t.time}</p>
                                    </div>
                                    <h1 className='py-3 font-semibold '>{t.title}</h1>
                                    <p className='flex items-center text-gray-400 gap-3 mb-3 text-sm'><LocationEdit className='w-3 h-3 ' />{t.location}</p>
                                    <div className="flex  py-4 justify-between border-t border-gray-300">
                                        <h1 className='text-red-600 font-bold'>AED {t.price}</h1>
                                        <p className='flex items-center text-gray-400 gap-3 text-sm'><LocationEdit className='w-3 h-3 ' />{t.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="w-full h-100 md:h-80 bg-linear-to-r from-gray-800 to-gray-100 mt-5 rounded-2xl">
                        <div className="flex flex-col md:flex-row py-5 justify-between w-full h-full items-center px-10">
                            <div className="">
                                <span className='px-3 py-1 border border-gray-500 font-bold text-white rounded-full '>Verified Sellers</span>
                                <h1 className='py-2 text-2xl font-semibold text-white'>Safe & Secure Trading</h1>
                                <p className='text-sm text-gray-300 max-w-100 py-2'>Join the UAE's most trusted marketplace. We verify users so you can trade with confidence.</p>
                                <Button label={'Learn More'} style={'px-4 py-3 bg-white text-black mt-3 rounded-xl font-semibold w-full md:w-fit cursor-pointer'} />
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
                        classifiedFilters.map((f) => {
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

export default Classified