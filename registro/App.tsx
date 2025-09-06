import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppNavigation from './pages/Navigation/Navigation';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <AppNavigation/>
    </View>
  );
}

