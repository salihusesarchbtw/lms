import "./studentDetails.css"
import StudentOverviewCard from "../../../components/studentOverviewCard/StudentOverviewCard"
import StudentAction from "../../../components/studentAction/StudentAction"
import StudentDetailsForm from "../../../components/studentDetailsForm/StudentDetailsForm"

function StudentDetails() {
  return (
    <div className="p-28 pb-0 h-screen flex flex-col gap-20">
      <div className="topSection flex justify-between items-center h-[26%]">
        <StudentOverviewCard/>
        <StudentAction/>
      </div>
      <div className="bottomSection">
        <StudentDetailsForm/>
      </div>
    </div>
  )
}

export default StudentDetails