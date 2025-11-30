import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from './theme/ThemeContext'; // 1. Importar el hook del tema

// --- Tipado de navegación ---
type RootStackParamList = {
  MainTabs: { screen: 'Reports' };
};

type NewReportScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MainTabs'
>;

const incidentTypes = [
  'Intrusión detectada',
  'Actividad sospechosa',
  'Fallo de equipo (cámara, sensor, etc.)',
  'Emergencia médica',
  'Incendio',
  'Vandalismo',
  'Accidente',
];

const NewReportScreen = () => {
  const navigation = useNavigation<NewReportScreenNavigationProp>();
  // 2. Usar el hook del tema para obtener los colores
  const { colors } = useTheme();
  // 3. Crear los estilos dinámicos que dependen de los colores del tema
  const styles = createStyles(colors);

  const [incidentType, setIncidentType] = useState<string | null>(null);
  const [isIncidentModalVisible, setIncidentModalVisible] = useState(false);
  const [description, setDescription] = useState('');
  const [evidence, setEvidence] = useState<string | null>(null);

  const handleGoBackToHome = () => {
    navigation.navigate('MainTabs', { screen: 'Reports' });
  };

  const handlePickEvidence = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permiso requerido',
        'Necesitamos permiso para acceder a tu galería.'
      );
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 1,
    });

    if (!pickerResult.canceled && pickerResult.assets && pickerResult.assets.length > 0) {
      setEvidence(pickerResult.assets[0].uri);
    }
  };

  const handleSubmitReport = () => {
    Alert.alert('Reporte Enviado (Simulado)', 'Funcionalidad pendiente.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Pressable onPress={handleGoBackToHome} style={styles.backButton}>
              <Text style={styles.backIcon}>←</Text>
            </Pressable>
            <Text style={styles.headerTitle}>Nuevo Reporte</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.formPanel}>
            <Text style={styles.label}>Tipo de Incidente</Text>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setIncidentModalVisible(true)}
            >
              <Text style={styles.dropdownButtonText}>
                {incidentType || 'Seleccionar tipo de incidente'}
              </Text>
              <Text style={styles.dropdownIcon}>▼</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Descripción Detallada</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Añada todos los detalles relevantes..."
              placeholderTextColor={colors.subtext}
              multiline={true}
              numberOfLines={4}
              value={description}
              onChangeText={setDescription}
            />

            <Text style={styles.label}>Evidencia (Fotos/Videos)</Text>
            <Pressable style={styles.evidenceBox} onPress={handlePickEvidence}>
              <Text style={styles.evidenceIcon}>📸</Text>
              <Text style={styles.evidenceText}>Adjuntar Foto/Video</Text>
              <Text style={styles.evidenceHelperText}>
                Toca para añadir desde la cámara o la galería.
              </Text>
              {evidence && (
                <Text style={styles.evidenceSelectedText}>Archivo seleccionado: {evidence.split('/').pop()}</Text>
              )}
            </Pressable>
            
            <TouchableOpacity style={styles.sendReportButton} onPress={handleSubmitReport}>
              <Text style={styles.sendReportButtonText}>Enviar Reporte</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Modal para seleccionar Tipo de Incidente */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isIncidentModalVisible}
        onRequestClose={() => setIncidentModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setIncidentModalVisible(false)}>
          <View style={styles.incidentModalContent}>
            {incidentTypes.map((type, index) => (
              <TouchableOpacity
                key={index}
                style={styles.incidentOption}
                onPress={() => {
                  setIncidentType(type);
                  setIncidentModalVisible(false);
                }}
              >
                <Text style={styles.incidentOptionText}>{type}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.incidentOption, styles.incidentCancelOption]}
              onPress={() => setIncidentModalVisible(false)}
            >
              <Text style={styles.incidentOptionText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

// 4. Función que genera los estilos dinámicamente.
// La UI del formulario ahora se adapta al tema.
const createStyles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollViewContent: {
      flexGrow: 1,
      paddingVertical: 20,
    },
    container: {
      flex: 1,
      paddingHorizontal: 20,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    backButton: {
      padding: 5,
    },
    backIcon: {
      fontSize: 24,
      color: colors.text,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
    },
    formPanel: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 10,
      elevation: 8,
    },
    label: {
      fontSize: 16,
      color: colors.text,
      marginBottom: 10,
      fontWeight: '500',
    },
    dropdownButton: {
      backgroundColor: colors.inputBackground,
      padding: 15,
      borderRadius: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
      borderWidth: 1,
      borderColor: colors.border,
    },
    dropdownButtonText: {
      color: colors.text,
      fontSize: 16,
    },
    dropdownIcon: {
      color: colors.subtext,
      fontSize: 12,
    },
    textArea: {
      backgroundColor: colors.inputBackground,
      padding: 15,
      borderRadius: 10,
      color: colors.text,
      fontSize: 16,
      textAlignVertical: 'top',
      marginBottom: 20,
      borderWidth: 1,
      borderColor: colors.border,
      minHeight: 100,
    },
    evidenceBox: {
      backgroundColor: colors.inputBackground,
      borderRadius: 10,
      padding: 20,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.border,
      borderStyle: 'dashed',
      marginBottom: 20,
    },
    evidenceIcon: {
      fontSize: 40,
      color: colors.subtext,
      marginBottom: 10,
    },
    evidenceText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 5,
    },
    evidenceHelperText: {
      color: colors.subtext,
      fontSize: 12,
      textAlign: 'center',
    },
    evidenceSelectedText: {
      color: '#22C55E', // Verde para indicar éxito
      fontSize: 12,
      marginTop: 10,
      textAlign: 'center',
    },
    sendReportButton: {
      backgroundColor: colors.accent,
      padding: 18,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 10,
    },
    sendReportButtonText: {
      color: 'white',
      fontSize: 18,
      fontWeight: 'bold',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      justifyContent: 'flex-end',
    },
    incidentModalContent: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: 10,
      paddingBottom: 20,
      maxHeight: '60%',
    },
    incidentOption: {
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      alignItems: 'center',
    },
    incidentOptionText: {
      color: colors.text,
      fontSize: 18,
    },
    incidentCancelOption: {
      borderBottomWidth: 0,
      marginTop: 10,
      backgroundColor: colors.inputBackground,
      borderRadius: 10,
    },
  });

export default NewReportScreen;
