import "./inputField.css"
import { GLOBAL_ICONS } from "../../globals"
import IconDisplayer from "../iconDisplayer/IconDisplayer"

interface inputFieldProps {
    className : string,
    placeholder : string
}

function InputField({className, placeholder}:inputFieldProps) {
  return (
    <div className="wrapper relative flex flex-shrink-0 flex-grow">
        <input type="text" placeholder={`${placeholder}`} className={`py-3 px-3 w-full focus:outline-gray-300 text-base capitalize placeholder-gray-600 text-gray-600 border border-gray-300  rounded-lg ${className}`} />
        <button className="absolute inset-y-0 right-0 px-5 flex items-center">
            <IconDisplayer Icon={GLOBAL_ICONS["search"].Icon}/>
        </button>
    </div>
  )
}

export default InputField