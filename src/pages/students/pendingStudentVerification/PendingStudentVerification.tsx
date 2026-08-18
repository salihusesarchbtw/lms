import ApprovalStudentDataField from "../../../components/approvalStudentFields/ApprovalStudentFields";
import Button from "../../../components/button/Button";
import { studentData } from "../../../globals";
import "./pendingStudentVerification.css";

function PendingStudentVerification() {
  return (
    <div className="main p-20 pb-5">
        <div className="title">
        <h1 className="text-2xl text-slate-600 font-inter font-semibold mb-10 capitalize"># pending student requests</h1>
      </div>
      <div className="lowerSection h-screen">
        <div
          style={{
            borderTopRightRadius: "2rem",
            borderTopLeftRadius: "2rem",
          }}
          className="w-full scroll-auto bg-white box-border scrollbar-none mainDiv items-center"
        >
          <div className="wrapper bg-gray-200 p-10 pb-10 items-center justify-center">
            <div className="headerLine grid grid-cols-6">
              <span className="appliedDateLabel capitalize text-lg font-semibold font-inter">
                name
              </span>
              <span className="courseLabel capitalize text-lg font-semibold font-inter">
                class/course
              </span>
              <span className="statusLabel capitalize text-lg font-semibold font-inter">
                contact
              </span>
              <span className="statusLabel capitalize text-lg font-semibold font-inter">
                email
              </span>
               <span className="statusLabel capitalize text-lg font-semibold font-inter">
                status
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
          className="data w-full h-[40rem] bg-white overflow-y-auto overflow-hidden scroll"
        >
          {studentData.map((data) => (
            <ApprovalStudentDataField
              name={data.name}
              classCourse={data.classCourse}
              email={data.email}
              contact={data.contact}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PendingStudentVerification;
