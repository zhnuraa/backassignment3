BEGIN;

INSERT INTO workout_types (name) VALUES
    ('cardio'),
    ('strength'),
    ('yoga'),
    ('hiit'),
    ('swimming');

INSERT INTO workouts (workout_type_id, date, duration_min, calories, notes) VALUES
    ((SELECT id FROM workout_types WHERE name = 'cardio'), '2026-12-01', 40, 420, 'Morning 5K jog around the botanical garden'),
    ((SELECT id FROM workout_types WHERE name = 'strength'), '2026-12-02', 60, 350, 'Upper body: bench press, pull-ups, overhead press'),
    ((SELECT id FROM workout_types WHERE name = 'yoga'), '2026-12-03', 45, 160, 'Evening vinyasa flow and hip mobility'),
    ((SELECT id FROM workout_types WHERE name = 'hiit'), '2026-12-05', 25, 330, 'Burpees, kettlebell swings, and mountain climbers'),
    ((SELECT id FROM workout_types WHERE name = 'strength'), '2026-12-07', 65, 410, 'Leg day: squats, Romanian deadlifts, lunges'),
    ((SELECT id FROM workout_types WHERE name = 'cardio'), '2026-12-09', 50, 510, 'Indoor cycling intervals at moderate-high resistance'),
    ((SELECT id FROM workout_types WHERE name = 'swimming'), '2026-12-11', 45, 460, '1500m freestyle with kickboard warm-up'),
    ((SELECT id FROM workout_types WHERE name = 'yoga'), '2026-12-14', 30, 110, 'Recovery stretching after heavy training week'),
    ((SELECT id FROM workout_types WHERE name = 'strength'), '2026-12-16', 45, 100, 'Силовые тренировки'),
    ((SELECT id FROM workout_types WHERE name = 'cardio'), '2026-03-12', 30, 200, ''),
    ((SELECT id FROM workout_types WHERE name = 'cardio'), '2007-12-19', 20, 100, 'qweqwd'),
    ((SELECT id FROM workout_types WHERE name = 'cardio'), '2026-12-15', 35, 280, 'Brisk walk and easy treadmill run'),
    ((SELECT id FROM workout_types WHERE name = 'strength'), '2026-12-16', 50, 300, 'Full body dumbbell session'),
    ((SELECT id FROM workout_types WHERE name = 'hiit'), '2026-12-17', 22, 250, 'Bike sprint intervals'),
    ((SELECT id FROM workout_types WHERE name = 'swimming'), '2026-12-18', 40, 390, 'Freestyle laps and breathing drills'),
    ((SELECT id FROM workout_types WHERE name = 'yoga'), '2026-12-19', 35, 125, 'Gentle morning flow'),
    ((SELECT id FROM workout_types WHERE name = 'cardio'), '2026-12-20', 55, 440, 'Long outdoor cycling session'),
    ((SELECT id FROM workout_types WHERE name = 'strength'), '2026-12-21', 45, 290, 'Back and biceps training'),
    ((SELECT id FROM workout_types WHERE name = 'hiit'), '2026-12-22', 18, 210, 'Jump rope and squat intervals'),
    ((SELECT id FROM workout_types WHERE name = 'swimming'), '2026-12-23', 30, 310, 'Technique practice and easy laps');

COMMIT;
