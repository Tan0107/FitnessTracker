const Workout = require('../models/workout');

// ➕ Add Workout
module.exports.addWorkout = async (req, res) => {
  const { name, duration } = req.body;

  if (!name || !duration) {
    return res.status(400).json({ error: 'Please provide workout name and duration.' });
  }

  try {
    const workout = await Workout.create({
      name,
      duration,
      user: req.user._id,
    });

    res.status(201).json(workout);
  } catch (err) {
    console.error('Add workout error:', err.message);
    res.status(500).json({ error: 'Failed to add workout.' });
  }
};

// 📥 Get My Workouts
module.exports.getMyWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id }).sort({ dateAdded: -1 });
    res.status(200).json(workouts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve workouts.' });
  }
};

// 🔄 Update Workout
module.exports.updateWorkout = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedWorkout = await Workout.findOneAndUpdate(
      { _id: id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedWorkout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }

    res.status(200).json(updatedWorkout);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update workout.' });
  }
};

// 🗑️ Delete Workout
module.exports.deleteWorkout = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedWorkout = await Workout.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!deletedWorkout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }

    res.status(200).json({ message: 'Workout deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete workout.' });
  }
};

// ✅ Complete Workout
module.exports.completeWorkoutStatus = async (req, res) => {
  const { id } = req.params;

  try {
    const workout = await Workout.findOne({ _id: id, user: req.user._id });

    if (!workout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }

    workout.status = 'completed';
    await workout.save();

    res.status(200).json(workout);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update workout status.' });
  }
};
