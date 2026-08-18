import "./navBar.css";
import { GLOBAL_ICONS } from "../../globals";
import AVATAR from "../../assets/images/jordan.jpeg";
import IconDisplayer from "../iconDisplayer/IconDisplayer";

export interface navTitleAndIcons {
  title: string;
}

function NavBar({ title }: navTitleAndIcons) {
  return (
    <nav className="flex items-center sticky top-0 z-50 justify-between w-full pl-16 py-5 bg-white shadow-[5px_0px_8px_rgba(0, 0, 0, 1)]">
      <div className="pageTitle flex items-center">
        <h1 className="font-inter text-3xl capitalize ml-4 font-semibold text-gray-600"># {title}</h1>
      </div>
      <div className="profileAndNotification flex items-center mr-16">
        <button className="bell flex justify-center items-center mr-4 group">
          <div className="relative group-hover:scale-125 transition duration-20 ease">
            <IconDisplayer Icon={GLOBAL_ICONS["inbox"].Icon} className="text-gray-400 w-10 h-10"/>
            <span className="absolute h-3 w-3 bg-red-600 rounded-full top-0 right-2 border-2 border-white"></span>
          </div>
        </button>
        <button className="inbox flex justify-center items-center mr-4 group">
          <div className="relative group-hover:scale-125 transition duration-20 ease">
            <IconDisplayer Icon={GLOBAL_ICONS["bell"].Icon} className="text-gray-400 w-10 h-10"/>
            <span className="absolute h-3 w-3 bg-red-600 rounded-full top-0 right-2 border-2 border-white"></span>
          </div>
        </button>
        <div className="profile flex items-center ml-2">
          <div className="profileAvatar">
            <img src={AVATAR} className="h-[3rem] rounded-full mr-3 shadow-[0px_0px_15px_rgba(199,200,201,0.8)]  transition duration-200 ease hover:scale-125 border-4 border-gray-100 hover:cursor-pointer" />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
