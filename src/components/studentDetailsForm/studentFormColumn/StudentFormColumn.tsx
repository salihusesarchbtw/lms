import "./studentFormColumn.css"
import StudentFormField from "../studentFormField/StudentFormField"

interface StudentFormColumnInt {
  name : string
}

function StudentFormColumn({name}:StudentFormColumnInt) {
  return (
    <div className="flex flex-col gap-5">
      <StudentFormField name={name} label="name"/>
      <StudentFormField name={name} label="father's name"/>
      <StudentFormField name={name} label="surname"/>
      <StudentFormField name={name} label="date of birth"/>
    </div>
  )
}

export default StudentFormColumn