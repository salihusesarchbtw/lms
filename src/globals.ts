import { icons } from "./icons/Icons";
import type { iconDef } from "./icons/Icons";
import type { FC, SVGProps } from "react";
import img from "./assets/images/jordan.jpeg"

export interface studenDataInt {
    studentID:number
    name: string,
    classCourse:string,
    gender:string,
    contact:string,
    email:string,
}

export interface studentResultDataInt {
    studentID : number,
    name : string,
    classCourse : string,
    result : string,
    percentage : string, 
    correct : number, 
    incorrect : number
}

export interface AttendanceDataInt {
  studentID : number,
  name : string,
  classCourse : string,
  date : string, 
  status : string, 
  percentage : string, 
  present : number, 
  absent : number
}

export interface studentApprovalDataInt {
    name: string,
    classCourse:string,
    contact:string,
    email:string,
}

export interface nav {
    name : string,
    title : string,
    path : string,
}

export interface StudenRequestsInt {
    name : string,
    appliedDate : string,
    course : string, 
    status : string
    img : string
}

export interface mockTestCardData {
    title : string,
    date : string,
    time : string,
    venue : string,
}

export interface mockTestCard {
    icon : FC<SVGProps<SVGSVGElement>>,
    label : string
}

export const GLOBAL_ICONS : Record<string, iconDef>  = {
    ...icons,
}

export const NAV : Record<string, nav> = {
    dashboard : {
        name : "dashboard",
        title : "welcome back",
        path : "dashboard",
    },
    students : {
        name : "students",
        title : "student management",
        path : "students",
        
    },
    attendance : {
        name : "attendance",
        title : "attendance records",
        path : "attendance",
    },
    result : {
        name : "result",
        title : "OMR result checker",
        path : "result",
    },
    course : {
        name : "course",
        title : "upload course content",
        path : "courses",
    },
    quiz : {
        name : "quiz",
        title : "quiz management",
        path : "quiz",
    },
}

export const MOCKTESTCARDDATA : Record<string, mockTestCardData> = {
    mdcat : {
        title : "MDCAT",
        date : "July, 30 2024",
        time : "10:00 AM - 12:00 PM",
        venue : "Exam Hall A"
    }
}

export const MOCKTESTCARD : Record<string, mockTestCard> = {
    date : {
        icon : GLOBAL_ICONS["calander"].Icon,
        label : "date",
    },
    time : {
        icon : GLOBAL_ICONS["time"].Icon,
        label : "time"
    },
    venue : {
        icon : GLOBAL_ICONS["location"].Icon,
        label : "venue"
    }
}

export const STUDENREQUESTDATA : Record<string, StudenRequestsInt> = {
    jordan : {
        name : "jordan",
        appliedDate : "22, July, 2024",
        status : "pending",
        course : "computer science",
        img : img
    },
}

export const studentData : Array<studenDataInt> = [
    {
        studentID:2012,
        name: "francisco",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        studentID:2026,
        name: "cedric",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        studentID:1912,
        name: "klaus",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        studentID:1458,
        name: "damon",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        studentID:2356,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        studentID:6757,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        studentID:2358,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        studentID:3567,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        studentID:3656,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        studentID:4567,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        studentID:2345,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        studentID:1353,
        name: "edward",
        classCourse: "ECAT",
        gender : "male",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },

]

export const studentApprovalData : Array<studentApprovalDataInt> = [
    {
        name: "francisco",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        name: "cedric",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        name: "klaus",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        name: "damon",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },
    {
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },{
        name: "edward",
        classCourse: "ECAT",
        contact : "03019245812",
        email : "jordan@gmail.com"
    },

]

export const AttendanceData : Array<AttendanceDataInt> = [
    {
        studentID:3656,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3657,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3658,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3659,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3660,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3661,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3662,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3663,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3664,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3665,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3666,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3657,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },{
        studentID:3658,
        name: "edward",
        classCourse: "ECAT",
        status : "check",
        date : "24-12-2025",
        percentage : "95%",
        present : 25,
        absent : 55
    },

]

export const resultData : Array<studentResultDataInt> = [
    {
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },{
        studentID : 3045,
        name : "klaus",
        classCourse : "ECAT",
        result : "#",
        percentage : "92%", 
        correct : 92, 
        incorrect : 8
    },
]