import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import questions from '../data/questions';

export default function GameScreen({ route, navigation }) {
  const { program } = route.params;
  const programQuestions = questions.filter(q => q.program === program);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);

  const current = programQuestions[currentIndex];

  function handleAnswer(index) {
    if (feedback === 'correct') return;

    const newAttempts = attempts + 1;
    setSelectedOption(index);

    if (index === current.answer) {
      const points = newAttempts === 1 ? 3 : newAttempts === 2 ? 2 : 1;
      setTotalScore(prev => prev + points);
      setFeedback('correct');

      setTimeout(() => {
        if (currentIndex + 1 < programQuestions.length) {
          setCurrentIndex(prev => prev + 1);
          setAttempts(0);
          setFeedback(null);
          setSelectedOption(null);
        } else {
          navigation.navigate('Result', { score: totalScore + points, program });
        }
      }, 1000);
    } else {
      setAttempts(newAttempts);
      setFeedback('wrong');

      if (newAttempts >= 3) {
        setTimeout(() => {
          if (currentIndex + 1 < programQuestions.length) {
            setCurrentIndex(prev => prev + 1);
            setAttempts(0);
            setFeedback(null);
            setSelectedOption(null);
          } else {
            navigation.navigate('Result', { score: totalScore, program });
          }
        }, 1000);
      } else {
        setTimeout(() => {
          setFeedback(null);
          setSelectedOption(null);
        }, 800);
      }
    }
  }

  function getOptionStyle(index) {
    if (selectedOption === null) return styles.option;
    if (index === current.answer && feedback === 'correct') return [styles.option, styles.correct];
    if (index === selectedOption && feedback === 'wrong') return [styles.option, styles.wrong];
    return styles.option;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Programa {program}</Text>
        <Text style={styles.headerText}>Questão {currentIndex + 1}/30</Text>
        <Text style={styles.headerText}>Pontos: {totalScore}</Text>
      </View>

      <View style={styles.attemptsContainer}>
        <Text style={styles.attemptsText}>
          Tentativas: {attempts}/3
        </Text>
      </View>

      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{current.question}</Text>
      </View>

      <View style={styles.optionsContainer}>
        {current.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(index)}
            onPress={() => handleAnswer(index)}
            disabled={feedback === 'correct'}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {feedback && (
        <Text style={feedback === 'correct' ? styles.feedbackCorrect : styles.feedbackWrong}>
          {feedback === 'correct' ? '✅ Correto!' : attempts >= 3 ? '❌ Sem tentativas!' : '❌ Errou! Tente novamente.'}
        </Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a6b1a',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 8,
  },
  headerText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 14,
  },
  attemptsContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  attemptsText: {
    color: '#fff',
    fontSize: 14,
  },
  questionContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    minHeight: 100,
    justifyContent: 'center',
  },
  questionText: {
    fontSize: 16,
    color: '#1a1a1a',
    textAlign: 'center',
    fontWeight: '500',
  },
  optionsContainer: {
    gap: 10,
  },
  option: {
    backgroundColor: '#FFD700',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  correct: {
    backgroundColor: '#4CAF50',
  },
  wrong: {
    backgroundColor: '#f44336',
  },
  optionText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  feedbackCorrect: {
    textAlign: 'center',
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
  },
  feedbackWrong: {
    textAlign: 'center',
    color: '#f44336',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
  },
});