import React, { useState } from 'react';
import { useGeolocalisation } from '@/components/GeolocalisationContext';
import LiveStream from '@/app/(tabs)/LiveStream';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AlertButton() {
  const { requestLocation, location, error, loading } = useGeolocalisation();
  const [showCamera, setShowCamera] = useState(false);
  
  const handlePress = () => {
    try {
      // Active la caméra
      setShowCamera(true);
      // Demande la localisation si nécessaire
      // requestLocation();
    } catch (err) {
      console.warn('Erreur lors de l\'activation de la caméra :', err);
    }
  };

  // Si la caméra doit être affichée, on retourne le composant LiveStream
  if (showCamera) {
    return <LiveStream onClose={() => setShowCamera(false)} />;
  }

  // Sinon, on affiche le bouton d'alerte
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Alert</Text>  
      </TouchableOpacity>
      {loading && <Text>Chargement de la localisation...</Text>}
      {error && <Text style={styles.errorText}>Erreur: {error}</Text>}
      {/* {location && (
        <View style={styles.locationContainer}>
          <Text style={styles.locationText}>  
            secours: 112{'\n'}  
            ville: {location.address?.city || 'Ville non disponible'}{'\n'}
            codePostale: {location.address?.postalCode || 'Code postal non disponible'}{'\n'}
            N.rue: {location.address?.streetNumber || 'Numéro de rue non disponible'}{'\n'}
            adresse: {location.address?.street || 'Rue non disponible'}{'\n'}
            Région: {location.address?.region || 'Région non disponible'}{'\n'}
            adresseComplète: {location.address ? `${location.address.street}, ${location.address.city}` : 'Adresse non disponible'}
          </Text>
        </View>
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF3B30', // Rouge pour alerte
    height: 150,
    width: 150,
    borderRadius: 100,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginTop: 20,
    fontSize: 16,
  },
  locationContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
    maxWidth: '90%',
  },
  locationText: {
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'left',
    color: '#333',
  },
});