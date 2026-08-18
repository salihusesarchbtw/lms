import DropDownMenue from '../dropDownMenue/DropDownMenue'
import BarChartComp from './barChart/BarChartComp'
import './barChartAssemble.css'

function BarChartAssemble() {
    return (
        <div className="chartWrapper w-full h-[100%] flex justify-center flex-col bg-white rounded-xl mb-10">
            <div className="titleAndDropDownWrapper flex justify-between items-center pr-8">
                <div className="title capitalize ml-8 text-2xl font-inter font-semibold mb-1">
                    attendance
                </div>
                <DropDownMenue paddingX={0.5} paddingY={0.5} backgroundColor="" className="shrink-0 mr-5 w-64" options={["ECAT", "option one", "option two"]} />
            </div>
            <div className="flex mb-3">
                <div className="ml-8 present flex align-middle items-center">
                    <div className="color bg-[#03045E] h-3 w-3 mr-3"></div>
                    <span className="label">absent</span>
                </div>
                <div className="absent flex align-middle items-center ml-5">
                    <div className="color bg-white border border-gray-400 h-3 w-3 mr-3"></div>
                    <span className="label">present</span>
                </div>
            </div>
            <BarChartComp />
        </div>
    )
}

export default BarChartAssemble