import Header from "../components/header/header";
function Layout({ children }) {
  return (
    <section>
      <Header />
      {children}
    </section>
  );
}

export default Layout;
