const app = require('./app');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
// const dns = require('dns');
// dns.setDefaultResultOrder("ipv4first");
// dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config({ path: './config.env' });
const port = process.env.PORT || 8000;
mongoose.connect(process.env.DATABASE)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

app.listen(port, () => console.log(`Server running on port ${port}`));