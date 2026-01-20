import { useState } from 'react'
import CountryChart from './CountryChart'
import SeoAnalysis from './SeoAnalysis'
import './Dashboard.css'

function Dashboard({ data }) {
  const [selectedCountry, setSelectedCountry] = useState(null)

  const handleCountryClick = (country) => {
    setSelectedCountry(country)
  }

  return (
    <main className="dashboard">
      {/* Summary Cards */}
      <section className="summary-cards">
        <div className="card">
          <span className="card-value">{data.totalClients.toLocaleString('fr-FR')}</span>
          <span className="card-label">Clients totaux</span>
        </div>
        <div className="card">
          <span className="card-value">{data.summary.totalCountries}</span>
          <span className="card-label">Pays représentés</span>
        </div>
        <div className="card">
          <span className="card-value">{data.summary.avgSpendPerCover}€</span>
          <span className="card-label">Dépense moy. / couvert</span>
        </div>
        <div className="card">
          <span className="card-value">{data.summary.avgRating}/5</span>
          <span className="card-label">Note moyenne</span>
          <span className="card-detail">({data.summary.clientsWithRating.toLocaleString('fr-FR')} avis)</span>
        </div>
      </section>

      {/* Detection Stats */}
      <section className="detection-info">
        <p>
          <strong>Détection des pays :</strong>{' '}
          {data.summary.countryDetection.fromField.toLocaleString('fr-FR')} via champ pays,{' '}
          {data.summary.countryDetection.fromPhone.toLocaleString('fr-FR')} via indicatif téléphone,{' '}
          {data.summary.countryDetection.unknown.toLocaleString('fr-FR')} non identifiés
        </p>
      </section>

      {/* Country Histogram */}
      <section className="chart-section">
        <h2>Répartition par pays</h2>
        <p className="chart-description">
          Cliquez sur un pays pour voir l'analyse SEO détaillée
        </p>
        <CountryChart
          countryData={data.countryData}
          onCountryClick={handleCountryClick}
          selectedCountry={selectedCountry}
        />
      </section>

      {/* SEO Analysis */}
      <section className="seo-section">
        <h2>Analyse SEO & conseils par nationalité</h2>
        <SeoAnalysis
          countryData={data.countryData}
          selectedCountry={selectedCountry}
          onSelectCountry={setSelectedCountry}
        />
      </section>
    </main>
  )
}

export default Dashboard
