

import { useGeolocalisation } from '@/components/GeolocalisationContext';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AlertButton() {
  const { requestLocation, location, error, loading } = useGeolocalisation();       
    const handlePress = () => {
        requestLocation();
    };
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={handlePress}>
                <Text style={styles.buttonText}>Alert</Text>  
            </TouchableOpacity>
            {loading && <Text>Chargement de la localisation...</Text>}
            {error && <Text style={styles.errorText}>Erreur: {error}</Text>}
            {/* {location && (
                <Text style={styles.locationText}>  
                  
                    secours: 112{'\n'}  
                    codePostale: {location.address ? location.address.postalCode : 'Code postale non disponible'}{'\n'}
                    ville: {location.address ? location.address.city : 'Ville non disponible'}{'\n'}
                    Numéro de rue: {location.address ? location.address.streetNumber : 'Numéro de rue non disponible'}{'\n'}
                    Région: {location.address ? location.address.region : 'Région non disponible'}{'\n'}
                    rue: {location.address ? location.address.street : 'Rue non disponible'}{'\n'}
                    adresseComplète: {location.address ? `${location.address.street}, ${location.address.city}` : 'Adresse non disponible'}
                </Text>
            )} */}
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
    // backgroundColor: 'transparent',
    

   
       position: 'absolute',
        top: "50%",
        left: "50%",
        transform: [{ translateX: -50 }, { translateY: -50 }],
      
        marginTop: 50,
    },
    button: {
        // display: 'flex',
        position: 'absolute',
        top: "50%",
        left: "50%",
        transform: [{ translateX: "-50%" }, { translateY: "-50%"}],
        bottom: 0,  
        // alignItems: 'center',
        // alignContent: 'center',
        justifyContent: 'center',
        backgroundColor: '#007AFF',
    
        height: 150,
        width: 150,
        borderRadius: 100,
    },
    buttonhover: {
        // display: 'flex',

        backgroundColor: '#ff0000',
    
 
    },
    buttonText: {
        display: 'flex',
     
        textAlign: 'center',
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    errorText: {
        color: 'red',
        marginTop: 10,
    },

    locationText: {
        marginTop: 10,
        fontSize: 14,
    },
});
