import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { score, program } = route.params;
  const maxScore = 90;

  function getMessage() {
    if (score >= 80) return '🏆 Excelente! Você é um craque!';
    if (score >= 60) return '⭐ Muito bom! Continue assim!';
    if (score >= 40) return '👍 Bom! Mas pode melhorar!';
    return '📚 Estude mais sobre a Copa!';
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Fim do Programa {program}!</Text>

      <View style={styles.scoreContainer}>
        <Text style={styles.scoreLabel}>Sua pontuação:</Text>
        <Text style={styles.score}>{score}</Text>
        <Text style={styles.maxScore}>de {maxScore} pontos</Text>
      </View>

      <Text style={styles.message}>{getMessage()}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Game', { program })}
      >
        <Text style={styles.buttonText}>🔄 Jogar Novamente</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.homeButton]}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>🏠 Voltar ao Início</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a6b1a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 32,
    textAlign: 'center',
  },
  scoreContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    width: '80%',
  },
  scoreLabel: {
    fontSize: 18,
    color: '#1a1a1a',
    marginBottom: 8,
  },
  score: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#1a6b1a',
  },
  maxScore: {
    fontSize: 16,
    color: '#666',
  },
  message: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 32,
    fontWeight: '500',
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
  homeButton: {
    backgroundColor: '#fff',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a6b1a',
  },
});