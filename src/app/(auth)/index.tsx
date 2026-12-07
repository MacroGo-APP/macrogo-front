import { Text, View, Alert, ActivityIndicator, Image, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Input } from '../../components/Input';
import { Link, useRouter, useFocusEffect } from 'expo-router';
import { Button } from '../../components/Button';
import { useState, useCallback, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../../constants/config';

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const slowTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sessão persistente: se já existe usuário salvo, entra direto (sem esperar rede).
  // A validação com o servidor acontece em segundo plano dentro do app.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        try {
          const userId = await AsyncStorage.getItem('userId');
          if (!active) return;
          if (userId && userId !== 'null' && userId !== '') {
            router.replace('/(home)');
            return;
          }
        } catch (error) {
          console.log('Erro ao ler sessão', error);
        }
        if (active) setIsCheckingSession(false);
      })();
      return () => { active = false; };
    }, [])
  );

  useEffect(() => () => { if (slowTimer.current) clearTimeout(slowTimer.current); }, []);

  const handleLogin = async () => {
    if (!email.trim() || !password) { Alert.alert('Atenção', 'Preencha e-mail e senha.'); return; }
    setLoading(true);
    setSlow(false);
    slowTimer.current = setTimeout(() => setSlow(true), 6000);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 60000); // servidor pode estar acordando
      const response = await fetch(`${API_URL}/api/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await response.json();

      if (response.ok && data.user_id) {
        await AsyncStorage.setItem('userId', String(data.user_id));
        router.replace('/(home)');
      } else {
        Alert.alert('Erro', data.error || 'Login falhou');
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Sem conexão', 'Não foi possível falar com o servidor. Se ele estava inativo, aguarde cerca de 1 minuto e tente de novo.');
    } finally {
      if (slowTimer.current) clearTimeout(slowTimer.current);
      setSlow(false);
      setLoading(false);
    }
  };

  if (isCheckingSession) {
    return (
      <View className="flex-1 items-center justify-center bg-branco">
        <Image source={require('../../assets/app_logo.png')} style={{ width: 96, height: 96, borderRadius: 22 }} />
        <ActivityIndicator size="small" color="#2C6BCA" style={{ marginTop: 24 }} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="bg-branco">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center mb-8">
          <Image source={require('../../assets/app_logo.png')} style={{ width: 96, height: 96, borderRadius: 22 }} />
          <Text className="text-azul font-bold text-4xl mt-4">MacroGo</Text>
          <Text className="text-cinza-200 text-base mt-1">Macros e hidratação em um só lugar</Text>
        </View>

        <View className="gap-2 flex-col items-center w-80">
          <Input label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <Input label="Senha" password value={password} onChangeText={setPassword} />
          <Link className="self-start text-azul underline text-base" href="#">Esqueceu a senha?</Link>
          {loading ? (
            <View className="items-center mt-5 gap-2">
              <ActivityIndicator size="large" color="#2C6BCA" />
              {slow && (
                <Text className="text-cinza-200 text-center text-sm">
                  Acordando o servidor... pode levar até 1 minuto na primeira vez.
                </Text>
              )}
            </View>
          ) : (
            <Button label="Entrar" onPress={handleLogin} />
          )}
        </View>

        <Text className="text-lg w-4/5 text-center mt-10 text-preto">
          Ainda não tem conta? <Link className="text-azul underline" href="/(registers)">Cadastre-se</Link>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
