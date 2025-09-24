import React, { useEffect, useState } from 'react'
import Chart from 'react-google-charts'

const Linechart = ({historicalData}) => {

    const [data, setData] = useState([["Date", "Prices"]])

    useEffect(() => {
        let dataCopy = [["Data", "Prices"]];
        if(historicalData.prices){
            historicalData.prices.map((item)=>{
                dataCopy.push([`${new Date(item[0]).toLocaleDateString().slice(0,-5)}`, item[1]])
            })
            setData(dataCopy);
        }
    },[historicalData])
  return (
  <Chart
    chartType="LineChart"
    data={data}
    width="600px"
    height="250px"
    legend_toggle
  />
  )
}

export default Linechart