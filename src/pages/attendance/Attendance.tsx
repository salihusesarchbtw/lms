import Button from "../../components/button/Button";
import DropDownMenue from "../../components/dropDownMenue/DropDownMenue";
import InputField from "../../components/inputField/InputField";
import AttendanceField from "../../components/studentAttendanceTableField/AttendanceField";
import { AttendanceData } from "../../globals";
import IconDisplayer from "../../components/iconDisplayer/IconDisplayer";
import { GLOBAL_ICONS } from "../../globals";
import "./attendance.css";

function Attendance() {
  const days = 100;
  return (
    <div className="px-20 py-5 h-full w-full bg-gray-100 flex flex-col">
      <div className="parentWrapper px-5 h-full pl-0 w-full flex flex-col">
        <span className="filterLabel capitalize font-bold text-gray-500 text-3xl font-inter mb-2">
          # filter
        </span>
        <div className="upperSection headerWrapper flex flex-wrap items-center gap-[1.5rem] w-full mt-2 mb-2">
          <DropDownMenue
            paddingX={1}
            paddingY={0.7}
            backgroundColor="white"
            className="w-60 flex border border-gray-300 text-gray-600 text-xl"
            options={["select course", "course one", "course two"]}
          />
          <InputField className="w-full" placeholder="date" />
          <InputField className="w-full" placeholder="statue" />
          <InputField className="w-full" placeholder="ID" />
          <Button
            width={10}
            padding={1}
            paddingY={0.8}
            text="search"
            className="text-white font-inter"
          />
          <Button
            width={10}
            padding={1}
            paddingY={0.8}
            text="clear"
            className="bg-gray-400 text-white font-inter"
          />
        </div>
        <div className="lowerSection h-[100%] mt-5">
          <div
            style={{
              borderTopRightRadius: "2rem",
              borderTopLeftRadius: "2rem",
            }}
            className="w-full scroll-auto bg-white box-border scrollbar-none mainDiv"
          >
            <div className="wrapper bg-gray-200">
              <div className="header flex justify-between bg-gray-300 p-10 pt-10 pb-5">
                <span className="capitalize text-2xl font-semibold font-inter">
                  ECAT students
                </span>
                <div className="dayCount mr-40">
                  <span className="font-inter font-semibold text-gray-500">
                    Total Days : <span className="text-blue-600">{days}</span>
                  </span>
                </div>
              </div>
              <div className="headerLine grid grid-cols-8 bg-gray-200 p-10 pb-5">
                <span className="nameLabel capitalize text-lg font-semibold font-inter">
                  student ID
                </span>
                <span className="appliedDateLabel capitalize text-lg font-semibold font-inter">
                  name
                </span>
                <span className="courseLabel capitalize text-lg font-semibold font-inter">
                  class/course
                </span>
                <span className="statusLabel capitalize text-lg font-semibold font-inter">
                  date
                </span>
                <span className="statusLabel capitalize text-lg font-semibold font-inter">
                  status
                </span>
                <span className="statusLabel capitalize text-lg font-semibold font-inter">
                  percentage
                </span>
                <span className="statusLabel capitalize text-lg font-semibold font-inter">
                  present
                </span>
                <span className="statusLabel capitalize text-lg font-semibold font-inter">
                  absent
                </span>
              </div>
            </div>
          </div>
          <div
            style={{
              scrollbarWidth: "none",
              borderBottomRightRadius: "2rem",
              borderBottomLeftRadius: "2rem",
            }}
            className="data w-full h-[28rem] bg-white overflow-y-auto overflow-hidden scroll"
          >
            {AttendanceData.map((data) => (
              <AttendanceField
                name={data.name}
                classCourse={data.classCourse}
                studentID={data.studentID}
                status={data.status}
                percentage={data.percentage}
                absent={data.absent}
                present={data.present}
                date={data.date}
              />
            ))}
          </div>
        </div>
        <div className="btnwrapper flex gap-10 mt-5">
          <button className="p-5 border-4 rounded-xl font-bold capitalize w-72 flex items-center justify-center gap-2 transition-all ease-in text-red-800 border-red-800 hover:text-white hover:bg-red-800 active:scale-75 duration-100">
          <p>
            download <span className="upper  case">pdf</span>
          </p>
          <IconDisplayer Icon={GLOBAL_ICONS["download"].Icon} />
        </button>
        <button className="p-5 border-4 rounded-xl font-bold capitalize w-72 flex items-center justify-center gap-2 transition-all ease-in text-[#03045E] border-[#03045E] hover:text-white hover:bg-[#03045E] active:scale-75 duration-100">
          <p>
            download <span className="uppercase">csv</span>
          </p>
          <IconDisplayer Icon={GLOBAL_ICONS["download"].Icon} />
        </button>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
