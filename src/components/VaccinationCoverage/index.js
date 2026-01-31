import {BarChart, Bar, XAxis, YAxis, Legend} from 'recharts'

import './index.css'

const VaccinationCoverage = props => {
  const {vaccineCoverage} = props

  return (
    <div className="coverage-bg">
      <h1 className="coverage-heading">Vaccination Coverage</h1>
      <BarChart
        width={1000}
        height={300}
        data={vaccineCoverage}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <XAxis
          type="category"
          dataKey="vaccineDate"
          tick={{stroke: 'gray', strokeWidth: 1}}
        />

        <YAxis tick={{stroke: 'gray', strokeWidth: 0}} />

        <Legend
          wrapperStyle={{
            padding: 10,
            borderRadius: '10px',
          }}
        />
        <Bar
          dataKey="dose1"
          name="Dose 1"
          fill="#5a8dee"
          barSize={40}
          radius={[10, 10, 0, 0]}
        />

        <Bar
          dataKey="dose2"
          name="Dose 2"
          fill="#f54394"
          barSize={40}
          radius={[10, 10, 0, 0]}
        />
      </BarChart>
    </div>
  )
}

export default VaccinationCoverage
