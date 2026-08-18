import Button from "../../components/button/Button";
import TabularFields from "../../components/tabularFields/TabularFields";
import "./courses.css";

function Courses() {
  return (
    <div className="w-full h-fit p-20">
      <div className="titleAndBtn flex justify-between w-full">
        <span className="capitalize text-3xl font-inter font-semibold text-gray-600">
          add details and content
        </span>
        <Button
          width={10}
          padding={1}
          paddingY={0.8}
          text="clear"
          className="text-white font-inter"
        />
      </div>
      <div className="field mt-20">
        <TabularFields label="select course" icon="dropdown"/>
        <TabularFields label="select subject" icon="dropdown"/>
        <TabularFields label="upload video" icon="upload"/>
        <TabularFields label="upload material" icon="upload"/>
        <TabularFields label="title of content" icon="result"/>
        <TabularFields label="description" icon="result"/>
      </div>
    </div>
  );
}

export default Courses;
