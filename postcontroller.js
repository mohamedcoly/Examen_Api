const Post = require('../models/Post');

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: posts
    });
  } catch (error) {
    console.error('Erreur :', error);

    return res.status(500).json({
      success: false,
      message: 'Erreur du serveur.'
    });
  }
};

const setPots = async (req, res) => {
  try {
    const { message, author } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({
        success: false,
        message: "Le message est obligatoire."
      });
    }

    if (!author || author.trim() === '') {
      return res.status(400).njson({
        success: false,
        message: "L'auteur est obligatoire."
      });
    }

    const newPost = new Post({
      message: message.trim(),
      author: author.trim()
    });

    const savedPost = await newPost.save();

    return res.status(201).json({
      success: true,
      message: "Post créé avec succès.",
      data: savedPost
    });
  } catch (error) {
    console.error('Erreur :', error);

    return res.status(500).json({
      success: false,
      message: 'Erreur du serveur.'
    });
  }
};

const likePost = async (req, res) => {
  try {
    const { userID } = req.body;
    const { id } = req.params;

    if (!userID || userID.trim() === '') {
      return res.status(400).json({
        success: false,
        message: "L'userID est obligatoire."
      });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { $addToSet: { likers: userID.trim() } },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: 'Post introuvable.'
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedPost
    });
  } catch (error) {
    console.error('Erreur :', error);

    return res.status(500).json({
      success: false,
      message: 'Erreur du serveur.'
    });
  }
};

module.exports = {
  getPosts,
  setPots,
  likePost
};