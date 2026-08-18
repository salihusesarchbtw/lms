import "./button.css"

export interface buttonProps {
    width : number,
    padding : number,
    text : string
    paddingY : number
    className : string
    onClick?: () => void;
}

function Button({width, padding, text, paddingY, className, onClick}:buttonProps) {
  return (
    <button style={
        {
            minWidth : `${width}%`,
            padding : `${padding}rem`,
            paddingTop : `${paddingY}rem`,
            paddingBottom : `${paddingY}rem`
        }
    }
    onClick={onClick}
    className={`rounded-md border border-[rgba(0,0,0,0)] bg-[#03045E] capitalize focus:outline-none font-inter cursor-pointer box-border font-medium transition-all ease-in hover:bg-white hover:text-[#03045E] hover:border hover:border-[#03045E] active:scale-75 duration-100 ${className}`}>{text}</button>
  )
}

export default Button