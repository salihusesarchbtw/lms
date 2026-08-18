import "./studentOverviewCard.css";
import profile from "../../assets/images/profile.jpg";
import feesStatusIcon from "../../assets/icons/clear.svg";

function StudentOverviewCard() {
  return (
    <div className="flex h-full w-fit gap-10">
      <div className="wrapper flex gap-5 h-full">
        <div className="profileImg border">
          <img src={profile} className="h-full" />
        </div>
        <div className="enrolledStatusWrapper flex flex-col gap-4 justify-between">
          <span className="enrolledStatusLabel capitalize font-medium font-inter text-xl">enrolled in</span>
          <div className="enrolledStatus bg-[#ece7ff] w-[35rem] h-[13rem] p-10 box-border rounded-[1rem] flex justify-center flex-col gap-3">
            <p className="uppercase text-3xl font-semibold font-inter">nust net</p>
            <p className="capitalize text-gray-600 font-inter text-lg">admission test for nust undergraduate programms</p>
            <p className="capitalize text-[#03045E] text-xl font-semibold font-inter">6 months | beginner level</p>
          </div>
        </div>
      </div>
      <div className="feesStatusWrappe flex flex-col gap-4 justify-between">
        <span className="feesStatusLable capitalize font-medium font-inter text-xl">fees status</span>
        <div className="feesStatus bg-[#ece7ff] w-[15rem] h-[13rem] flex justify-center items-center rounded-[2rem]">
          <img src={feesStatusIcon} className="w-[80%]" />
        </div>
      </div>
    </div>
  );
}

export default StudentOverviewCard;
