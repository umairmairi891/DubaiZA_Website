import {
  Bell,
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Plus,
  X,
  Mail,
  Phone,
  Eye,
  ArrowRight,
  EyeOff,
  Menu,
} from 'lucide-react';
import React, { useState } from 'react'
import Button from '../../Components/Button'
import { NavLink, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { createAccount, login, logout } from '../../Context/SignupSlice';
function Navbar() {

  const [open, setOpen] = useState(false)
  const [state, setState] = useState('Email')
  const [signup, setSignup] = useState(false)
  const [showpassword, setShowPassword] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileCategory, setActiveMobileCategory] = useState(null);

  const [form, setForm] = useState({
    name: '',
    Email: '',
    password: ""
  });


  const isloggedin = useSelector((state) => state.signup.isLoggedin)
  const currentUser = useSelector((state) => state.signup.currentuser);
  
  
  const dispatch = useDispatch()
  const handleAuthSubmit = () => {
    if (!form.Email || !form.password || (signup && !form.name)) {
      alert('Please fill in all required fields');
      return;
    }

    if (signup) {
      dispatch(createAccount(form));
      
    } else {
      dispatch(login(form));
      setOpen(false)
    }

    setForm({ name: '', Email: '', password: '' });
    setSignup(true)
    
  };









  const openAuthModal = (isSignup = false) => {
    setSignup(isSignup);
    setOpen(true);
    setMobileMenuOpen(false);
  };
  const toggleMobileCategory = (index) => {
    setActiveMobileCategory(activeMobileCategory === index ? null : index);
  };


  const navCategories = [
    {
      name: 'Motors',
      path: '/motors',
      gridCols: 'grid-cols-7',
      headers: ['Used Cars', 'New Cars', 'Export Cars', 'Rental Cars', 'Motorcycles', 'Heavy Vehicle', 'Boats'],
      items: [
        'Toyota', 'Toyota', 'Toyota', 'Mercedes-Benz', 'Sport Bike', 'Trailer', 'Motorboats',
        'Mercedes-Benz', 'Land Rover', 'Hyundai', 'Nissan', 'Adventure', 'Trucks', 'SailBoats',
        'Nissan', 'Nissan', 'Lexus', 'BMW', 'Cruiser', 'Forklifts', 'BMW',
        'Lexus', 'Volkswagen', 'Land Rover', 'Off Road', 'Cranes', 'Row',
      ],

      to: '/motors/motorpage',
    },
    {
      name: 'Property',
      path: '/property',
      gridCols: 'grid-cols-3',
      headers: ['New Projects', 'Property For Sale', 'Property For Rent'],
      items: [
        'Off Plan', 'Residential', 'Residential For Sale', 'New Developments', 'Commercial', 'Commercial',
        'Handover Soon', 'Rooms For Rent', 'Land', 'Payment Plan', 'Monthly Short Term', 'Multiple Units',
      ],

      to: '/property/propertypage'
    },
    {
      name: 'Jobs',
      path: '/jobs',
      isCompact: true,
      gridCols: 'grid-cols-1',
      headers: [],
      items: ['Jobs', 'Accounting', 'Sales', 'Engineering', 'Marketing', 'Customer Service', 'Remote Work', 'CVs & Resumes'],

      to: '/jobs/jobspage'
    },
    {
      name: 'Electronic',
      path: '/electronic',
      gridCols: 'grid-cols-7',
      headers: ['Home Audio', 'Television', 'DVD', 'Electric Accessories', 'Gadgets', 'Car Electronics', 'MP3 Player'],
      items: [
        'Turntables', 'Flat Panel', 'DVD Players', 'Antennas', 'Calculators', 'Car Alarms', 'Apple iPod',
        'Turntable Parts', 'LCD', 'Media Streamers', 'Cables and Cords', 'Dictaphones', 'Car Audio Systems', 'CD Player',
        'Amplifiers', 'LED LCD', 'Mounts and Cables', 'Chargers & Batteries', 'Digital Clocks', 'Car Speakers', 'Microsoft MP3',
      ],

      to: '/electronic/electronicpage'
    },
    {
      name: 'Furniture',
      path: '/furniture',
      gridCols: 'grid-cols-7',
      headers: ['Furniture', 'Home Accessories', 'Garden', 'Lighting and Fans', 'Rugs and Carpets', 'Tools', 'Curtains and Blinds'],
      items: [
        'Armoires', 'Bath Accessories', 'Garden Decor', 'Ceiling Fans', 'Abstract/Modern', 'Hand Tools', 'Curtains & Drapes',
        'Bar Tables', 'Bedding', 'Structures & Fences', 'Lamps', 'Animal Skin', 'Hardware', 'Fabric Blends',
        'Beds & Sets', 'Garden Decor', 'Jacuzzis & Pools', 'Light Fixtures', 'Asian', 'Plumbing', 'Wooden Blinds',
      ],

      to: '/furniture/furniturepage'
    },
    {
      name: 'Mobile Phones',
      path: '/mobile',
      gridCols: 'grid-cols-4',
      headers: ['Mobile Phones', 'Tablets', 'Accessories', 'Other Devices'],
      items: [
        'Apple', 'Apple', 'Cases', 'Landlines',
        'Samsung', 'Samsung', 'Screen Protectors', 'Walkie Talkies',
        'Google', 'Wintouch', 'Chargers', '',
        'Huawei', 'Huawei', 'Power Banks', '',
        'Xiaomi', 'Lenovo',
      ],

      to: '/mobile/mobilepage'
    },
    {
      name: 'Services',
      path: '/service',
      gridCols: 'grid-cols-6',
      headers: ['Movers and Removals', 'Home Service', 'Automotive Service', 'Personal Service', 'Business Service', 'Events'],
      items: [
        'Deep Cleaning', 'Cleaning Services', 'Car Repair', 'Beauty & Salon', 'Accounting', 'Caterers',
        'Movers and Packers', 'AC Repair', 'Car Wash', 'Massage & Spa', 'Legal Service', 'Party Rentals',
        'Storage Services', 'Plumbing Services', 'Tire Services', 'Personal Trainers', 'Web Design', 'Videography',
      ],

      to: '/service/servicepage'
    },
    {
      name: 'Classified',
      path: '/classified',
      gridCols: 'grid-cols-6',
      headers: ['Pets', 'Computers', 'Business', 'Home Appliances', 'Sports Equipment', 'Clothing'],
      items: [
        'Dogs', 'Computers', 'Businesses for Sale', 'White Goods', 'Cycling', 'Shoes',
        'Cats', 'Components', 'Construction', 'Small Kitchen', 'Exercise', 'Clothing',
        'Birds', 'Accessories', 'Food & Beverage', 'Outdoor', 'Water Sports', 'Handbags',
      ],

      to: '/classified/classifiedpage'
    },
    {
      name: 'Community',
      path: '/community',
      gridCols: 'grid-cols-5',
      headers: ['Domestics', 'Restoration', 'Classes', 'Freelancers', 'Home Maintenance'],
      items: [
        'Cooks', 'Fridge Repair', 'Arts and Crafts', 'Writers', 'Carpenters',
        'Childcare', 'IT Repair', 'Languages', 'Designers', 'Painters',
        'Gardeners', 'Jewelry Repairs', 'Music', 'Developers', 'Handyman',
      ],

      to: '/community/Communitypage'
    },
  ];

  return (
    <>
      <header className="z-50 bg-white border-b border-gray-300 fixed top-0 left-0 w-full">
        <nav className="flex flex-col px-4 md:px-10">

          <div className="flex border-b border-gray-200 justify-between items-center py-3">

            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 text-gray-800 cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              <NavLink to="/" className="flex items-center gap-1.5">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg -rotate-2 bg-red-700 flex justify-center items-center shadow-md font-bold text-white text-xl md:text-2xl">
                  D
                </div>
                <div className="text-2xl md:text-3xl font-bold">
                  <h1>
                    Dubai<span className="text-red-700">ZA</span>
                  </h1>
                </div>
              </NavLink>
            </div>

            <div className="flex gap-4 md:gap-8 items-center">
              <div className="hidden sm:flex gap-4 md:gap-5 items-center text-gray-700">
                <Bell className="w-5 h-5 md:w-6 md:h-6 cursor-pointer hover:text-red-600 duration-200" />
                <MessageCircle className="w-5 h-5 md:w-6 md:h-6 cursor-pointer hover:text-red-600 duration-200" />
                <Heart className="w-5 h-5 md:w-6 md:h-6 cursor-pointer hover:text-red-600 duration-200" />
              </div>

             <div className="hidden lg:flex gap-6 border-l pl-8 border-gray-300 items-center">
                  {isloggedin ? (
                    <>
                      <span className="font-semibold text-gray-800">
                        Hi, {currentUser?.name || 'User'}
                      </span>
                      <Button
                        click={() => dispatch(logout())}
                        style="font-semibold cursor-pointer text-red-600 hover:text-red-800 duration-200 text-base xl:text-lg font-[Poppins]"
                        label="Logout"
                      />
                    </>
                  ) : (
                    <>
                      <Button
                        click={() => openAuthModal(false)}
                        style="font-semibold cursor-pointer hover:text-red-600 duration-200 text-base xl:text-lg font-[Poppins]"
                        label="Login"
                      />
                      <Button
                        click={() => openAuthModal(true)}
                        style="font-semibold cursor-pointer hover:text-red-600 duration-200 text-base xl:text-lg font-[Poppins]"
                        label="Register"
                      />
                    </>
                  )}
                </div>

              <div>
                <Button
                  click={ isloggedin ?()=>(
                    alert('Go to post page for Add Posting ')
                  ) :() => openAuthModal(false)}
                  style="flex items-center font-semibold shadow-md cursor-pointer gap-1.5 bg-red-700 px-3.5 py-2 md:px-5 md:py-2.5 text-sm md:text-base text-white hover:bg-red-800 duration-200 rounded-lg"
                  label="Post Ad"
                  icon={<Plus className="w-4 h-4 md:w-5 md:h-5" />}
                />
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center py-2">
            <ul className="flex justify-between w-full">
              {navCategories.map((cat, idx) => (
                <NavLink
                  key={idx}
                  to={cat.path}
                  className={({ isActive }) =>
                    `${isActive ? 'bg-red-300/70 rounded-xl text-red-700' : 'bg-white'} transition-colors`
                  }
                >
                  <li className="flex gap-1.5 rounded-lg hover:text-red-600 px-2.5 xl:px-3 py-4 hover:bg-red-300/30 cursor-pointer font-semibold h-5 group text-sm xl:text-base justify-center items-center">
                    {cat.name}
                    <ChevronDown className="w-4 h-4 group-hover:rotate-180 duration-300" />

                    <div
                      className={`absolute shadow-2xl border border-gray-100 hidden group-hover:block top-[116px] rounded-b-xl bg-white p-8 z-50 ${cat.isCompact ? 'w-64' : 'left-10 right-10 w-[90%] mx-auto'
                        }`}
                    >
                      {cat.headers.length > 0 && (
                        <div className={`grid uppercase font-bold text-xs xl:text-sm text-black gap-5 ${cat.gridCols}`}>
                          {cat.headers.map((header, hIdx) => (
                            <h2 key={hIdx} className="border-b border-gray-200 pb-2">
                              {header}
                            </h2>
                          ))}
                        </div>
                      )}

                      <div className={`grid gap-x-5 ${cat.gridCols}`}>
                        {cat.items.map((item, iIdx) => (
                          <Link to={cat.to}>
                            <div key={iIdx} className="text-gray-600 text-sm mt-3">
                              {item ? (
                                <span className="hover:text-red-600 block cursor-pointer transition-colors">
                                  {item}
                                </span>

                              ) : (
                                <span className="block h-5" />
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                </NavLink>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">

          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative w-[82%] max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10">
            <div>
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center gap-1.5">
                  <div className="w-8 h-8 rounded-lg -rotate-2 bg-red-700 flex justify-center items-center font-bold text-white text-lg">
                    D
                  </div>
                  <span className="text-2xl font-bold">
                    Dubai<span className="text-red-700">ZA</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-col gap-3">


                <div className="flex lg:hidden gap-6 border-l pl-8 border-gray-300 items-center">
                  {isloggedin ? (
                    <>
                      <span className="font-semibold text-gray-800">
                        Hi, {currentUser?.name || 'User'}
                      </span>
                      <Button
                        click={() => dispatch(logout())}
                        style="font-semibold cursor-pointer text-red-600 hover:text-red-800 duration-200 text-base xl:text-lg font-[Poppins]"
                        label="Logout"
                      />
                    </>
                  ) : (
                    <>
                      <Button
                        click={() => openAuthModal(false)}
                        style="font-semibold cursor-pointer hover:text-red-600 duration-200 text-base xl:text-lg font-[Poppins]"
                        label="Login"
                      />
                      <Button
                        click={() => openAuthModal(true)}
                        style="font-semibold cursor-pointer hover:text-red-600 duration-200 text-base xl:text-lg font-[Poppins]"
                        label="Register"
                      />
                    </>
                  )}
                </div>


                <div className="flex sm:hidden justify-around pt-2 text-gray-700">
                  <button className="flex flex-col items-center text-xs gap-1">
                    <Bell className="w-5 h-5" /> Alerts
                  </button>
                  <button className="flex flex-col items-center text-xs gap-1">
                    <MessageCircle className="w-5 h-5" /> Chats
                  </button>
                  <button className="flex flex-col items-center text-xs gap-1">
                    <Heart className="w-5 h-5" /> Saved
                  </button>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {navCategories.map((cat, idx) => (
                  <div key={idx} className="px-4 py-3">
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={cat.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `font-semibold text-base ${isActive ? 'text-red-700' : 'text-gray-800'}`
                        }
                      >
                        {cat.name}
                      </NavLink>
                      <button
                        onClick={() => toggleMobileCategory(idx)}
                        className="p-1 text-gray-500 hover:text-red-600 cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-200 ${activeMobileCategory === idx ? 'rotate-180 text-red-600' : ''
                            }`}
                        />
                      </button>
                    </div>

                    {activeMobileCategory === idx && (
                      <div className="mt-2 pl-3 border-l-2 border-red-200 grid grid-cols-2 gap-2">
                        {cat.items
                          .filter((item) => item !== '')
                          .map((subItem, sIdx) => (
                            <NavLink
                              key={sIdx}
                              to={cat.path}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-sm text-gray-600 hover:text-red-600 py-1 truncate"
                            >
                              {subItem}
                            </NavLink>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-center items-center p-4">
          <div className="w-full max-w-4xl max-h-[92vh] grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden bg-white shadow-2xl">
            <div className="hidden md:flex bg-red-700 w-full p-8 lg:p-10 flex-col justify-between">
              <div>
                <div className="w-12 h-12 text-2xl rounded-xl font-semibold bg-white text-red-600 flex justify-center items-center">
                  D
                </div>
                <h1 className="font-bold my-5 text-3xl lg:text-4xl max-w-60 text-white">
                  Welcome to DubaiZA
                </h1>
                <p className="text-gray-200 text-base lg:text-lg font-medium">
                  The #1 marketplace in the UAE for cars, property, jobs and more.
                </p>
              </div>
              <div>
                <ul className="flex flex-col gap-4">
                  <li className="flex text-white items-center font-semibold text-lg gap-3">
                    <Check className="w-9 h-9 bg-gray-100/20 rounded-full p-2 shrink-0" />
                    <span>Verified Sellers</span>
                  </li>
                  <li className="flex text-white items-center font-semibold text-lg gap-3">
                    <Check className="w-9 h-9 bg-gray-100/20 rounded-full p-2 shrink-0" />
                    <span>Secure Chat</span>
                  </li>
                  <li className="flex text-white items-center font-semibold text-lg gap-3">
                    <Check className="w-9 h-9 bg-gray-100/20 rounded-full p-2 shrink-0" />
                    <span>Smart AI Search</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10 relative overflow-y-auto">
              <button
                onClick={() => setOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-gray-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>

              <div className="mt-4 md:mt-6 flex flex-col gap-1">
                <h1 className="text-2xl sm:text-3xl font-bold font-[Poppins]">
                  {signup ? 'Create Account' : 'Welcome Back'}
                </h1>
                <p className="text-sm sm:text-base text-gray-600">
                  {signup ? 'Fill in your details to get started' : 'Enter your details to sign in'}
                </p>
              </div>

              <div className="mt-5 w-full flex flex-col gap-2.5">
                <Button
                  icon={<img className="w-4 h-4 object-cover rounded-full" src="google-logo.webp" alt="Google" />}
                  style="px-4 flex justify-center flex-row-reverse gap-3 w-full items-center cursor-pointer rounded-lg hover:bg-gray-100 py-2.5 font-semibold text-sm sm:text-base border border-gray-300"
                  label="Continue With Google"
                />
                <Button
                  icon={
                    <img
                      className="w-6 h-6 object-cover rounded-full"
                      src="68aada71e3c8a4c244b62606039e9e2f.jpg"
                      alt="Apple"
                    />
                  }
                  style="px-4 flex justify-center items-center flex-row-reverse gap-3 w-full cursor-pointer rounded-lg hover:opacity-90 bg-black text-white py-2.5 font-semibold text-sm sm:text-base"
                  label="Continue With Apple"
                />
              </div>

              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-[1px] bg-gray-300" />
                <span className="uppercase text-xs text-gray-400 font-medium">or continue with</span>
                <div className="flex-1 h-[1px] bg-gray-300" />
              </div>

              <div className="grid grid-cols-2 p-1 bg-gray-200 rounded-xl text-sm font-medium">
                <button
                  type="button"
                  onClick={() => setState('Email')}
                  className={`${state === 'Email' ? 'bg-white shadow-xs' : 'text-gray-600'
                    } p-2 rounded-lg cursor-pointer flex justify-center gap-2 items-center transition-all`}
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </button>
                <button
                  type="button"
                  onClick={() => setState('Phone')}
                  className={`${state === 'Phone' ? 'bg-white shadow-xs' : 'text-gray-600'
                    } p-2 rounded-lg cursor-pointer flex justify-center gap-2 items-center transition-all`}
                >
                  <Phone className="w-4 h-4" />
                  <span>Phone</span>
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-3 text-sm">
                {signup && (
                  <div className="flex flex-col gap-1">
                    <label className="uppercase text-xs font-semibold text-gray-700">Full Name</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      type="text"
                      placeholder="Enter Your Name"
                      className="px-4 py-2.5 bg-gray-100 focus:bg-white focus:ring-2 focus:ring-red-600 rounded-lg outline-none"
                    />
                  </div>
                )}

                {state === 'Email' ? (
                  <div className="flex flex-col gap-1">
                    <label className="uppercase text-xs font-semibold text-gray-700">Email Address</label>
                    <input
                      value={form.Email}
                      onChange={(e) => setForm({ ...form, Email: e.target.value })}
                      type="email"
                      placeholder="Enter Your Email"
                      className="px-4 py-2.5 bg-gray-100 focus:bg-white focus:ring-2 focus:ring-red-600 rounded-lg outline-none"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-1">
                    <label className="uppercase text-xs font-semibold text-gray-700">Mobile Number</label>
                    <div className="flex gap-2">
                      <select className="bg-gray-100 cursor-pointer px-2.5 py-2.5 rounded-lg outline-none text-gray-800">
                        <option value="+971">UAE +971</option>
                        <option value="+966">KSA +966</option>
                        <option value="+1">USA +1</option>
                        <option value="+44">UK +44</option>
                        <option value="+91">IND +91</option>
                        <option value="+92">PAK +92</option>

                        
                      </select>
                      <input
                        value={form.Email}
                        onChange={(e) => setForm({ ...form, Email: e.target.value })}
                        type="tel"
                        placeholder="00 000 0000"
                        className="w-full bg-gray-100 focus:bg-white focus:ring-2 focus:ring-red-600 rounded-lg px-4 py-2.5 outline-none text-gray-800"
                      />
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <label className="uppercase text-xs font-semibold text-gray-700">Password</label>
                  <div className="px-4 py-2.5 bg-gray-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-red-600 rounded-lg flex items-center justify-between">
                    <input
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      type={showpassword ? 'text' : 'password'}
                      placeholder="Enter Your Password"
                      className="w-full outline-none bg-transparent"
                    />
                    {showpassword ? (
                      <EyeOff
                        className="w-5 h-5 text-gray-500 cursor-pointer shrink-0"
                        onClick={() => setShowPassword(false)}
                      />
                    ) : (
                      <Eye
                        className="w-5 h-5 text-gray-500 cursor-pointer shrink-0"
                        onClick={() => setShowPassword(true)}
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <Button
                  click={() => handleAuthSubmit()}
                  label={signup ? 'Create Account' : 'Login'}
                  style="w-full flex justify-center items-center gap-2 px-4 py-2.5 rounded-lg font-semibold cursor-pointer text-white bg-red-700 hover:bg-red-800 transition-colors"
                  icon={<ArrowRight className="w-4 h-4" />}
                />
              </div>

              <div className="mt-4 text-center text-sm">
                {signup ? (
                  <p>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setSignup(false)}
                      className="text-red-600 font-bold cursor-pointer hover:underline"
                    >
                      Login
                    </button>
                  </p>
                ) : (
                  <p>
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setSignup(true)}
                      className="text-red-600 font-bold cursor-pointer hover:underline"
                    >
                      Sign Up
                    </button>
                  </p>
                )}
              </div>

              <div className="mt-3 text-center text-xs text-gray-500">
                <p>
                  By continuing, you agree to our{' '}
                  <span className="text-red-700 font-semibold cursor-pointer">Terms of Service</span> &{' '}
                  <span className="text-red-700 font-semibold cursor-pointer">Privacy Policy</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar