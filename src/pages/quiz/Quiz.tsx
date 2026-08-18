import Button from "../../components/button/Button"
import TabularFields from "../../components/tabularFields/TabularFields"
import "./quiz.css"

function Quiz() {
  return (
    <div className="w-full h-fit p-20">
      <div className="titleAndBtn flex justify-between w-full">
        <span className="capitalize text-3xl font-inter font-semibold text-gray-600">
          quiz information form
        </span>
        <Button
          width={10}
          padding={1}
          paddingY={0.8}
          text="next"
          className="text-white font-inter text-xl font-semibold"
        />
      </div>
      <div className="field mt-20">
        <TabularFields label="mathematics" icon="dropdown"/>
        <TabularFields label="teacher's name" icon="result"/>
        <TabularFields label="quiz date" icon="schedule"/>
        <TabularFields label="quiz time" icon="time"/>
        <TabularFields label="duration" icon="time"/>
      </div>
    </div>
  )
}

export default Quiz