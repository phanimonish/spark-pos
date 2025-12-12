import { Flowbite, ThemeModeScript } from 'flowbite-react';
import customTheme from './utils/theme/custom-theme';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <>
      <ThemeModeScript />
      <Flowbite theme={{ theme: customTheme }}>
        <MainLayout />
      </Flowbite>
    </>
  );
}

export default App;
