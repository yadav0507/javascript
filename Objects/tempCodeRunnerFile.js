
const data = {
    name: "Paris",
    Population: "2,140,526",
    continent: "Europe",
};


const data1 = {
    name: "Paris",
    Population: "2,140,526",
    continent: "Europe",
};

const cityFact = (cityData) => {
    return `${cityData.name} has a ${cityData.population} and is situated in ${cityData.continent}`;


};

console.log(cityFacts(data1));