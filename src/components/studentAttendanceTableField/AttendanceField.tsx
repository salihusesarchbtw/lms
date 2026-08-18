import "./AttendanceField.css";


interface attendanceDataFieldCompProps {
  studentID : number,
  name : string,
  classCourse : string,
  date : string, 
  status : string, 
  percentage : string, 
  present : number, 
  absent : number
}

function AttendanceField({studentID, name, classCourse, date, status, present, percentage, absent}:attendanceDataFieldCompProps) {
  return (
    <div className="grid grid-cols-8 pl-10 items-center pr-6 mt-5 p-5 border-b border-gray-200">
      <span className="studentID text-lg text-[#3437ff]">{studentID}</span>
      <span className="name capitalize text-lg">{name}</span>
      <span className="classCourse capitalize text-lg">{classCourse}</span>
      <span className="gender capitalize text-lg">{date}</span>
      <span className="contact text-lg text-green-500">{status}</span>
      <span className="email text-lg">{present}</span>
      <span className="email text-lg text-[#3437ff]">{percentage}</span>
      <span className="email text-lg text-red-400">{absent}</span>
    </div>
  );
}

export default AttendanceField;
