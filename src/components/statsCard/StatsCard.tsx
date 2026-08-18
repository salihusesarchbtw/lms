import "./statsCard.css"
import { GLOBAL_ICONS } from "../../globals"
import IconDisplayer from "../iconDisplayer/IconDisplayer"

export interface StatsCardProps {
    name : string,
    total : number,
    colorClass? : string
    bgClass : string
}

function StatsCard({colorClass, total, name, bgClass} : StatsCardProps) {
  return (
    <div className={`flex  w-[18rem] p-3 bg-white rounded-[0.5rem] items-center ${bgClass} ml-3`}>
        <div className="stats-card_icon bg-white p-3 rounded-full">
            <IconDisplayer Icon={GLOBAL_ICONS["cap"].Icon} className="w-10 h-10"/>
        </div>
        <div className="stats-card_info flex flex-col ml-3">
            <span className="stat-card_label font-inter capitalize font-semibold">{name}</span>
            <span className="stat-card_value font-inter capitalize font-light">{total}</span>
        </div>
    </div>
  )
}

export default StatsCard