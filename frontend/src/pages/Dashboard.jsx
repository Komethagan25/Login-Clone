import bannerImg from "../assets/images/banner.webp";

function Dashboard() {
  return (
    <>
    {/* <div className=" flex items-center justify-center text-3xl"> */}
      <div className="navbar">
        <h2 className="logo">NETFLIX</h2>
        <div className="nav-right">
          <span>Home</span>
          <span>TV Shows</span>
          <span>Movies</span>
          <span>My List</span>
        </div>
      </div>
    {/* </div> */}
    <div className="banner" style={{ backgroundImage: `url(${bannerImg})` }}>
        <div className="banner-content">
          <h1>Stranger Things</h1>
          <p>
            When a young boy disappears, his mother uncovers a dark mystery
            involving secret experiments.
          </p>
          <div className="banner-buttons">
            <button className="play-btn">▶ Play</button>
            <button className="info-btn">ℹ More Info</button>
          </div>
        </div>
        <div className="fade-bottom" />
      </div>
    </>


  );
}

export default Dashboard;
