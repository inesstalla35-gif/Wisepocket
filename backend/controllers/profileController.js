const asyncHandler = require("express-async-handler");
const Profile = require("../model/profileModel");


const createOrUpdateProfile = asyncHandler(async (req, res) => {
  const { date_naissance, profession, revenus, priorites } = req.body;

  // userId récupéré depuis le token grâce au middleware
  const userId = req.user._id;

  // Cherche si le profil existe déjà
  let profile = await Profile.findOne({ userId });

  if (profile) {
    // Mise à jour
    profile.date_naissance = date_naissance || profile.date_naissance;
    profile.profession = profession || profile.profession;
    profile.revenus = revenus || profile.revenus;
    profile.priorites = priorites || profile.priorites;

    await profile.save();
    return res.status(200).json({ success: true, profile });
  }

  // Création
  profile = await Profile.create({
    userId,
    date_naissance,
    profession,
    revenus,
    priorites,
  });

  res.status(201).json({ success: true, profile });
});

module.exports = { createOrUpdateProfile };
