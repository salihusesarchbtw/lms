import { useNavigate } from "react-router-dom";
import Button from "../../components/button/Button";
import DropDownMenue from "../../components/dropDownMenue/DropDownMenue";
import InputField from "../../components/inputField/InputField";
import StudentDataField from "../../components/studentManagementTableField/StudentDataField";
import { studentData } from "../../globals";
import "./students.css";

function Students() {

  const approveNewStudent = useNavigate(); 

  return (
    <div className="px-20 py-20 h-full w-full bg-gray-100 flex flex-col">
      <div className="parentWrapper px-5 h-full pl-0 w-full flex flex-col">
        <span className="filterLabel capitalize font-bold text-gray-500 text-3xl font-inter mb-10">
          # filter
        </span>
        <div className="upperSection headerWrapper flex flex-wrap items-center gap-[1.5rem] w-full mt-5 mb-10">
          <DropDownMenue
            paddingX={1}
            paddingY={0.7}
            backgroundColor="white"
            className="w-64 flex border border-gray-300 text-gray-600 text-xl"
            options={["select batch", "batch one", "batch two"]}
          />
          <InputField className="w-full" placeholder="select batch" />
          <InputField className="w-full" placeholder="serach by ID" />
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
            <div className="wrapper bg-gray-200 p-10">
              <div className="header flex justify-between">
                <span className="capitalize text-2xl font-semibold font-inter">
                  ECAT students
                </span>
                <Button
                  width={11}
                  padding={1}
                  paddingY={0.8}
                  text="approve new students"
                  className="shadow-[0px_0px_20px_rgba(0,0,0,0.1)] text-white font-inter mr-12"
                  onClick={()=>approveNewStudent('/students/approve-new-students')}
                />
              </div>
              <div className="headerLine grid grid-cols-7 mt-16">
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
                  gender
                </span>
                <span className="statusLabel capitalize text-lg font-semibold font-inter">
                  contact
                </span>
                <span className="statusLabel capitalize text-lg font-semibold font-inter">
                  email
                </span>
                <span className="btn&dropDownLabel"></span>
              </div>
            </div>
          </div>
          <div
            style={{
              scrollbarWidth: "none",
              borderBottomRightRadius: "2rem",
              borderBottomLeftRadius: "2rem",
            }}
            className="data w-full h-[35rem] bg-white overflow-y-auto overflow-hidden scroll"
          >
            {studentData.map((data)=>(
              <StudentDataField name={data.name} classCourse={data.classCourse} gender={data.gender} email={data.email} contact={data.contact} studentID={data.studentID}/>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Students;
