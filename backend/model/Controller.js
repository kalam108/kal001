const { MongoClient, ServerApiVersion } = require("mongodb");

// ✅ Put your MongoDB URL inside quotes
const uri =
  "mongodb+srv://kal_db_user:YOUR_PASSWORD@kal.qugoyn3.mongodb.net/kal_db?retryWrites=true&w=majority";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    await client.db("admin").command({ ping: 1 });

    console.log("MongoDB connected successfully ✅");
  } catch (error) {
    console.error("Connection error ❌", error);
  } finally {
    await client.close();
  }
}

run();
