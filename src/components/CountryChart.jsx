import { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts'
import './CountryChart.css'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="custom-tooltip">
        <p className="tooltip-country">{data.country}</p>
        <p className="tooltip-clients">
          <strong>{data.clientCount.toLocaleString('fr-FR')}</strong> clients
        </p>
        <hr />
        <p className="tooltip-spend">
          Dépense moy. / couvert: <strong>{data.avgSpendPerCover}€</strong>
        </p>
        <p className="tooltip-rating">
          Note moyenne: <strong>{data.avgRating !== null ? `${data.avgRating}/5` : 'Aucun avis'}</strong>
          {data.clientsWithRating > 0 && (
            <span className="rating-count"> ({data.clientsWithRating} avis)</span>
          )}
        </p>
        {data.detectedFromPhone > 0 && (
          <p className="tooltip-detection">
            <em>({data.detectedFromPhone} détectés via téléphone)</em>
          </p>
        )}
      </div>
    )
  }
  return null
}

function CountryChart({ countryData, onCountryClick, selectedCountry }) {
  const [showAll, setShowAll] = useState(false)

  // Filter out "Non renseigné" and limit to top countries
  const filteredData = countryData
    .filter(c => c.country !== 'Non renseigné')

  const displayData = showAll ? filteredData : filteredData.slice(0, 20)

  const handleClick = (data) => {
    if (data && data.activePayload) {
      onCountryClick(data.activePayload[0].payload)
    }
  }

  return (
    <div className="country-chart">
      <div className="chart-controls">
        <button
          className={!showAll ? 'active' : ''}
          onClick={() => setShowAll(false)}
        >
          Top 20
        </button>
        <button
          className={showAll ? 'active' : ''}
          onClick={() => setShowAll(true)}
        >
          Tous les pays ({filteredData.length})
        </button>
      </div>

      <ResponsiveContainer width="100%" height={showAll ? filteredData.length * 25 : 500}>
        <BarChart
          data={displayData}
          layout="vertical"
          margin={{ top: 10, right: 30, left: 100, bottom: 10 }}
          onClick={handleClick}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
          <XAxis type="number" tickFormatter={(value) => value.toLocaleString('fr-FR')} />
          <YAxis
            type="category"
            dataKey="country"
            width={90}
            tick={{ fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="clientCount"
            radius={[0, 4, 4, 0]}
            cursor="pointer"
          >
            {displayData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={selectedCountry?.country === entry.country ? '#2563eb' : '#60a5fa'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CountryChart
