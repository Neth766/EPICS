(() => {
  const rows = `
amla|Indian gooseberry|Amla|Phyllanthus emblica|Phyllanthaceae|Central India|fruit|Dry deciduous forest|indigestion,fatigue|Fruit, sour|heritage
neem|Neem|Neem|Azadirachta indica|Meliaceae|Across India|leaf and seed|Tropical dry forest|skin irritation,allergy|Tree, bitter, topical traditions|biodiversity
aloe-vera|Aloe vera|Gwarpatha|Aloe vera|Asphodelaceae|Cultivated across India|leaf gel|Dry gardens|skin irritation|Succulent, garden|garden
turmeric|Turmeric|Haldi|Curcuma longa|Zingiberaceae|South India|rhizome|Humid tropical gardens|indigestion,body ache|Rhizome, kitchen|garden
ginger|Ginger|Adrak|Zingiber officinale|Zingiberaceae|South India|rhizome|Humid tropical gardens|nausea,indigestion,cold|Rhizome, kitchen|garden
ashwagandha|Ashwagandha|Ashwagandha|Withania somnifera|Solanaceae|Deccan Plateau|root|Dry regions|fatigue|Root, dryland|heritage
brahmi|Brahmi|Brahmi|Bacopa monnieri|Plantaginaceae|Wetlands across India|whole plant|Marshes and pond margins|fatigue|Wetland herb, groundcover|biodiversity
mandukaparni|Indian pennywort|Mandukaparni|Centella asiatica|Apiaceae|South India|leaf|Moist shaded places|skin irritation|Creeping herb, wetland|biodiversity
shatavari|Shatavari|Shatavari|Asparagus racemosus|Asparagaceae|Peninsular India|root|Dry deciduous woodland|fatigue|Climber, tuberous root|heritage
arjuna|Arjuna|Arjuna|Terminalia arjuna|Combretaceae|Central India|bark|Riverbanks|fatigue|Riverine tree, bark|biodiversity
haritaki|Chebulic myrobalan|Haritaki|Terminalia chebula|Combretaceae|Himalayan foothills|fruit|Deciduous forest|indigestion|Forest tree, fruit|biodiversity
bibhitaki|Belleric myrobalan|Bibhitaki|Terminalia bellirica|Combretaceae|Central India|fruit|Moist deciduous forest|indigestion|Forest tree, fruit|biodiversity
yashtimadhu|Liquorice|Mulethi|Glycyrrhiza glabra|Fabaceae|North India|root|Temperate cultivated fields|cough,sore throat|Root, cultivated|heritage
manjistha|Indian madder|Manjistha|Rubia cordifolia|Rubiaceae|Himalayan foothills|root|Moist forest edges|skin irritation|Climber, dye plant|biodiversity
sariva|Indian sarsaparilla|Anantamul|Hemidesmus indicus|Apocynaceae|Peninsular India|root|Scrub and open woodland|skin irritation|Climber, fragrant root|heritage
gudmar|Gymnema|Gurmar|Gymnema sylvestre|Apocynaceae|Central India|leaf|Tropical forest|indigestion|Climber, forest|biodiversity
methi|Fenugreek|Methi|Trigonella foenum-graecum|Fabaceae|North India|leaf and seed|Cultivated fields|indigestion|Kitchen herb, seed|garden
ajwain|Ajwain|Ajwain|Trachyspermum ammi|Apiaceae|North India|seed|Cultivated fields|indigestion,nausea|Kitchen herb, aromatic seed|garden
jeera|Cumin|Jeera|Cuminum cyminum|Apiaceae|Northwest India|seed|Arid cultivated fields|indigestion|Kitchen spice, seed|garden
dhania|Coriander|Dhaniya|Coriandrum sativum|Apiaceae|Across India|leaf and seed|Cultivated fields|indigestion|Kitchen herb, seed|garden
saunf|Fennel|Saunf|Foeniculum vulgare|Apiaceae|North India|seed|Sunny cultivated fields|indigestion|Kitchen herb, aromatic seed|garden
elaichi|Green cardamom|Elaichi|Elettaria cardamomum|Zingiberaceae|Western Ghats|fruit capsule|Shaded evergreen forest gardens|indigestion|Spice, forest crop|biodiversity
dalchini|Indian cinnamon|Dalchini|Cinnamomum verum|Lauraceae|Western Ghats|bark|Tropical evergreen forest|indigestion|Evergreen tree, spice bark|biodiversity
laung|Clove|Laung|Syzygium aromaticum|Myrtaceae|Cultivated in South India|flower bud|Humid tropical gardens|sore throat|Spice tree, flower bud|garden
kali-mirch|Black pepper|Kali mirch|Piper nigrum|Piperaceae|Western Ghats|fruit|Humid evergreen forest gardens|cough,indigestion|Climber, spice|biodiversity
pippali|Long pepper|Pippali|Piper longum|Piperaceae|South India|fruit spike|Moist forest edges|cough,indigestion|Climber, spice|biodiversity
tejpat|Indian bay leaf|Tejpat|Cinnamomum tamala|Lauraceae|Himalayan foothills|leaf|Himalayan broadleaf forest|indigestion|Forest tree, aromatic leaf|biodiversity
lemongrass|Lemongrass|Nimboo ghas|Cymbopogon citratus|Poaceae|Cultivated across India|leaf|Sunny gardens|cold|Aromatic grass, garden|garden
vetiver|Vetiver|Khus|Chrysopogon zizanioides|Poaceae|Across India|root|Riverbanks and grasslands|headache|Fragrant grass, soil conservation|biodiversity
sandalwood|Sandalwood|Chandan|Santalum album|Santalaceae|Southern Deccan|heartwood|Dry deciduous woodland|skin irritation|Native tree, conservation priority|biodiversity
saffron|Saffron crocus|Kesar|Crocus sativus|Iridaceae|Kashmir Valley|stigma|Temperate cultivated fields|fatigue|Bulbous herb, spice|heritage
lotus|Sacred lotus|Kamal|Nelumbo nucifera|Nelumbonaceae|Wetlands across India|flower and seed|Ponds and lakes|skin irritation|Aquatic plant, wetland|biodiversity
hibiscus|Hibiscus|Gudhal|Hibiscus rosa-sinensis|Malvaceae|Cultivated across India|flower|Tropical gardens|skin irritation|Flowering shrub, garden|garden
marigold|African marigold|Genda|Tagetes erecta|Asteraceae|Cultivated across India|flower|Sunny gardens|skin irritation|Flowering herb, garden|garden
jasmine|Arabian jasmine|Mogra|Jasminum sambac|Oleaceae|Cultivated across India|flower|Tropical gardens|headache|Fragrant shrub, garden|garden
rose|Damask rose|Gulab|Rosa damascena|Rosaceae|North India|flower|Temperate gardens|skin irritation|Fragrant shrub, garden|garden
moringa|Drumstick tree|Sahjan|Moringa oleifera|Moringaceae|Across India|leaf and seed|Dry tropical gardens|fatigue|Edible tree, dryland|garden
curry-leaf|Curry leaf|Kadi patta|Murraya koenigii|Rutaceae|South India|leaf|Tropical woodland gardens|indigestion|Edible shrub, aromatic leaf|garden
bael|Bael|Bel|Aegle marmelos|Rutaceae|Central India|fruit and leaf|Dry deciduous forest|indigestion|Sacred tree, dryland|heritage
jamun|Java plum|Jamun|Syzygium cumini|Myrtaceae|Across India|fruit and bark|Moist deciduous forest|indigestion|Native tree, edible fruit|biodiversity
guava|Guava|Amrood|Psidium guajava|Myrtaceae|Cultivated across India|leaf and fruit|Tropical gardens|indigestion|Edible tree, garden|garden
papaya|Papaya|Papita|Carica papaya|Caricaceae|Cultivated across India|fruit and leaf|Tropical gardens|indigestion|Edible herbaceous tree, garden|garden
pomegranate|Pomegranate|Anar|Punica granatum|Lythraceae|Northwest India|fruit rind|Dry gardens|indigestion|Edible shrub, dryland|garden
garlic|Garlic|Lahsun|Allium sativum|Amaryllidaceae|Cultivated across India|bulb|Sunny cultivated fields|cold,cough|Kitchen crop, bulb|garden
onion|Indian onion|Pyaz|Allium cepa|Amaryllidaceae|Across India|bulb|Cultivated fields|cold|Kitchen crop, bulb|garden
mustard|Indian mustard|Sarson|Brassica juncea|Brassicaceae|North India|seed and leaf|Winter fields|body ache|Oilseed crop, edible leaf|garden
sesame|Sesame|Til|Sesamum indicum|Pedaliaceae|Across India|seed|Dry cultivated fields|skin irritation|Oilseed crop, dryland|garden
castor|Castor bean|Arandi|Ricinus communis|Euphorbiaceae|Across India|seed and leaf|Scrubland|skin irritation|Shrub, caution plant|biodiversity
eucalyptus|Blue gum|Nilgiri|Eucalyptus globulus|Myrtaceae|Southern hill stations|leaf|Planted hill forests|cold|Aromatic tree, introduced|biodiversity
periwinkle|Madagascar periwinkle|Sadabahar|Catharanthus roseus|Apocynaceae|Cultivated across India|flower and leaf|Tropical gardens|fever|Flowering herb, garden|garden
brahmi-mandook|Water hyssop|Neer brahmi|Bacopa monnieri|Plantaginaceae|Wetlands across India|whole plant|Marshes and pond margins|fatigue|Wetland herb, aquatic edge|biodiversity
kalmegh-syn|Creat|Bhuineem|Andrographis paniculata|Acanthaceae|South India|leaf|Open tropical scrub|fever,indigestion|Bitter herb, seasonal|heritage
vasaka-syn|Malabar nut|Adulsa|Justicia adhatoda|Acanthaceae|South India|leaf|Tropical scrub and forest edge|cough,sore throat|Evergreen shrub, hedge|heritage
guduchi-syn|Heart-leaved moonseed|Amrita|Tinospora cordifolia|Menispermaceae|Across India|stem|Tropical forest canopy|fatigue,fever|Woody climber, canopy|biodiversity
shankhpushpi|Shankhpushpi|Shankhpushpi|Convolvulus pluricaulis|Convolvulaceae|North India|whole plant|Dry grassland|fatigue|Groundcover, dryland|heritage
jatamansi|Spikenard|Jatamansi|Nardostachys jatamansi|Caprifoliaceae|Himalayan alpine zone|rhizome|High-altitude meadows|headache|Alpine herb, conservation priority|biodiversity
kutki|Kutki|Kutki|Picrorhiza kurroa|Plantaginaceae|Himalayan alpine zone|rhizome|High-altitude rocky slopes|indigestion|Alpine herb, conservation priority|biodiversity
atibala|Indian mallow|Atibala|Abutilon indicum|Malvaceae|Across India|leaf and root|Roadside and scrub|body ache|Wild shrub, pollinator plant|biodiversity
bala|Country mallow|Bala|Sida cordifolia|Malvaceae|Across India|root|Dry grassland|body ache|Wild herb, dryland|biodiversity
gokshura|Puncture vine|Gokhru|Tribulus terrestris|Zygophyllaceae|Across India|fruit|Arid scrub and sandy soil|fatigue|Groundcover, dryland|biodiversity
apamarga-syn|Prickly chaff flower|Chirchita|Achyranthes aspera|Amaranthaceae|Across India|whole plant|Roadside and disturbed ground|skin irritation|Wild herb, seed dispersal|biodiversity
bhringraj-syn|False daisy|Bhangra|Eclipta prostrata|Asteraceae|Across India|whole plant|Wet fields and stream edges|skin irritation|Wetland herb, pollinator plant|biodiversity
punarnava-syn|Spreading hogweed|Punarnava|Boerhavia diffusa|Nyctaginaceae|Across India|root and leaf|Dry open ground|fatigue|Groundcover, drought tolerant|biodiversity
chirata-syn|Indian gentian|Chirayata|Swertia chirayita|Gentianaceae|Eastern Himalaya|whole plant|Temperate forest clearings|fever,indigestion|Bitter herb, Himalayan|biodiversity
guggul|Guggul|Guggul|Commiphora wightii|Burseraceae|Rajasthan and Gujarat|resin|Arid scrubland|body ache|Resinous shrub, threatened habitat|biodiversity
palash|Flame of the forest|Palash|Butea monosperma|Fabaceae|Central India|flower and gum|Dry deciduous forest|skin irritation|Native tree, pollinator support|biodiversity
arand|Indian beech|Karanja|Pongamia pinnata|Fabaceae|Coastal India|seed and leaf|Coastal woodland|skin irritation|Coastal tree, nitrogen fixing|biodiversity
shirish|Lebbek tree|Siris|Albizia lebbeck|Fabaceae|Across India|bark and leaf|Dry deciduous woodland|allergy|Native tree, shade|biodiversity
shami|Ghaf tree|Shami|Prosopis cineraria|Fabaceae|Thar Desert|leaf and bark|Arid desert|skin irritation|Desert tree, drought tolerant|biodiversity
khadira|Catechu|Khadira|Senegalia catechu|Fabaceae|Central India|heartwood|Dry deciduous forest|sore throat|Native tree, forest|biodiversity
bakuchi|Babchi|Bakuchi|Cullen corylifolium|Fabaceae|North India|seed|Open scrub|skin irritation|Annual herb, caution for skin sensitivity|heritage
apamarga-extra|Chaff flower|Apamarga|Achyranthes aspera|Amaranthaceae|Deccan Plateau|seed|Dry scrub|headache|Wild herb, traditional reference|biodiversity
bhringraj-extra|Trailing eclipta|Bhringraj|Eclipta prostrata|Asteraceae|Coastal India|leaf|Wetland margins|headache|Wetland herb, traditional reference|biodiversity
brahmi-extra|Thyme-leaved gratiola|Brahmi|Bacopa monnieri|Plantaginaceae|East India wetlands|leaf|Marshes and wet fields|fatigue|Wetland herb, traditional reference|biodiversity
amaltas|Golden shower tree|Amaltas|Cassia fistula|Fabaceae|Across India|fruit pulp|Dry deciduous woodland|indigestion|Native tree, seasonal flowers|biodiversity
senna|Indian senna|Sonamukhi|Senna alexandrina|Fabaceae|Tamil Nadu|leaf and pod|Arid cultivated fields|indigestion|Shrub, cultivated|heritage
henna|Henna|Mehndi|Lawsonia inermis|Lythraceae|Across India|leaf|Dry tropical gardens|skin irritation|Drought-tolerant shrub, dye|garden
indigo|True indigo|Neel|Indigofera tinctoria|Fabaceae|Across India|leaf|Tropical cultivated fields|skin irritation|Dye plant, nitrogen fixing|garden
cotton|Indian cotton|Kapas|Gossypium arboreum|Malvaceae|Central India|seed and leaf|Dry cultivated fields|skin irritation|Native crop, drought tolerant|garden
rice|Asian rice|Dhan|Oryza sativa|Poaceae|South and East India|seed|Flooded fields|fatigue|Staple crop, wetland agriculture|garden
millet|Pearl millet|Bajra|Cenchrus americanus|Poaceae|Northwest India|seed|Arid farmland|fatigue|Staple crop, drought tolerant|garden
finger-millet|Finger millet|Ragi|Eleusine coracana|Poaceae|Deccan Plateau|seed|Dry cultivated fields|fatigue|Staple crop, dryland|garden
holy-basil|Rama tulsi|Rama tulsi|Ocimum tenuiflorum|Lamiaceae|Across India|leaf|Household gardens|cough,cold|Aromatic herb, garden|garden
lemon-basil|Lemon basil|Nimbu tulsi|Ocimum × africanum|Lamiaceae|Cultivated across India|leaf|Sunny gardens|cough|Aromatic herb, garden|garden
mint|Spearmint|Pudina|Mentha spicata|Lamiaceae|Cultivated across India|leaf|Moist gardens|indigestion,nausea|Kitchen herb, garden|garden
peppermint|Peppermint|Vilayati pudina|Mentha × piperita|Lamiaceae|North India|leaf|Cool cultivated gardens|nausea|Aromatic herb, cultivated hybrid|garden
rosemary|Rosemary|Gulmehendi|Salvia rosmarinus|Lamiaceae|Cultivated across India|leaf|Sunny gardens|headache|Aromatic shrub, introduced|garden
sage|Common sage|Sage|Salvia officinalis|Lamiaceae|Cultivated across India|leaf|Sunny gardens|sore throat|Aromatic shrub, introduced|garden
oregano|Indian oregano|Ajwain patta|Plectranthus amboinicus|Lamiaceae|South India|leaf|Tropical gardens|cough,cold|Aromatic succulent herb, garden|garden
thyme|Garden thyme|Thyme|Thymus vulgaris|Lamiaceae|Cultivated across India|leaf|Sunny gardens|cough|Aromatic herb, introduced|garden
lavender|Lavender|Lavender|Lavandula angustifolia|Lamiaceae|Himalayan gardens|flower|Temperate gardens|headache|Fragrant shrub, pollinator plant|garden
blue-pea|Butterfly pea|Aparajita|Clitoria ternatea|Fabaceae|Across India|flower|Tropical gardens and hedges|fatigue|Climber, nitrogen fixing|garden
aparajita|Asian pigeonwings|Aparajita blue|Clitoria ternatea|Fabaceae|East India|root|Moist tropical gardens|fatigue|Climber, pollinator plant|garden
genda-wild|Mexican marigold|Jangli genda|Tagetes minuta|Asteraceae|Himalayan foothills|leaf|Open slopes|allergy|Aromatic annual, introduced|biodiversity
sarpagandha|Indian snakeroot|Sarpagandha|Rauvolfia serpentina|Apocynaceae|Himalayan foothills|root|Moist forest understory|headache|Forest herb, conservation priority|biodiversity
kalmegh-wild|Green chiretta|Kalmegh|Andrographis paniculata|Acanthaceae|East India|whole plant|Open scrub and field edges|fever|Bitter annual, pollinator plant|biodiversity
vasaka-wild|Malabar nut shrub|Vasaka|Justicia adhatoda|Acanthaceae|Eastern India|flower and leaf|Forest edges and hedges|cough|Native shrub, pollinator plant|biodiversity
guduchi-wild|Tinospora vine|Guduchi|Tinospora cordifolia|Menispermaceae|Central India|leaf|Forest canopy|fever|Native climber, canopy|biodiversity
neem-wild|Indian lilac|Nimba|Azadirachta indica|Meliaceae|Deccan Plateau|bark|Dry woodland|skin irritation|Drought-tolerant tree, shade|biodiversity
amla-wild|Emblic myrobalan|Dhatri|Phyllanthus emblica|Phyllanthaceae|Eastern India|leaf|Moist deciduous woodland|indigestion|Native tree, edible fruit|biodiversity
bael-wild|Bengal quince|Bilva|Aegle marmelos|Rutaceae|East India|leaf|Dry woodland|indigestion|Sacred tree, pollinator plant|heritage
arjuna-wild|Arjun tree|Kakubha|Terminalia arjuna|Combretaceae|Eastern India|leaf|Riverine woodland|fatigue|Riverbank tree, soil stabilization|biodiversity
jamun-wild|Black plum|Jambu|Syzygium cumini|Myrtaceae|Western Ghats|leaf|Moist evergreen forest|indigestion|Native tree, wildlife food|biodiversity
guava-wild|Common guava|Peru|Psidium guajava|Myrtaceae|Coastal India|leaf|Tropical scrub|indigestion|Edible tree, naturalized|biodiversity
papaya-wild|Papaw|Erandakarkati|Carica papaya|Caricaceae|West India|seed|Tropical home gardens|indigestion|Edible plant, garden|garden
pomegranate-wild|Wild pomegranate|Dadima|Punica granatum|Lythraceae|Himalayan foothills|flower|Dry scrub and rocky slopes|sore throat|Shrub, pollinator plant|biodiversity
moringa-wild|Horseradish tree|Shigru|Moringa oleifera|Moringaceae|East India|flower|Dry tropical woodland|fatigue|Edible tree, drought tolerant|biodiversity
ashoka|Ashoka tree|Ashoka|Saraca asoca|Fabaceae|Western Ghats|bark and flower|Moist evergreen forest|skin irritation|Native tree, threatened habitat|biodiversity
neem-leaf|Neem tree|Nim|Azadirachta indica|Meliaceae|Central India|flower|Dry forest and village groves|allergy|Native tree, pollinator support|biodiversity
gulab-wild|Wild rose|Desi gulab|Rosa indica|Rosaceae|North India|flower|Himalayan scrub|skin irritation|Flowering shrub, pollinator plant|biodiversity
lotus-wild|Indian lotus|Padma|Nelumbo nucifera|Nelumbonaceae|East India wetlands|seed|Lakes and marshes|indigestion|Aquatic plant, wetland|biodiversity
water-lily|Blue water lily|Neel kamal|Nymphaea nouchali|Nymphaeaceae|Across India|flower|Ponds and lakes|skin irritation|Aquatic plant, wetland|biodiversity
Indian-rue|Indian rue|Harmal|Peganum harmala|Nitrariaceae|Northwest India|seed|Arid scrub|headache|Desert herb, toxic alkaloids|biodiversity
belpatra|Bael leaf|Belpatra|Aegle marmelos|Rutaceae|Himalayan foothills|leaf|Dry deciduous forest|indigestion|Sacred tree, traditional reference|heritage
false-ashoka|Mast tree|Ashoka|Polyalthia longifolia|Annonaceae|Cultivated across India|leaf|Urban gardens|headache|Evergreen tree, ornamental|garden
chamomile|German chamomile|Babuna|Matricaria chamomilla|Asteraceae|North India|flower|Cultivated fields|indigestion|Flowering herb, introduced|garden
flax|Linseed|Alsi|Linum usitatissimum|Linaceae|North India|seed|Winter cultivated fields|indigestion|Oilseed crop, pollinator plant|garden
psyllium|Blond psyllium|Isabgol|Plantago ovata|Plantaginaceae|Gujarat and Rajasthan|seed husk|Arid cultivated fields|indigestion|Dryland crop, seed|garden
black-cumin|Black cumin|Kalonji|Nigella sativa|Ranunculaceae|North India|seed|Winter fields|indigestion|Spice crop, seed|garden
carom|Carom|Bishop's weed|Trachyspermum ammi|Apiaceae|North India|seed|Arid cultivated fields|indigestion|Aromatic spice crop, seed|garden
anise|Anise|Vilayati saunf|Pimpinella anisum|Apiaceae|North India|seed|Cultivated fields|indigestion|Aromatic annual, introduced|garden
cardamom|Large cardamom|Badi elaichi|Amomum subulatum|Zingiberaceae|Eastern Himalaya|fruit capsule|Shaded Himalayan forest|cough|Forest spice, understory crop|biodiversity
vanilla|Vanilla orchid|Vanilla|Vanilla planifolia|Orchidaceae|South India|fruit pod|Humid tropical gardens|indigestion|Climbing orchid, cultivated|garden
nirgundi|Five-leaved chaste tree|Nirgundi|Vitex negundo|Lamiaceae|Across India|leaf|Riverbanks and scrubland|headache,body ache|Aromatic shrub, native|biodiversity
kantakari|Yellow-berried nightshade|Kantakari|Solanum virginianum|Solanaceae|Across India|root and fruit|Dry scrub and grassland|cough,sore throat|Prickly herb, dryland|heritage
brihati|Indian nightshade|Brihati|Solanum indicum|Solanaceae|Across India|root|Tropical scrub|cough|Wild shrub, native|biodiversity
patha|Velvetleaf|Patha|Cissampelos pareira|Menispermaceae|South India|root and leaf|Moist forest edges|fever,indigestion|Climber, forest edge|heritage
chitrak|Leadwort|Chitrak|Plumbago zeylanica|Plumbaginaceae|Across India|root|Dry scrub and rocky slopes|indigestion|Wild shrub, caution plant|biodiversity
bharangi|Blue-flowered glory tree|Bharangi|Clerodendrum serratum|Lamiaceae|Western Ghats|root and leaf|Moist forest understory|cough|Native shrub, pollinator plant|biodiversity
talimkhana|Marsh barbel|Talimkhana|Hygrophila auriculata|Acanthaceae|Wetlands across India|whole plant|Marshes and pond margins|fatigue|Wetland herb, biodiversity|regional
tridax|Coatbuttons|Jangli ghana|Tridax procumbens|Asteraceae|Across India|leaf|Roadside and open grassland|skin irritation|Pollinator herb, naturalized|biodiversity
juhi|Juhi jasmine|Juhi|Jasminum auriculatum|Oleaceae|South India|flower|Dry forest edges|headache|Fragrant climber, native|regional
wrightia|Sweet indrajao|Indrajav|Wrightia tinctoria|Apocynaceae|Central India|leaf|Dry deciduous woodland|skin irritation|Native tree, dye source|biodiversity
peepal|Sacred fig|Peepal|Ficus religiosa|Moraceae|Across India|leaf|Riverine and village groves|sore throat|Sacred tree, wildlife food|regional
saptaparni|Blackboard tree|Saptaparni|Alstonia scholaris|Apocynaceae|Eastern India|bark and leaf|Moist evergreen forest|fever|Native tree, night-blooming flowers|biodiversity
indian-elm|Indian elm|Chilbil|Holoptelea integrifolia|Ulmaceae|Central India|bark|Dry deciduous forest|skin irritation|Native tree, dryland|regional
badam|Indian almond|Badam|Terminalia catappa|Combretaceae|Coastal India|leaf and fruit|Coastal strand and beaches|fatigue|Coastal shade tree, wildlife food|regional
cluster-fig|Cluster fig|Gular|Ficus racemosa|Moraceae|Across India|bark and fruit|Riverbanks and moist forest|indigestion|Native fig tree, wildlife food|regional
ber|Indian jujube|Ber|Ziziphus mauritiana|Rhamnaceae|Arid India|fruit and leaf|Dry scrub and desert margins|indigestion|Drought-tolerant tree, edible fruit|regional
banyan|Banyan|Bargad|Ficus benghalensis|Moraceae|Across India|bark and leaf|Tropical woodland and groves|skin irritation|Native fig tree, keystone habitat|regional
`;

  const symptoms = {
    cough: "cough", cold: "cold", fever: "fever", flu: "flu",
    body: "body ache", "body ache": "body ache", head: "headache", headache: "headache",
    throat: "sore throat", "sore throat": "sore throat",
    breath: "shortness of breath", "shortness of breath": "shortness of breath",
    nausea: "nausea", digestion: "indigestion", indigestion: "indigestion",
    skin: "skin irritation", "skin irritation": "skin irritation",
    allergy: "allergy", tired: "fatigue", fatigue: "fatigue"
  };
  const themeByAge = {
    child: "garden",
    teen: "biodiversity",
    adult: "heritage",
    older: "regional"
  };

  function makeIllustration(name, family, id) {
    const hue = [...id].reduce((total, character) => total + character.charCodeAt(0), 0) % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="hsl(${hue} 40% 94%)"/><stop offset="1" stop-color="hsl(${(hue + 36) % 360} 38% 78%)"/></linearGradient></defs><rect width="800" height="600" fill="url(#bg)"/><path d="M398 430C282 333 304 179 407 105c95 112 106 244-9 325Z" fill="hsl(${hue} 42% 42%)"/><path d="M401 421c60-100 139-119 220-91-30 98-106 144-220 91Z" fill="hsl(${(hue + 38) % 360} 42% 35%)"/><path d="M400 423c2-103 6-192 13-285M406 319l-95-97m104 143 119-75" fill="none" stroke="#f8fff4" stroke-width="9" stroke-linecap="round" opacity=".8"/><text x="400" y="500" text-anchor="middle" font-family="Arial,sans-serif" font-size="32" font-weight="700" fill="#163a2b">${name.replace(/[&<>"]/g, "")}</text><text x="400" y="540" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#355b46">${family.replace(/[&<>"]/g, "")} · botanical illustration</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const knownScientificNames = new Set([
    "Ocimum tenuiflorum", "Andrographis paniculata", "Boerhavia diffusa", "Eclipta prostrata",
    "Achyranthes aspera", "Swertia perennis", "Tinospora cordifolia", "Justicia adhatoda"
  ]);
  window.additionalPlants = rows.trim().split("\n").map((line) => {
    const [id, name, localName, scientific, family, region, plantPart, habitat, symptomKeys, tags, learningLens] = line.split("|");
    const symptomsForPlant = symptomKeys.split(",").map((key) => key.trim()).map((key) => symptoms[key] || key);
    return {
      id, name, localName, scientific, family, region, plantPart, habitat, learningLens,
      uses: `Plant record for ${name} (${scientific}); documented part: ${plantPart}. Habitat: ${habitat.toLowerCase()}.`,
      tags: tags.split(", "),
      symptoms: symptomsForPlant,
      image: makeIllustration(name, family, id),
      imageAlt: `Botanical illustration of ${name}`,
      description: `${name} is a ${family} species documented from ${region}. The recorded plant part is ${plantPart}; its habitat is ${habitat.toLowerCase()}.`,
      traditionalUses: [`Symptom topics for browsing: ${symptomsForPlant.join(", ")}.`],
      evidenceLevel: "Symptom-topic mapping",
      safetyInformation: ["Confirm plant identity and speak with a qualified health professional before medicinal use."],
      ageGroups: ["child", "teen", "adult", "older"],
      genders: ["female", "male", "other"],
      preparationMethods: [`Documented plant part: ${plantPart}.`],
      pageCount: 5
    };
  }).filter((plant, index, records) => {
    if (knownScientificNames.has(plant.scientific)) return false;
    if (records.findIndex((candidate) => candidate.scientific === plant.scientific) !== index) return false;
    knownScientificNames.add(plant.scientific);
    return true;
  });

  window.plantThemeByAge = themeByAge;
})();
