import { useContext } from "react";
import { useLocation } from "react-router-dom";
import Display from "./components/Display";
import Player from "./components/Player";
import Sidebar from "./components/Sidebar";
import { PlayerContext } from "./context/PlayerContext";

const App = () => {
  const { audioRef, track } = useContext(PlayerContext);
  const location = useLocation();

  const isLoginPage = location.pathname === "/login";

  return (
    <div className="h-screen bg-black">
      <div className="h-[90%] flex">
        {!isLoginPage && <Sidebar />}
        <Display />
      </div>

      {!isLoginPage && <Player />}

      {!isLoginPage && (
        <audio ref={audioRef} src={track.file} preload="auto"></audio>
      )}
    </div>
  );
};

export default App;
