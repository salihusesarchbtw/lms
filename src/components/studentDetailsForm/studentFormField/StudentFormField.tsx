import "./studentFormField.css"

interface StudentFormColumnInt {
  name : string
  label : string
}

function StudentFormField({name, label}:StudentFormColumnInt) {
  return (
    <div className="flex flex-col gap-2">
      <label className="capitalize font-inter text-xl text-gray-600">{label}</label>
      <input type="text" placeholder={name} className="placeholder:capitalize p-5 w-[30rem] bg-gray-200 rounded-lg focus:outline-gray-300" />
    </div>
  )
}

export default StudentFormField