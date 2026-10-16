import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import ClockWidget from './src/components/ClockWidget';
import TimerWidget from './src/components/TimerWidget';
import CalendarWidget from './src/components/CalendarWidget';
import GoalsWidget from './src/components/GoalsWidget';
import PhotosWidget from './src/components/PhotosWidget';
import WeatherWidget from './src/components/WeatherWidget';
import MusicWidget from './src/components/MusicWidget';

const Stack = createStackNavigator();

const MainMenuScreen = ({ navigation }) => (
  <ScrollView contentContainerStyle={styles.menuContainer}>
    <Text style={styles.menuTitle}>Docking Station</Text>
    <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Clock')}>
      <Text style={styles.menuButtonText}>Clock</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Timer')}>
      <Text style={styles.menuButtonText}>Timer</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Calendar')}>
      <Text style={styles.menuButtonText}>Calendar</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Goals')}>
      <Text style={styles.menuButtonText}>Goals</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Photos')}>
      <Text style={styles.menuButtonText}>Photos</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Weather')}>
      <Text style={styles.menuButtonText}>Weather</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Music')}>
      <Text style={styles.menuButtonText}>Music</Text>
    </TouchableOpacity>
  </ScrollView>
);

const ClockScreen = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <View style={styles.widgetScreenContainer}>
      <Text style={styles.screenTitle}>Clock</Text>
      <ClockWidget currentTime={currentTime} />
    </View>
  );
};
const TimerScreen = () => (
  <View style={styles.widgetScreenContainer}>
    <Text style={styles.screenTitle}>Timer</Text>
    <TimerWidget />
  </View>
);
const CalendarScreen = () => (
  <View style={styles.widgetScreenContainer}>
    <Text style={styles.screenTitle}>Calendar</Text>
    <CalendarWidget />
  </View>
);
const GoalsScreen = () => (
  <View style={styles.widgetScreenContainer}>
    <Text style={styles.screenTitle}>Goals</Text>
    <GoalsWidget />
  </View>
);
const PhotosScreen = () => (
  <View style={styles.widgetScreenContainer}>
    <Text style={styles.screenTitle}>Photos</Text>
    <PhotosWidget />
  </View>
);
const WeatherScreen = () => (
  <View style={styles.widgetScreenContainer}>
    <Text style={styles.screenTitle}>Weather</Text>
    <WeatherWidget />
  </View>
);
const MusicScreen = () => (
  <View style={styles.widgetScreenContainer}>
    <Text style={styles.screenTitle}>Music</Text>
    <MusicWidget />
  </View>
);

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="MainMenu" component={MainMenuScreen} options={{ title: 'Main Menu' }} />
        <Stack.Screen name="Clock" component={ClockScreen} />
        <Stack.Screen name="Timer" component={TimerScreen} />
        <Stack.Screen name="Calendar" component={CalendarScreen} />
        <Stack.Screen name="Goals" component={GoalsScreen} />
        <Stack.Screen name="Photos" component={PhotosScreen} />
        <Stack.Screen name="Weather" component={WeatherScreen} />
        <Stack.Screen name="Music" component={MusicScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#181818',
  },
  menuTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 32,
  },
  menuButton: {
    backgroundColor: '#333',
    paddingVertical: 18,
    paddingHorizontal: 36,
    borderRadius: 12,
    marginBottom: 18,
    width: 220,
    alignItems: 'center',
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  widgetScreenContainer: {
    flex: 1,
    backgroundColor: '#181818',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  screenTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
});
