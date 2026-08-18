import Button from "../button/Button";
import "./approvalStudentFields.css";
import DropDownMenue from "../dropDownMenue/DropDownMenue";


interface studentDataFieldCompProps {
  name : string,
  classCourse : string,
  contact : string,
  email : string
}

function ApprovalStudentDataField({name, classCourse, contact, email}:studentDataFieldCompProps) {
  
  return (
    <div className="grid grid-cols-6 pl-10 items-center mr-6 mt-5 border-b border-gray-300 pb-3">
      <span className="name capitalize text-lg">{name}</span>
      <span className="classCourse capitalize text-lg">{classCourse}</span>
      <span className="contact text-lg">{contact}</span>
      <span className="email text-lg">{email}</span>
      <div className="dropdownMenue">
        <DropDownMenue
            paddingX={0}
            paddingY={0}
            backgroundColor="white"
            className="w-32 flex border-none text-xl"
            options={["approve", "reject"]}
          />
      </div>
      <div className="btn">
        <Button  width={24} padding={5} paddingY={1} className="text-white ml-24" text="edit"/>
      </div>
    </div>
  );
}

export default ApprovalStudentDataField;
