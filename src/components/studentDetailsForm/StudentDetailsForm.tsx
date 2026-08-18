import "./studentDetailsForm.css"
import StudentFormColumn from "./studentFormColumn/StudentFormColumn"

let name = "jordan barett"

function StudentDetailsForm() {
  return (
    <div className="flex justify-between">
      <StudentFormColumn name={name}/>
      <StudentFormColumn name={name}/>
      <StudentFormColumn name={name}/>
    </div>
  )
}

export default StudentDetailsForm