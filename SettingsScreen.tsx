import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from './theme/ThemeContext'; // 1. Importar el hook del tema

// --- Tipado para la pila de navegación ---
type RootStackParamList = {
  MainTabs: { screen: 'Home' };
  LoginScreen: undefined;
  SettingsScreen: undefined;
};

type SettingsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SettingsScreen'
>;

// --- Componente de la pantalla de Configuración ---
const SettingsScreen = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  
  // 2. Usar el contexto del tema en lugar del estado local
  // Obtenemos el estado `isDarkMode` y la función `toggleTheme` del contexto global.
  // Ya no necesitamos un `useState` local para esto.
  const { isDarkMode, toggleTheme, colors } = useTheme();

  const handleGoBackToHome = () => {
    navigation.navigate('MainTabs', { screen: 'Home' });
  };

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'LoginScreen' }],
    });
  };

  const handleOptionPress = (optionName: string) => {
    Alert.alert('Funcionalidad Pendiente', `La opción "${optionName}" está en construcción.`);
  };

  // Creamos los estilos dinámicamente para poder usar los colores del tema.
  const dynamicStyles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background, // Usar color de fondo del tema
    },
    panel: {
      backgroundColor: colors.card, // Usar color de tarjeta del tema
    },
    headerTitle: {
      color: colors.text, // Usar color de texto del tema
    },
    backIcon: {
      color: colors.text,
    },
    optionRow: {
      backgroundColor: colors.inputBackground, // Un color sutil para el fondo de la fila
    },
    optionText: {
      color: colors.text,
    },
    optionValueText: {
      color: colors.subtext,
    },
    optionArrow: {
      color: colors.subtext,
    },
    logoutButton: {
      // El color de fondo del botón de peligro puede ser diferente
      backgroundColor: isDarkMode ? '#581c1c' : '#fee2e2',
    },
    logoutButtonText: {
      color: colors.danger, // Usar el color de peligro del tema
    },
  });

  return (
    // Usamos los estilos dinámicos que dependen del tema
    <SafeAreaView style={dynamicStyles.safeArea}>
      <View style={styles.container}>
        <View style={[styles.panel, dynamicStyles.panel]}>
          <View style={styles.header}>
            <Pressable onPress={handleGoBackToHome} style={styles.backButton}>
              <Text style={[styles.backIcon, dynamicStyles.backIcon]}>←</Text>
            </Pressable>
            <Text style={[styles.headerTitle, dynamicStyles.headerTitle]}>Configuración</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.optionsList}>
            <TouchableOpacity style={[styles.optionRow, dynamicStyles.optionRow]} onPress={() => handleOptionPress('Idioma')}>
              <Text style={styles.optionIcon}>🌐</Text>
              <Text style={[styles.optionText, dynamicStyles.optionText]}>Idioma</Text>
              <View style={styles.optionRightContent}>
                <Text style={[styles.optionValueText, dynamicStyles.optionValueText]}>Español</Text>
                <Text style={[styles.optionArrow, dynamicStyles.optionArrow]}>›</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.optionRow, dynamicStyles.optionRow]} onPress={() => handleOptionPress('Notificaciones')}>
              <Text style={styles.optionIcon}>🔔</Text>
              <Text style={[styles.optionText, dynamicStyles.optionText]}>Notificaciones</Text>
              <Text style={[styles.optionArrow, dynamicStyles.optionArrow]}>›</Text>
            </TouchableOpacity>

            <View style={[styles.optionRow, dynamicStyles.optionRow]}>
              <Text style={styles.optionIcon}>🌙</Text>
              <Text style={[styles.optionText, dynamicStyles.optionText]}>Modo Oscuro</Text>
              {/* 3. Conectar el Switch al contexto global */}
              {/* El valor del switch ahora es `isDarkMode` del contexto. */}
              {/* Al cambiar, llama a `toggleTheme()` que actualiza el estado global y lo persiste. */}
              <Switch
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={isDarkMode ? colors.accent : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleTheme}
                value={isDarkMode}
              />
            </View>
          </View>

          <TouchableOpacity style={[styles.logoutButton, dynamicStyles.logoutButton]} onPress={handleLogout}>
            <Text style={styles.logoutButtonIcon}>🚪</Text>
            <Text style={[styles.logoutButtonText, dynamicStyles.logoutButtonText]}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Estilos base que no dependen del tema
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  panel: {
    flex: 1,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    padding: 5,
  },
  backIcon: {
    fontSize: 24,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  optionsList: {
    flex: 1,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  optionIcon: {
    fontSize: 22,
    marginRight: 15,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
  },
  optionRightContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionValueText: {
    fontSize: 16,
    marginRight: 10,
  },
  optionArrow: {
    fontSize: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
  },
  logoutButtonIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SettingsScreen;
