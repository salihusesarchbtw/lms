import Button from "../button/Button";
import "./resultTable.css";


interface resultDataFieldCompProps {
  studentID: number,
  name: string,
  classCourse: string,
  result: string,
  percentage: string,
  correct: number,
  incorrect: number
}

function ResultTable({ studentID, name, classCourse, result, correct, incorrect, percentage, }: resultDataFieldCompProps) {
  return (
    <div className="grid grid-cols-8 pl-10 items-center pr-6 mt-5 p-5 border-b border-gray-200">
      <span className="studentID text-lg text-[#3437ff]">{studentID}</span>
      <span className="name capitalize text-lg">{name}</span>
      <span className="classCourse capitalize text-lg">{classCourse}</span>
      <span className="gender capitalize text-lg">{result}</span>
      <span className="contact text-lg text-green-500">{percentage}</span>
      <span className="email text-lg">{correct}</span>
      <span className="email text-lg text-[#3437ff]">{incorrect}</span>
      <Button
        width={10}
        padding={1}
        paddingY={0.8}
        text="OMR"
        className="text-white font-inter"
      />
    </div>
  );
}

export default ResultTable;
