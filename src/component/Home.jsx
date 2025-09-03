
import { Link, Outlet } from "react-router-dom";
import Login from "./Login"; 
import { useLayoutContext } from "../context/LayoutContext";
import { FaUserCircle } from "react-icons/fa";
import { MdNoAccounts } from "react-icons/md";

function Home() {
  const { user } = useLayoutContext();
  return (
    <div>
      {/* هدر */}
      <div
        style={{
          gap: "100px",
          top: "0px",
          position: "fixed",
          display: "flex",
          height: "10vh",
          width: "100%",
          alignItems: "center",
          backgroundColor: "#282f36",
          left: "0px",
          justifyContent: "space-between",
        }}
      >
        <h1 className="logo" >
          Notesgoit
        </h1>
       {user ? (
        <div  style={{ color: "#b7bdb9ff", fontSize: "33px", marginRight: "200px" }} >
          <FaUserCircle
              style={{ color: "#079238", fontSize: "33px", marginRight: "30px" }} 
            />
            {user.username}
        </div>
        ) : (
          <Link to={"/login"}>
            <MdNoAccounts
              style={{ color: "#efe0fbff", fontSize: "33px", marginRight: "30px" }}
            />
          </Link>
        )}
      </div>
         <div className="content" style={{ marginTop: "12vh" }}>
        <Outlet/>
    </div>
     </div>
  );
}

export default Home;