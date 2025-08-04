const express = require('express');
const router = express.Router();

const authMiddleware = require('../auth');

const workoutController = require('../controllers/workout');

router.use(authMiddleware);

// Workout Routes
router.post('/addWorkout', workoutController.addWorkout);
router.get('/getMyWorkouts', workoutController.getMyWorkouts);
router.patch('/updateWorkout/:id', workoutController.updateWorkout);
router.patch('/completeWorkoutStatus/:id', workoutController.completeWorkoutStatus);
router.delete('/deleteWorkout/:id', workoutController.deleteWorkout);

module.exports = router;
