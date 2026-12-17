const app = require('./src/app');
const { connectToDB } = require('./src/db/db')
const {config} = require('./src/config/config')
connectToDB();

const PORT = config.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});