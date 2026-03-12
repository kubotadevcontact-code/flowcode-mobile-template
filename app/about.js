import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function About() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>ℹ️</Text>
        <Text style={styles.title}>About</Text>
        <Text style={styles.description}>
          このテンプレートはExpoを使用して構築されています。{'\n\n'}
          React Nativeの力を借りて、iOSとAndroidの両方で動作する
          ネイティブアプリを簡単に作成できます。{'\n\n'}
          Expo Routerによるファイルベースのルーティングで、
          直感的なナビゲーションを実現しています。
        </Text>

        <View style={styles.techStack}>
          <Text style={styles.techTitle}>使用技術</Text>
          <View style={styles.techList}>
            <View style={styles.techItem}>
              <Text>⚛️ React Native</Text>
            </View>
            <View style={styles.techItem}>
              <Text>📱 Expo</Text>
            </View>
            <View style={styles.techItem}>
              <Text>🧭 Expo Router</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#333',
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#666',
    textAlign: 'center',
  },
  techStack: {
    marginTop: 40,
    width: '100%',
  },
  techTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  techList: {
    gap: 12,
  },
  techItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
