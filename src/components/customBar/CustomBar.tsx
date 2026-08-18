import React from "react"

interface CustomBarProps {
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string
  strokeWidth : number,
  stroke : string
}

const CustomBar: React.FC<CustomBarProps> = ({ x, y, width, height, fill, stroke, strokeWidth }) =>{
  const radius = 6;
  const barWidth = width * 0.4;
  const offsetX = (width - barWidth) / 2;
  return (
    <path
      d={`
        M${x + offsetX},${y + radius}
        a${radius},${radius} 0 0 1 ${radius},-${radius}
        h${barWidth - 2 * radius}
        a${radius},${radius} 0 0 1 ${radius},${radius}
        v${height - radius}
        h-${barWidth}
        Z
      `}
      fill={fill}
      strokeWidth = {strokeWidth}
      stroke = {stroke}
    />
  )
}

export default CustomBar