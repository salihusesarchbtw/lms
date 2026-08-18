import "./dashboard.css";
import StatsCard from "../../components/statsCard/StatsCard";
import MockTestAndEvents from "../../components/mockTestAndEvents/MockTestAndEvents";
import NotificationAndAnnouncementsCard from "../../components/notificationAndAnnouncementsCard/NotificationAndAnnouncementsCard";
import StudenRequests from "../../components/studenRequestsWrapper/StudenRequestsWrapper";
import BarChartAssemble from "../../components/barChartAssemble/BarChartAssemble";

export interface statsCardData {
  name: string;
  total: number;
  bgClass: string;
  iconColorClass: string;
}

export interface statsCollection {
  [key: string]: statsCardData;
}

const statsCardDataVar: statsCollection = {
  teachers: {
    name: "teachers",
    total: 2500,
    bgClass: "bg-[#FFFFFF]",
    iconColorClass: "text-[#03045E]",
  },
  students: {
    name: "students",
    total: 2500,
    bgClass: "bg-[#FFFFFF]",
    iconColorClass: "text-[#03045E]",
  },
  courses: {
    name: "courses",
    total: 2500,
    bgClass: "bg-[#FFFFFF]",
    iconColorClass: "text-[#03045E]",
  },
};

function Dashboard() {
  return (
    <section className="p-16 pl-18 pr-10 h-full w-full box-border flex flex-col justify-between bg-gray-100">
      <div className="up w-[100%] flex gap-10">
        <div className="left">
          <div className="stats-cards flex">
            <StatsCard
              name={statsCardDataVar["students"].name}
              total={statsCardDataVar["students"].total}
              colorClass={statsCardDataVar["students"].iconColorClass}
              bgClass={statsCardDataVar["students"].bgClass}
            />
            <StatsCard
              name={statsCardDataVar["teachers"].name}
              total={statsCardDataVar["teachers"].total}
              colorClass={statsCardDataVar["teachers"].iconColorClass}
              bgClass={statsCardDataVar["teachers"].bgClass}
            />
            <StatsCard
              name={statsCardDataVar["courses"].name}
              total={statsCardDataVar["courses"].total}
              colorClass={statsCardDataVar["courses"].iconColorClass}
              bgClass={statsCardDataVar["courses"].bgClass}
            />
          </div>
          <MockTestAndEvents />
        </div>
        <div className="right w-[100%]">
          <BarChartAssemble />
        </div>
      </div>
      <div className="down w-full h-full flex mt-12 gap-10">
        <StudenRequests />
        <NotificationAndAnnouncementsCard />
      </div>
    </section>
  );
}

export default Dashboard;
