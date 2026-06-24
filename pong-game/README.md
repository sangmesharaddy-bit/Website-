# Mobile Pong Game 🎮

A fully responsive, mobile-optimized Pong game built with vanilla HTML, CSS, and JavaScript.

## Features

✅ **Touch Controls** - Tap above/below paddle center to move  
✅ **Tilt Support** - Gyroscope/accelerometer control on compatible devices  
✅ **Keyboard Fallback** - Arrow keys work on desktop  
✅ **Responsive Design** - Adapts to any screen size  
✅ **Portrait & Landscape** - Works in both orientations  
✅ **No Scroll** - Prevents unwanted scrolling on mobile  
✅ **Pause/Resume** - Pause and resume gameplay  
✅ **AI Opponent** - Challenging computer opponent  
✅ **Beautiful UI** - Modern gradient background with glowing effects  
✅ **Full Screen Ready** - Can be added to home screen  

## Game Features

- **Bouncing Ball** - Realistic physics with wall and paddle collisions
- **Collision Detection** - Precise AABB collision detection for paddles and walls
- **Scoreboard** - Real-time score tracking for player and computer
- **Ball Spin** - Ball trajectory affected by paddle impact location
- **Speed Control** - Ball speed is capped to prevent unplayable scenarios
- **AI Difficulty** - Smart AI that tracks the ball's position

## How to Play

### On Mobile
1. Open `index.html` in your phone's browser
2. Tap **START GAME** button to begin
3. **Control your paddle:**
   - **Tap** above or below the center of the paddle area
   - **Tilt** your device left/right (if gyroscope available)
4. Keep the ball in play and score against the AI
5. Tap **RESET** to start a new game

### On Desktop
1. Open `index.html` in your browser
2. Click **START GAME** or press **SPACE** to begin
3. **Control your paddle:**
   - **Arrow Keys** (Up/Down) to move
   - Or **W/S** keys
4. Try to beat the computer!
5. Click **RESET** to start over

## Controls

| Control | Action |
|---------|--------|
| 📱 Tap left/right | Move paddle (mobile) |
| 🎮 Device tilt | Move paddle with gyroscope |
| ⬆️⬇️ Arrow keys | Move paddle (desktop) |
| SPACE/ENTER | Start/Pause game |
| START button | Start/Resume game |
| RESET button | Reset game |

## File Structure

```
pong-game/
├── index.html     # HTML structure
├── style.css      # Styling and responsive design
├── script.js      # Game logic and mechanics
└── README.md      # This file
```

## Technical Details

### Canvas Setup
- Responsive canvas that adapts to device size
- Maintains 800x400 aspect ratio
- Touch-enabled for mobile interaction

### Game Loop
- Uses `requestAnimationFrame` for smooth 60 FPS gameplay
- Updates physics and collision detection each frame
- Renders game state using Canvas 2D API

### Controls
- **Keyboard**: Standard event listeners for arrow keys
- **Touch**: Touch event handlers with position tracking
- **Gyroscope**: DeviceOrientation API for tilt control

### Physics
- Ball velocity with directional components (dx, dy)
- Paddle collision with spin effect based on impact location
- Wall collision detection
- Speed limiting to maintain playability

## Compatibility

- ✅ Chrome, Firefox, Safari, Edge
- ✅ iOS (Safari, Chrome)
- ✅ Android (Chrome, Firefox, Samsung Internet)
- ✅ Desktop browsers
- ✅ Tablets (iPad, Android tablets)

## Performance

- Lightweight (~30KB)
- No external dependencies
- Smooth 60 FPS on most devices
- Optimized for mobile performance

## Installation

1. Clone this repository or download the files
2. Ensure all three files (HTML, CSS, JS) are in the same folder
3. Open `index.html` in your browser
4. Enjoy!

## Tips to Win

1. **Positioning** - Keep your paddle centered when the ball is far away
2. **Prediction** - Anticipate where the ball will go
3. **Angle Control** - Hit the ball at different paddle positions to change trajectory
4. **Reaction Time** - Be quick when the ball is coming at you
5. **Consistency** - Practice keeping rallies going

## Future Enhancements

- [ ] Sound effects and background music
- [ ] Multiple difficulty levels
- [ ] Ball trail effect
- [ ] Paddle power-ups
- [ ] Local multiplayer (two players)
- [ ] High score storage (localStorage)
- [ ] Animations and particle effects

## License

Free to use and modify for personal and educational purposes.

## Enjoy the Game! 🎮

Made with ❤️ using vanilla JavaScript
