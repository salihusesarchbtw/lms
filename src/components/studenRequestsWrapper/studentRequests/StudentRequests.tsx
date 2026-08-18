import { GLOBAL_ICONS } from "../../../globals";
import IconDisplayer from "../../iconDisplayer/IconDisplayer";
import "./studentRequests.css";
import Button from "../../button/Button";
import DropDownMenue from "../../dropDownMenue/DropDownMenue";

interface StudenRequestsPropsInterface {
    name: string;
    appliedDate: string;
    course: string;
    status: string;
    img: string;
}

function StudentRequests({
    name,
    appliedDate,
    course,
    status,
    img,
}: StudenRequestsPropsInterface) {
    return (
        <div className="grid grid-cols-5 items-center border-b-2 border-gray-200 border-dashed pb-3 pt-2 pr-5">
            <div className="nameWrapper flex items-center gap-3">
                <img src={img} className="w-12 rounded-full" />
                <span className="name font-inter capitalize">{name}</span>
            </div>
            <div className="appliedDateWrapper">
                <span className="appliedDate font-inter capitalize">
                    {appliedDate}
                </span>
            </div>
            <div className="courseWrapper">
                <span className="course font-inter capitalize">{course}</span>
            </div>
            <div className="statusAndBtn&DropDownWrapper flex items-center gap-36">
                <div className="statusWrapper w-1/3">
                    <span className="status font-inter capitalize">{status}</span>
                </div>
                <div className="btn&dropDown flex gap-2 w-2/3 items-center">
                    <Button width={7} padding={1} paddingY={0.5} text="view details" className="shrink-0 text-xs text-white"/>
                    <DropDownMenue paddingX={0.5} paddingY={0.5} backgroundColor="" className="shrink-0 w-32" options={["accept","reject"]}/>
                </div>
            </div>
        </div>
    );
}

export default StudentRequests;
