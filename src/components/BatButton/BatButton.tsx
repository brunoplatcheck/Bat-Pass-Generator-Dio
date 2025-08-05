// src/components/batbutton/BatButton.ts
import React, { useState } from 'react';
import { Text, Pressable } from 'react-native';

// Importa a função e a interface
import generatePass, { PasswordOptions } from '../../services/passwordService';
import { BatTextInput } from '../BatTextInput/BatTextInput';

import * as Clipboard from 'expo-clipboard';
import { styles } from './BatButtonStyles';

// Define a interface para as props do BatButton
interface BatButtonProps {
  options: PasswordOptions;
}

// O componente agora recebe 'options' como prop
export function BatButton({ options }: BatButtonProps) {
  const [pass, setPass] = useState('');

  function handleGenerateButton() {
    // Passa as opções para a função de serviço
    let generateToken = generatePass(options);
    setPass(generateToken);
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
  }

  return (
    <>
      <BatTextInput pass={pass} />

      <Pressable onPress={handleGenerateButton} style={styles.button}>
        <Text style={styles.text}>GENERATE</Text>
      </Pressable>

      <Pressable onPress={handleCopyButton} style={styles.button}>
        <Text style={styles.text}>⚡ COPY</Text>
      </Pressable>
    </>
  );
}