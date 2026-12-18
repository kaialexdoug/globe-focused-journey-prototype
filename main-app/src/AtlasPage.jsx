import Header from './Header.jsx'

import cranePicture from './assets/origami/crane-pink.webp'

// The Atlas tab, in the place of Find since 18 Dec 2026: coming soon. It's
// going to be a map of the world with every journey on it. The picture is a
// map folded in four with a route across it, under the crane from the
// handoff's mockup of Find.
function AtlasPage() {
  return (
    <div className="atlasPage">
      <Header />
      <div className="atlasMiddle">
        <div className="atlasArt" aria-hidden="true">
          <svg viewBox="0 0 280 170" fill="none">
            <path className="atlasFold" d="M14 46 77 28v112l-63 18z" />
            <path className="atlasFold isShaded" d="m77 28 63 18v112l-63-18z" />
            <path className="atlasFold" d="m140 46 63-18v112l-63 18z" />
            <path className="atlasFold isShaded" d="m203 28 63 18v112l-63-18z" />
            <path
              className="atlasLand"
              d="M30 74c12-11 28-13 38-8 8 5 4 14-4 18-9 4-9 12-18 14-12 2-24-16-16-24z"
            />
            <path className="atlasLand" d="M98 98c9-8 25-7 33 1 6 7 2 18-8 23-9 5-17 1-22-6-5-6-8-13-3-18z" />
            <path
              className="atlasLand"
              d="M156 64c14-9 37-9 45-2 13 4 26 2 37 10 9 8 3 18-9 19-12 2-21 9-33 7-16-2-27 4-37-6-9-9-13-21-3-28z"
            />
            <path className="atlasRoute" d="M50 88c20 34 50 34 66 22s36-44 58-32 30 40 62 34" />
            <circle className="atlasStop" cx="50" cy="88" r="5" />
            <circle className="atlasStop" cx="116" cy="110" r="5" />
            <circle className="atlasStop" cx="236" cy="112" r="5" />
          </svg>
          <img src={cranePicture} alt="" />
        </div>
        <p className="atlasSoon">Coming soon</p>
        <h1 className="atlasTitle">Atlas</h1>
        <p className="atlasText">Every Unfold journey on one map of the world, for you to explore.</p>
      </div>
    </div>
  )
}

export default AtlasPage
