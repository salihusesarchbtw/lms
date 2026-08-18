import "./studentRequestsWrapper.css"
import { STUDENREQUESTDATA } from "../../globals";
import StudentRequests from "./studentRequests/StudentRequests";



function StudenRequests() {
  return (
    <div className="w-[60%] h-fit max-h-[22rem] bg-white rounded-2xl box-border px-5 py-10 pb-4 ml-3 overflow-auto scrollbar-none mainDiv shrink-0">
      <div className="wrapper mb-5">
         <div className="header flex justify-between">
        <span className="capitalize text-2xl font-semibold font-inter">student requests</span>
        <span className="capitalize mr-5 font-inter">see all</span>
      </div>
      <div className="headerLine grid grid-cols-5 mt-5 mr-6">
        <span className="nameLabel capitalize text-lg font-semibold font-inter">name</span>
        <span className="appliedDateLabel capitalize text-lg font-semibold font-inter">applied date</span>
        <span className="courseLabel capitalize text-lg font-semibold font-inter">course</span>
        <span className="statusLabel capitalize text-lg font-semibold font-inter">status</span>
        <span className="btn&dropDownLabel"></span>
      </div>
      </div>
      <StudentRequests name={STUDENREQUESTDATA["jordan"].name} course={STUDENREQUESTDATA["jordan"].course} status={STUDENREQUESTDATA["jordan"].status} appliedDate={STUDENREQUESTDATA["jordan"].appliedDate} img={STUDENREQUESTDATA["jordan"].img}/>
      <StudentRequests name={STUDENREQUESTDATA["jordan"].name} course={STUDENREQUESTDATA["jordan"].course} status={STUDENREQUESTDATA["jordan"].status} appliedDate={STUDENREQUESTDATA["jordan"].appliedDate} img={STUDENREQUESTDATA["jordan"].img}/>
      <StudentRequests name={STUDENREQUESTDATA["jordan"].name} course={STUDENREQUESTDATA["jordan"].course} status={STUDENREQUESTDATA["jordan"].status} appliedDate={STUDENREQUESTDATA["jordan"].appliedDate} img={STUDENREQUESTDATA["jordan"].img}/>
      <StudentRequests name={STUDENREQUESTDATA["jordan"].name} course={STUDENREQUESTDATA["jordan"].course} status={STUDENREQUESTDATA["jordan"].status} appliedDate={STUDENREQUESTDATA["jordan"].appliedDate} img={STUDENREQUESTDATA["jordan"].img}/>
    </div>
  )
}

export default StudenRequests