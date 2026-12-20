
const database = db.getSiblingDB("codewalnut_catalog");
const products = database.getCollection("products");

const existingCount = products.countDocuments();

if (existingCount > 0) {
    throw new Error(
        `Collection already contains ${existingCount} documents. ` +
        "Seed script stopped to avoid duplicate records."
    );
}

function product(_id, name, category, priceCents, active) {
    return {
        _id,
        name,
        nameKey: name.toLowerCase(),
        category,
        priceCents,
        active
    };
}

const fixtures = [
    product("FIX-001", "Alpha Drill", "TOOLS", 10000, true),
    product("FIX-002", "Alpha Drill", "TOOLS", 12000, true),
    product("FIX-003", "Alpha Driver", "TOOLS", 9000, true),
    product("FIX-004", "Alpha Hidden", "TOOLS", 5000, false),
    product("FIX-005", "A+B Adapter", "ELECTRONICS", 7000, true),
    product("FIX-006", "AB Adapter", "ELECTRONICS", 6000, true),
    product("FIX-007", "Alpha Notebook", "OFFICE", 1300, true)
];

products.insertMany(fixtures);

const categories = ["TOOLS", "OFFICE", "ELECTRONICS"];
const batchSize = 1000;
let batch = [];

for (let j = 0; j < 50000; j++) {
    const id = `P${String(j).padStart(6, "0")}`;
    const name = `Item ${String(j).padStart(6, "0")}`;

    batch.push(
        product(
            id,
            name,
            categories[j % categories.length],
            499 + (j % 500) * 25,
            j % 17 !== 0
        )
    );

    if (batch.length === batchSize) {
        products.insertMany(batch);
        batch = [];
    }
}

if (batch.length > 0) {
    products.insertMany(batch);
}

print(`Catalog documents: ${products.countDocuments()}`);
