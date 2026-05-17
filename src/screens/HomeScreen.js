import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

export default function HomeScreen({ navigation }) {
  const programs = [1, 2, 3, 4, 5];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>⚽ Pense Bem</Text>
      <Text style={styles.subtitle}>Copa do Mundo</Text>
      <Text style={styles.instruction}>Escolha um programa para jogar:</Text>

      {programs.map((program) => (
        <TouchableOpacity
          key={program}
          style={styles.button}
          onPress={() => navigation.navigate('Game', { program })}
        >
          <Text style={styles.buttonText}>Programa {program}</Text>
        </TouchableOpacity>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a6b1a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 32,
  },
  instruction: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#FFD700',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 12,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a6b1a',
  },
});