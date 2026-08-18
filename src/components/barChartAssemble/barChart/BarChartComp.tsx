import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts'
import CustomBar from '../../customBar/CustomBar'

const chartData = [
  {day : "MON", absent : 20, present : 80},
  {day : "TUE", absent : 50, present : 50},
  {day : "WED", absent : 10, present : 90},
  {day : "THU", absent : 20, present : 80},
  {day : "FRI", absent : 40, present : 60},
  {day : "SAT", absent : 30, present : 70},
]

function BarChartComp() {
  return (
    <ResponsiveContainer width="95%" height="70%">
      <BarChart data={chartData} barGap={-20}>
        <CartesianGrid vertical={false} horizontal={true} strokeDasharray="3 3" />
          <XAxis dataKey="day" axisLine={false} tickLine={false}/>
          <YAxis axisLine={false} tickLine={false} ticks={[0,20,40,60,80,100]} domain={[0,100]}/>
          <Tooltip/>
          <Bar dataKey="present" fill='#03045E' shape={<CustomBar />}/>
          <Bar dataKey="absent" fill='#03045e33' shape={<CustomBar />}/>
      </BarChart>
    </ResponsiveContainer>
  )
}

export default BarChartComp