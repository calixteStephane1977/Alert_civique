import { useGeolocalisation } from '@/components/GeolocalisationContext';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen() {
  const { location, error, loading } = useGeolocalisation();

  if (loading) return <View><Text>Chargement...</Text></View>;
  if (error) return <View><Text>Erreur: {error}</Text></View>;
  if (!location) return <View><Text>Localisation non disponible</Text></View>;    





  return (    
  <View style={styles.container}>
      <MapView
        style={styles.map}            
        region={{
          latitude: location?.latitude,
          longitude: location?.longitude,
          latitudeDelta: 0.01,      
          longitudeDelta: 0.01,    
        }}
      >             

        <Marker
          coordinate={{
            latitude: location?.latitude,
            longitude: location?.longitude,
          }}
          title="Vous êtes ici"
        />
      </MapView>
    </View>
  );





}
const styles = StyleSheet.create({
  container: {
    position: 'relative',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,  
    flex: 1,  


  },              
  map: {
    position: 'relative',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,  
    flex: 1,

     
  },
}); 