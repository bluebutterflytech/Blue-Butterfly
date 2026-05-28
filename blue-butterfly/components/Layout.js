import Navbar from './Navbar';
import Footer from './Footer';
import CartSidebar from './CartSidebar';

export default function Layout({ children, hideFooter = false }) {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 68, minHeight: '100vh' }}>
        {children}
      </main>
      {!hideFooter && <Footer />}
      <CartSidebar />
    </>
  );
}
