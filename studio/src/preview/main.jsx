import { createRoot } from 'react-dom/client'
// The app's own fonts and look (as in main-app/src/main.jsx), and nothing of
// the Studio's.
import '../../../main-app/node_modules/@fontsource/libre-baskerville/400.css'
import '../../../main-app/node_modules/@fontsource/libre-baskerville/700.css'
import '../../../main-app/node_modules/@fontsource/libre-baskerville/400-italic.css'
import '../../../main-app/node_modules/@fontsource-variable/inter/index.css'
import '../../../main-app/node_modules/@fontsource-variable/inter/wght-italic.css'
import '../../../main-app/node_modules/@fontsource/montserrat/300.css'
import '../../../main-app/node_modules/@fontsource/montserrat/500.css'
import '../../../main-app/src/index.css'
import '../../../main-app/src/App.css'
import './preview.css'
import { turnOffLiveMaps } from '../../../main-app/src/googleMaps.js'
import Preview from './Preview.jsx'

// Google's live maps cost money each time one opens, so in here a step has
// the free map instead, and the Route tab goes without (the Studio's own Route
// page has one).
turnOffLiveMaps()

createRoot(document.getElementById('root')).render(<Preview />)
