const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true, 
    trim: true      
  },
  author: {
    type: String,
    required: true
  },
  linkers: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;