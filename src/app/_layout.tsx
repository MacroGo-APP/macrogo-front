import { useEffect } from "react";
import axios from "axios";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { DateProvider } from "../../context/DateContext"; 
import { SignUpProvider } from "../../context/SignUpContext"; 
import "../../global.css"; 
import { API_URL } from "../constants/config";

// Render gratuito "dorme": a 1ª requisição pode levar ~60s. Damos tempo suficiente.
axios.defaults.timeout = 60000;

export default function RootLayout() {
  // Acorda o servidor assim que o app abre (enquanto o usuário digita o login)
  useEffect(() => {
    fetch(`${API_URL}/api/login/`).catch(() => {});
  }, []);

  return (
    <SignUpProvider>
      <DateProvider>
        
        <StatusBar style="dark" />
        
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
          
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(home)" />
          <Stack.Screen name="(chat)" />
          <Stack.Screen name="(food)" />
          <Stack.Screen name="(intake)" />
          <Stack.Screen name="(infos)" />
          <Stack.Screen name="(diet)" />
          <Stack.Screen name="(registers)" />

        </Stack>

      </DateProvider>
    </SignUpProvider>
  );
}