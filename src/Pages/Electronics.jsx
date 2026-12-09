import React,{useState} from 'react'
import Button from '../Components/Button'
import { LucideMenu, ChevronDown, Heart, Phone,ChevronUp, MessageCircle, Clock, LocationEdit, LucideSettings2 ,Filter,X} from 'lucide-react';
function Electronics() {

    const electricFilters = [
        {
            id: 1,
            label: "Subcategory",
            input: (
                <div className="flex gap-2 flex-col w-full">
                    {["Computers & Laptops", "TV & Audio", "Cameras", 'Video Games', 'Home Appliance'].map((spec) => (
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
    const electronicPicks = [
        {
            img: 'recommanded_Image2.avif',
            category: 'Electronics',
            time: '3 Hours Ago',
            title: 'Sony PlayStation 5',
            location: "Sharjah",
            price: '1800'
        },
        {
            img: 'Trending_forth_img.avif',
            category: 'Electronics',
            time: 'Today',
            title: 'Rolex Submariner Date-2024 Unworn',
            location: "DIFC Dubai",
            price: '45000'
        },
        {
            img: 'Trending_third_img.avif',
            category: 'Electronics',
            time: '4 Hours ago',
            title: 'Gaming PC RTX 4090 Full Setup ',
            location: "Downtown",
            price: '12,500'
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
                    <img className='w-full h-full object-cover ' src="Electronic_Hero_Section_img.avif" alt="" />
                    <div className='bg-linear-to-b absolute inset-0 from-white/10  to-black' />
                    <div className="absolute top-30 left-0 md:left-20">
                        <h1 className='text-white max-w-100 md:max-w-auto  text-center text-2xl md:text-start py-3 font-bold md:text-5xl'>Electronics</h1>
                        <p className='text-white max-w-90 md:max-w-auto px-3  text-center font-semibold md:text-start py-4'>Explore the best deals in Electronics. Find exactly what you need today.</p>
                        <div className="bg-white px-2 rounded-2xl gap-5 py-1
                        w-[95%] mx-auto md:w-150 grid grid-cols-1 md:grid-cols-4 ">
                            <input type="text" placeholder='Search in Electronic' className='border border-none outline-red-400 py-2 md:py-4 px-2 col-span-1 md:col-span-3 rounded-2xl' />
                            <Button label={'Search'} style={'bg-red-500 rounded-2xl text-white py-2 md:py-auto font-semibold cursor-pointer'} />
                        </div>
                    </div>
                </div>
                <div className="relative px-5">
                    <ul className='flex gap-5 overflow-x-auto py-5'>
                        <li className='text-gray-500 whitespace-nowrap py-1 uppercase'>Popular</li>
                        <li className='px-3 py-1 whitespace-nowrap rounded-full bg-gray-100 border border-gray-600 text-gray-800'>Computers & Laptops</li>
                        <li className='px-3 py-1 whitespace-nowrap rounded-full bg-gray-100 border border-gray-600 text-gray-800'>TV & Audio </li>
                        <li className='px-3 py-1 whitespace-nowrap rounded-full bg-gray-100 border border-gray-600 text-gray-800'>Cameras </li>
                        <li className='px-3 py-1 whitespace-nowrap rounded-full bg-gray-100 border border-gray-600 text-gray-800'>Video Games </li>
                        <li className='px-3 py-1 whitespace-nowrap rounded-full bg-gray-100 border border-gray-600 text-gray-800'>Home Appliances </li>
                    </ul>
                </div>
            </section>


            <section className='mt-10 w-[95%] mx-auto gap-10 grid grid-cols-1 md:grid-cols-5'>
                <div onClick={() => setMobileOpen(true)} className="w-[80%] flex md:hidden justify-center border border-gray-300 rounded-xl font-semibold items-center gap-5 mx-auto shadow-2xl mb-5 bg-white px-5 py-3 ">
                          <Filter className='w-5 h-5' />
                          <h1>Filter & Sort</h1>
                        </div>
                <div className="col-span-1">
                    <div className="bg-white h-150 hidden md:block p-5 border border-gray-300 shadow-2xl rounded-xl">
                        <div className="flex gap-10">
                            <span><LucideSettings2 /></span>
                            <p>Refine Search </p>
                        </div>
                        <div className="mt-4 ">
                            {
                                electricFilters.map((f) => {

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
                    <div className="grid mt-10 grid-cols-1 md:grid-cols-3 gap-5">
                        {electronicPicks.map((t) => (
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
                                        <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-300/40'>{t.category}</h1>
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
                </div>
            </section>
            
                  {mobileOpen && (
                    <div className="mt-4 fixed px-4   bg-white inset-0 z-100 w-full h-full top-10  ">
                      <div className="flex justify-between px-2 py-10 ">
                        <h1 className='text-2xl font-semibold'>Filters</h1>
                        <X onClick={()=>setMobileOpen(false)} />
                      </div>
                      {
                        electricFilters.map((f) => {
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

export default Electronics