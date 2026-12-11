// Content for the game page (game/index.html): projects, skills and education.
// Keep in step with the portfolio's main page (index.html).
window.CONTENT = {
  SLOW_NOTE: 'Free hosting: it can take up to a minute to wake up.',
  P: {
    doodlr: {
      name: 'Doodlr',
      one: 'One player draws, everyone else races to guess the word. Up to 8 players per room, synced live over WebSockets, and the server owns the truth so nobody can peek at the answer.',
      stat: ['74', 'automated tests'],
      stack: 'React 18 · Node.js 20 · Socket.io · Redis · Firestore · Docker',
      links: [['Play it', 'https://doodlr-steel.vercel.app/'], ['Code', 'https://github.com/AshikaM07/Doodlr']],
    },
    nodeforge: {
      name: 'NodeForge',
      one: 'An HTTP server written on raw TCP sockets, with no Express and no http module: a hand-written HTTP/1.1 parser, WebSockets, rate limiting and a circuit breaker.',
      stat: ['0', 'runtime dependencies'],
      stack: 'Node.js · net (TCP sockets) · worker_threads · zlib · Docker',
      links: [['Live dashboard', 'https://nodeforge-a-http-server-from-scratch.onrender.com/dashboard', 'slow'], ['GitHub', 'https://github.com/AshikaM07']],
    },
    algo: {
      name: 'Algorithm Simulator',
      one: 'Sorting, graphs, pathfinding, dynamic programming, trees and backtracking, animated one step at a time.',
      stat: ['29', 'algorithms visualised'],
      stack: 'React 19 · TypeScript · Vite · D3 · Tailwind',
      links: [['Try it', 'https://visual-algorithm-simulator-ruddy.vercel.app/'], ['Code', 'https://github.com/AshikaM07/Visual-Algorithm-Simulator']],
    },
    heart: {
      name: 'Heart Risk Predictor',
      one: 'A KNN model that estimates heart disease risk, served in a Streamlit app. Preprocessing is saved with the model, so training and predictions always match.',
      stat: ['13', 'clinical inputs'],
      stack: 'Python · scikit-learn · Pandas · Streamlit',
      links: [['Try it', 'https://ashikam07-heart-stroke-risk-predictor-app-74teyo.streamlit.app/', 'slow'], ['Code', 'https://github.com/AshikaM07/Heart-Stroke-Risk-Predictor']],
    },
    privacy: {
      name: 'Privacy Lens',
      one: 'Every app and every permission on one screen, with a history of what changed and when. Catches permissions that sneak in with an update. No account, no internet.',
      stat: ['122', 'automated tests'],
      stack: 'Kotlin · Jetpack Compose · Room · WorkManager · Hilt',
      links: [['Download the APK', 'https://github.com/AshikaM07/Privacy-Lens/releases/latest'], ['Code', 'https://github.com/AshikaM07/Privacy-Lens']],
    },
    deadline: {
      name: 'Deadline Rescue',
      one: 'Ranks your assignments by how likely you are to miss them, not just by due date. Learns how long your work really takes, right on the phone, and works offline.',
      stat: ['472', 'tests, 85% coverage'],
      stack: 'React Native · Expo · SQLite · Jest · GitHub Actions',
      links: [['Download the APK', 'https://github.com/AshikaM07/deadline-rescue-app/releases/latest'], ['Code', 'https://github.com/AshikaM07/deadline-rescue-app']],
    },
    ply: {
      name: 'Ply',
      one: 'A chess engine written from scratch in C++, running in the browser through WebAssembly and natively on Android. 10,000 test games with zero illegal moves.',
      stat: ['≈2560', 'on the CCRL Blitz scale'],
      stack: 'C++20 · WebAssembly · Emscripten · Android NDK · Next.js',
      links: [['Play it', 'https://ply-chess-engine.vercel.app'], ['Download the APK', 'https://github.com/AshikaM07/Ply-Chess-Engine/releases/latest'], ['Project page', 'https://github.com/AshikaM07/Ply-Chess-Engine']],
    },
  },
  SK: [
    ['Languages', ['C++', 'TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Java', 'SQL']],
    ['Web', ['React', 'Next.js', 'Node.js', 'Express', 'Socket.io', 'Redis', 'Firestore', 'WebAssembly']],
    ['Mobile', ['Jetpack Compose', 'Room', 'React Native', 'Expo', 'SQLite', 'Android NDK']],
    ['ML/Data', ['scikit-learn', 'Pandas', 'Streamlit']],
    ['Testing & DevOps', ['GoogleTest', 'Jest', 'Playwright', 'Docker', 'GitHub Actions']],
  ],
  EDU: [
    ['2025 – 2029', 'B.Tech, Computer Science and Engineering', 'SRM Institute of Science and Technology, Chennai · CGPA 9.26'],
    ['2025', 'Class XII, CBSE', 'Delhi Public School Durgapur · 85%'],
  ],
};
