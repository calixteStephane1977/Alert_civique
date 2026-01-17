import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useRef, useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface LiveStreamProps {
  onClose?: () => void;
}

export default function LiveStream({ onClose }: LiveStreamProps) {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [isLoading, setIsLoading] = useState(true);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const cameraRef = useRef<any>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    checkCameraPermission();
  }, []);

  async function checkCameraPermission() {
    try {
      if (!permission) {
        const { status } = await requestPermission();
        setHasPermission(status === 'granted');
      } else {
        setHasPermission(permission.granted);
      }
    } catch (error) {
      console.error('Permission error:', error);
      setHasPermission(false);
    } finally {
      setIsLoading(false);
    }
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  function toggleCamera() {
    setIsCameraActive(prev => !prev);
  }

  function handleClose() {
    if (onClose) {
      onClose();
    }
  }

  // Pendant le chargement
  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.loadingText}>Chargement de la caméra...</Text>
      </View>
    );
  }

  // Si la permission n'est pas accordée
  if (!hasPermission) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.message}>
         application a besoin accéder à votre caméra pour fonctionner
        </Text>
        <Button 
          title="Autoriser l'accès à la caméra" 
          onPress={requestPermission} 
        />
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Ionicons name="close" size={30} color="white" />
          </TouchableOpacity>
        )}
      </View>
    );
  }

  // Si la permission n'a pas encore été demandée
  if (permission === null) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.message}>Demande autorisation...</Text>
      </View>
    );
  }

  // Si la permission est accordée
  return (
    <View style={styles.container}>
      {/* En-tête avec bouton de fermeture */}
      {onClose && (
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Ionicons name="close" size={30} color="white" />
            <Text style={styles.closeText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      )}
      
      {/* Afficher la caméra seulement si elle est active */}
      {isCameraActive ? (
        <CameraView 
          style={styles.camera} 
          facing={facing} 
          ref={cameraRef}
        />
      ) : (
        <View style={styles.blackScreen}>
          <Text style={styles.closedText}>
            Caméra désactivée
          </Text>
        </View>
      )}
      
      {/* Contrôles de la caméra */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.controlButton} onPress={toggleCameraFacing}>
          <Ionicons name="camera-reverse" size={32} color="white" />
          <Text style={styles.controlButtonText}>
            {facing === 'back' ? 'Avant' : 'Arrière'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.mainControlButton} onPress={toggleCamera}>
          <Ionicons 
            name={isCameraActive ? "videocam-off" : "videocam"} 
            size={40} 
            color="white" 
          />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton} onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}>
          <Ionicons name="flash" size={32} color="white" />
          <Text style={styles.controlButtonText}>Flash</Text>
        </TouchableOpacity>
      </View>

      {/* Indicateur d'enregistrement */}
      <View style={styles.recordingIndicator}>
        <View style={styles.recordingDot} />
        <Text style={styles.recordingText}>EN DIRECT • ENREGISTREMENT</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
  },
  header: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  closeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 10,
    borderRadius: 20,
  },
  closeText: {
    color: 'white',
    marginLeft: 5,
    fontSize: 16,
  },
  message: {
    textAlign: 'center',
    color: 'white',
    fontSize: 18,
    marginBottom: 20,
  },
  camera: {
    flex: 1,
  },
  blackScreen: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closedText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  controlButton: {
    alignItems: 'center',
    padding: 10,
  },
  controlButtonText: {
    color: 'white',
    fontSize: 12,
    marginTop: 5,
  },
  mainControlButton: {
    backgroundColor: 'rgba(255, 59, 48, 0.8)',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  recordingIndicator: {
    position: 'absolute',
    top: 40,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 48, 0.8)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  recordingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'white',
    marginRight: 8,
  },
  recordingText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});