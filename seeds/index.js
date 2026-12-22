const mongoose = require('mongoose');
const cities = require('./cities');
const { places, descriptors } = require('./seedHelpers');
const Campground = require('../models/campground');

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp')
    .then(() => console.log('Database connected'))
    .catch(err => console.error('Initial connection error:', err));

mongoose.connection.on('error', err => console.error('Runtime DB error:', err));

const sample = array => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
    await Campground.deleteMany({});
    for(let i = 0; i <50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;
        const camp = new Campground({
            author: '6b16a0cbd8012a3838245e04',
            location:  `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab eveniet blanditiis reiciendis assumenda dolor minima. Perspiciatis officiis ut molestias omnis eius. Tempore atque cum molestias dolorem voluptatibus iste perferendis expedita!',
            price: price,
            geometry: {
                type: 'Point',
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude
                ]
            },
            images: [
                {
                    url: 'https://res.cloudinary.com/as9iwu4n/image/upload/v1797251267/YelpCamp/mzg5jqi7ao9bqonbvuvc.jpg',
                    filename: 'YelpCamp/mzg5jqi7ao9bqonbvuvc'
                },
                {
                    url: 'https://res.cloudinary.com/as9iwu4n/image/upload/v1797251266/YelpCamp/tztna1zt7syribve1vtj.jpg',
                    filename: 'YelpCamp/tztna1zt7syribve1vtj'
                }
            ]
        })
        await camp.save();
    }
}

seedDB().then(() => {
    mongoose.connection.close();
});