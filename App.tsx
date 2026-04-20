import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  SafeAreaView, 
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

import {
  validateName,
  validateEmail,
  validatePassword,
  checkPasswordStrength,
  validatePhone
} from './src/utils/validators';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  });

  const [passwordStrength, setPasswordStrength] = useState<'N/A' | 'Débil' | 'Media' | 'Fuerte'>('N/A');

  // Validación en tiempo real (Real-time validation)
  useEffect(() => {
    // Validate Name
    if (name.length > 0 && !validateName(name)) {
      setErrors(prev => ({ ...prev, name: 'Debe tener al menos 3 letras y sin números.' }));
    } else {
      setErrors(prev => ({ ...prev, name: '' }));
    }

    // Validate Email
    if (email.length > 0 && !validateEmail(email)) {
      setErrors(prev => ({ ...prev, email: 'Formato de correo inválido.' }));
    } else {
      setErrors(prev => ({ ...prev, email: '' }));
    }

    // Validate Password
    if (password.length > 0) {
      setPasswordStrength(checkPasswordStrength(password));
      if (!validatePassword(password)) {
        setErrors(prev => ({ ...prev, password: 'Mínimo 8 caracteres, al menos 1 letra y 1 número.' }));
      } else {
        setErrors(prev => ({ ...prev, password: '' }));
      }
    } else {
      setPasswordStrength('N/A');
      setErrors(prev => ({ ...prev, password: '' }));
    }

    // Validate Confirm Password
    if (confirmPassword.length > 0 && password !== confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: 'Las contraseñas no coinciden.' }));
    } else {
      setErrors(prev => ({ ...prev, confirmPassword: '' }));
    }

    // Validate Phone
    if (phone.length > 0 && !validatePhone(phone)) {
      setErrors(prev => ({ ...prev, phone: 'Debe contener al menos 9 dígitos numéricos.' }));
    } else {
      setErrors(prev => ({ ...prev, phone: '' }));
    }
  }, [name, email, password, confirmPassword, phone]);

  const handleSubmit = () => {
    // Comprobar si hay campos vacíos
    if (!name || !email || !password || !confirmPassword || !phone) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }

    const isNameValid = validateName(name);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmPasswordValid = password === confirmPassword;
    const isPhoneValid = validatePhone(phone);

    // Verificar todas las validaciones
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid && isPhoneValid) {
      Alert.alert('Éxito', 'Registro exitoso');
    } else {
      Alert.alert('Error', 'Corrige los errores en rojo antes de registrarte.');
    }
  };

  const getInputStyle = (value: string, error: string) => {
    if (!value) return styles.input;
    return error ? [styles.input, styles.inputError] : [styles.input, styles.inputSuccess];
  };

  const getIcon = (value: string, error: string) => {
    if (!value) return null;
    return error ? <Text style={styles.icon}>❌</Text> : <Text style={styles.icon}>✅</Text>;
  };

  const getStrengthColor = () => {
    if (passwordStrength === 'Débil') return '#ef4444';
    if (passwordStrength === 'Media') return '#eab308';
    if (passwordStrength === 'Fuerte') return '#10b981';
    return '#9ca3af';
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Crear Cuenta</Text>

          {/* Nombre */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Nombre completo</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={getInputStyle(name, errors.name)}
                placeholder="Ej. Juan Pérez"
                placeholderTextColor="#9ca3af"
                value={name}
                onChangeText={setName}
              />
              {getIcon(name, errors.name)}
            </View>
            {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
          </View>

          {/* Correo */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Correo electrónico</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={getInputStyle(email, errors.email)}
                placeholder="ejemplo@correo.com"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {getIcon(email, errors.email)}
            </View>
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>

          {/* Contraseña */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Contraseña</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={getInputStyle(password, errors.password)}
                placeholder="Ingresa tu contraseña"
                placeholderTextColor="#9ca3af"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              {getIcon(password, errors.password)}
            </View>
            
            {password.length > 0 && (
              <View style={styles.strengthContainer}>
                <Text style={styles.strengthText}>
                  Fortaleza: <Text style={{ color: getStrengthColor(), fontWeight: 'bold' }}>{passwordStrength}</Text>
                </Text>
              </View>
            )}

            {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
          </View>

          {/* Confirmar Contraseña */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Confirmar Contraseña</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={getInputStyle(confirmPassword, errors.confirmPassword)}
                placeholder="Repite tu contraseña"
                placeholderTextColor="#9ca3af"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />
              {getIcon(confirmPassword, errors.confirmPassword)}
            </View>
            {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}
          </View>

          {/* Teléfono */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Teléfono</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={getInputStyle(phone, errors.phone)}
                placeholder="987654321"
                placeholderTextColor="#9ca3af"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
              {getIcon(phone, errors.phone)}
            </View>
            {errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null}
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Registrar</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    padding: 24,
    paddingTop: 50,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 32,
    textAlign: 'center',
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    paddingRight: 45, // Para dar espacio al icono
    fontSize: 16,
    color: '#1f2937',
  },
  inputError: {
    borderColor: '#ef4444',
  },
  inputSuccess: {
    borderColor: '#10b981',
  },
  icon: {
    position: 'absolute',
    right: 16,
    fontSize: 18,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 13,
    marginTop: 6,
    fontWeight: '500',
  },
  strengthContainer: {
    marginTop: 8,
    alignItems: 'flex-end',
  },
  strengthText: {
    fontSize: 13,
    color: '#6b7280',
  },
  submitButton: {
    backgroundColor: '#4f46e5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
