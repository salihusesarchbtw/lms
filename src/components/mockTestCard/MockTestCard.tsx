import "./mockTestCard.css"
import IconDisplayer from "../iconDisplayer/IconDisplayer"
import type { FC, SVGProps } from "react"

export interface mocktestcardprops {
  label : {
    date : string,
    time : string,
    venue : string
  },
  value : {
    date : string,
    time : string,
    venue : string
  },
  title : string,
  icon : {
    date : FC<SVGProps<SVGSVGElement>>,
    time : FC<SVGProps<SVGSVGElement>>,
    venue : FC<SVGProps<SVGSVGElement>>
  } 
}

function MockTestCard({label, value, title, icon}:mocktestcardprops) {
  return (
    <div className="w-[18rem] h-[12rem] ml-3 rounded-[1rem] bg-white p-5 pt-5 pb pr-0">
      <div className="eventTitleWrapper mb-5 font-bold font-inter text-xl tracking-wide">
        <span className="eventTitle">
          {title}
        </span>
      </div>
      <div className="eventDetails">
        <div className="date event-attribute flex mb-3">
          <div className="icon mr-5"><IconDisplayer Icon={icon.date}/></div>
          <div className="label font-semibold mr-1 capitalize">{label.date}:</div>
          <div className="value font-light">{value.date}</div>
        </div>
        <div className="time event-attribute flex mb-3">
          <div className="icon mr-5"><IconDisplayer Icon={icon.time}/></div>
          <div className="label font-semibold mr-1 capitalize">{label.time}:</div>
          <div className="value font-light">{value.time}</div>
        </div>
        <div className="venue event-attribute flex">
          <div className="icon mr-5"><IconDisplayer Icon={icon.venue}/></div>
          <div className="label font-semibold mr-1 capitalize">{label.venue}:</div>
          <div className="value font-light">{value.venue}</div>
        </div>
      </div>
    </div>
  )
}

export default MockTestCard