const Business = require('./business.js');
const BusinessStats = require('./businessStats.js');
const Category = require('./category.js');
const City = require('./city.js');
const BusinessCategory = require('./businessCategory.js');


// Business -> City (Many to One)
Business.belongsTo(City, { foreignKey: 'city_id' });
City.hasMany(Business, { foreignKey: 'city_id' });

// Business -> BusinessStats (One to One)
Business.hasOne(BusinessStats, { foreignKey: 'business_id', onDelete: 'CASCADE' });
BusinessStats.belongsTo(Business, { foreignKey: 'business_id' });

// BusinessCategory -> Business (Many to One)
BusinessCategory.belongsTo(Business, { foreignKey: 'business_id' });
Business.hasMany(BusinessCategory, { foreignKey: 'business_id' });

// N-N : Business <-> Category
Business.belongsToMany(Category, {through: BusinessCategory, foreignKey: 'business_id', onDelete: 'CASCADE', as: 'Categories'});
Category.belongsToMany(Business, {through: BusinessCategory, foreignKey: 'category_id', onDelete: 'CASCADE', as: 'Businesses'});

module.exports = {
    City,
    Business,
    BusinessStats,
    Category,
    BusinessCategory
};






// ارتباطات Many-to-Many با alias
//Book.belongsToMany(Author, { through: BookAuthor, foreignKey: 'book_id', onDelete: 'CASCADE', as: 'Authors' });
//Author.belongsToMany(Book, { through: BookAuthor, foreignKey: 'author_id', onDelete: 'CASCADE', as: 'Books' });
//
//Book.belongsToMany(Category, { through: BookCategory, foreignKey: 'book_id', onDelete: 'CASCADE', as: 'Categories' });
//Category.belongsToMany(Book, { through: BookCategory, foreignKey: 'category_id', onDelete: 'CASCADE', as: 'Books' });
//
//Book.belongsToMany(Genre, { through: BookGenre, foreignKey: 'book_id', onDelete: 'CASCADE', as: 'Genres' });
//Genre.belongsToMany(Book, { through: BookGenre, foreignKey: 'genre_id', onDelete: 'CASCADE', as: 'Books' });
//
//Book.belongsToMany(Publisher, { through: BookPublisher, foreignKey: 'book_id', onDelete: 'CASCADE', as: 'Publishers' });
//Publisher.belongsToMany(Book, { through: BookPublisher, foreignKey: 'publisher_id', onDelete: 'CASCADE', as: 'Books' });

// ------------------------------------------------------------------

