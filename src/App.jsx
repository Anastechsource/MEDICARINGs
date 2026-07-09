import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import TrustedBy from './components/TrustedBy';
import Consultants from './components/Consultants';
import ConsultOnline from './components/ConsultOnline';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <TrustedBy />
        <Consultants />
        <ConsultOnline />
        <CTABanner />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
