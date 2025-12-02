import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { TabParamList } from './App';
import { useTheme } from './theme/ThemeContext';
import { useI18n } from './theme/I18nContext';

export type RootStackParamList = {
  LoginScreen: undefined;
  MainTabs: { screen?: keyof TabParamList };
  ProfileScreen: undefined;
  SettingsScreen: undefined;
};

type GuardScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MainTabs'
>;

const GuardScreen = () => {
  const navigation = useNavigation<GuardScreenNavigationProp>();
  const { colors } = useTheme();
  const { t } = useI18n();

  const CAMERAS = [
    { id: 1, name: `Cámara 1` },
    { id: 2, name: `Cámara 2` },
    { id: 3, name: `Cámara 3` },
    { id: 4, name: `Cámara 4` },
  ];

  const [selectedCameraId, setSelectedCameraId] = useState<number | null>(null);
  const [isViewModalVisible, setViewModalVisible] = useState(false);
  const [isOptionsModalVisible, setOptionsModalVisible] = useState(false);

  const handleGoToReports = () => {
    navigation.navigate('MainTabs', { screen: 'Reports' });
  };

  const handleViewCamera = () => {
    if (selectedCameraId === null) {
      Alert.alert(t('general.required_action'), t('general.select_camera_first'));
    } else {
      setViewModalVisible(true);
    }
  };

  const handleOptions = () => {
    if (selectedCameraId === null) {
      Alert.alert(t('general.required_action'), t('general.select_camera_options'));
    } else {
      setOptionsModalVisible(true);
    }
  };

  const handleOptionAction = (action: string) => {
    const selectedCamera = CAMERAS.find(cam => cam.id === selectedCameraId);
    Alert.alert(
      t('general.options'),
      `${action} en ${selectedCamera?.name || ''}`
    );
    setOptionsModalVisible(false);
  };

  const selectedCamera = CAMERAS.find(cam => cam.id === selectedCameraId);

  const dynamicStyles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    headerTitle: {
      color: colors.text,
    },
    headerIcon: {
      color: colors.text,
    },
    cameraCard: {
      backgroundColor: colors.card,
      borderColor: 'transparent',
    },
    cameraCardSelected: {
      borderColor: colors.accent,
      shadowColor: colors.accent,
    },
    button: {
      backgroundColor: colors.accent,
    },
    buttonOptions: {
      backgroundColor: colors.subtext,
    },
    buttonText: {
      color: colors.card,
    },
    recentAlertsContainer: {
      backgroundColor: colors.card,
    },
    recentAlertsTitle: {
      color: colors.text,
    },
    alertText: {
      color: colors.subtext,
    },
    modalContent: {
      backgroundColor: colors.card,
    },
    modalTitle: {
      color: colors.text,
    },
    modalCloseButton: {
      backgroundColor: colors.subtext,
    },
    optionsModalContent: {
      backgroundColor: colors.card,
    },
    optionButton: {
      backgroundColor: colors.accent,
    },
    optionButtonText: {
      color: colors.card,
    },
    cancelButton: {
      backgroundColor: '#6c757d',
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, dynamicStyles.headerTitle]}>{t('home.guard_button')}</Text>
          <TouchableOpacity onPress={handleGoToReports}>
            <Text style={[styles.headerIcon, dynamicStyles.headerIcon]}>📊</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cameraGrid}>
          {CAMERAS.map((camera) => (
            <Pressable
              key={camera.id}
              style={[
                styles.cameraCard,
                dynamicStyles.cameraCard,
                selectedCameraId === camera.id && dynamicStyles.cameraCardSelected,
              ]}
              onPress={() => setSelectedCameraId(camera.id)}
            >
              <Text style={styles.cameraIcon}>📹</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.button, dynamicStyles.button]} onPress={handleViewCamera}>
            <Text style={[styles.buttonText, dynamicStyles.buttonText]}>{t('general.view_camera')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, dynamicStyles.buttonOptions]} onPress={handleOptions}>
            <Text style={[styles.buttonText, dynamicStyles.buttonText]}>{t('general.options')}</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.recentAlertsContainer, dynamicStyles.recentAlertsContainer]}>
          <Text style={[styles.recentAlertsTitle, dynamicStyles.recentAlertsTitle]}>{t('general.recent_alerts')}</Text>
          <View style={styles.alertItem}>
            <View style={[styles.alertDot, styles.alertDotRed]} />
            <Text style={[styles.alertText, dynamicStyles.alertText]}>{t('general.movement_detected')}</Text>
          </View>
          <View style={styles.alertItem}>
            <View style={[styles.alertDot, styles.alertDotYellow]} />
            <Text style={[styles.alertText, dynamicStyles.alertText]}>{t('general.camera_disconnected')}</Text>
          </View>
          <View style={styles.alertItem}>
            <View style={[styles.alertDot, styles.alertDotGreen]} />
            <Text style={[styles.alertText, dynamicStyles.alertText]}>{t('general.all_clear')}</Text>
          </View>
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isViewModalVisible}
        onRequestClose={() => setViewModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, dynamicStyles.modalContent]}>
            <Text style={[styles.modalTitle, dynamicStyles.modalTitle]}>
              {selectedCamera?.name} {t('general.preview')}
            </Text>
            <Text style={styles.modalCameraIcon}>📹</Text>
            <TouchableOpacity
              style={[styles.modalCloseButton, dynamicStyles.modalCloseButton]}
              onPress={() => setViewModalVisible(false)}
            >
              <Text style={[styles.buttonText, dynamicStyles.buttonText]}>{t('general.cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isOptionsModalVisible}
        onRequestClose={() => setOptionsModalVisible(false)}
      >
        <View style={styles.modalOverlayOptions}>
          <View style={[styles.optionsModalContent, dynamicStyles.optionsModalContent]}>
            <Text style={[styles.modalTitle, dynamicStyles.modalTitle]}>{t('general.options')} para {selectedCamera?.name}</Text>
            <TouchableOpacity style={[styles.optionButton, dynamicStyles.optionButton]} onPress={() => handleOptionAction(t('general.rotate_camera_right'))}>
              <Text style={[styles.optionButtonText, dynamicStyles.optionButtonText]}>{t('general.rotate_camera_right')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.optionButton, dynamicStyles.optionButton]} onPress={() => handleOptionAction(t('general.rotate_camera_left'))}>
              <Text style={[styles.optionButtonText, dynamicStyles.optionButtonText]}>{t('general.rotate_camera_left')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.optionButton, dynamicStyles.optionButton]} onPress={() => handleOptionAction(t('general.focus'))}>
              <Text style={[styles.optionButtonText, dynamicStyles.optionButtonText]}>{t('general.focus')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.optionButton, dynamicStyles.optionButton]} onPress={() => handleOptionAction(t('general.monitor_automatically'))}>
              <Text style={[styles.optionButtonText, dynamicStyles.optionButtonText]}>{t('general.monitor_automatically')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionButton, dynamicStyles.cancelButton]}
              onPress={() => setOptionsModalVisible(false)}
            >
              <Text style={[styles.optionButtonText, dynamicStyles.optionButtonText]}>{t('general.cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// Estilos base que no dependen del tema
const styles = StyleSheet.create({
  scrollViewContainer: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerIcon: {
    fontSize: 24,
  },
  cameraGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cameraCard: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
  },
  cameraIcon: {
    fontSize: 50,
  },
  actionButtons: {
    marginBottom: 20,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  recentAlertsContainer: {
    padding: 15,
    borderRadius: 10,
  },
  recentAlertsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  alertDotRed: { backgroundColor: '#dc3545' },
  alertDotYellow: { backgroundColor: '#ffc107' },
  alertDotGreen: { backgroundColor: '#28a745' },
  alertText: { fontSize: 14 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    width: '80%',
  },
  modalOverlayOptions: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  optionsModalContent: {
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    width: '100%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  modalCameraIcon: {
    fontSize: 100,
    marginVertical: 20,
  },
  modalCloseButton: {
    padding: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  optionButton: {
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  optionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default GuardScreen;
