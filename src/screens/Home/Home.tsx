// src/screens/Home/Home.ts
import React, { useState } from "react";
import { View } from "react-native";
import { BatButton } from "../../components/BatButton/BatButton";
import { BatLogo } from "../../components/BatLogo/BatLogo";

// Importa a interface para o tipo de estado
import { PasswordOptions } from "../../services/passwordService";

import styles from "./Style";
import { StatusBar } from "expo-status-bar";

export default function Home() {
  // Define o estado inicial para as opções da senha
  const [passwordOptions, setPasswordOptions] = useState<PasswordOptions>({
    length: 8,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: false,
  });

  // Você criaria componentes aqui para permitir que o usuário altere essas opções
  // Exemplo: um slider para o comprimento e checkboxes para os tipos de caractere.
  // ...

  return (
    <View style={styles.appContainer}>
      <View style={styles.logoContainer}>
        <BatLogo />
      </View>

      <View style={styles.inputContainer}>
        {/* Passa as opções como props para o BatButton */}
        <BatButton options={passwordOptions} />
      </View>

      <StatusBar style="light" />
    </View>
  );
}