import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const brazilLogo = require('../../logo.png');

export default function ResultScreen({ route, navigation }) {
  const { score, program } = route.params;
  const maxScore = 90;
  const pct = Math.round((score / maxScore) * 100);

  function getGrade() {
    if (score >= 80) return { icon: '🏆', label: 'Excelente!', sub: 'Você é um craque da Copa!', color: '#f0a500' };
    if (score >= 60) return { icon: '⭐', label: 'Muito bom!', sub: 'Continue assim!', color: '#3b82f6' };
    if (score >= 40) return { icon: '👍', label: 'Bom!', sub: 'Mas pode melhorar.', color: '#1a6b1a' };
    return { icon: '📚', label: 'Continue estudando!', sub: 'A Copa tem muita história.', color: '#6b7280' };
  }

  const grade = getGrade();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.card}>
        <Image source={brazilLogo} style={styles.logo} resizeMode="contain" />

        <Text style={styles.title}>Programa {program}</Text>
        <Text style={styles.subtitle}>Resultado final</Text>

        <View style={styles.scoreBox}>
          <Text style={styles.scoreIcon}>{grade.icon}</Text>
          <Text style={styles.scoreNum}>{score}</Text>
          <Text style={styles.scoreMax}>de {maxScore} pontos</Text>

          <View style={styles.scoreBarTrack}>
            <View style={[styles.scoreBarFill, { width: `${pct}%`, backgroundColor: grade.color }]} />
          </View>
          <Text style={styles.scorePct}>{pct}% de aproveitamento</Text>
        </View>

        <View style={[styles.gradeTag, { borderColor: grade.color }]}>
          <Text style={[styles.gradeLabel, { color: grade.color }]}>{grade.label}</Text>
          <Text style={styles.gradeSub}>{grade.sub}</Text>
        </View>

        <TouchableOpacity
          style={styles.btnPrimary}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Game', { program })}
        >
          <Text style={styles.btnPrimaryText}>Jogar novamente</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnSecondary}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.btnSecondaryText}>Voltar ao início</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d3d0d',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  logo: {
    height: 68,
    width: '100%',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f1f0f',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 3,
    marginBottom: 20,
    letterSpacing: 0.3,
  },
  scoreBox: {
    backgroundColor: '#f7faf7',
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  scoreNum: {
    fontSize: 72,
    fontWeight: '900',
    color: '#0f1f0f',
    lineHeight: 76,
  },
  scoreMax: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 18,
  },
  scoreBarTrack: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 999,
    width: '100%',
    overflow: 'hidden',
    marginBottom: 6,
  },
  scoreBarFill: {
    height: 8,
    borderRadius: 999,
  },
  scorePct: {
    fontSize: 12,
    color: '#9ca3af',
  },
  gradeTag: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  gradeLabel: {
    fontSize: 16,
    fontWeight: '800',
  },
  gradeSub: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  btnPrimary: {
    backgroundColor: '#1a6b1a',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnPrimaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.2,
  },
  btnSecondary: {
    backgroundColor: '#f7faf7',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  btnSecondaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    letterSpacing: 0.2,
  },
});
