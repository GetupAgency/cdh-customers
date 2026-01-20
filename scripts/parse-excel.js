import XLSX from 'xlsx';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { writeFileSync, mkdirSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const excelPath = join(__dirname, '../../data/clients_export_CafdelHomme_09_31.xlsx');
const outputPath = join(__dirname, '../src/data/clients.json');

// Mapping des indicatifs téléphoniques vers les pays
const phoneCountryMap = {
  '+33': 'France',
  '+1': 'États-Unis / Canada',
  '+44': 'Royaume-Uni',
  '+49': 'Allemagne',
  '+39': 'Italie',
  '+34': 'Espagne',
  '+32': 'Belgique',
  '+41': 'Suisse',
  '+31': 'Pays-Bas',
  '+351': 'Portugal',
  '+352': 'Luxembourg',
  '+43': 'Autriche',
  '+45': 'Danemark',
  '+46': 'Suède',
  '+47': 'Norvège',
  '+48': 'Pologne',
  '+358': 'Finlande',
  '+353': 'Irlande',
  '+30': 'Grèce',
  '+420': 'République tchèque',
  '+36': 'Hongrie',
  '+40': 'Roumanie',
  '+7': 'Russie',
  '+380': 'Ukraine',
  '+90': 'Turquie',
  '+81': 'Japon',
  '+82': 'Corée du Sud',
  '+86': 'Chine',
  '+852': 'Hong Kong',
  '+853': 'Macao',
  '+886': 'Taïwan',
  '+65': 'Singapour',
  '+60': 'Malaisie',
  '+62': 'Indonésie',
  '+63': 'Philippines',
  '+66': 'Thaïlande',
  '+84': 'Vietnam',
  '+91': 'Inde',
  '+92': 'Pakistan',
  '+971': 'Émirats arabes unis',
  '+966': 'Arabie saoudite',
  '+974': 'Qatar',
  '+973': 'Bahreïn',
  '+965': 'Koweït',
  '+968': 'Oman',
  '+972': 'Israël',
  '+961': 'Liban',
  '+962': 'Jordanie',
  '+20': 'Égypte',
  '+212': 'Maroc',
  '+213': 'Algérie',
  '+216': 'Tunisie',
  '+27': 'Afrique du Sud',
  '+234': 'Nigeria',
  '+254': 'Kenya',
  '+55': 'Brésil',
  '+54': 'Argentine',
  '+52': 'Mexique',
  '+56': 'Chili',
  '+57': 'Colombie',
  '+51': 'Pérou',
  '+58': 'Venezuela',
  '+61': 'Australie',
  '+64': 'Nouvelle-Zélande',
  '+377': 'Monaco',
  '+376': 'Andorre',
  '+350': 'Gibraltar',
  '+356': 'Malte',
  '+357': 'Chypre',
  '+370': 'Lituanie',
  '+371': 'Lettonie',
  '+372': 'Estonie',
  '+375': 'Biélorussie',
  '+385': 'Croatie',
  '+386': 'Slovénie',
  '+381': 'Serbie',
  '+387': 'Bosnie-Herzégovine',
  '+389': 'Macédoine du Nord',
  '+382': 'Monténégro',
  '+355': 'Albanie',
  '+359': 'Bulgarie',
  '+421': 'Slovaquie'
};

// Function to detect country from phone number
function getCountryFromPhone(phone) {
  if (!phone) return null;

  const cleaned = String(phone).replace(/\s/g, '');

  // Sort by length (descending) to match longer codes first (+971 before +97)
  const sortedCodes = Object.keys(phoneCountryMap).sort((a, b) => b.length - a.length);

  for (const code of sortedCodes) {
    if (cleaned.startsWith(code)) {
      return phoneCountryMap[code];
    }
  }

  // Check for numbers starting with 0 (French format without country code)
  if (cleaned.startsWith('0') && cleaned.length >= 10) {
    return 'France';
  }

  return null;
}

console.log('Reading Excel file...');
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];

// Parse to JSON with headers
const rawData = XLSX.utils.sheet_to_json(sheet);
console.log(`Found ${rawData.length} clients`);

// Helper to parse currency values like "€90" or "€1,346"
function parseCurrency(value) {
  if (!value) return 0;
  const cleaned = String(value).replace(/[€,\s]/g, '');
  return parseFloat(cleaned) || 0;
}

// Helper to parse rating
function parseRating(value) {
  if (!value) return null;
  const num = parseFloat(value);
  return isNaN(num) ? null : num;
}

// Stats for country detection
let countryFromField = 0;
let countryFromPhone = 0;
let countryUnknown = 0;

// Process each client
const clients = rawData.map((row, index) => {
  let country = row['Country'] || null;
  let countrySource = 'field';

  // If no country, try to detect from phone
  if (!country || country.trim() === '') {
    const phone = row['Phone'] || row['Work Phone'];
    const detectedCountry = getCountryFromPhone(phone);
    if (detectedCountry) {
      country = detectedCountry;
      countrySource = 'phone';
      countryFromPhone++;
    } else {
      country = 'Non renseigné';
      countrySource = 'unknown';
      countryUnknown++;
    }
  } else {
    countryFromField++;
  }

  return {
    id: index + 1,
    salutation: row['Salutation'] || null,
    lastName: row['Client Last Name'] || null,
    firstName: row['Client First Name'] || null,
    title: row['Title'] || null,
    company: row['Company'] || null,
    gender: row['Gender'] || null,
    vip: row['VIP'] === 'Yes',
    visits: parseInt(row['Visits']) || 0,
    cancels: parseInt(row['Cancels']) || 0,
    noShows: parseInt(row['No Shows']) || 0,
    orders: parseInt(row['Orders']) || 0,
    spendPerCover: parseCurrency(row['Spend / Cover']),
    totalSpend: parseCurrency(row['Total Spend']),
    spendPerVisit: parseCurrency(row['Spend / Visit']),
    avgRating: parseRating(row['Avg. Rating']),
    birthday: row['Birthday'] || null,
    phone: row['Phone'] || null,
    email: row['Email'] || null,
    city: row['City'] || null,
    state: row['State'] || null,
    postalCode: row['Postal Code'] || null,
    country,
    countrySource,
    notes: row['Notes'] || null,
    tags: row['Tags'] || null,
    loyaltyTier: row['Loyalty Tier'] || null,
    created: row['Created'] || null,
    lastLocation: row['Last Location'] || null,
    lastVisit: row['Last Visit'] || null,
    marketingOptIn: row["Cafe de l'Homme Marketing Opt-In"] === 'Yes'
  };
});

console.log(`\nCountry detection stats:`);
console.log(`  From field: ${countryFromField}`);
console.log(`  From phone: ${countryFromPhone}`);
console.log(`  Unknown: ${countryUnknown}`);

// Aggregate stats by country
const countryStats = {};

clients.forEach(client => {
  const country = client.country;

  if (!countryStats[country]) {
    countryStats[country] = {
      country,
      clientCount: 0,
      totalSpendPerCover: 0,
      spendPerCoverCount: 0,
      totalRating: 0,
      ratingCount: 0,
      totalVisits: 0,
      vipCount: 0,
      fromPhoneCount: 0,
      landingPages: {}
    };
  }

  const stats = countryStats[country];
  stats.clientCount++;
  stats.totalVisits += client.visits;

  if (client.countrySource === 'phone') {
    stats.fromPhoneCount++;
  }

  if (client.spendPerCover > 0) {
    stats.totalSpendPerCover += client.spendPerCover;
    stats.spendPerCoverCount++;
  }

  // Note: 0 = pas d'avis, on ne compte que les notes > 0
  if (client.avgRating !== null && client.avgRating > 0) {
    stats.totalRating += client.avgRating;
    stats.ratingCount++;
  }

  if (client.vip) {
    stats.vipCount++;
  }

  // Analyze tags for landing page insights
  if (client.tags) {
    const tagParts = client.tags.split(',').map(t => t.trim());
    tagParts.forEach(tag => {
      if (!stats.landingPages[tag]) {
        stats.landingPages[tag] = 0;
      }
      stats.landingPages[tag]++;
    });
  }
});

// Calculate averages and format
const countryData = Object.values(countryStats).map(stats => ({
  country: stats.country,
  clientCount: stats.clientCount,
  avgSpendPerCover: stats.spendPerCoverCount > 0
    ? Math.round(stats.totalSpendPerCover / stats.spendPerCoverCount * 100) / 100
    : 0,
  avgRating: stats.ratingCount > 0
    ? Math.round(stats.totalRating / stats.ratingCount * 100) / 100
    : null,
  clientsWithRating: stats.ratingCount,
  ratingPercentage: Math.round(stats.ratingCount / stats.clientCount * 100 * 100) / 100,
  totalVisits: stats.totalVisits,
  vipCount: stats.vipCount,
  vipPercentage: Math.round(stats.vipCount / stats.clientCount * 100 * 100) / 100,
  detectedFromPhone: stats.fromPhoneCount,
  topTags: Object.entries(stats.landingPages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag, count]) => ({ tag, count, percentage: Math.round(count / stats.clientCount * 100) }))
})).sort((a, b) => b.clientCount - a.clientCount);

// Output data structure
const outputData = {
  generatedAt: new Date().toISOString(),
  totalClients: clients.length,
  summary: {
    totalCountries: countryData.filter(c => c.country !== 'Non renseigné').length,
    avgSpendPerCover: Math.round(
      clients.filter(c => c.spendPerCover > 0).reduce((sum, c) => sum + c.spendPerCover, 0) /
      clients.filter(c => c.spendPerCover > 0).length * 100
    ) / 100,
    avgRating: Math.round(
      clients.filter(c => c.avgRating !== null && c.avgRating > 0).reduce((sum, c) => sum + c.avgRating, 0) /
      clients.filter(c => c.avgRating !== null && c.avgRating > 0).length * 100
    ) / 100,
    clientsWithRating: clients.filter(c => c.avgRating !== null && c.avgRating > 0).length,
    countryDetection: {
      fromField: countryFromField,
      fromPhone: countryFromPhone,
      unknown: countryUnknown
    }
  },
  countryData
};

// Ensure output directory exists
try {
  mkdirSync(join(__dirname, '../src/data'), { recursive: true });
} catch (e) {}

writeFileSync(outputPath, JSON.stringify(outputData, null, 2));
console.log(`\nGenerated ${outputPath}`);
console.log(`Total clients: ${clients.length}`);
console.log(`Countries found: ${countryData.length}`);
console.log('\nTop 15 countries by client count:');
countryData.slice(0, 15).forEach((c, i) => {
  const phoneNote = c.detectedFromPhone > 0 ? ` (${c.detectedFromPhone} from phone)` : '';
  console.log(`${i + 1}. ${c.country}: ${c.clientCount} clients${phoneNote} (Avg €${c.avgSpendPerCover}/cover, Rating: ${c.avgRating || 'N/A'})`);
});
