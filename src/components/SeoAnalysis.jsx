import './SeoAnalysis.css'

// Conseils SEO et communication par nationalité
const nationalityAdvice = {
  'France': {
    language: 'Français',
    seoKeywords: ['restaurant tour eiffel', 'restaurant vue paris', 'brunch trocadéro', 'restaurant gastronomique paris 16'],
    landingPageIdeas: [
      'Page dédiée "Brunch dominical avec vue Tour Eiffel"',
      'Page "Événements privés et séminaires"',
      'Page "Menu déjeuner business"'
    ],
    communicationTips: [
      'Mettre en avant le prestige et l\'élégance',
      'Valoriser le patrimoine culinaire français',
      'Communiquer sur les produits de saison et locaux',
      'Utiliser un ton raffiné mais accessible'
    ],
    lunchMission: {
      targetAudience: 'Cadres parisiens, professionnels du quartier, touristes français de passage',
      strategies: [
        'Partenariat avec les entreprises du 16ème (offre corporate "Déjeuner Vue Eiffel")',
        'Menu express 45min pour les professionnels pressés',
        'Offre "Déjeuner + visite Palais de Chaillot" avec le musée',
        'Communication LinkedIn ciblée sur les cadres parisiens',
        'Programme fidélité "5 déjeuners = 1 offert" pour les habitués'
      ],
      seoKeywordsLunch: ['déjeuner tour eiffel', 'restaurant midi trocadéro', 'déjeuner affaires paris 16', 'menu midi vue eiffel']
    }
  },
  'États-Unis / Canada': {
    language: 'Anglais',
    seoKeywords: ['best eiffel tower restaurant', 'paris romantic dinner', 'french cuisine near trocadero', 'luxury dining paris'],
    landingPageIdeas: [
      'Page EN "Eiffel Tower View Dining Experience"',
      'Page "Romantic Paris Dinner Packages"',
      'Page "Private Events for Corporate Groups"'
    ],
    communicationTips: [
      'Mettre en avant l\'expérience "once in a lifetime"',
      'Proposer des menus avec descriptions détaillées',
      'Mentionner les options sans gluten/végétariennes',
      'Faciliter les réservations pour groupes touristiques'
    ],
    lunchMission: {
      targetAudience: 'Touristes américains/canadiens visitant la Tour Eiffel le matin',
      strategies: [
        'Package "Morning Eiffel Tower + Lunch with View" avec les tours operators',
        'Offre "Early Lunch" 11h30-12h30 pour ceux qui visitent tôt',
        'Partenariat avec les hôtels 5* du quartier (Peninsula, Shangri-La)',
        'Communication sur TripAdvisor et Yelp spécifique "lunch"',
        'Offre "Skip the dinner crowd - Lunch special" sur le site'
      ],
      seoKeywordsLunch: ['eiffel tower lunch', 'best lunch near trocadero', 'paris lunch with view', 'where to eat lunch eiffel tower']
    }
  },
  'Royaume-Uni': {
    language: 'Anglais',
    seoKeywords: ['paris restaurant booking', 'eiffel tower lunch', 'french fine dining', 'trocadero restaurant'],
    landingPageIdeas: [
      'Page EN "Weekend Eurostar Break Dining"',
      'Page "Afternoon Tea with Eiffel Tower View"'
    ],
    communicationTips: [
      'Mettre en avant la facilité d\'accès (Eurostar)',
      'Proposer des formules "afternoon tea" adaptées',
      'Ton poli et service attentionné valorisé',
      'Mentionner les options de paiement en GBP'
    ],
    lunchMission: {
      targetAudience: 'Britanniques en weekend Eurostar, arrivée matinale à Paris',
      strategies: [
        'Package "Eurostar Day Trip Lunch" - arrivée 10h, déjeuner 12h',
        'Partenariat Eurostar pour offres combinées train + déjeuner',
        'Communication ciblée gares St Pancras / Paris Nord',
        'Offre "Sunday Roast French Style" le dimanche midi',
        'Promotion weekend sur les sites de voyage UK'
      ],
      seoKeywordsLunch: ['paris day trip lunch', 'eurostar paris lunch', 'eiffel tower lunch booking', 'sunday lunch paris']
    }
  },
  'Brésil': {
    language: 'Portugais',
    seoKeywords: ['restaurante paris torre eiffel', 'jantar romantico paris', 'melhor restaurante paris', 'culinária francesa paris'],
    landingPageIdeas: [
      'Page PT-BR "Experiência gastronômica com vista para Torre Eiffel"',
      'Page "Pacotes especiais para brasileiros"'
    ],
    communicationTips: [
      'Ton chaleureux et accueillant',
      'Mettre en avant l\'expérience festive',
      'Proposer des plats copieux',
      'Communication active sur Instagram/WhatsApp'
    ],
    lunchMission: {
      targetAudience: 'Touristes brésiliens, souvent en groupes familiaux ou entre amis',
      strategies: [
        'Offre groupe "Almoço em família" avec menu adapté',
        'Partenariat avec agences de voyage brésiliennes (CVC, Decolar)',
        'Communication Instagram avec influenceurs brésiliens food/travel',
        'Menu "Almoço completo" copieux à prix fixe',
        'Accueil en portugais si possible (carte traduite minimum)'
      ],
      seoKeywordsLunch: ['almoço torre eiffel', 'onde almoçar paris', 'restaurante almoço paris', 'melhor almoço trocadero']
    }
  },
  'Italie': {
    language: 'Italien',
    seoKeywords: ['ristorante torre eiffel', 'cena romantica parigi', 'ristorante francese parigi', 'vista tour eiffel'],
    landingPageIdeas: [
      'Page IT "Cena con vista sulla Torre Eiffel"',
      'Page "Menu degustazione francese"'
    ],
    communicationTips: [
      'Mettre en avant la qualité des produits',
      'Proposer des accords mets-vins élaborés',
      'Ton élégant et passionné pour la gastronomie',
      'Valoriser le côté artistique de la présentation'
    ],
    lunchMission: {
      targetAudience: 'Italiens gastronomes, habitués aux longs déjeuners de qualité',
      strategies: [
        'Menu dégustation midi "Pranzo Gourmet" en 4 services',
        'Mettre en avant les accords mets-vins français',
        'Communication sur la qualité des produits et du chef',
        'Partenariat avec tours gastronomiques italiens',
        'Offre "Pranzo della domenica" familiale'
      ],
      seoKeywordsLunch: ['pranzo torre eiffel', 'ristorante pranzo parigi', 'dove mangiare a pranzo parigi', 'pranzo vista eiffel']
    }
  },
  'Allemagne': {
    language: 'Allemand',
    seoKeywords: ['restaurant eiffelturm', 'romantisches abendessen paris', 'französische küche paris', 'luxus restaurant paris'],
    landingPageIdeas: [
      'Page DE "Kulinarisches Erlebnis am Eiffelturm"',
      'Page "Geschäftsessen in Paris"'
    ],
    communicationTips: [
      'Information précise et structurée',
      'Détailler les menus et prix clairement',
      'Mettre en avant la ponctualité du service',
      'Valoriser le rapport qualité-prix'
    ],
    lunchMission: {
      targetAudience: 'Touristes allemands organisés, voyages d\'affaires',
      strategies: [
        'Menu "Business Lunch" avec timing précis (service en 1h)',
        'Réservation en ligne avec créneau horaire garanti',
        'Affichage clair des prix et compositions des menus',
        'Partenariat avec entreprises allemandes à Paris',
        'Communication sur la ponctualité et l\'efficacité du service'
      ],
      seoKeywordsLunch: ['mittagessen eiffelturm', 'restaurant mittag paris', 'business lunch paris', 'wo essen paris mittag']
    }
  },
  'Espagne': {
    language: 'Espagnol',
    seoKeywords: ['restaurante torre eiffel', 'cena romántica parís', 'restaurante con vistas parís', 'gastronomía francesa'],
    landingPageIdeas: [
      'Page ES "Experiencia gastronómica con vistas a la Torre Eiffel"',
      'Page "Cenas románticas en París"'
    ],
    communicationTips: [
      'Ton convivial et chaleureux',
      'Adapter les horaires (dîner plus tardif)',
      'Mettre en avant l\'ambiance festive',
      'Communication familiale bienvenue'
    ],
    lunchMission: {
      targetAudience: 'Espagnols en city-break, habitudes de déjeuner tardif (14h-15h)',
      strategies: [
        'Service déjeuner étendu jusqu\'à 15h30 pour cette clientèle',
        'Menu "Almuerzo completo" avec entrée-plat-dessert',
        'Communication sur l\'ambiance détendue du midi',
        'Partenariat avec Vueling/Iberia pour offres combinées',
        'Offre spéciale groupes d\'amis et familles'
      ],
      seoKeywordsLunch: ['almuerzo torre eiffel', 'donde comer paris mediodia', 'restaurante almuerzo paris', 'comer cerca torre eiffel']
    }
  },
  'Mexique': {
    language: 'Espagnol',
    seoKeywords: ['restaurante torre eiffel paris', 'donde comer en paris', 'restaurante romántico paris', 'comida francesa paris'],
    landingPageIdeas: [
      'Page ES-MX "Tu experiencia en París"',
      'Page "Paquetes especiales para viajeros mexicanos"'
    ],
    communicationTips: [
      'Ton chaleureux et festif',
      'Mettre en avant les célébrations (anniversaires, fiançailles)',
      'Proposer des options personnalisées',
      'Valoriser l\'expérience mémorable'
    ],
    lunchMission: {
      targetAudience: 'Mexicains en voyage de noces ou célébration spéciale',
      strategies: [
        'Package "Almuerzo de celebración" avec champagne et vue',
        'Décoration spéciale anniversaires/fiançailles sur demande',
        'Communication sur l\'expérience romantique du midi (moins bondé)',
        'Partenariat avec agences mexicaines spécialisées lune de miel',
        'Offre photo souvenir avec la Tour Eiffel en arrière-plan'
      ],
      seoKeywordsLunch: ['almuerzo romantico paris', 'donde comer paris luna de miel', 'restaurante especial paris', 'comida torre eiffel']
    }
  },
  'Australie': {
    language: 'Anglais',
    seoKeywords: ['paris restaurant eiffel tower', 'best french restaurant paris', 'romantic dinner paris', 'trocadero dining'],
    landingPageIdeas: [
      'Page EN-AU "Paris Fine Dining Experience"',
      'Page "Perfect for Your Paris Holiday"'
    ],
    communicationTips: [
      'Ton décontracté mais professionnel',
      'Mettre en avant l\'expérience unique',
      'Proposer des options pour régimes alimentaires variés',
      'Faciliter la réservation à distance (fuseau horaire)'
    ],
    lunchMission: {
      targetAudience: 'Australiens en "trip of a lifetime", souvent jet-laggés',
      strategies: [
        'Offre "Early Lunch" 11h30 pour les jet-laggés matinaux',
        'Brunch étendu le weekend adapté aux habitudes australiennes',
        'Communication sur le calme du midi vs la foule du soir',
        'Réservation en ligne 24/7 (décalage horaire)',
        'Options végétariennes et healthy mises en avant'
      ],
      seoKeywordsLunch: ['eiffel tower lunch booking', 'best lunch trocadero', 'paris lunch recommendations', 'brunch eiffel tower view']
    }
  },
  'Suisse': {
    language: 'Multilingue (FR/DE/IT)',
    seoKeywords: ['restaurant tour eiffel', 'eiffelturm restaurant', 'ristorante torre eiffel', 'gastronomie paris'],
    landingPageIdeas: [
      'Page multilingue "Excellence culinaire avec vue"',
      'Page "Séminaires et événements d\'entreprise"'
    ],
    communicationTips: [
      'Excellence et précision attendues',
      'Service irréprochable valorisé',
      'Proposer des options premium',
      'Discrétion et professionnalisme appréciés'
    ],
    lunchMission: {
      targetAudience: 'Suisses exigeants, voyages d\'affaires ou weekends gastronomiques',
      strategies: [
        'Menu "Déjeuner d\'Excellence" haut de gamme',
        'Service impeccable et timing respecté',
        'Partenariat avec entreprises suisses à Paris',
        'Communication TGV Lyria + déjeuner gastronomique',
        'Carte des vins premium mise en avant'
      ],
      seoKeywordsLunch: ['déjeuner gastronomique paris', 'mittagessen paris eiffelturm', 'business lunch paris luxe', 'restaurant midi trocadéro']
    }
  },
  'Japon': {
    language: 'Japonais',
    seoKeywords: ['パリ エッフェル塔 レストラン', 'パリ 高級レストラン', 'フランス料理 パリ', 'トロカデロ レストラン'],
    landingPageIdeas: [
      'Page JP avec photos de haute qualité des plats',
      'Page "Service personnalisé pour visiteurs japonais"'
    ],
    communicationTips: [
      'Politesse et respect formels essentiels',
      'Photos de plats très soignées',
      'Attention aux détails de présentation',
      'Service discret et attentionné'
    ],
    lunchMission: {
      targetAudience: 'Japonais organisés avec planning serré, appréciant les photos',
      strategies: [
        'Menu photo avec présentation impeccable des plats',
        'Timing précis du service (créneau 1h15 garanti)',
        'Partenariat avec tours operators japonais (JTB, HIS)',
        'Places "window seat" réservables pour photos parfaites',
        'Set menu "Déjeuner Français" avec portions adaptées'
      ],
      seoKeywordsLunch: ['パリ ランチ エッフェル塔', 'トロカデロ ランチ', 'パリ 昼食 おすすめ', 'エッフェル塔 レストラン 予約']
    }
  },
  'Émirats arabes unis': {
    language: 'Arabe/Anglais',
    seoKeywords: ['مطعم برج ايفل', 'best restaurant paris', 'luxury dining paris', 'halal restaurant paris'],
    landingPageIdeas: [
      'Page AR/EN "Luxury Dining Experience"',
      'Page "Halal Options Available"',
      'Page "Private Dining Suites"'
    ],
    communicationTips: [
      'Mettre en avant les options halal',
      'Proposer des espaces privés/VIP',
      'Service premium et personnalisé',
      'Accepter les réservations de grands groupes familiaux'
    ],
    lunchMission: {
      targetAudience: 'Familles émiraties aisées, groupes VIP',
      strategies: [
        'Options halal clairement identifiées sur le menu déjeuner',
        'Espaces privatifs disponibles le midi pour familles',
        'Service VIP avec butler dédié sur demande',
        'Partenariat avec concierges d\'hôtels de luxe',
        'Communication sur le calme et l\'intimité du midi vs le soir'
      ],
      seoKeywordsLunch: ['halal lunch paris', 'private dining paris lunch', 'luxury lunch eiffel tower', 'family lunch paris']
    }
  },
  'Arabie saoudite': {
    language: 'Arabe',
    seoKeywords: ['مطعم باريس', 'مطعم حلال باريس', 'برج ايفل مطعم', 'أفضل مطعم فرنسي'],
    landingPageIdeas: [
      'Page AR "تجربة طعام فاخرة في باريس"',
      'Page "خيارات حلال متاحة"'
    ],
    communicationTips: [
      'Options halal clairement indiquées',
      'Espaces privatifs pour familles',
      'Service très personnalisé',
      'Flexibilité pour grands groupes'
    ],
    lunchMission: {
      targetAudience: 'Familles saoudiennes, souvent grands groupes',
      strategies: [
        'Menu halal complet disponible au déjeuner',
        'Réservation de salons privés pour familles',
        'Flexibilité sur les horaires (déjeuner tardif accepté)',
        'Personnel arabophone si possible',
        'Communication via agences de voyage saoudiennes'
      ],
      seoKeywordsLunch: ['غداء حلال باريس', 'مطعم غداء برج ايفل', 'افضل غداء باريس', 'مطعم عائلي باريس']
    }
  }
}

// Default advice for countries not specifically listed
const defaultAdvice = {
  language: 'Anglais (international)',
  seoKeywords: ['eiffel tower restaurant', 'paris fine dining', 'trocadero restaurant', 'french cuisine paris'],
  landingPageIdeas: [
    'Page EN internationale optimisée',
    'Page "International Visitors Welcome"'
  ],
  communicationTips: [
    'Communication en anglais international',
    'Menu avec descriptions claires',
    'Photos de qualité des plats',
    'Processus de réservation simplifié'
  ],
  lunchMission: {
    targetAudience: 'Touristes internationaux visitant la Tour Eiffel',
    strategies: [
      'Package "Eiffel Tower Visit + Lunch" avec partenaires',
      'Offre "Early Bird Lunch" 11h30-12h30 à tarif avantageux',
      'Mise en avant sur Google Maps et TripAdvisor',
      'Communication multilingue sur les réseaux sociaux',
      'Réservation en ligne simplifiée avec confirmation immédiate'
    ],
    seoKeywordsLunch: ['eiffel tower lunch', 'lunch near trocadero', 'paris lunch with view', 'best lunch eiffel tower area']
  }
}

function SeoAnalysis({ countryData, selectedCountry, onSelectCountry }) {
  // Get top 15 countries excluding "Non renseigné"
  const topCountries = countryData
    .filter(c => c.country !== 'Non renseigné')
    .slice(0, 15)

  const currentCountry = selectedCountry || topCountries[0]
  const advice = nationalityAdvice[currentCountry?.country] || defaultAdvice

  return (
    <div className="seo-analysis">
      {/* Country selector */}
      <div className="country-selector">
        <label>Sélectionner un pays :</label>
        <select
          value={currentCountry?.country || ''}
          onChange={(e) => {
            const country = countryData.find(c => c.country === e.target.value)
            onSelectCountry(country)
          }}
        >
          {topCountries.map(c => (
            <option key={c.country} value={c.country}>
              {c.country} ({c.clientCount.toLocaleString('fr-FR')} clients)
            </option>
          ))}
        </select>
      </div>

      {currentCountry && (
        <div className="analysis-content">
          {/* Country Stats */}
          <div className="country-stats">
            <h3>{currentCountry.country}</h3>
            <div className="stats-grid">
              <div className="stat">
                <span className="stat-value">{currentCountry.clientCount.toLocaleString('fr-FR')}</span>
                <span className="stat-label">Clients</span>
              </div>
              <div className="stat">
                <span className="stat-value">{currentCountry.avgSpendPerCover}€</span>
                <span className="stat-label">Dépense moy./couvert</span>
              </div>
              <div className="stat">
                <span className="stat-value">{currentCountry.avgRating || 'N/A'}</span>
                <span className="stat-label">Note moyenne</span>
              </div>
              <div className="stat">
                <span className="stat-value">{currentCountry.vipPercentage}%</span>
                <span className="stat-label">VIP</span>
              </div>
            </div>
          </div>

          {/* Tags Analysis */}
          <div className="tags-analysis">
            <h4>Tags les plus fréquents</h4>
            <div className="tags-list">
              {currentCountry.topTags.slice(0, 5).map((tag, i) => (
                <div key={i} className="tag-item">
                  <span className="tag-name">{tag.tag}</span>
                  <span className="tag-count">{tag.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Lunch Mission - NEW SECTION */}
          <div className="lunch-mission">
            <h4>Mission : Plus de réservations le midi</h4>
            <p className="mission-context">
              Le restaurant est idéalement situé face à la Tour Eiffel - un atout majeur pour attirer les visiteurs du matin.
            </p>

            <div className="target-audience">
              <h5>Cible prioritaire</h5>
              <p>{advice.lunchMission.targetAudience}</p>
            </div>

            <div className="lunch-strategies">
              <h5>Stratégies recommandées</h5>
              <ul>
                {advice.lunchMission.strategies.map((strategy, i) => (
                  <li key={i}>{strategy}</li>
                ))}
              </ul>
            </div>

            <div className="lunch-keywords">
              <h5>Mots-clés SEO "Déjeuner"</h5>
              <div className="keywords-list">
                {advice.lunchMission.seoKeywordsLunch.map((kw, i) => (
                  <span key={i} className="keyword lunch-keyword">{kw}</span>
                ))}
              </div>
            </div>
          </div>

          {/* SEO Recommendations */}
          <div className="seo-recommendations">
            <h4>Recommandations SEO générales</h4>
            <p className="language-info">
              <strong>Langue cible :</strong> {advice.language}
            </p>

            <div className="keywords-section">
              <h5>Mots-clés suggérés</h5>
              <div className="keywords-list">
                {advice.seoKeywords.map((kw, i) => (
                  <span key={i} className="keyword">{kw}</span>
                ))}
              </div>
            </div>

            <div className="landing-pages-section">
              <h5>Idées de landing pages</h5>
              <ul>
                {advice.landingPageIdeas.map((idea, i) => (
                  <li key={i}>{idea}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Communication Tips */}
          <div className="communication-tips">
            <h4>Conseils de communication</h4>
            <ul>
              {advice.communicationTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default SeoAnalysis
