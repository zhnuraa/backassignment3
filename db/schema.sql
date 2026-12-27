CREATE TABLE workout_types (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE workouts (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    workout_type_id INTEGER NOT NULL REFERENCES workout_types(id) ON DELETE RESTRICT,
    date DATE NOT NULL,
    duration_min DOUBLE PRECISION NOT NULL CHECK (duration_min > 0 AND duration_min < 'Infinity'),
    calories DOUBLE PRECISION NOT NULL CHECK (calories >= 0 AND calories < 'Infinity'),
    notes TEXT NOT NULL DEFAULT ''
);
