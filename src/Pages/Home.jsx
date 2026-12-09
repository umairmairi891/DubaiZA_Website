import { ArrowRight, Car, ChevronDown, HomeIcon, LocationEdit, LucideShoppingBag, Search, StickyNoteCheck, Users, Clock, X, Heart, Phone, MessageCircle, LucideHome, User, NotebookDot, Building2, Plus } from 'lucide-react'
import React, { useState } from 'react'
import Button from '../Components/Button'
import { trending, Projects,motors , property, recommendation} from '../data'
function Home() {
  const [color, setcolor] = useState(false)
  const [inputvalue, setInputValue] = useState('')
  const heroLinks = [
    { label: "All", icon: <Search /> },
    { label: "Motors", icon: <Car /> },
    { label: "Property", icon: <HomeIcon /> },
    { label: "Jobs", icon: <LucideShoppingBag /> },
    { label: "Classified", icon: <StickyNoteCheck /> },
    { label: "Community", icon: <Users /> },
  ]

  const [filter,setFilter]=useState('All');

  return (
    <div className='pt-40  w-[99%] '>
      <section className='w-full  h-100'>
        <div className="relative  bg-linear-to-l w-full h-auto  md:h-100  from-black/10 to-gray-500">
          <img className=' w-full  h-full object-cover' src="Hero_img.avif" alt="hero" />
          <div className=" absolute inset-0 bg-linear-to-r h-100  from-black to-black/50" />
          <div className="absolute w-[90%] mx-auto md:w-full  top-[20%] left-5  md:left-[1%]">
            <h1 className='text-lg max-w-100 md:max-w-full md:text-4xl text-white text-center font-bold'>The Marketplace for <span className='text-red-400'>Everything</span></h1>
            <p className='text-lg md:text-xl mt-5 max-w-100  md:max-w-full  text-center text-white'>Buy, sell, and find anything from cars and homes to jobs and services.</p>
            <div className='w-[95%] md:w-250 mx-auto  gap-5 mt-2 md:mt-10 rounded-2xl bg-white p-5'>
              <div className="flex ">
                <span className='uppercase mr-3 hidden md:flex'>Searching In:</span>
                <ul className=' ml-0 md:ml-4 flex gap-10 overflow-x-auto scrollbar'>
                  {
                    heroLinks.map((h) => (
                      <li key={h.label} onClick={()=>setFilter(h.label)} className={`flex  cursor-pointer ${h.label==filter ? 'text-red-600' : 'text-black'} items-center gap-2 font-semibold`}><span>{h.icon}</span>{h.label}</li>
                    ))
                  }

                </ul>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 mt-5 gap-5 ">
                <div className="col-span-1 md:col-span-2">
                  <div className="grid grid-cols-3 py-1 items-center justify-between   border rounded-xl border-gray-200 px-3 gap-3">
                    <div className="flex col-span-2 gap-3 items-center justify-start">
                      <Search />
                      <input value={inputvalue} onChange={(e) => setInputValue(e.target.value)} className='py-1 md:py-3 border-none outline-none' type="text" placeholder='Search For Anything' />
                    </div>
                    <div className="px-5 flex items-end justify-end">
                      {inputvalue.length > 0 ? <X className='cursor-pointer ' onClick={() => setInputValue('')} /> : ''}
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="flex py-1 items-center border rounded-xl border-gray-200 px-3 gap-5 justify-around">
                    <LocationEdit />
                    <select className='py-1 md:py-3 cursor-pointer border-none outline-none' name="" id="">
                      <option value="">All Cities</option>
                    </select>
                  </div>
                </div>
                <div className="">
                  <Button style={'bg-red-600 py-2 md:py-4 px-10 cursor-pointer text-white rounded-lg'} label={'Search'} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className='py-10 w-[95%] mx-auto'>
        <div className="">
          <div className="flex justify-between items-center">
            <div className="">
              <h1 className='font-bold text-xl font-serif'>Trending Today</h1>
            </div>
            <Button style={'flex items-center cursor-pointer gap-3 text-red-500 font-semibold'} label={'View All'} icon={<ArrowRight className='w-5 h-5' />} />
          </div>
          <div className="grid mt-10 grid-cols-1 md:grid-cols-4 gap-5">
            {trending.map((t) => (
              <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                <img src={t.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                <div className="absolute top-3 left-78 ">
                  <Heart className='cursor-pointer text-gray-700 w-10 h-10 p-2 bg-gray-300 rounded-full'/>
                </div>
                <div className="grid opacity-0 group-hover:opacity-100 duration-200 grid-cols-2 absolute gap-10  w-full  top-57  px-5">
                  <Button style={'bg-white hover:text-red-700 cursor-pointer py-2 w-full justify-center flex items-center px-5 py-1 rounded-xl text-sm gap-3'} icon={<Phone className='w-3 h-3  text-red-700'/>} label={'Call'}/>
                  <Button style={'bg-red-700 hover:bg-red-800 cursor-pointer py-2 justify-center flex items-center px-5 py-1 rounded-xl text-white font-semibold text-sm gap-3'} icon={<MessageCircle className='w-3 h-3'/>} label={'Chat'}/>
                </div>
                <div className="px-5 py-3 overflow-hidden">
                  <div className="flex justify-between">
                    <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-300/40'>{t.category}</h1>
                    <p className='flex items-center text-sm gap-1 font-semibold text-gray-500'><Clock className='w-3 h-3' />{t.time}</p>
                  </div>
                  <h1 className='py-3 font-semibold '>{t.title}</h1>
                  <p className='flex items-center text-gray-400 gap-3 mb-3 text-sm'><LocationEdit className='w-3 h-3 '/>{t.location}</p>
                  <div className="flex  py-4 justify-between border-t border-gray-300">
                    <h1 className='text-red-600 font-bold'>AED {t.price}</h1>
                    <p className='flex items-center text-gray-400 gap-3 text-sm'><LocationEdit className='w-3 h-3 '/>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    
    <section className='py-10 mt-5 my-5 h-auto md:h-150 bg-blue-200/30'>
         <div className="flex flex-col w-[95%] mx-auto">
          <div className="flex justify-between items-center">
             <h1 className='text-lg md:text-2xl font-bold font-serif flex gap-4 items-center'><LucideHome className='text-blue-900 font-semibold'/>   New Projects Launching</h1>
             <Button label={'View All Projects'} style={'text-sm md:text-lg text-blue-800 flex font-bold  gap-1 md:gap-3'} icon={<ArrowRight className='w-5 h-5 mt-[3px]'/> }/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-5">
            {Projects.map((p)=>(
            <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                <img src={p.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                <div className="absolute top-3 left-75 ">
                  <Heart className='cursor-pointer text-gray-700 w-10 h-10 p-2 bg-gray-300 rounded-full'/>
                </div>
                <div className="grid opacity-0 group-hover:opacity-100 duration-200 grid-cols-2 absolute gap-10  w-full  top-57  px-5">
                  <Button style={'bg-white hover:text-red-700 cursor-pointer py-2 w-full justify-center flex items-center px-5 py-1 rounded-xl text-sm gap-3'} icon={<Phone className='w-3 h-3  text-red-700'/>} label={'Call'}/>
                  <Button style={'bg-red-700 hover:bg-red-800 cursor-pointer py-2 justify-center flex items-center px-5 py-1 rounded-xl text-white font-semibold text-sm gap-3'} icon={<MessageCircle className='w-3 h-3'/>} label={'Chat'}/>
                </div>
                <div className="px-5 py-3 overflow-hidden">
                  <div className="flex justify-between">
                    <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-300/40'>{p.category}</h1>
                    <p className='flex items-center text-sm gap-1 font-semibold text-gray-500'><Clock className='w-3 h-3' />{p.time}</p>
                  </div>
                  <h1 className='py-3 font-semibold '>{p.title}</h1>
                  <p className='flex items-center text-gray-400 gap-3 mb-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  <div className="flex  py-4 justify-between border-t border-gray-300">
                    <h1 className='text-red-600 font-bold'>AED {p.price}</h1>
                    <p className='flex items-center text-gray-400 gap-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  </div>
                </div>
              </div>

            ))}
          </div>
         </div>
    </section>


    <section className='py-10'>
       <div className="w-[95%] mx-auto  grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white w-full border border-gray-500 rounded-2xl p-5">
          <span className='flex items-center gap-3 rounded-xl font-bold bg-green-300/40 text-green-800 w-fit px-4 py-1 text-sm'><User className='w-4 h-4 font-thin '/>Job Seekers</span>
          <h1 className='py-3 text-2xl font-bold'>Find Your dream Jobs</h1>
          <p className='pb-4 max-w-80 text-gray-600'>Browse thousands of job vacancies from top companies in the UAE.</p>
          <div className="flex gap-10">
            <Button label={'Browse Jobs'} style={'bg-green-800 gap-1 text-sm md:text-lg md:gap-3 py-1 md:py-3 cursor-pointer text-white font-bold px-5 items-center flex rounded-xl hover:bg-green-900'} icon={<Search className='w-5 h-5'/> }/>
            <Button label={'Upload CV'} style={'border text-sm md:text-lg border-gray-500 gap-1 md:gap-3 font-bold cursor-pointer flex items-center px-5 rounded-xl hover:bg-gray-100 duration:300'} icon={<NotebookDot/> }/>
          </div>
        </div>
        <div className="bg-white w-full border border-gray-500 rounded-2xl p-5">
          <span className='flex items-center gap-3 rounded-xl font-bold bg-blue-300/40 text-blue-800 w-fit px-4 py-1 text-sm'><Building2 className='w-4 h-4 font-thin '/>Employers</span>
          <h1 className='py-3 text-2xl font-bold'>Hire the best talent</h1>
          <p className='pb-4 max-w-80 text-gray-600'>Post job openings and find the perfect candidate for your company.</p>
          <div className="flex gap-10">
            <Button label={'Post a Job'} style={'bg-blue-800 gap-1 text-sm md:text-lg md:gap-3 py-1 md:py-3 cursor-pointer text-white font-bold px-5 items-center flex rounded-xl hover:bg-blue-900 duration:300'} icon={<Plus className='w-5 h-5'/> }/>
            <Button label={'Search CVs'} style={'border border-gray-500 gap-1 md:gap-3 font-bold cursor-pointer flex items-center px-5 rounded-xl hover:bg-gray-100 duration:300'} icon={<Search/> }/>
          </div>
        </div>
       </div>
    </section>

    
    <section className='py-10 mt-5 my-5 h-auto md:h-150 '>
         <div className="flex flex-col w-[95%] mx-auto">
          <div className="flex justify-between items-center">
             <h1 className='text-lg md:text-2xl font-bold font-serif flex gap-4 items-center'><Car className='text-blue-900 font-semibold'/>Top Motors</h1>
             <Button label={'View All Projects'} style={'text-blue-800 text-sm md:text-lg flex font-bold  gap-1 md:gap-3'} icon={<ArrowRight className='w-5 h-5 mt-[3px]'/> }/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-5">
            {motors.map((p)=>(
            <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                <img src={p.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                <div className="absolute top-3 left-75 ">
                  <Heart className='cursor-pointer text-gray-700 w-10 h-10 p-2 bg-gray-300 rounded-full'/>
                </div>
                <div className="grid opacity-0 group-hover:opacity-100 duration-200 grid-cols-2 absolute gap-10  w-full  top-57  px-5">
                  <Button style={'bg-white hover:text-red-700 cursor-pointer py-2 w-full justify-center flex items-center px-5 py-1 rounded-xl text-sm gap-3'} icon={<Phone className='w-3 h-3  text-red-700'/>} label={'Call'}/>
                  <Button style={'bg-red-700 hover:bg-red-800 cursor-pointer py-2 justify-center flex items-center px-5 py-1 rounded-xl text-white font-semibold text-sm gap-3'} icon={<MessageCircle className='w-3 h-3'/>} label={'Chat'}/>
                </div>
                <div className="px-5 py-3 mt-4 overflow-hidden">
                  <div className="flex justify-between">
                    <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-300/40'>{p.category}</h1>
                    <p className='flex items-center text-sm gap-1 font-semibold text-gray-500'><Clock className='w-3 h-3' />{p.time}</p>
                  </div>
                  <h1 className='py-3 font-semibold '>{p.title}</h1>
                  <p className='flex items-center text-gray-400 gap-3 mb-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  <div className="flex  py-4 justify-between border-t border-gray-300">
                    <h1 className='text-red-600 font-bold'>AED {p.price}</h1>
                    <p className='flex items-center text-gray-400 gap-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  </div>
                </div>
              </div>

            ))}
          </div>
         </div>
    </section>


   
    <section className='py-10 mt-5 my-5 h-auto md:h-150 '>
         <div className="flex flex-col w-[95%] mx-auto">
          <div className="flex justify-between items-center gap-5">
             <h1 className='text-lg md:text-2xl  font-bold font-serif flex gap-4 items-center'><HomeIcon className='text-blue-900 font-semibold'/>Premium Property</h1>
             <Button label={'View All Projects'} style={'text-blue-800 text-sm md:text-lg flex font-bold  gap-1 md:gap-3'} icon={<ArrowRight className='w-5 h-5 mt-[3px]'/> }/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-5">
            {property.map((p)=>(
            <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                <img src={p.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                <div className="absolute top-3 left-75 ">
                  <Heart className='cursor-pointer text-gray-700 w-10 h-10 p-2 bg-gray-300 rounded-full'/>
                </div>
                <div className="grid opacity-0 group-hover:opacity-100 duration-200 grid-cols-2 absolute gap-10  w-full  top-57  px-5">
                  <Button style={'bg-white hover:text-red-700 cursor-pointer py-2 w-full justify-center flex items-center px-5 py-1 rounded-xl text-sm gap-3'} icon={<Phone className='w-3 h-3  text-red-700'/>} label={'Call'}/>
                  <Button style={'bg-red-700 hover:bg-red-800 cursor-pointer py-2 justify-center flex items-center px-5 py-1 rounded-xl text-white font-semibold text-sm gap-3'} icon={<MessageCircle className='w-3 h-3'/>} label={'Chat'}/>
                </div>
                <div className="px-5 py-3 mt-4 overflow-hidden">
                  <div className="flex justify-between">
                    <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-300/40'>{p.category}</h1>
                    <p className='flex items-center text-sm gap-1 font-semibold text-gray-500'><Clock className='w-3 h-3' />{p.time}</p>
                  </div>
                  <h1 className='py-3 font-semibold '>{p.title}</h1>
                  <p className='flex items-center text-gray-400 gap-3 mb-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  <div className="flex  py-4 justify-between border-t border-gray-300">
                    <h1 className='text-red-600 font-bold'>AED {p.price}</h1>
                    <p className='flex items-center text-gray-400 gap-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  </div>
                </div>
              </div>

            ))}
          </div>
         </div>
    </section>


   
    <section className='py-10 mt-5 my-5 h-auto md:h-150 '>
         <div className="flex flex-col w-[95%] mx-auto">
          <div className="flex justify-between items-center">
             <h1 className='text-lg md:text-2xl font-bold font-serif flex gap-4 items-center'>Fresh Recommendations</h1>
             <Button label={'View All Projects'} style={'text-blue-800 items-center text-sm md:text-lg  flex font-bold  gap-1 md:gap-3'} icon={<ArrowRight className='w-5 h-5 mt-[3px]'/> }/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-5">
            {recommendation.map((p)=>(
            <div className="bg-white group hover:-translate-y-2 cursor-pointer duration-200 hover:shadow-red-200 hover:border hover:border-red-600 relative shadow-xl h-auto flex flex-col rounded-2xl overflow-hidden">
                <img src={p.img} className='w-full h-70 object-cover hover:scale-105 cursor-pointer duration-200 overflow-hidden' alt="" />
                <div className="absolute top-3 left-75 ">
                  <Heart className='cursor-pointer text-gray-700 w-10 h-10 p-2 bg-gray-300 rounded-full'/>
                </div>
                <div className="grid opacity-0 group-hover:opacity-100 duration-200 grid-cols-2 absolute gap-10  w-full  top-57  px-5">
                  <Button style={'bg-white hover:text-red-700 cursor-pointer py-2 w-full justify-center flex items-center px-5 py-1 rounded-xl text-sm gap-3'} icon={<Phone className='w-3 h-3  text-red-700'/>} label={'Call'}/>
                  <Button style={'bg-red-700 hover:bg-red-800 cursor-pointer py-2 justify-center flex items-center px-5 py-1 rounded-xl text-white font-semibold text-sm gap-3'} icon={<MessageCircle className='w-3 h-3'/>} label={'Chat'}/>
                </div>
                <div className="px-5 py-3 mt-4 overflow-hidden">
                  <div className="flex justify-between">
                    <h1 className='uppercase px-4 rounded text-sm py-1 text-red-600 font-bold bg-red-300/40'>{p.category}</h1>
                    <p className='flex items-center text-sm gap-1 font-semibold text-gray-500'><Clock className='w-3 h-3' />{p.time}</p>
                  </div>
                  <h1 className='py-3 font-semibold '>{p.title}</h1>
                  <p className='flex items-center text-gray-400 gap-3 mb-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  <div className="flex  py-4 justify-between border-t border-gray-300">
                    <h1 className='text-red-600 font-bold'>AED {p.price}</h1>
                    <p className='flex items-center text-gray-400 gap-3 text-sm'><LocationEdit className='w-3 h-3 '/>{p.location}</p>
                  </div>
                </div>
              </div>

            ))}
          </div>
         </div>
    </section>

    </div>
  )
}

export default Home