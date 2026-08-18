import "./iconDisplayer.css"
import type { FC, SVGProps } from "react"

type IconDisplayerProps = {
    Icon : FC<SVGProps<SVGSVGElement>>
}&SVGProps<SVGSVGElement>;

export default function IconDisplayer({Icon, ...rest}:IconDisplayerProps){
  return (
    <>
        <Icon {...rest} width={"1.5rem"} height={"1.5rem"}/>
    </>
  )
}

