import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import StarryBackground from "./StarryBackground";

function Layout() {
    return (
        <div className="page-wrapper">
            {/* <StarryBackground /> */}
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default Layout;