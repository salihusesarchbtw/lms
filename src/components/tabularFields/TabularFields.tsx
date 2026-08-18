import { GLOBAL_ICONS } from "../../globals";
import IconDisplayer from "../iconDisplayer/IconDisplayer";
import "./tabularFields.css";

export interface tabularFieldsCompProps {
    label : string,
    icon : string
}

function TabularFields({label, icon} : tabularFieldsCompProps) {
  return (
    <div className="field flex align-middle justify-between bg-gray-200 p-5 border-b-4 border-gray-300 mt-5 hover:cursor-pointer">
      <span className="label capitalize font-inter font-xl text-gray-600 font-semibold">{label}</span>
      <span className="icon">
        <IconDisplayer Icon={GLOBAL_ICONS[icon].Icon} />
      </span>
    </div>
  );
}

export default TabularFields;
