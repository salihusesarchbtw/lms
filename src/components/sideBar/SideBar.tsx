import Logo from "../../assets/icons/logo.svg";
import "./sideBar.css";
import { GLOBAL_ICONS } from "../../globals";
import SideBarLink from "../sideBarLink/SideBarLink";
import { NavLink } from "react-router-dom";

function SideBar() {
  return (
    <section className="w-24 h-screen fixed z-50 px-3 bg-gray-200 border flex flex-col justify-between m-0">
      <div className="upperSection flex flex-col justify-center items-center">
        <div className="logo flex justify-center items-center w-14 h-14 p-4 mt-5 active:scale-75 transition-all duration-150 group hover:scale-110 hover:cursor-pointer rounded-lg bg-white hover:shadow-[0px_0px_8px_rgba(79, 79, 142, 1)]">
          <img src={Logo} className="group-hover:text-white"/>
        </div>
        <hr className="my-5"/>
        <div className="links-1 flex flex-col items-center">
          <NavLink to="/dashboard">
            <SideBarLink
              title={GLOBAL_ICONS["dashboard"].title}
              Icon={GLOBAL_ICONS["dashboard"].Icon}
            />
          </NavLink>
          <NavLink to="/students">
            <SideBarLink
              title={GLOBAL_ICONS["students"].title}
              Icon={GLOBAL_ICONS["students"].Icon}
            />
          </NavLink>
          <NavLink to="/attendance">
            <SideBarLink
              title={GLOBAL_ICONS["attendance"].title}
              Icon={GLOBAL_ICONS["attendance"].Icon}
            />
          </NavLink>
          <NavLink to="/courses">
            <SideBarLink
              title={GLOBAL_ICONS["courses"].title}
              Icon={GLOBAL_ICONS["courses"].Icon}
            />
          </NavLink>
          <NavLink to="/result">
            <SideBarLink
              title={GLOBAL_ICONS["result"].title}
              Icon={GLOBAL_ICONS["result"].Icon}
            />
          </NavLink>
          <NavLink to="/quiz">
            <SideBarLink
              title={GLOBAL_ICONS["quiz"].title}
              Icon={GLOBAL_ICONS["quiz"].Icon}
            />
          </NavLink>
        </div>
      </div>
      <div className="links-2 mb-16 flex flex-col items-center">
        <SideBarLink
          title={GLOBAL_ICONS["settings"].title}
          Icon={GLOBAL_ICONS["settings"].Icon}
        />
        <SideBarLink
          title={GLOBAL_ICONS["logout"].title}
          Icon={GLOBAL_ICONS["logout"].Icon}
        />
      </div>
    </section>
  );
}

export default SideBar;
