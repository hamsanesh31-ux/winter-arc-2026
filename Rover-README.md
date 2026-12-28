# New skill: drawing a moving rover using HTML Canvas

Open Rover-Lab.html in any modern browser. This offline simulation needs no hardware. Set a preset, then select Start. Pause freezes the view. Reset clears the trail and keeps the selected speeds.

## Three experiments

1. Straight at 15 cm/s moves 15 cm in one simulated second.
2. Spin at -15 and +15 cm/s leaves the centre fixed. The turn rate is 1.5 radians per second.
3. Curve at 10 and 20 cm/s gives 15 cm/s and 0.5 rad/s, so the centre follows a 30 cm radius arc. Swap the values to turn the other way.

The model assumes no wheel slip, constant speeds within each time step and 20 cm between wheels. The step function integrates straight and circular motion. Positive rotation is counterclockwise. At the edge, reset or reverse. The simulation caps long time steps when a tab is inactive.

OpenAI Codex prepared the initial code and experiments for Winter Arc. This is a simulated robot, with no real motor connection.
