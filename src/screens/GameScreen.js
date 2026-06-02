import { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import questions from '../data/questions';

const brazilLogo = require('../../logo.png');
const LETTERS = ['A', 'B', 'C', 'D'];

export default function GameScreen({ route, navigation }) {
  const { program } = route.params;
  const programQuestions = questions.filter(q => q.program === program);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);

  const current = programQuestions[currentIndex];
  const progress = Math.round(((currentIndex + 1) / programQuestions.length) * 100);

  if (!programQuestions.length) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.card}>
          <Image source={brazilLogo} style={styles.logoEmpty} resizeMode="contain" />
          <Text style={styles.emptyTitle}>Programa {program}</Text>
          <Text style={styles.emptyText}>Nenhuma questão encontrada para este programa.</Text>
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.btnText}>Voltar ao início</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  function handleAnswer(index) {
    if (feedback === 'correct') return;

    const newAttempts = attempts + 1;
    setSelectedOption(index);

    if (index === current.answer) {
      const points = newAttempts === 1 ? 3 : newAttempts === 2 ? 2 : 1;
      setTotalScore(prev => prev + points);
      setCorrectCount(prev => prev + 1);
      setFeedback('correct');

      setTimeout(() => {
        if (currentIndex + 1 < programQuestions.length) {
          setCurrentIndex(prev => prev + 1);
          setAttempts(0);
          setFeedback(null);
          setSelectedOption(null);
        } else {
          navigation.navigate('Result', {
            score: totalScore + points,
            program,
            correct: correctCount + 1,
            total: programQuestions.length,
            maxScore: programQuestions.length * 3,
          });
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
            navigation.navigate('Result', {
              score: totalScore,
              program,
              correct: correctCount,
              total: programQuestions.length,
              maxScore: programQuestions.length * 3,
            });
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

  function getOptionState(index) {
    if (index === current.answer && feedback === 'correct') return 'correct';
    if (index === selectedOption && feedback === 'wrong') return 'wrong';
    return 'default';
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Image source={brazilLogo} style={styles.logoSmall} resizeMode="contain" />
          <View>
            <Text style={styles.programName}>Programa {program}</Text>
            <Text style={styles.programSub}>Selecione a alternativa correta</Text>
          </View>
        </View>

        <View style={styles.card}>

          <View style={styles.statsRow}>
            <View style={[styles.stat, styles.statBlue]}>
              <Text style={[styles.statLabel, { color: '#3b82f6' }]}>QUESTÃO</Text>
              <Text style={[styles.statValue, { color: '#1d4ed8' }]}>{currentIndex + 1}/{programQuestions.length}</Text>
            </View>
            <View style={[styles.stat, styles.statGold]}>
              <Text style={[styles.statLabel, { color: '#d97706' }]}>PONTOS</Text>
              <Text style={[styles.statValue, { color: '#92400e' }]}>{totalScore}</Text>
            </View>
            <View style={[styles.stat, styles.statRed]}>
              <Text style={[styles.statLabel, { color: '#ef4444' }]}>TENTATIVAS</Text>
              <Text style={[styles.statValue, { color: '#991b1b' }]}>{attempts}/3</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{progress}% concluído</Text>

          <View style={styles.questionBox}>
            <Text style={styles.questionLabel}>QUESTÃO {currentIndex + 1}</Text>
            <Text style={styles.questionText}>{current.question}</Text>
          </View>

          <View style={styles.options}>
            {current.options.map((option, index) => {
              const state = getOptionState(index);
              return (
                <TouchableOpacity
                  key={index}
                  activeOpacity={0.8}
                  onPress={() => handleAnswer(index)}
                  disabled={feedback === 'correct'}
                  style={[
                    styles.option,
                    state === 'correct' && styles.optionCorrect,
                    state === 'wrong' && styles.optionWrong,
                  ]}
                >
                  <View style={[
                    styles.letterBadge,
                    state === 'correct' && styles.letterBadgeActive,
                    state === 'wrong' && styles.letterBadgeActive,
                  ]}>
                    <Text style={[
                      styles.letterText,
                      state !== 'default' && { color: '#fff' },
                    ]}>{LETTERS[index]}</Text>
                  </View>
                  <Text style={[
                    styles.optionText,
                    state === 'correct' && { color: '#fff' },
                    state === 'wrong' && { color: '#fff' },
                  ]}>{option}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {feedback && (
            <View style={[styles.feedbackBar, feedback === 'correct' ? styles.feedbackOk : styles.feedbackErr]}>
              <Text style={[styles.feedbackText, { color: feedback === 'correct' ? '#15803d' : '#b91c1c' }]}>
                {feedback === 'correct'
                  ? '✓  Resposta correta!'
                  : attempts >= 3
                    ? '✕  Sem mais tentativas'
                    : '✕  Tente novamente'}
              </Text>
            </View>
          )}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d3d0d',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  logoSmall: {
    width: 44,
    height: 44,
  },
  programName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
  },
  programSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 18,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  stat: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  statBlue: { backgroundColor: '#eff6ff' },
  statGold: { backgroundColor: '#fffbeb' },
  statRed: { backgroundColor: '#fef2f2' },
  statLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: 6,
    backgroundColor: '#f0a500',
    borderRadius: 999,
  },
  progressText: {
    fontSize: 11,
    color: '#9ca3af',
    textAlign: 'right',
    marginBottom: 14,
  },
  questionBox: {
    backgroundColor: '#f7faf7',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderLeftWidth: 3,
    borderLeftColor: '#1a6b1a',
  },
  questionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1a6b1a',
    letterSpacing: 1,
    marginBottom: 8,
  },
  questionText: {
    fontSize: 15,
    color: '#111827',
    lineHeight: 22,
    fontWeight: '500',
  },
  options: {
    gap: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  optionCorrect: {
    backgroundColor: '#16a34a',
    borderColor: '#16a34a',
  },
  optionWrong: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  letterBadge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  letterText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#374151',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    flex: 1,
    lineHeight: 20,
  },
  feedbackBar: {
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    alignItems: 'center',
  },
  feedbackOk: {
    backgroundColor: '#dcfce7',
  },
  feedbackErr: {
    backgroundColor: '#fee2e2',
  },
  feedbackText: {
    fontSize: 14,
    fontWeight: '700',
  },
  logoEmpty: {
    height: 72,
    width: '100%',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f1f0f',
    textAlign: 'center',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  btn: {
    backgroundColor: '#1a6b1a',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
