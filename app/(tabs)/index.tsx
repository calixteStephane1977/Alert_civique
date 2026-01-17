// HomeScreen.js (simplifié)
import { StyleSheet, View } from 'react-native';
import React from 'react';
import MapScreen from '../../components/MapScreen';
import AlertButton from '@/components/alertButton/AlertButton';
import PhotoButton from '@/components/alertButton/photoButton';



export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <MapScreen />
      <AlertButton />
     <PhotoButton/>
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: { 
    // position: "relative",
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,  
  } 
});