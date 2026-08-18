import "./resultCards.css"

export interface resultCardCompPropInt{
    color : string,
    bgColor : string, 
    number : number,
    status : string,
    emoji : string,
}

function ResultCards({color, number, status, emoji, bgColor} : resultCardCompPropInt) {
  return (
    <div className="w-[20rem] h-[8rem] box-border p-8 px-15 flex justify-between align-middle content-center rounded-[1.5rem]" style={{backgroundColor : bgColor}}>
        <div className="statusWrapper flex flex-col justify-center">
            <span className="num text-5xl font-inter font-semibold" style={{color : color}}>{number}</span>
            <span className="status capitalize font-inter font-semibold">{status}</span>
        </div>
        <div className="emojiWrapper flex content-center">
            <span className="emoji flex flex-col justify-center font-inter text-3xl font-bold" style={{color : color}}>{emoji}</span>
        </div>
    </div>
  )
}

export default ResultCards