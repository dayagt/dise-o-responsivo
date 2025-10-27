import Header from './components/Header';
import Main from './components/Main';
import CardsSection from './components/CardsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Main />
      <CardsSection />
      <Footer />
     </div>
  );
}

export default App;

