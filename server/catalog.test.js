const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
require("../plant-catalog");
require("../plant-image-sources");

const plants = window.additionalPlants;
const supportedSymptoms = new Set([
  "cough", "cold", "fever", "flu", "body ache", "headache", "sore throat",
  "shortness of breath", "nausea", "indigestion", "skin irritation", "allergy", "fatigue"
]);

test("adds 112 distinct plant profiles with complete guide and symptom data", () => {
  assert.equal(plants.length, 112);
  assert.equal(new Set(plants.map((plant) => plant.id)).size, plants.length);
  assert.equal(new Set(plants.map((plant) => plant.scientific)).size, plants.length);
  assert.equal(new Set(plants.map((plant) => plant.name.toLowerCase())).size, plants.length);

  for (const plant of plants) {
    assert.ok(plant.family && plant.region && plant.plantPart && plant.habitat);
    assert.ok(plant.symptoms.length && plant.tags.length);
    assert.ok(plant.symptoms.every((symptom) => supportedSymptoms.has(symptom)));
    assert.equal(plant.pageCount, 5);
    assert.ok(plant.image.startsWith("data:image/svg+xml"));
    assert.ok(plant.learningLens);
    assert.ok(plant.description && plant.traditionalUses.length && plant.safetyInformation.length);
  }
});

test("adds an attributed Wikimedia photo for every added plant profile", () => {
  const sources = window.plantImageSources;
  assert.equal(sources.length, plants.length);
  assert.equal(new Set(sources.map((source) => source.id)).size, sources.length);
  for (const source of sources) {
    const plant = plants.find((item) => item.id === source.id);
    assert.ok(plant);
    assert.match(source.url, /^https:\/\/(?:thumb|upload)\.wikimedia\.org\//);
    assert.match(source.sourceUrl, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.ok(source.title && source.author && source.license);
    assert.ok(["scientific-name", "common-name", "scientific-synonym"].includes(source.match));
    const normalize = (value) => String(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const title = normalize(source.title);
    const scientificName = normalize(plant.scientific).split(" ").slice(0, 2);
    const commonNames = [plant.name, plant.localName].map(normalize).filter(Boolean).map((name) => name.split(" "));
    const synonymName = source.match === "scientific-synonym" ? normalize(source.matchedName).split(" ") : [];
    const verifiedScientificName = source.verifiedScientificName
      ? normalize(source.verifiedScientificName)
      : "";
    if (verifiedScientificName) assert.equal(verifiedScientificName, normalize(plant.scientific));
    if (source.match === "scientific-synonym") {
      assert.match(source.taxonomicReference, /^https:\/\/www\.gbif\.org\/species\/\d+$/);
      assert.ok(synonymName.length >= 2 && synonymName.every((term) => title.includes(term)));
    }
    assert.ok(
      scientificName.every((term) => title.includes(term))
        || commonNames.some((terms) => terms.every((term) => title.includes(term)))
        || synonymName.length >= 2 && synonymName.every((term) => title.includes(term))
        || verifiedScientificName === normalize(plant.scientific),
      `The image title does not clearly identify ${plant.name}: ${source.title}`
    );
  }
});

test("avoids known unrelated Commons search results in plant cards", () => {
  const sources = new Map(window.plantImageSources.map((source) => [source.id, source]));
  const wrongMatches = new Map([
    ["juhi", /chawla|IMG.?8323/i],
    ["ber", /amazona|parrot|cota/i],
    ["rose", /coin|gulab singh/i],
    ["lotus", /kaloula|frog/i],
    ["lemon-basil", /liangmian|food/i]
  ]);
  for (const [id, pattern] of wrongMatches) {
    assert.doesNotMatch(sources.get(id).title, pattern, `${id} must use a plant image`);
  }
});
