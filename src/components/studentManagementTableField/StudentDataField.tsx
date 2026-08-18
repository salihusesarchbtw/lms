import Button from "../button/Button";
import "./studentDataField.css";
import { useNavigate } from "react-router-dom";


interface studentDataFieldCompProps {
  studentID : number,
  name : string,
  classCourse : string,
  gender : string,
  contact : string,
  email : string
}

function studentDataField({studentID, name, classCourse, gender, contact, email}:studentDataFieldCompProps) {
  const studentDetails = useNavigate();
  return (
    <div className="grid grid-cols-7 pl-10 items-center mr-6 mt-5">
      <span className="studentID text-lg">{studentID}</span>
      <span className="name capitalize text-lg">{name}</span>
      <span className="classCourse capitalize text-lg">{classCourse}</span>
      <span className="gender capitalize text-lg">{gender}</span>
      <span className="contact text-lg">{contact}</span>
      <span className="email text-lg">{email}</span>
      <div className="btn">
        <Button  width={24} padding={5} paddingY={1} className="text-white" text="edit" onClick={()=>studentDetails('/students/student-details')}/>
      </div>
    </div>
  );
}

export default studentDataField;
