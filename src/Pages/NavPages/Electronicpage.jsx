import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { LucideMenu, ChevronDown, Heart, Phone, ChevronUp, MessageCircle, Clock, LocationEdit, LucideSettings2, Filter, X, Search } from 'lucide-react';
import Button from '../../Components/Button';
import Breadcrumbs from '../Navbar/BreadCrumbs';
function Electronicpage() {
    const filters = [
        {
            id: 1,
            label: "Category",
            input: (
                <ul className='flex flex-col gap-5 w-full'>
                    <li >Motors</li>
                    <li>Property</li>
                    <li>Jobs</li>
                    <li className='bg-red-200 rounded-xl px-5 py-2'>Electronics</li>
                    <li>Gardan</li>
                    <li>Mobile</li>
                </ul>
            ),
        },
        {
            id: 2,
            label: "location",
            input: (
                <div className="flex gap-4 w-full">
                    <input type="text" placeholder="City or Region" className="w-full bg-gray-100  rounded  px-2 py-2 border outline-blue-500" />
                </div>
            ),
        },
        {
            id: 3,
            label: "Price Range",
            input: (
                <div className="flex gap-4 w-full">
                    <input type="number" placeholder="AED MIN" className="w-1/2 bg-gray-100 rounded px-2 py-2 border outline-blue-500" />
                    <input type="number" placeholder="AED MAX" className="w-1/2 bg-gray-100 px-2 py-2 border outline-blue-500" />
                </div>
            ),
        },

        {
            id: 4,
            label: "Condition",
            input: (
                <div className="flex flex-col gap-2">
                    {["New", "Used", "Refurbished"].map((spec) => (
                        <label key={spec} className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="regionalSpecs" value={spec} />
                            <span>{spec}</span>
                        </label>
                    ))}
                </div>
            ),
        },
        {
            id: 5,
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
    ];
    const [mobileOpen, setMobileOpen] = useState(false)
    const [openid, setOpenId] = useState(null);
    const toggleId = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    }
    return (
        <div className='py-25'>
            <Breadcrumbs/>
            <section className='mt-20 w-[95%] mx-auto gap-10 grid grid-cols-1 md:grid-cols-5'>
                <div onClick={() => setMobileOpen(true)} className="w-[80%] flex md:hidden justify-center border border-gray-300 rounded-xl font-semibold items-center gap-5 mx-auto shadow-2xl mb-5 bg-white px-5 py-3 ">
                    <Filter className='w-5 h-5' />
                    <h1>Filter & Sort</h1>
                </div>
                <div className="col-span-1">
                    <div className="bg-white h-auto hidden md:block p-5 border border-gray-300 shadow-2xl rounded-xl">
                        <div className="flex gap-10">
                            <span><LucideSettings2 /></span>
                            <p>Refine Search </p>
                        </div>
                        <div className="mt-4 ">
                            {
                                filters.map((f) => {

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
                    <div className="bg-white p-5 flex flex-col shadow-2xl border border-gray-400 rounded-xl">
                        <div className="">
                            <h1 className='text-lg md:text-2xl font-bold py-4'>Electronic</h1>
                            <p>Find the best deals in UAE, updated daily.</p>
                            <div className="flex mt-4 items-center justify-between">
                                <span>0 Result Found</span>
                                <Button label={'Newest Listed'} style={'px-2 md:px-5 text-xs md:text-sm bg-gray-100 cursor-pointer py-2 rounded-xl border border-gray-400'} />
                            </div>
                        </div>
                    </div>


                    <div className="w-full flex-col h-100 rounded-2xl flex justify-center items-center bg-white shadow-2xl border border-gray-300 mt-10 ">
                        <Search className='w-15 h-15 bg-gray-100 rounded-full p-4' />
                        <p className='py-2 text-lg md:text-2xl font-bold'>No results found</p>
                        <p className='text-sm px-5 md:px-0 max-w-100 text-center'>We couldn't find any items matching your search criteria. Try adjusting your filters or browse all categories.</p>
                        <Button label={'Browse all Category'} style={'bg-red-700 text-xs md:text-sm px-4 py-2 text-white rounded-xl font-bold my-4 cursor-pointer'} />
                    </div>

                </div>
            </section>
            {mobileOpen && (
                <div className="mt-4 fixed px-4   bg-white inset-0 z-100 w-full h-full top-10  ">
                    <div className="flex justify-between px-2 py-10 ">
                        <h1 className='text-2xl font-semibold'>Filters</h1>
                        <X onClick={() => setMobileOpen(false)} />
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

export default Electronicpage;