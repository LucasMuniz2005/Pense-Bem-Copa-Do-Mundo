import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const brazilLogo = require('../../logo.png');

export default function HomeScreen({ navigation }) {
  const programs = [1, 2, 3, 4, 5];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        <View style={styles.hero}>
          <Image source={brazilLogo} style={styles.logo} resizeMode="contain" />
          <Text style={styles.title}>Pense Bem</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>COPA DO MUNDO · 1990</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardHeading}>Escolha um programa</Text>
          <Text style={styles.cardSub}>30 questões · até 3 pontos por resposta</Text>
          <View style={styles.sep} />

          {programs.map((program) => (
            <TouchableOpacity
              key={program}
              style={styles.row}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Game', { program })}
            >
              <View style={styles.numBadge}>
                <Text style={styles.numText}>{program}</Text>
              </View>
              <Text style={styles.rowLabel}>Programa {program}</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.footer}>Boa sorte!</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d3d0d',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 28,
    justifyContent: 'center',
  },
  hero: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logo: {
    width: 160,
    height: 80,
    marginBottom: 14,
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  badge: {
    marginTop: 10,
    backgroundColor: '#f0a500',
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 2,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  cardHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f1f0f',
    textAlign: 'center',
  },
  cardSub: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 3,
    letterSpacing: 0.2,
  },
  sep: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: '#f7faf7',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e8f0e8',
  },
  numBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#1a6b1a',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  numText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#fff',
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  chevron: {
    fontSize: 24,
    color: '#cbd5e1',
    marginTop: -2,
  },
  footer: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.35)',
    marginTop: 20,
    fontSize: 13,
  },
});
