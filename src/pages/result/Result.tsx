import "./result.css"
import InputField from "../../components/inputField/InputField"
import Button from "../../components/button/Button.tsx"
import ResultCards from "../../components/resultCards/ResultCards.tsx"
import IconDisplayer from "../../components/iconDisplayer/IconDisplayer.tsx"
import { GLOBAL_ICONS, resultData } from "../../globals.ts"
import ResultTable from "../../components/studentResultTableField/ResultTable.tsx"

function Result() {
    const days = 100
    return (
        <div className="p-10 px-24 bg-gray-100 h-fit w-full">
            <div className="upperSection">
                <div className="upmostSection flex gap-10">
                    <InputField className="w-full" placeholder="Enter Name" />
                    <InputField className="w-full" placeholder="Enter Test Name" />
                    <Button width={24} padding={1} paddingY={0.8} text="upload OMR sheets" className="text-white font-inter" />
                    <Button width={24} padding={1} paddingY={0.8} text="upload answer key" className="text-white font-inter" />
                </div>
                <div className="infoCardSection mt-20">
                    <div className="titleAndStatus ml-2 flex justify-between">
                        <span className="text-2xl font-inter font-semibold text-gray-600 uppercase">physics test - 1</span>
                        <span className="status text-2xl font-inter font-semibold text-gray-600 capitalize">processing files ...... please wait</span>
                    </div>
                    <div className="cards ml-2 mt-10 flex gap-5">
                        <ResultCards bgColor={"#97fc9b"} color={"#038527"} status="passed" number={78} emoji="#" />
                        <ResultCards bgColor={"#ff7373"} color={"#850303"} status="failed" number={22} emoji="X" />
                        <ResultCards bgColor={"#faf6a0"} color={"#ada502"} status="highest score" number={95} emoji=":>" />
                        <ResultCards bgColor={"#6e9cff"} color={"#002169"} status="lowest score" number={75} emoji=":<" />
                    </div>
                </div>
            </div>
            <div className="lowerSection">
                <div className=" py-20 h-full w-full bg-gray-100 flex flex-col">
                    <div className="parentWrapper px-5 h-full pl-0 w-full flex flex-col gap-10">
                        <span className="filterLabel capitalize font-bold text-gray-500 text-3xl font-inter mb-2">
                            # filter
                        </span>
                        <div className="upperSection headerWrapper flex flex-wrap items-center gap-[1.5rem] w-full mt-2 mb-2">
                            <InputField className="w-full" placeholder="name" />
                            <InputField className="w-full" placeholder="status" />
                            <InputField className="w-full" placeholder="ID" />
                            <Button
                                width={10}
                                padding={1}
                                paddingY={0.8}
                                text="search"
                                className="text-white font-inter"
                            />
                            <Button
                                width={10}
                                padding={1}
                                paddingY={0.8}
                                text="clear"
                                className="bg-gray-400 text-white font-inter"
                            />
                        </div>
                        <div className="lowerSection h-[100%] mt-5">
                            <div
                                style={{
                                    borderTopRightRadius: "2rem",
                                    borderTopLeftRadius: "2rem",
                                }}
                                className="w-full scroll-auto bg-white box-border scrollbar-none mainDiv"
                            >
                                <div className="wrapper bg-gray-200">
                                    <div className="header flex justify-between bg-gray-300 p-10 pt-10 pb-5">
                                        <span className="capitalize text-3xl font-semibold font-inter">
                                            ECAT students
                                        </span>
                                        <div className="dayCount mr-40">
                                            <span className="font-inter font-semibold text-gray-500 text-xl">
                                                Total Days : <span className="text-blue-600">{days}</span>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="headerLine grid grid-cols-8 bg-gray-200 p-10 pb-5">
                                        <span className="nameLabel capitalize text-lg font-semibold font-inter">
                                            student ID
                                        </span>
                                        <span className="appliedDateLabel capitalize text-lg font-semibold font-inter">
                                            name
                                        </span>
                                        <span className="courseLabel capitalize text-lg font-semibold font-inter">
                                            class/course
                                        </span>
                                        <span className="statusLabel capitalize text-lg font-semibold font-inter">
                                            result
                                        </span>
                                        <span className="statusLabel capitalize text-lg font-semibold font-inter">
                                            percentage
                                        </span>
                                        <span className="statusLabel capitalize text-lg font-semibold font-inter">
                                            correct
                                        </span>
                                        <span className="statusLabel capitalize text-lg font-semibold font-inter">
                                            incorrect
                                        </span>
                                        <span className="statusLabel capitalize text-lg font-semibold font-inter">
                                            OMR
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div
                                style={{
                                    scrollbarWidth: "none",
                                    borderBottomRightRadius: "2rem",
                                    borderBottomLeftRadius: "2rem",
                                }}
                                className="data w-full h-[39rem] bg-white overflow-y-auto overflow-hidden scroll"
                            >
                                {resultData.map((data) => (
                                    <ResultTable
                                        name={data.name}
                                        classCourse={data.classCourse}
                                        studentID={data.studentID}
                                        result={data.result}
                                        percentage={data.percentage}
                                        correct={data.correct}
                                        incorrect={data.incorrect}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="btnwrapper flex gap-10 mt-5">
                            <button className="p-5 border-4 rounded-xl font-bold capitalize w-72 flex items-center justify-center gap-2 transition-all ease-in text-red-800 border-red-800 hover:text-white hover:bg-red-800 active:scale-75 duration-100">
                                <p>
                                    download <span className="upper  case">pdf</span>
                                </p>
                                <IconDisplayer Icon={GLOBAL_ICONS["download"].Icon} />
                            </button>
                            <button className="p-5 border-4 rounded-xl font-bold capitalize w-72 flex items-center justify-center gap-2 transition-all ease-in text-[#03045E] border-[#03045E] hover:text-white hover:bg-[#03045E] active:scale-75 duration-100">
                                <p>
                                    download <span className="uppercase">csv</span>
                                </p>
                                <IconDisplayer Icon={GLOBAL_ICONS["download"].Icon} />
                            </button>
                            <button className="p-5 border-4 rounded-xl font-bold capitalize w-fit flex items-center justify-center gap-2 transition-all ease-in text-gray-900 border-gray-900 hover:text-white hover:bg-gray-900 active:scale-75 duration-100">
                                <p>
                                    download <span className="capitalize">save to database</span>
                                </p>
                                <IconDisplayer Icon={GLOBAL_ICONS["download"].Icon} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Result