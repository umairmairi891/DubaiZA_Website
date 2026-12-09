import React,{useState} from 'react'
import Button from '../Components/Button'
import { LucideMenu,ChevronUp, ChevronDown, Building2, LucideSettings2,Filter,X } from 'lucide-react';
function Jobs() {

  const jobsFilters = [
    {
      id: 1,
      label: "I  Am Looking For",
      input: (
        <div className="flex gap-5 flex-col w-full">
          <select className='w-full px-2 bg-gray-100 outline-none py-2 rounded' name="" id="">
            <option value="">Job Opportunites</option>
            <option value="">Job Seekers</option>
          </select>
          <input type="text" placeholder='Search Filters' className='bg-gray-100 outline-none py-2 rounded-lg px-4' />
        </div>
      ),
    },
    {
      id: 2,
      label: "Sort By",
      input: (
        <div className="flex justify-between w-full  gap-5">
          <Button style={'px-4 text-white rounded-lg  py-2 bg-red-600'} label={'Relevance'} />
          <Button style={'px-8 py-2 rounded-xl border border-gray-200'} label={'Date'} />
        </div>
      ),
    },
    {
      id: 3,
      label: "Industry",
      input: (

        <div className="flex flex-col gap-2">
          {["Construction", "Real State", "Recruitment", 'Hospitality', 'Medical', 'Logistics'].map((spec) => (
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
      label: "BathRooms",
      input: (

        <div className="">
          {["Sales Executive", "Driver", "Real State", 'Helper', 'Security', 'Property Consultant'].map((spec) => (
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
      label: "Freshness",
      input: (

        <div className="">
          {["1 Day Old", "3 Days Old ", "7 Days Old", '15 Days Old', '20 Days Old'].map((spec) => (
            <label key={spec} className="flex items-center text-gray-400 gap-2 cursor-pointer">
              <input type="checkBox" name="regionalSpecs" value={spec} />
              <span>{spec}</span>
            </label>
          ))}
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

  const jobPositions = [
    {
      id: 1,
      title: 'Senior Marketing Manager',
      subtitle: 'Tech Media Group',
      duration: '5-7 Years',
      loaction: 'Dubai Media City',
      description: 'We are looking for an experience Marketing Manager to lead our digital campaings.',
    },
    {
      id: 2,
      title: 'Family Driver',
      subtitle: 'Confidential Company',
      duration: '2-5 Years',
      loaction: 'Jumeirah',
      description: 'No Description Available',
    },
    {
      id: 3,
      title: 'Frontend Developer',
      subtitle: 'FinTech Solutions',
      duration: '3-5 Years',
      loaction: 'DIFC',
      description: 'No Description Available',
    },
    {
      id: 4,
      title: 'Sales Agent',
      subtitle: 'Confidential Company',
      duration: 'Not Spicified',
      loaction: 'Business Bay',
      description: 'No Description Available',
    },
  ]
  
    const [mobileOpen, setMobileOpen] = useState(false)


  const [openid, setOpenId] = useState(null);
  const toggleId = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className='py-10'>
      <section className='mt-10 md:mt-40 grid grid-cols-1 md:grid-cols-7 gap-5 w-[95%] md:w-[70%] rounded-xl border border-gray-600 mx-auto bg-white p-2 shadow-xl'>

        <input type="text" className='col-span-1 md:col-span-3 rounded-lg px-4  bg-gray-200/30 py-3 outline-none' placeholder='Search Jobs by Title' />

        <input type="text" className='col-span-1 md:col-span-3 rounded-lg px-4  bg-gray-200/30 py-3 outline-none' placeholder='Search City' />

        <Button label={'Search'} style={'bg-red-500 rounded-xl text-white cursor-pointer font-semibold py-2 md:py-auto  col-span-1'} />


      </section>


      <section className='mt-10 w-[95%] mx-auto gap-10 grid grid-cols-1 md:grid-cols-5'>
        <div onClick={() => setMobileOpen(true)} className="w-[80%] flex md:hidden justify-center border border-gray-300 rounded-xl font-semibold items-center gap-5 mx-auto shadow-2xl mb-5 bg-white px-5 py-3 ">
          <Filter className='w-5 h-5' />
          <h1>Filter & Sort</h1>
        </div>
        <div className="">
          <div className="bg-white h-210 hidden md:block p-5 border border-gray-300 shadow-2xl rounded-xl">
            <div className="flex gap-10">
              <span><LucideSettings2 /></span>
              <p>Refine Search </p>
            </div>
            <div className="mt-4 ">
              {
                jobsFilters.map((f) => {

                  const isOpen = openid === f.id

                  return <div key={f.id} className="flex flex-col gap-3 py-4 border-b border-gray-200">
                    <div onClick={()=>toggleId(f.id)} className="flex cursor-pointer  justify-between items-center">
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
        <div className="col-span-1 md:col-span-4 flex flex-col gap-10">
          {
            jobPositions.map((j) => (
              <div className="bg-white border px-2 md:px-5 py-6 shadow-xl rounded-xl border-gray-200 flex gap-5 cursor-pointer hover:-translate-y-2 duration-200 group items-start ">
                <div className="">
                  <Building2 className='w-10 md:w-15 h-10 md:h-15 p-2 md:p-3 border border-gray-200 rounded overflow-hidden text-gray-500' />
                </div>
                <div className="w-full">
                  <h1 className='text-lg md:text-2xl group-hover:text-red-600  font-semibold font-serif'>{j.title}</h1>
                  <p className='py-1 text-gray-700'>{j.subtitle}</p>
                  <div className="flex gap-10 text-sm text-gray-500 py-2">
                    <p>{j.duration}</p>
                    <span>{j.loaction}</span>
                  </div>
                  <div className="flex w-full  gap-5 md:gap-0   justify-between items-center">
                    <p className='text-sm   md:truncate text-gray-500'>{j.description}</p>
                    <Button label={'Easily Apply'} style={'px-5 text-xs md:text-sm  py-1 bg-pink-100 text-red-600 whitespace-nowrap font-semibold rounded-lg'} />
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </section>
            {mobileOpen && (
        <div className="mt-4 fixed px-4   bg-white inset-0 z-100 w-full h-full top-10  ">
          <div className="flex justify-between px-2 py-10 ">
            <h1 className='text-2xl font-semibold'>Filters</h1>
            <X onClick={()=>setMobileOpen(false)} />
          </div>
          {
            jobsFilters.map((f) => {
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

export default Jobs