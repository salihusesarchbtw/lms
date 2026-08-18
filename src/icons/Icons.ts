import type {FC, SVGProps} from "react";

const modules = import.meta.glob("../assets/icons/*.svg", {
    eager : true,
    import : "ReactComponent"
});

export interface iconDef {
    name : string,
    title : string,
    Icon : FC<SVGProps<SVGSVGElement>>
}

export const icons : Record<string, iconDef> = Object.entries(modules).reduce((acc, [path, mod]) => {
    const filename = path
    .split("/")
    .pop()!
    .replace(".svg", "");
    acc[filename] = {
        name : filename,
        title : filename,
        Icon : mod as FC<SVGProps<SVGSVGElement>>
    }
    return acc;
},
{} as Record<string, iconDef>
)

