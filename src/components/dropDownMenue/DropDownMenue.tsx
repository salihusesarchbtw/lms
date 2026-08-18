import IconDisplayer from "../iconDisplayer/IconDisplayer";
import { GLOBAL_ICONS } from "../../globals";

interface dropDownMenue {
  backgroundColor?: string;
  className?: string;
  paddingY?: number;
  paddingX?: number;
  options: unknown[];
}

function DropDownMenue({
  backgroundColor,
  className,
  paddingY,
  paddingX,
  options,
}: dropDownMenue) {
  return (
    <div
      className="relative inline-block">
      <select
        name="ecatOptions"
        id="ecatDropDown"
        className={`outline-none border border-gray-300 focus:ring-0 rounded-lg cursor-pointer font-inter font-normal appearance-none box-border capitalize ${className}`}
        style={{
          backgroundColor: `${backgroundColor}`,
          padding: `${paddingY}rem ${paddingX}rem`,
        }}
      >
        {options.map((items, index) => {
          return (
            <option key={index} value={String(items)}>
              {String(items)}
            </option>
          );
        })}
      </select>
      <div className="absolute inset-y-0 right-2 top-2 pr-3 flex items-center">
        <IconDisplayer Icon={GLOBAL_ICONS["dropdown"].Icon} />
      </div>
    </div>
  );
}

export default DropDownMenue;
