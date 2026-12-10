import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Motors from './Pages/Motors.jsx'
import Property from './Pages/Property.jsx'
import Jobs from './Pages/Jobs.jsx'
import Electronics from './Pages/Electronics.jsx'
import Furniture from './Pages/Furniture.jsx'
import Mobile from './Pages/Mobile.jsx'
import Service from './Pages/Service.jsx'
import Classified from './Pages/Classified.jsx'
import Community from './Pages/Community.jsx'
import Jobspage from './Pages/NavPages/Jobspage.jsx'
import Electronicpage from './Pages/NavPages/Electronicpage.jsx'
import Furniturepage from './Pages/NavPages/Furniturepage.jsx'
import Mobilepage from './Pages/NavPages/Mobilepage.jsx'
import Servicepage from './Pages/NavPages/Servicepage.jsx'
import Classifiedpage from './Pages/NavPages/Classifiedpage.jsx'
import Communitypage from './Pages/NavPages/Communitypage.jsx'
import Motorpage from './Pages/NavPages/Motorpage.jsx'
import { Provider } from 'react-redux'
import { store } from './Context/store.js'
import Propertypage from './Pages/NavPages/Propertypage.jsx'
 
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/motors',
        element: <Motors />,
      },
      {
        path: '/motors/:subCategory',
        element: <Motorpage />,
      },

      {
        path: '/property',
        element: <Property />
      },
      {
        path: '/property/:subCategory',
        element: <Propertypage />,
      },
      {
        path: '/jobs',
        element: <Jobs />
      },
      {
        path: '/jobs/:subCategory',
        element: <Jobspage />,
      },
      {
        path: '/electronic',
        element: <Electronics />
      },
      {
        path: '/electronic/:subCategory',
        element: <Electronicpage />,
      },
      {
        path: '/furniture',
        element: <Furniture />
      },
      {
        path: '/furniture/:subCategory',
        element: <Furniturepage />,
      },
      {
        path: '/mobile',
        element: <Mobile />
      },
      {
        path: '/mobile/:subCategory',
        element: <Mobilepage />,
      },
      {
        path: '/service',
        element: <Service />
      },
      {
        path: '/service/:subCategory',
        element: <Servicepage />,
      },
      {
        path: '/classified',
        element: <Classified />
      },
      {
        path: '/classified/:subCategory',
        element: <Classifiedpage />,
      },
      {
        path: '/community',
        element: <Community />
      },
      {
        path: '/community/:subCategory',
        element: <Communitypage />,
      },
    ]
  }
]
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
