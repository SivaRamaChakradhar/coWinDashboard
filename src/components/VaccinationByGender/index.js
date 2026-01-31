import {PieChart, Pie, Cell, Legend} from 'recharts'

import './index.css'

const VaccinationByGender = props => {
  const {vaccinationByGender} = props

  return (
    <div className="byGender-bg">
      <h1 className="byGender-heading">Vaccination by Gender</h1>

      <PieChart width={1000} height={300}>
        <Pie
          data={vaccinationByGender}
          cx="50%"
          cy="70%"
          startAngle={180}
          endAngle={0}
          innerRadius="40%"
          outerRadius="70%"
          dataKey="count"
          nameKey="gender"
        >
          <Cell name="Male" fill="#f54394" />
          <Cell name="Female" fill="#5a8dee" />
          <Cell name="Others" fill="#2cc6c6" />
        </Pie>
        <Legend />
      </PieChart>
    </div>
  )
}

export default VaccinationByGender
