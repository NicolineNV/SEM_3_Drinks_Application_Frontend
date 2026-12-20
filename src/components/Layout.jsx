import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";
import ScrollToTop from "./ScrollToTop";
import styles from "./Layout.module.css";

function Layout() {
  return (
    <div className={styles.shell}>
      <ScrollToTop />
      <Header />
      <div className={styles.content}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
