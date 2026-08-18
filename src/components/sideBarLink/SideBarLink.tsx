import "./sideBarLink.css"
import type { FC, SVGProps } from "react"
import IconDisplayer from "../iconDisplayer/IconDisplayer"

type SideBarLinkProps = {
  title: string,
  Icon: FC<SVGProps<SVGSVGElement>>
} & SVGProps<SVGSVGElement>

function SideBarLink({ title, Icon }: SideBarLinkProps) {
  return (
    <div className="wrapper flex relative group items-center">
      <div className="label text-white font-semibold font-inter w-1 h-6 rounded-3xl px-1 bg-[#4F4F8E] scale-0 group-hover:scale-100 absolute right-16 transition-all duration-100">

      </div>
      <div className="link flex justify-center capitalize text-[#03045E] bg-white hover:bg-[#03045E] py-4 px-4 my-1 rounded-lg shrink-0 hover:cursor-pointer hover:text-white transition ease-in duration-75">
        <IconDisplayer Icon={Icon} />
      </div>
      <div className="label text-white font-semibold font-inter w-fit h-fit p-3 bg-[#4F4F8E] scale-0 group-hover:scale-100 absolute left-16 rounded-lg transition-all duration-100">
        <span>{title}</span>
      </div>
    </div>
  )
}

export default SideBarLink
