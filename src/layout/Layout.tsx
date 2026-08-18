import { Outlet, useLocation } from 'react-router-dom'
import SideBar from '../components/sideBar/SideBar'
import NavBar from '../components/navBar/NavBar'
import { NAV } from '../globals'

function Layout() {
    const fallbackpath = "dashboard"
    const path = useLocation().pathname.split("/")[1] || NAV[fallbackpath].path;

    const {title} = NAV[path] || {title : "unknowns"}

  return (
    <div className='main flex'>
            <SideBar/>
        <div className="pl-24 h-full w-screen">
            <NavBar title = {title}/>
            <Outlet/>
        </div>
    </div>
  )
}

export default Layout