const express = require('express');
const cors = require('cors');
const passport = require('passport');
const SpotifyStrategy = require('passport-spotify').Strategy;
const AWS = require('aws-sdk');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// Load products from products.json
function loadProducts() {
  return JSON.parse(fs.readFileSync('./products.json'));
}

// Spotify authentication
passport.use(
  new SpotifyStrategy(
    {
      clientID: process.env.SPOTIFY_CLIENT_ID,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
      callbackURL: 'http://localhost:5000/auth/spotify/callback'
    },
    function (accessToken, refreshToken, expires_in, profile, done) {
      return done(null, profile);
    }
  )
);

app.get('/auth/spotify', passport.authenticate('spotify', { scope: ['user-read-email', 'user-read-private'] }));

app.get('/auth/spotify/callback', passport.authenticate('spotify', { failureRedirect: '/' }), (req, res) => {
  res.redirect('http://localhost:5173/?auth=success');
});

// AWS S3 upload endpoint (stub)
const s3 = new AWS.S3({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

app.post('/api/upload', async (req, res) => {
  // TODO: implement S3 upload logic
  res.json({ status: 'not implemented' });
});

// Products endpoint
app.get('/api/products', (req, res) => {
  const products = loadProducts();
  res.json(products);
});

// TODO: Recommendations, trend analysis, wishlist, shopping bag, outfit builder endpoints

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));