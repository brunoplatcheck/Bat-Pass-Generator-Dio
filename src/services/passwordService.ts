
export interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}

export default function generatePass(options: PasswordOptions): string {
  let password: string = '';
  let characters: string = '';

  // Constrói a string de caracteres com base nas opções
  if (options.includeUppercase) characters += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (options.includeLowercase) characters += 'abcdefghijklmnopqrstuvwxyz';
  if (options.includeNumbers) characters += '0123456789';
  if (options.includeSymbols) characters += '@$#!%&*?';

  // Se nenhuma opção for selecionada, usa um conjunto padrão
  if (characters === '') {
    characters = 'abcdefghijklmnopqrstuvwxyz';
    options.length = 8;
  }

  for (let index = 0; index < options.length; index++) {
    password += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return password;
}