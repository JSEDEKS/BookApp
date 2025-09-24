const express = require('express');
const app = express();
const methodOverride = require('method-override');
const { engine } = require('express-handlebars');
const Handlebars = require('handlebars');
const { allowInsecurePrototypeAccess } = require('@handlebars/allow-prototype-access');
const path = require('path');
const fs = require('fs');

require('dotenv').config(); 
const envFile = process.env.ENV_FILE || '.env.development';
require('dotenv').config({ path: path.resolve(process.cwd(), envFile) });

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static('public'));

app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'layout',
  handlebars: allowInsecurePrototypeAccess(Handlebars),
  helpers: {
    ifIn: function (elem, list, options) {
      if (!list) return options.inverse(this);
      return list.includes(String(elem)) ? options.fn(this) : options.inverse(this);
    },
    ifCond: function (v1, v2, options) {
      return v1 === v2 ? options.fn(this) : options.inverse(this);
    }
  }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use('/', require('./routes/homeRoutes'));
app.use('/books', require('./routes/bookRoutes'));
app.use('/categories', require('./routes/categoryRoutes'));
app.use('/authors', require('./routes/authorRoutes'));
app.use('/publishers', require('./routes/publisherRoutes'));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Servidor corriendo en puerto ${process.env.PORT || 3000}`);
});
