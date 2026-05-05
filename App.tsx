import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';

import { View } from 'react-native';
import  Header  from 'components/header';
import Filters from 'components/filters';

import './global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
      <SafeAreaProvider>
        <View>
          <Header />
          <Filters />
        </View>

        <ScreenContent title="Home" path="App.tsx"></ScreenContent>
        <StatusBar style="auto" />
      </SafeAreaProvider>
  );
}
